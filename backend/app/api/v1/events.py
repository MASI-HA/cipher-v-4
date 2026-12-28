"""SSE event stream + threat-event REST endpoints."""
from __future__ import annotations

import asyncio
import json
import uuid

from fastapi import APIRouter, Query, Request
from fastapi.responses import StreamingResponse

from app.api.deps import CurrentUser, DbSession
from app.models.threat_event import EventSeverity
from app.repositories.threat import ThreatEventRepository
from app.schemas.common import Page
from app.schemas.threat import ThreatEventOut
from app.services.events import get_broadcaster

router = APIRouter(prefix="/events", tags=["events"])


@router.get("/stream")
async def stream_events(
    request: Request,
    user: CurrentUser,
    channel: str = Query("scans", max_length=64),
) -> StreamingResponse:
    """Server-Sent Events endpoint with heartbeat + disconnect detection."""
    broadcaster = get_broadcaster()
    sub = await broadcaster.subscribe(channel)
    heartbeat_task = asyncio.create_task(broadcaster.heartbeat(channel, sub))

    async def event_generator():
        try:
            while True:
                if await request.is_disconnected():
                    break
                try:
                    payload = await asyncio.wait_for(sub.queue.get(), timeout=1.0)
                except asyncio.TimeoutError:
                    continue
                event_name = payload.get("event", "message")
                data = json.dumps(payload.get("data", {}), ensure_ascii=False, default=str)
                yield f"event: {event_name}\ndata: {data}\n\n"
        finally:
            heartbeat_task.cancel()
            await broadcaster.unsubscribe(channel, sub)

    headers = {
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
        "Connection": "keep-alive",
    }
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers=headers,
    )


@router.get("/threats", response_model=Page[ThreatEventOut])
async def list_threats(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
    severity: list[EventSeverity] | None = Query(None),
) -> Page[ThreatEventOut]:
    repo = ThreatEventRepository(db)
    rows, total = await repo.recent_feed(severities=severity, page=page, page_size=page_size)
    return Page[ThreatEventOut](
        items=[ThreatEventOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )


@router.get("/scans/{scan_id}/events", response_model=Page[ThreatEventOut])
async def list_scan_events(
    scan_id: uuid.UUID,
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[ThreatEventOut]:
    repo = ThreatEventRepository(db)
    rows, total = await repo.list_for_scan(scan_id, page=page, page_size=page_size)
    return Page[ThreatEventOut](
        items=[ThreatEventOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
