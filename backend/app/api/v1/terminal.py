"""WebSocket terminal — real container-backed execution per command."""
from __future__ import annotations

from fastapi import APIRouter, WebSocket

from app.services.terminal import TerminalService

router = APIRouter(prefix="/terminal", tags=["terminal"])


@router.websocket("/ws")
async def terminal_ws(ws: WebSocket) -> None:
    service = TerminalService()
    await service.serve(ws)
