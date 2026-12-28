"""API v1 routers."""
from app.api.v1.audit import router as audit_router
from app.api.v1.auth import router as auth_router
from app.api.v1.events import router as events_router
from app.api.v1.health import router as health_router
from app.api.v1.scans import router as scans_router
from app.api.v1.terminal import router as terminal_router
from app.api.v1.tools import router as tools_router

__all__ = [
    "audit_router",
    "auth_router",
    "events_router",
    "health_router",
    "scans_router",
    "terminal_router",
    "tools_router",
]
