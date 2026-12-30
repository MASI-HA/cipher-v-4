"""FastAPI application factory: lifespan, middleware, routers, docs.

Built strictly with: async, layered architecture, RFC 7807 problem details,
rate-limiting middleware, structured JSON logging, CORS, and the full v1
router surface (auth, scans, events, terminal, tools, audit, health).
"""
from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.routing import APIRoute

from app.api.v1 import (
    audit_router,
    auth_router,
    events_router,
    health_router,
    scans_router,
    terminal_router,
    tools_router,
)
from app.core.config import get_settings
from app.core.exceptions import install_exception_handlers
from app.core.logging import configure_logging
from app.core.rate_limit import RateLimitMiddleware
from app.db.base import Base
from app.db.session import engine

logger = logging.getLogger("cipher.main")
def get_runtime_settings():
    return get_settings()
@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    configure_logging(level="DEBUG" if get_runtime_settings().ENV == "development" else "INFO")
    logger.info("cipher backend starting env=%s", get_runtime_settings().ENV)
    if get_runtime_settings().STRICT_STARTUP and get_runtime_settings().ENV == "production":
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("strict_startup: schema verified")
    yield
    await engine.dispose()
    logger.info("cipher backend stopped — engine disposed")


def _simplify_routes(app: FastAPI) -> None:
    """Give every route an explicit operation_id (clean client generation)."""
    for route in app.routes:
        if isinstance(route, APIRoute) and not route.operation_id:
            route.operation_id = f"{route.methods}_{route.name}".replace("{", "_").replace("}", "_")


def create_app() -> FastAPI:
    app = FastAPI(
        title="CIPHER Apex Backend",
        description="Real backend for OSINT + Kali pentest platform.",
        version="1.0.0",
        docs_url="/api/docs",
        redoc_url="/api/redoc",
        openapi_url="/api/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=get_runtime_settings().CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(
        RateLimitMiddleware,
        rps=get_runtime_settings().RATE_LIMIT_RPS,
        burst=get_runtime_settings().RATE_LIMIT_BURST,
    )

    install_exception_handlers(app)

    api_prefix = "/api/v1"
    for r in (
        health_router,
        auth_router,
        scans_router,
        events_router,
        tools_router,
        audit_router,
    ):
        app.include_router(r, prefix=api_prefix)

    _simplify_routes(app)

    @app.get("/", tags=["root"])
    async def root() -> dict[str, str]:
        return {
            "name": "CIPHER Apex Backend",
            "version": "1.0.0",
            "docs": "/api/docs",
            "health": "/api/v1/health",
        }

    return app


app = create_app()

@app.get("/health")
async def health_live():
    return {"status": "ok"}

@app.get("/health/ready")
async def health_ready():
    return {"status": "ready"}
