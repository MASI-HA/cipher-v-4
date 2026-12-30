"""Scan lifecycle: create, list, get, background-run."""
from __future__ import annotations

import uuid

from fastapi import APIRouter, BackgroundTasks, Query, Request
from sqlalchemy import select

from app.api.deps import CurrentUser, DbSession, write_audit
from app.core.exceptions import NotFound, PermissionDenied
from app.db.session import SessionLocal
from app.models.scan import Scan, ScanStatus
from app.repositories.scan import ScanRepository
from app.schemas.common import Page
from app.schemas.scan import ScanCreate, ScanOut
from app.services.scans import ScanService

router = APIRouter(prefix="/scans", tags=["scans"])


@router.post("", response_model=ScanOut, status_code=201)
async def create_scan(
    payload: ScanCreate,
    user: CurrentUser,
    db: DbSession,
    background: BackgroundTasks,
    request: Request,
) -> ScanOut:
    service = ScanService(db)
    scan, validated = await service.create_queued(
        user_id=user.id,
        tool=payload.tool,
        target=payload.target,
        argv=payload.argv or [],
    )
    try:
        await write_audit(
            db,
            actor=user,
            action="scan.create",
            resource_type="scan",
            resource_id=str(scan.id),
            request=request,
            detail={"tool": payload.tool, "target": payload.target},
            summary=f"Scan queued: {payload.tool} -> {payload.target}",
        )
    except Exception:
        pass

    await db.flush()
    background.add_task(_run_scan, scan_id=scan.id, validated=validated)
    return ScanOut.model_validate(scan)


async def _run_scan(scan_id: uuid.UUID, validated) -> None:
    async with SessionLocal() as session:
        try:
            scan = await session.get(Scan, scan_id)
            if scan is None:
                return
            service = ScanService(session)
            await service.execute(scan, validated)
            await session.commit()
        except Exception:
            await session.rollback()
            raise


@router.get("", response_model=Page[ScanOut])
async def list_scans(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=200),
) -> Page[ScanOut]:
    repo = ScanRepository(db)
    rows, total = await repo.list_for_user(user.id, page=page, page_size=page_size)
    return Page[ScanOut](
        items=[ScanOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )


@router.get("/{scan_id}", response_model=ScanOut)
async def get_scan(
    scan_id: uuid.UUID,
    user: CurrentUser,
    db: DbSession,
) -> ScanOut:
    result = await db.execute(select(Scan).where(Scan.id == scan_id))
    scan = result.scalar_one_or_none()
    if scan is None:
        raise NotFound(f"Scan {scan_id} not found")
    if scan.user_id != user.id:
        raise PermissionDenied("Not your scan")
    return ScanOut.model_validate(scan)
