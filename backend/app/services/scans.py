"""Scan lifecycle service: validate, queue, execute, persist, broadcast.

Steps (in strict order):
  1. Validate the target with anti-SSRF / DNS pinning.
  2. Persist a queued Scan row inside a transaction.
  3. Build the argv (tokenized, never shell).
  4. Re-validate the pinned target (TOCTOU defense).
  5. Execute in the Docker sandbox.
  6. Persist events parsed from the tool's real stdout.
  7. Update the Scan row with the final exit_code/stdout/stderr.
  8. Broadcast the lifecycle over the SSE event bus.
"""

from __future__ import annotations

import datetime as dt
import logging
import uuid
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import SandboxError, TargetBlocked
from app.core.validator import ValidatedTarget, assert_pinned_target, validate_target
from app.models.scan import Scan, ScanStatus
from app.models.threat_event import ThreatEvent
from app.repositories.scan import ScanRepository
from app.repositories.threat import ThreatEventRepository
from app.sandbox.runner import SandboxResult, SandboxRunner
from app.services.events import get_broadcaster
from app.tools import build_argv, parse_events

logger = logging.getLogger("cipher.scans")


def get_runtime_settings():
    return get_settings()


def _extract_error(exc: Exception) -> str:
    detail = getattr(exc, "detail", None)
    if isinstance(detail, str) and detail.strip():
        return detail.strip()
    message = str(exc).strip()
    return message or exc.__class__.__name__


def _build_final_error(result: SandboxResult, status: ScanStatus) -> str | None:
    if status == ScanStatus.COMPLETED:
        return None
    if status == ScanStatus.TIMEOUT:
        return "scan timed out"
    stderr_clean = (result.stderr or "").strip()
    if stderr_clean:
        return stderr_clean[:2000]
    return f"scan exited with code {result.exit_code}"


class ScanService:
    def __init__(self, db: AsyncSession, sandbox: SandboxRunner | None = None) -> None:
        self._db = db
        self._scans = ScanRepository(db)
        self._events = ThreatEventRepository(db)
        self._sandbox = sandbox or SandboxRunner()
        self._broadcaster = get_broadcaster()

    async def create_queued(
        self,
        *,
        user_id: uuid.UUID,
        tool: str,
        target: str,
        argv: list[str],
    ) -> tuple[Scan, ValidatedTarget]:
        validated = await validate_target(target)
        effective_target = validated.host or target
        pinned_ips = [str(ip) for ip in validated.addresses]
        scan = Scan(
            user_id=user_id,
            tool=tool,
            target=target,
            resolved_ips=pinned_ips,
            argv=build_argv(tool, effective_target, argv),
            status=ScanStatus.QUEUED,
        )
        scan = await self._scans.create(scan)
        await self._broadcast(
            "scans",
            {
                "event": "scan.queued",
                "data": {
                    "scan_id": str(scan.id),
                    "tool": tool,
                    "target": target,
                    "resolved_ips": pinned_ips,
                },
            },
        )
        return scan, validated

    async def execute(self, scan: Scan, validated: ValidatedTarget) -> Scan:
        scan.status = ScanStatus.RUNNING
        scan.started_at = dt.datetime.now(dt.UTC)
        await self._db.flush()
        await self._broadcast(
            "scans",
            {"event": "scan.started", "data": {"scan_id": str(scan.id)}},
        )

        async def _on_output(chunk: bytes) -> None:
            text = chunk.decode("utf-8", errors="replace")
            await self._broadcast(
                f"scan.{scan.id}",
                {
                    "event": "scan.output",
                    "data": {"scan_id": str(scan.id), "chunk": text},
                },
            )

        try:
            assert_pinned_target(validated)
            result: SandboxResult = await self._sandbox.run(
                argv=scan.argv,
                scan_id=str(scan.id),
                on_output=_on_output,
            )
        except TargetBlocked as exc:
            reason = _extract_error(exc)
            scan.status = ScanStatus.FAILED
            scan.error = reason
            scan.finished_at = dt.datetime.now(dt.UTC)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {
                    "event": "scan.blocked",
                    "data": {"scan_id": str(scan.id), "reason": reason},
                },
            )
            return scan
        except SandboxError as exc:
            detail = _extract_error(exc)
            scan.status = ScanStatus.FAILED
            scan.error = detail
            scan.finished_at = dt.datetime.now(dt.UTC)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {
                    "event": "scan.failed",
                    "data": {"scan_id": str(scan.id), "error": detail},
                },
            )
            return scan

        final_status = (
            ScanStatus.TIMEOUT
            if result.timed_out
            else (ScanStatus.COMPLETED if result.exit_code == 0 else ScanStatus.FAILED)
        )
        scan.status = final_status
        scan.exit_code = result.exit_code
        scan.stdout = result.stdout
        scan.stderr = result.stderr
        scan.error = _build_final_error(result, final_status)
        scan.finished_at = dt.datetime.now(dt.UTC)
        await self._db.flush()

        events: list[ThreatEvent] = []
        if scan.stdout:
            events = parse_events(scan.tool, scan.stdout, scan.id)
            for ev in events:
                await self._events.add(ev)
            await self._db.flush()

        await self._broadcast(
            "scans",
            {
                "event": "scan.completed"
                if scan.status == ScanStatus.COMPLETED
                else "scan.failed",
                "data": {
                    "scan_id": str(scan.id),
                    "exit_code": scan.exit_code,
                    "events": len(events),
                    "duration_seconds": result.duration_seconds,
                    "error": scan.error,
                },
            },
        )
        return scan

    async def _broadcast(self, channel: str, payload: dict[str, Any]) -> None:
        try:
            await self._broadcaster.publish(channel, payload)
        except Exception as exc:  # noqa: BLE001
            logger.warning("broadcast failure on %s: %s", channel, exc)
