"""AuditLog repository: append-only, page by actor or action."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.audit_log import AuditLog


class AuditLogRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, log: AuditLog) -> AuditLog:
        self._db.add(log)
        await self._db.flush()
        await self._db.refresh(log)
        return log

    async def list_recent(
        self,
        *,
        actor_id: uuid.UUID | None = None,
        actions: Sequence[str] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[AuditLog], int]:
        base = select(AuditLog)
        count_stmt = select(func.count(AuditLog.id))
        if actor_id is not None:
            base = base.where(AuditLog.actor_id == actor_id)
            count_stmt = count_stmt.where(AuditLog.actor_id == actor_id)
        if actions:
            base = base.where(AuditLog.action.in_(actions))
            count_stmt = count_stmt.where(AuditLog.action.in_(actions))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(AuditLog.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
