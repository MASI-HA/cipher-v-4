"""Real-time terminal service: WebSocket-driven sandbox shell session.

A connected client sends argv chunks; the service launches a fresh sandbox
container per command and streams stdout/stderr back over the WebSocket.
This is NOT a persistent shell — every command is a discrete, isolated exec.
"""
from __future__ import annotations

import logging
import uuid
from typing import Any

from fastapi import WebSocket, WebSocketDisconnect

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed
from app.core.security import decode_token
from app.sandbox.runner import SandboxRunner
from app.tools import ADAPTERS, build_argv

logger = logging.getLogger("cipher.terminal")
def get_runtime_settings():
    return get_settings()
class TerminalService:
    """One WebSocket == one operator session == many isolated executions."""

    def __init__(self, sandbox: SandboxRunner | None = None) -> None:
        self._sandbox = sandbox or SandboxRunner()

    async def authenticate(self, ws: WebSocket) -> str:
        token = ws.query_params.get("token")
        if not token:
            raise AuthenticationFailed("Missing token query parameter.")
        payload = decode_token(
            token,
            get_runtime_settings().JWT_SECRET_KEY,
            get_runtime_settings().JWT_ALGORITHM,
            expected_type="access",
        )
        return str(payload.get("sub"))

    async def serve(self, ws: WebSocket) -> None:
        await ws.accept()
        user_id = await self.authenticate(ws)
        logger.info("terminal session open user=%s", user_id)
        try:
            while True:
                request: dict[str, Any] = await ws.receive_json()
                tool = str(request.get("tool", "")).strip()
                target = str(request.get("target", "")).strip()
                argv_extra = list(request.get("argv", []))
                if tool not in ADAPTERS:
                    await ws.send_json({"event": "error", "data": {"reason": "unsupported_tool"}})
                    continue
                if not target:
                    await ws.send_json({"event": "error", "data": {"reason": "empty_target"}})
                    continue
                argv = build_argv(tool, target, argv_extra)
                scan_id = uuid.uuid4().hex

                async def _on_output(chunk: bytes) -> None:
                    await ws.send_json({
                        "event": "output",
                        "data": {"scan_id": scan_id, "chunk": chunk.decode("utf-8", errors="replace")},
                    })

                try:
                    result = await self._sandbox.run(
                        argv=argv, scan_id=scan_id, on_output=_on_output
                    )
                    await ws.send_json({
                        "event": "done",
                        "data": {
                            "scan_id": scan_id,
                            "exit_code": result.exit_code,
                            "duration_seconds": result.duration_seconds,
                            "timed_out": result.timed_out,
                        },
                    })
                except Exception as exc:  # noqa: BLE001
                    logger.exception("terminal exec failure")
                    await ws.send_json({
                        "event": "error",
                        "data": {"scan_id": scan_id, "reason": str(exc)},
                    })
        except WebSocketDisconnect:
            logger.info("terminal session closed user=%s", user_id)
        except Exception as exc:  # noqa: BLE001
            logger.exception("terminal session fatal")
            try:
                await ws.close(code=1011, reason=str(exc)[:120])
            except Exception:  # noqa: BLE001
                pass
