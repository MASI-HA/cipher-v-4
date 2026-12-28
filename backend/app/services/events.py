"""In-process event broadcaster for SSE / WebSocket fan-out.

Each subscriber owns a bounded asyncio.Queue; the broadcaster drops oldest
events on overflow (backpressure) and removes dead subscribers on send-failure.
"""
from __future__ import annotations

import asyncio
import logging
from collections import defaultdict
from dataclasses import dataclass, field
from typing import Any

logger = logging.getLogger("cipher.events")

_HEARTBEAT_SECONDS = 15
_QUEUE_MAX = 256


@dataclass
class Subscriber:
    queue: asyncio.Queue = field(
        default_factory=lambda: asyncio.Queue(maxsize=_QUEUE_MAX)
    )
    alive: bool = True


class EventBroadcaster:
    """Async fan-out for SSE/WebSocket subscribers."""

    def __init__(self) -> None:
        self._subs: dict[str, set[Subscriber]] = defaultdict(set)
        self._lock = asyncio.Lock()

    async def subscribe(self, channel: str) -> Subscriber:
        sub = Subscriber()
        async with self._lock:
            self._subs[channel].add(sub)
        return sub

    async def unsubscribe(self, channel: str, sub: Subscriber) -> None:
        async with self._lock:
            self._subs[channel].discard(sub)
            if not self._subs[channel]:
                self._subs.pop(channel, None)
        sub.alive = False

    async def publish(self, channel: str, event: dict[str, Any]) -> None:
        async with self._lock:
            subs = list(self._subs.get(channel, ()))
        payload = {"event": event.get("event", "message"), "data": event.get("data", {})}
        for sub in subs:
            if not sub.alive:
                continue
            try:
                sub.queue.put_nowait(payload)
            except asyncio.QueueFull:
                logger.warning("channel=%s queue overflow; dropping oldest", channel)
                try:
                    sub.queue.get_nowait()
                except asyncio.QueueEmpty:
                    pass
                try:
                    sub.queue.put_nowait(payload)
                except asyncio.QueueFull:
                    pass

    async def heartbeat(self, channel: str, sub: Subscriber) -> None:
        while sub.alive:
            await asyncio.sleep(_HEARTBEAT_SECONDS)
            try:
                sub.queue.put_nowait({"event": "ping", "data": {}})
            except asyncio.QueueFull:
                pass


_broadcaster: EventBroadcaster | None = None


def get_broadcaster() -> EventBroadcaster:
    global _broadcaster
    if _broadcaster is None:
        _broadcaster = EventBroadcaster()
    return _broadcaster
