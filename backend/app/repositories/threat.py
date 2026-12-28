"""ThreatEvent repository: insert events, page recent feed."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.threat_event import EventSeverity, ThreatEvent


class ThreatEventRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, event: ThreatEvent) -> ThreatEvent:
        self._db.add(event)
        await self._db.flush()
        await self._db.refresh(event)
        return event

    async def list_for_scan(
        self, scan_id: uuid.UUID, *, page: int = 1, page_size: int = 50
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent).where(ThreatEvent.scan_id == scan_id)
        count_stmt = select(func.count(ThreatEvent.id)).where(
            ThreatEvent.scan_id == scan_id
        )
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.asc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def recent_feed(
        self,
        *,
        severities: Sequence[EventSeverity] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent)
        count_stmt = select(func.count(ThreatEvent.id))
        if severities:
            base = base.where(ThreatEvent.severity.in_(severities))
            count_stmt = count_stmt.where(ThreatEvent.severity.in_(severities))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
