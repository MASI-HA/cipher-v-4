"""Scan repository: read/write scans with filtering + pagination."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import NotFound
from app.models.scan import Scan, ScanStatus


class ScanRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def create(self, scan: Scan) -> Scan:
        self._db.add(scan)
        await self._db.flush()
        await self._db.refresh(scan)
        return scan

    async def get_by_id(self, scan_id: uuid.UUID) -> Scan | None:
        return await self._db.get(Scan, scan_id)

    async def require_by_id(self, scan_id: uuid.UUID) -> Scan:
        scan = await self.get_by_id(scan_id)
        if scan is None:
            raise NotFound(f"Scan {scan_id} not found.")
        return scan

    async def list_for_user(
        self,
        user_id: uuid.UUID,
        *,
        page: int = 1,
        page_size: int = 20,
        statuses: Sequence[ScanStatus] | None = None,
        tools: Sequence[str] | None = None,
    ) -> tuple[list[Scan], int]:
        base = select(Scan).where(Scan.user_id == user_id)
        count_base = select(func.count(Scan.id)).where(Scan.user_id == user_id)
        if statuses:
            base = base.where(Scan.status.in_(statuses))
            count_base = count_base.where(Scan.status.in_(statuses))
        if tools:
            base = base.where(Scan.tool.in_(tools))
            count_base = count_base.where(Scan.tool.in_(tools))
        total = (await self._db.execute(count_base)).scalar_one()
        rows = await self._db.execute(
            base.order_by(Scan.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def update_status(
        self,
        scan: Scan,
        *,
        status: ScanStatus,
        exit_code: int | None = None,
        error: str | None = None,
        stdout: str | None = None,
        stderr: str | None = None,
    ) -> Scan:
        scan.status = status
        if exit_code is not None:
            scan.exit_code = exit_code
        if error is not None:
            scan.error = error
        if stdout is not None:
            scan.stdout = stdout
        if stderr is not None:
            scan.stderr = stderr
        await self._db.flush()
        return scan
