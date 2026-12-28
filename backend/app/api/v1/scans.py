"""Scan lifecycle: create, list, get, get-by-id, background-run."""
from __future__ import annotations

import uuid

from fastapi import APIRouter, BackgroundTasks, Query, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.core.exceptions import PermissionDenied
from app.db.session import SessionLocal
from app.models.scan import Scan, ScanStatus
from app.repositories.scan import ScanRepository
from app.schemas.common import Page
from app.schemas.scan import ScanCreate, ScanOut, ScanResult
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
        argv=payload.argv,
    )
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
        db.commit()
    background.add_task(_run_scan, scan_id=scan.id, validated=validated)
    return ScanOut.model_validate(scan)


async def _run_scan(scan_id: uuid.UUID, validated) -> None:
    """Background task: open a fresh session and execute the scan."""
    async with SessionLocal() as session:
        async with session.begin():
            scan = await session.get(Scan, scan_id)
            if scan is None:
                return
            service = ScanService(session)
            await service.execute(scan, validated)


@router.get("", response_model=Page[ScanOut])
async def list_scans(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=200),
    status: list[ScanStatus] | None = Query(None),
    tool: list[str] | None = Query(None),
) -> Page[ScanOut]:
    repo = ScanRepository(db)
    rows, total = await repo.list_for_user(
        user.id, page=page, page_size=page_size, statuses=status, tools=tool
    )
    return Page[ScanOut](
        items=[ScanOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )


@router.get("/{scan_id}", response_model=ScanResult)
async def get_scan(scan_id: uuid.UUID, user: CurrentUser, db: DbSession) -> ScanResult:
    scan = await ScanRepository(db).require_by_id(scan_id)
    if scan.user_id != user.id and user.role.value != "admin":
        raise PermissionDenied("You may only read your own scans.")
    return ScanResult.model_validate(scan)
