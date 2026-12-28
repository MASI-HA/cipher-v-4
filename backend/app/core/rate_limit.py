"""In-memory token-bucket rate limiting middleware (per client IP)."""
from __future__ import annotations

import asyncio
import time

from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.types import ASGIApp

EXEMPT_PREFIXES = ("/api/v1/health", "/api/docs", "/api/openapi")


class TokenBucket:
    """Classic token bucket: `rate` tokens/second refill, `capacity` burst."""

    def __init__(self, rate: float, capacity: int) -> None:
        self.rate = rate
        self.capacity = capacity
        self.tokens = float(capacity)
        self.last_refill = time.monotonic()

    def allow(self) -> bool:
        now = time.monotonic()
        self.tokens = min(self.capacity, self.tokens + (now - self.last_refill) * self.rate)
        self.last_refill = now
        if self.tokens >= 1.0:
            self.tokens -= 1.0
            return True
        return False


class RateLimitMiddleware(BaseHTTPMiddleware):
    def __init__(self, app: ASGIApp, rps: float = 10.0, burst: int = 20) -> None:
        super().__init__(app)
        self._rps = rps
        self._burst = burst
        self._buckets: dict[str, TokenBucket] = {}
        self._lock = asyncio.Lock()

    async def dispatch(self, request: Request, call_next):  # type: ignore[override]
        path = request.url.path
        if any(path.startswith(p) for p in EXEMPT_PREFIXES):
            return await call_next(request)
        key = request.client.host if request.client else "unknown"
        async with self._lock:
            bucket = self._buckets.get(key)
            if bucket is None:
                bucket = TokenBucket(rate=self._rps, capacity=self._burst)
                self._buckets[key] = bucket
                if len(self._buckets) > 10_000:
                    cutoff = time.monotonic() - 3600
                    self._buckets = {
                        k: b for k, b in self._buckets.items() if b.last_refill > cutoff
                    }
            allowed = bucket.allow()
        if not allowed:
            problem = {
                "type": "https://cipher.dev/problems/rate_limited",
                "title": "Too Many Requests",
                "status": 429,
                "detail": "Rate limit exceeded. Slow down.",
                "instance": path,
                "error_code": "rate_limited",
            }
            return JSONResponse(
                status_code=429,
                content=problem,
                media_type="application/problem+json",
                headers={"Retry-After": "1"},
            )
        return await call_next(request)
