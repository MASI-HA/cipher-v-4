"""Real-time terminal service: WebSocket-driven sandbox shell session.

A connected client sends argv chunks; the service launches a fresh sandbox
container per command and streams stdout/stderr back over the WebSocket.
This is NOT a persistent shell ? every command is a discrete, isolated exec.
"""
from __future__ import annotations

import asyncio
import logging
import uuid
from typing import Any

from fastapi import WebSocket, WebSocketDisconnect

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed, TargetBlocked
from app.core.security import decode_token
from app.core.validator import assert_pinned_target, validate_target
from app.sandbox.runner import SandboxRunner
from app.tools import ADAPTERS, build_argv

logger = logging.getLogger("cipher.terminal")
_MAX_EXTRA_ARGS = 32
_MAX_ARG_LEN = 256
_MAX_OUTPUT_BYTES = 1_048_576  # 1 MiB per command stream guard


def get_runtime_settings():
    return get_settings()


def _extract_ws_token(ws: WebSocket) -> str | None:
    auth_header = ws.headers.get("authorization", "")
    if auth_header.lower().startswith("bearer "):
        token = auth_header[7:].strip()
        if token:
            return token

    proto_header = ws.headers.get("sec-websocket-protocol", "")
    if proto_header:
        for part in proto_header.split(","):
            item = part.strip()
            if item.lower().startswith("bearer."):
                return item[7:].strip()

    query_token = ws.query_params.get("token")
    return query_token.strip() if query_token else None


def _sanitize_argv_extra(raw_argv: Any) -> list[str]:
    if raw_argv is None:
        return []
    if not isinstance(raw_argv, list):
        raise ValueError("invalid_argv")
    if len(raw_argv) > _MAX_EXTRA_ARGS:
        raise ValueError("argv_too_long")
    cleaned: list[str] = []
    for item in raw_argv:
        if not isinstance(item, str):
            raise ValueError("invalid_argv_item")
        val = item.strip()
        if not val or len(val) > _MAX_ARG_LEN or any(ch in val for ch in ("\x00", "\n", "\r")):
            raise ValueError("unsafe_argv_item")
        cleaned.append(val)
    return cleaned


class TerminalService:
    """One WebSocket == one operator session == many isolated executions."""

    def __init__(self, sandbox: SandboxRunner | None = None) -> None:
        self._sandbox = sandbox or SandboxRunner()
        self._exec_lock = asyncio.Lock()

    async def authenticate(self, ws: WebSocket) -> str:
        token = _extract_ws_token(ws)
        if not token:
            raise AuthenticationFailed("Missing authentication token.")
        settings = get_runtime_settings()
        payload = decode_token(
            token,
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
            expected_type="access",
        )
        subject = payload.get("sub")
        if not subject:
            raise AuthenticationFailed("Token missing subject.")
        return str(subject)

    async def serve(self, ws: WebSocket) -> None:
        try:
            user_id = await self.authenticate(ws)
        except AuthenticationFailed:
            await ws.close(code=4401, reason="Unauthorized")
            return

        await ws.accept()
        logger.info("terminal session open user=%s", user_id)
        try:
            while True:
                request: dict[str, Any] = await ws.receive_json()
                if not isinstance(request, dict):
                    await ws.send_json({"event": "error", "data": {"reason": "invalid_payload"}})
                    continue

                tool = str(request.get("tool", "")).strip()
                target = str(request.get("target", "")).strip()
                if tool not in ADAPTERS:
                    await ws.send_json({"event": "error", "data": {"reason": "unsupported_tool"}})
                    continue
                if not target:
                    await ws.send_json({"event": "error", "data": {"reason": "empty_target"}})
                    continue

                try:
                    argv_extra = _sanitize_argv_extra(request.get("argv", []))
                except ValueError as exc:
                    await ws.send_json({"event": "error", "data": {"reason": str(exc)}})
                    continue

                try:
                    validated = await validate_target(target)
                    assert_pinned_target(validated)
                except TargetBlocked:
                    logger.warning("terminal target blocked user=%s tool=%s", user_id, tool)
                    await ws.send_json({"event": "error", "data": {"reason": "target_blocked"}})
                    continue

                argv = build_argv(tool, validated.raw, argv_extra)
                scan_id = uuid.uuid4().hex
                sent_bytes = 0
                truncated = False

                async def _on_output(chunk: bytes) -> None:
                    nonlocal sent_bytes, truncated
                    if truncated:
                        return
                    remaining = _MAX_OUTPUT_BYTES - sent_bytes
                    if remaining <= 0:
                        truncated = True
                        return
                    sliced = chunk[:remaining]
                    sent_bytes += len(sliced)
                    if len(sliced) < len(chunk):
                        truncated = True
                    await ws.send_json({
                        "event": "output",
                        "data": {
                            "scan_id": scan_id,
                            "chunk": sliced.decode("utf-8", errors="replace"),
                            "truncated": truncated,
                        },
                    })

                try:
                    async with self._exec_lock:
                        assert_pinned_target(validated)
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
                            "truncated": truncated,
                        },
                    })
                except TargetBlocked:
                    await ws.send_json({
                        "event": "error",
                        "data": {"scan_id": scan_id, "reason": "target_blocked"},
                    })
                except Exception:  # noqa: BLE001
                    logger.exception("terminal exec failure user=%s scan_id=%s", user_id, scan_id)
                    await ws.send_json({
                        "event": "error",
                        "data": {"scan_id": scan_id, "reason": "execution_failed"},
                    })
        except WebSocketDisconnect:
            logger.info("terminal session closed user=%s", user_id)
        except Exception:  # noqa: BLE001
            logger.exception("terminal session fatal user=%s", user_id)
            try:
                await ws.close(code=1011, reason="Internal error")
            except Exception:  # noqa: BLE001
                pass
