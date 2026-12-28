"""Audit-log read endpoint (admin-gated)."""
from __future__ import annotations

from fastapi import APIRouter, Depends, Query

from app.api.deps import DbSession, require_role
from app.models.user import UserRole
from app.repositories.audit import AuditLogRepository
from app.schemas.audit import AuditLogOut
from app.schemas.common import Page

router = APIRouter(prefix="/audit", tags=["audit"])


@router.get("", response_model=Page[AuditLogOut])
async def list_audit(
    user=Depends(require_role(UserRole.ADMIN)),
    db: DbSession = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[AuditLogOut]:
    repo = AuditLogRepository(db)
    rows, total = await repo.list_recent(page=page, page_size=page_size)
    return Page[AuditLogOut](
        items=[AuditLogOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
