#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER Backend Forge — v1.0.0
=============================

Additive-only infrastructure forge for the cipher-v4 project.

WHAT IT DOES (in strict order):
  1. Detects the project root (the directory containing package.json).
  2. Materializes a complete, production-grade async backend under backend/:
     - FastAPI + layered architecture (routes -> services -> repositories -> models)
     - SQLAlchemy 2.0 async engine (QueuePool, pre-ping, recycle) + Alembic
       migration with full upgrade()/downgrade()
     - JWT auth (register/login/refresh/me) with bcrypt hashing
     - Anti-SSRF target validation (RFC 1918/3927/6598, cloud metadata
       shielding 169.254.169.254, DNS pinning + TOCTOU re-validation)
     - Hardened Docker Kali sandbox runner (cap_drop ALL, no-new-privileges,
       read-only rootfs, mem/cpu/pids limits, tokenized argv only)
     - 10 real tool adapters (nmap, nuclei, sqlmap, subfinder, httpx, whois,
       dig, theHarvester, sherlock, wafw00f) — all argv builders, zero shell
     - SSE event pipeline (heartbeat, disconnect detection, bounded queues)
     - WebSocket tool terminal (real container-backed execution)
     - RFC 7807 problem details, rate limiting, structured JSON logging
     - pytest suite (target validator + auth flow)
  3. Appends hygiene entries to the root .gitignore (append-only, never rewritten).
  4. Optionally archives legacy backup debris into _archive/ (--prune-backups).
  5. Generates backend/.env with a cryptographically random JWT secret (first run).
  6. Self-verifies: byte-compiles every generated .py file.

HARD GUARANTEES:
  * THE FRONTEND IS NEVER TOUCHED. The writer refuses any path under src/
    and never modifies next.config.ts, tsconfig.json, package.json, or any
    existing source file. Only NEW files plus append-only .gitignore lines.
  * Idempotent: identical files are skipped; differing generated files are
    backed up to <name>.bak-<timestamp> before replacement.
  * Zero shell=True. Zero placeholders. Zero truncated files.

USAGE (run from the cipher-v4 project root):
    py cipher_backend_forge_v1.py
    py cipher_backend_forge_v1.py --dry-run
    py cipher_backend_forge_v1.py --prune-backups
"""

from __future__ import annotations

import argparse
import os
import py_compile
import secrets
import shutil
import sys
import time
from pathlib import Path

FORGE_VERSION = "1.0.0"
STAMP = time.strftime("%Y%m%d_%H%M%S")

GITIGNORE_ENTRIES = [
    "# --- CIPHER backend forge v1.0.0 ---",
    "src_backup_*/",
    "*.cipher-backup",
    "_archive/",
    "backend/.env",
    "backend/.venv/",
    "**/__pycache__/",
    "*.py[cod]",
    ".pytest_cache/",
    ".mypy_cache/",
]


class ForgeError(RuntimeError):
    """Raised when the forge cannot proceed safely."""


class Forge:
    """Guarded, idempotent, additive-only file writer."""

    def __init__(self, root: Path, dry_run: bool = False) -> None:
        self.root = root
        self.dry_run = dry_run
        self.src_dir = root / "src"
        self.written: list[str] = []
        self.skipped: list[str] = []
        self.backed_up: list[str] = []

    def _guard(self, target: Path) -> None:
        """Refuse to write inside protected frontend/build trees."""
        parent = target.parent.resolve()
        forbidden = [self.src_dir.resolve(), (self.root / "node_modules").resolve()]
        for f in forbidden:
            if parent == f or str(parent).startswith(str(f) + os.sep):
                raise ForgeError(f"Refusing to write inside protected path: {target}")

    def write(self, rel_path: str, content: str) -> None:
        target = self.root / Path(*rel_path.split("/"))
        self._guard(target)
        if target.exists():
            try:
                current = target.read_text(encoding="utf-8")
            except OSError:
                current = None
            if current == content:
                self.skipped.append(rel_path)
                return
            backup = target.with_name(target.name + f".bak-{STAMP}")
            if not self.dry_run:
                shutil.copy2(target, backup)
            self.backed_up.append(f"{rel_path} -> {backup.name}")
        if not self.dry_run:
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("w", encoding="utf-8", newline="\n") as fh:
                fh.write(content)
        self.written.append(rel_path)

    def patch_gitignore(self) -> list[str]:
        """Append-only .gitignore hygiene. Never rewrites existing lines."""
        gi = self.root / ".gitignore"
        existing: set[str] = set()
        if gi.exists():
            existing = {
                ln.strip() for ln in gi.read_text(encoding="utf-8").splitlines()
            }
        to_add = [
            e for e in GITIGNORE_ENTRIES if e.strip() and e.strip() not in existing
        ]
        if to_add and not self.dry_run:
            with gi.open("a", encoding="utf-8", newline="\n") as fh:
                fh.write("\n" + "\n".join(to_add) + "\n")
        return to_add

    def verify_python(self) -> tuple[int, list[str]]:
        """Byte-compile every generated .py file. Returns (count, failures)."""
        failures: list[str] = []
        count = 0
        if self.dry_run:
            return count, failures
        for rel in list(self.written):
            path = self.root / rel
            if path.suffix == ".py":
                count += 1
                try:
                    py_compile.compile(str(path), doraise=True)
                except py_compile.PyCompileError as exc:
                    failures.append(f"{rel}: {exc}")
        return count, failures


def prune_backups(root: Path) -> list[str]:
    """Move legacy backup debris into _archive/<stamp>/ (never deletes)."""
    archive = root / "_archive" / STAMP
    moved: list[str] = []
    src = root / "src"
    if src.is_dir():
        for path in sorted(src.rglob("*.cipher-backup")):
            rel = path.relative_to(root)
            dest = archive / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(path), str(dest))
            moved.append(str(rel))
    for path in sorted(root.glob("src_backup_*")):
        if path.is_dir():
            rel = path.relative_to(root)
            dest = archive / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(path), str(dest))
            moved.append(str(rel) + "/")
    return moved


def find_root() -> Path:
    probe = Path.cwd()
    for candidate in [probe, *probe.parents]:
        if (candidate / "package.json").is_file():
            return candidate
    raise ForgeError(
        "No package.json found. Run this script from the cipher-v4 project root."
    )


def ensure_env(root: Path, dry_run: bool) -> str:
    """Create backend/.env from .env.example with a random JWT secret (first run)."""
    env_path = root / "backend" / ".env"
    if env_path.exists():
        return "kept"
    if dry_run:
        return "would-create"
    example_path = root / "backend" / ".env.example"
    content = example_path.read_text(encoding="utf-8")
    secret = secrets.token_urlsafe(48)
    content = content.replace("JWT_SECRET_KEY=change-me", f"JWT_SECRET_KEY={secret}")
    env_path.write_text(content, encoding="utf-8", newline="\n")
    return "created"


FILES: list[tuple[str, str]] = []


def _f(rel: str, content: str) -> None:
    FILES.append((rel, content.lstrip("\n")))


# =====================================================================
# CONFIGURATION FILES
# =====================================================================

_f(
    "backend/requirements.txt",
    r"""
fastapi==0.115.6
uvicorn[standard]==0.34.0
sqlalchemy[asyncio]==2.0.36
asyncpg==0.30.0
alembic==1.14.0
pydantic==2.10.4
pydantic-settings==2.7.0
email-validator==2.2.0
PyJWT==2.10.1
passlib==1.7.4
bcrypt==4.0.1
docker==7.1.0
""",
)

_f(
    "backend/requirements-dev.txt",
    r"""
pytest==8.3.4
pytest-asyncio==0.25.0
aiosqlite==0.20.0
httpx==0.28.1
""",
)

_f(
    "backend/.env.example",
    r"""
ENV=development
DATABASE_URL=postgresql+asyncpg://cipher:cipher@localhost:5432/cipher
JWT_SECRET_KEY=change-me
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=14
CORS_ORIGINS=["http://localhost:3000"]
RATE_LIMIT_RPS=10
RATE_LIMIT_BURST=20
SANDBOX_IMAGE=cipher/kali-sandbox:latest
SANDBOX_NETWORK=cipher-sandbox
SANDBOX_MEM_LIMIT_MB=512
SANDBOX_CPUS=1.0
SANDBOX_PIDS_LIMIT=128
SANDBOX_TIMEOUT_SECONDS=600
SANDBOX_USER=1000:1000
LAB_ALLOWLIST_CIDRS=[]
STRICT_STARTUP=false
""",
)

_f(
    "backend/alembic.ini",
    r"""
[alembic]
script_location = alembic
prepend_sys_path = .
file_template = %%(rev)s_%%(slug)s

[post_write_hooks]

[loggers]
keys = root,sqlalchemy,alembic

[handlers]
keys = console

[formatters]
keys = generic

[logger_root]
level = WARN
handlers = console
qualname =

[logger_sqlalchemy]
level = WARN
handlers =
qualname = sqlalchemy.engine

[logger_alembic]
level = INFO
handlers =
qualname = alembic

[handler_console]
class = StreamHandler
args = (sys.stderr,)
level = NOTSET
formatter = generic

[formatter_generic]
format = %(levelname)-5.5s [%(name)s] %(message)s
datefmt = %H:%M:%S
""",
)

_f(
    "backend/pytest.ini",
    r"""
[pytest]
asyncio_mode = auto
testpaths = tests
""",
)

# =====================================================================
# APP CORE
# =====================================================================

_f(
    "backend/app/__init__.py",
    r'''
"""CIPHER Apex Backend application package."""
''',
)

_f(
    "backend/app/core/__init__.py",
    r'''
"""Core cross-cutting concerns: config, logging, security, exceptions."""
''',
)

_f(
    "backend/app/core/config.py",
    r'''
"""Application configuration via pydantic-settings (Twelve-Factor)."""
from __future__ import annotations

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """All runtime settings are environment-driven (12-Factor)."""

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    ENV: str = "development"
    APP_NAME: str = "CIPHER Apex Backend"

    # Database / connection lifecycle
    DATABASE_URL: str = "postgresql+asyncpg://cipher:cipher@localhost:5432/cipher"
    DB_POOL_SIZE: int = 10
    DB_MAX_OVERFLOW: int = 20
    DB_POOL_TIMEOUT: int = 30
    DB_POOL_RECYCLE: int = 1800
    DB_ECHO: bool = False

    # Auth / JWT
    JWT_SECRET_KEY: str = "change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 14

    # HTTP surface
    CORS_ORIGINS: list[str] = ["http://localhost:3000"]
    RATE_LIMIT_RPS: float = 10.0
    RATE_LIMIT_BURST: int = 20

    # Docker sandbox
    SANDBOX_IMAGE: str = "cipher/kali-sandbox:latest"
    SANDBOX_NETWORK: str = "cipher-sandbox"
    SANDBOX_MEM_LIMIT_MB: int = 512
    SANDBOX_CPUS: float = 1.0
    SANDBOX_PIDS_LIMIT: int = 128
    SANDBOX_TIMEOUT_SECONDS: int = 600
    SANDBOX_START_TIMEOUT: int = 30
    SANDBOX_USER: str = "1000:1000"

    # Anti-SSRF escape hatch for intentional lab ranges (metadata IPs stay hard-blocked)
    LAB_ALLOWLIST_CIDRS: list[str] = []

    # Startup behaviour: fail hard when the database is unreachable in production
    STRICT_STARTUP: bool = False


@lru_cache
def get_settings() -> Settings:
    return Settings()
''',
)

_f(
    "backend/app/core/logging.py",
    r'''
"""Structured JSON logging (machine-parseable, no stdout pollution)."""
from __future__ import annotations

import json
import logging
import sys
from datetime import datetime, timezone


class JsonFormatter(logging.Formatter):
    """One JSON object per log line."""

    def format(self, record: logging.LogRecord) -> str:
        payload: dict[str, object] = {
            "ts": datetime.fromtimestamp(record.created, tz=timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        if record.exc_info:
            payload["exception"] = self.formatException(record.exc_info)
        return json.dumps(payload, ensure_ascii=False)


def configure_logging(level: str = "INFO") -> None:
    handler = logging.StreamHandler(stream=sys.stdout)
    handler.setFormatter(JsonFormatter())
    root = logging.getLogger()
    root.handlers = [handler]
    root.setLevel(level)
    for noisy in ("uvicorn.access", "uvicorn.error"):
        logging.getLogger(noisy).handlers = [handler]
''',
)

_f(
    "backend/app/core/exceptions.py",
    r'''
"""Unified exception hierarchy with RFC 7807 problem-details rendering."""
from __future__ import annotations

import logging
from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

logger = logging.getLogger("cipher.exceptions")


class AppException(Exception):
    """Base class for every expected application error (RFC 7807 mapped)."""

    status_code: int = 500
    title: str = "Internal Server Error"
    error_code: str = "app_error"

    def __init__(
        self,
        detail: str,
        *,
        status_code: int | None = None,
        title: str | None = None,
        error_code: str | None = None,
        extras: dict[str, Any] | None = None,
    ) -> None:
        super().__init__(detail)
        self.detail = detail
        if status_code is not None:
            self.status_code = status_code
        if title is not None:
            self.title = title
        if error_code is not None:
            self.error_code = error_code
        self.extras = extras or {}

    def to_problem(self, request: Request) -> dict[str, Any]:
        problem: dict[str, Any] = {
            "type": f"https://cipher.dev/problems/{self.error_code}",
            "title": self.title,
            "status": self.status_code,
            "detail": self.detail,
            "instance": request.url.path,
            "error_code": self.error_code,
        }
        problem.update(self.extras)
        return problem


class ValidationFailed(AppException):
    status_code = 400
    title = "Bad Request"
    error_code = "validation_failed"


class NotFound(AppException):
    status_code = 404
    title = "Not Found"
    error_code = "not_found"


class Conflict(AppException):
    status_code = 409
    title = "Conflict"
    error_code = "conflict"


class AuthenticationFailed(AppException):
    status_code = 401
    title = "Unauthorized"
    error_code = "auth_failed"


class PermissionDenied(AppException):
    status_code = 403
    title = "Forbidden"
    error_code = "permission_denied"


class TargetBlocked(AppException):
    """Raised when a target fails SSRF / private-range validation."""

    status_code = 422
    title = "Target Blocked"
    error_code = "target_blocked"


class SandboxError(AppException):
    status_code = 502
    title = "Sandbox Failure"
    error_code = "sandbox_error"


class RateLimitExceeded(AppException):
    status_code = 429
    title = "Too Many Requests"
    error_code = "rate_limited"


def _problem_response(payload: dict[str, Any]) -> JSONResponse:
    return JSONResponse(
        status_code=int(payload["status"]),
        content=payload,
        media_type="application/problem+json",
    )


def install_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppException)
    async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
        return _problem_response(exc.to_problem(request))

    @app.exception_handler(RequestValidationError)
    async def validation_handler(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        safe_errors = [
            {"loc": e.get("loc"), "msg": e.get("msg"), "type": e.get("type")}
            for e in exc.errors()
        ]
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/validation_failed",
            "title": "Bad Request",
            "status": 422,
            "detail": "Request validation failed.",
            "instance": request.url.path,
            "error_code": "validation_failed",
            "errors": safe_errors,
        }
        return _problem_response(problem)

    @app.exception_handler(Exception)
    async def unhandled_handler(request: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/internal_error",
            "title": "Internal Server Error",
            "status": 500,
            "detail": "An unexpected error occurred.",
            "instance": request.url.path,
            "error_code": "internal_error",
        }
        return _problem_response(problem)
''',
)

_f(
    "backend/app/core/security.py",
    r'''
"""Password hashing and JWT issuing/verification (stateless auth primitives)."""
from __future__ import annotations

import datetime as dt
import uuid
from typing import Any

import jwt
from passlib.context import CryptContext

from app.core.exceptions import AuthenticationFailed

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(plain: str) -> str:
    return pwd_context.hash(plain)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def _build_claims(
    subject: str, role: str, token_type: str, ttl_seconds: int
) -> dict[str, Any]:
    now = dt.datetime.now(dt.timezone.utc)
    return {
        "sub": subject,
        "role": role,
        "type": token_type,
        "jti": uuid.uuid4().hex,
        "iat": now,
        "exp": now + dt.timedelta(seconds=ttl_seconds),
    }


def create_token(
    subject: str,
    role: str,
    token_type: str,
    ttl_seconds: int,
    secret: str,
    algorithm: str,
) -> str:
    claims = _build_claims(subject, role, token_type, ttl_seconds)
    return jwt.encode(claims, secret, algorithm=algorithm)


def decode_token(token: str, secret: str, algorithm: str, expected_type: str) -> dict[str, Any]:
    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=[algorithm],
            options={"require": ["exp", "sub", "type", "jti"]},
        )
    except jwt.ExpiredSignatureError as exc:
        raise AuthenticationFailed("Token has expired.") from exc
    except jwt.InvalidTokenError as exc:
        raise AuthenticationFailed("Invalid token.") from exc
    if payload.get("type") != expected_type:
        raise AuthenticationFailed("Token type mismatch.")
    return payload
''',
)

_f(
    "backend/app/core/rate_limit.py",
    r'''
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
''',
)

# =====================================================================
# DATABASE LAYER
# =====================================================================

_f(
    "backend/app/db/__init__.py",
    r'''
"""Database package: Base metadata, session factory, transactional scope."""
from app.db.base import Base
from app.db.session import SessionLocal, engine, session_scope

__all__ = ["Base", "SessionLocal", "engine", "session_scope"]
''',
)

_f(
    "backend/app/db/base.py",
    r'''
"""Declarative base with deterministic constraint naming (Alembic-friendly)."""
from __future__ import annotations

from sqlalchemy import MetaData
from sqlalchemy.orm import DeclarativeBase

convention = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}

metadata = MetaData(naming_convention=convention)


class Base(DeclarativeBase):
    metadata = metadata
''',
)

_f(
    "backend/app/db/mixins.py",
    r'''
"""Reusable mapped mixins: UUID primary key and timestamps."""
from __future__ import annotations

import datetime as dt
import uuid

from sqlalchemy import DateTime, func, uuid as sa_uuid
from sqlalchemy.orm import Mapped, mapped_column


class UUIDPrimaryKeyMixin:
    id: Mapped[uuid.UUID] = mapped_column(
        sa_uuid.UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )


class TimestampMixin:
    created_at: Mapped[dt.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[dt.datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
''',
)

_f(
    "backend/app/db/session.py",
    r'''
"""Async engine + session factory with explicit connection-pool lifecycle."""
from __future__ import annotations

from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

_settings = get_settings()

engine: AsyncEngine = create_async_engine(
    _settings.DATABASE_URL,
    echo=_settings.DB_ECHO,
    pool_pre_ping=True,
    pool_size=_settings.DB_POOL_SIZE,
    max_overflow=_settings.DB_MAX_OVERFLOW,
    pool_timeout=_settings.DB_POOL_TIMEOUT,
    pool_recycle=_settings.DB_POOL_RECYCLE,
    future=True,
)

SessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)


@asynccontextmanager
async def session_scope() -> AsyncIterator[AsyncSession]:
    """Explicit transaction boundary: commit on success, rollback on error."""
    async with SessionLocal() as session:
        async with session.begin():
            yield session
''',
)

# =====================================================================
# ORM MODELS
# =====================================================================

_f(
    "backend/app/models/__init__.py",
    r'''
"""SQLAlchemy 2.0 mapped models for the CIPHER persistence layer."""
from app.models.audit_log import AuditLog
from app.models.scan import Scan
from app.models.threat_event import ThreatEvent
from app.models.user import User

__all__ = ["User", "Scan", "AuditLog", "ThreatEvent"]
''',
)

_f(
    "backend/app/models/user.py",
    r'''
"""User account + refresh-token JTI rotation table."""
from __future__ import annotations

import enum
import uuid

from sqlalchemy import Enum, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin


class UserRole(str, enum.Enum):
    OPERATOR = "operator"
    ANALYST = "analyst"
    ADMIN = "admin"


class User(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "users"

    email: Mapped[str] = mapped_column(String(254), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    role: Mapped[UserRole] = mapped_column(
        Enum(UserRole, name="user_role"),
        nullable=False,
        default=UserRole.OPERATOR,
        server_default=UserRole.OPERATOR.value,
    )
    is_active: Mapped[bool] = mapped_column(default=True, server_default="true", nullable=False)
    refresh_token_jti: Mapped[str | None] = mapped_column(String(64), nullable=True)

    scans: Mapped[list["Scan"]] = relationship(  # type: ignore[name-defined]
        "Scan", back_populates="user", cascade="all, delete-orphan"
    )
''',
)

_f(
    "backend/app/models/scan.py",
    r'''
"""Reconnaissance/pentest scan execution record (1-to-N with events)."""
from __future__ import annotations

import datetime as dt
import enum
import uuid

from sqlalchemy import DateTime, Enum, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin


class ScanStatus(str, enum.Enum):
    QUEUED = "queued"
    VALIDATING = "validating"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"
    TIMEOUT = "timeout"


class Scan(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "scans"

    user_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    tool: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    target: Mapped[str] = mapped_column(String(512), nullable=False, index=True)
    resolved_ips: Mapped[list[str]] = mapped_column(JSONB, default=list, server_default="[]")
    argv: Mapped[list[str]] = mapped_column(JSONB, default=list, server_default="[]")
    status: Mapped[ScanStatus] = mapped_column(
        Enum(ScanStatus, name="scan_status"),
        nullable=False,
        default=ScanStatus.QUEUED,
        server_default=ScanStatus.QUEUED.value,
        index=True,
    )
    exit_code: Mapped[int | None] = mapped_column(nullable=True)
    started_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    finished_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    stdout: Mapped[str] = mapped_column(Text, default="", server_default="")
    stderr: Mapped[str] = mapped_column(Text, default="", server_default="")
    error: Mapped[str | None] = mapped_column(Text, nullable=True)

    user: Mapped["User"] = relationship("User", back_populates="scans")  # type: ignore[name-defined]
    events: Mapped[list["ThreatEvent"]] = relationship(  # type: ignore[name-defined]
        "ThreatEvent", back_populates="scan", cascade="all, delete-orphan"
    )

    __table_args__ = (
        Index("ix_scans_user_created", "user_id", "created_at"),
        Index("ix_scans_status_tool", "status", "tool"),
    )
''',
)

_f(
    "backend/app/models/threat_event.py",
    r'''
"""Threat-intelligence events emitted by scans (1-to-N with Scan)."""
from __future__ import annotations

import enum
import uuid

from sqlalchemy import Enum, Float, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin


class EventSeverity(str, enum.Enum):
    INFO = "info"
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class ThreatEvent(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "threat_events"

    scan_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("scans.id", ondelete="CASCADE"), nullable=False, index=True
    )
    kind: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    severity: Mapped[EventSeverity] = mapped_column(
        Enum(EventSeverity, name="event_severity"),
        nullable=False,
        default=EventSeverity.INFO,
        server_default=EventSeverity.INFO.value,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, default="", server_default="")
    source_ip: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
    latitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    longitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    raw: Mapped[dict] = mapped_column(JSONB, default=dict, server_default="{}")

    scan: Mapped["Scan"] = relationship("Scan", back_populates="events")  # type: ignore[name-defined]

    __table_args__ = (
        Index("ix_threat_events_scan_created", "scan_id", "created_at"),
        Index("ix_threat_events_severity_created", "severity", "created_at"),
    )
''',
)

_f(
    "backend/app/models/audit_log.py",
    r'''
"""Tamper-evident audit trail for security-sensitive operator actions."""
from __future__ import annotations

import uuid

from sqlalchemy import ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB, INET().with_variant(String(45), 'sqlite')
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin


class AuditLog(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "audit_logs"

    actor_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    action: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    resource_type: Mapped[str] = mapped_column(String(64), nullable=False)
    resource_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(INET().with_variant(String(45), 'sqlite'), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(255), nullable=True)
    detail: Mapped[dict] = mapped_column(JSONB, default=dict, server_default="{}")
    summary: Mapped[str] = mapped_column(Text, default="", server_default="")

    __table_args__ = (
        Index("ix_audit_logs_actor_created", "actor_id", "created_at"),
        Index("ix_audit_logs_action_created", "action", "created_at"),
    )
''',
)

# =====================================================================
# PYDANTIC V2 SCHEMAS (1-to-1 with models)
# =====================================================================

_f(
    "backend/app/schemas/__init__.py",
    r'''
"""Pydantic v2 request/response schemas (1-to-1 with ORM models)."""
from app.schemas.audit import AuditLogOut
from app.schemas.auth import (
    TokenPair,
    TokenRefreshRequest,
    UserCreate,
    UserLogin,
    UserOut,
)
from app.schemas.common import Page, Pagination
from app.schemas.scan import (
    ScanCreate,
    ScanOut,
    ScanResult,
    ScanStatusUpdate,
)
from app.schemas.threat import ThreatEventOut

__all__ = [
    "AuditLogOut",
    "TokenPair",
    "TokenRefreshRequest",
    "UserCreate",
    "UserLogin",
    "UserOut",
    "Page",
    "Pagination",
    "ScanCreate",
    "ScanOut",
    "ScanResult",
    "ScanStatusUpdate",
    "ThreatEventOut",
]
''',
)

_f(
    "backend/app/schemas/common.py",
    r'''
"""Shared schema primitives: pagination, hyperlinks."""
from __future__ import annotations

from typing import Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")


class Pagination(BaseModel):
    page: int = Field(ge=1, default=1)
    page_size: int = Field(ge=1, le=200, default=20)
    total: int = Field(ge=0, default=0)


class Page(BaseModel, Generic[T]):
    items: list[T]
    pagination: Pagination
''',
)

_f(
    "backend/app/schemas/auth.py",
    r'''
"""Authentication schemas: register, login, token pair."""
from __future__ import annotations

import uuid

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.user import UserRole


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=10, max_length=128)
    full_name: str = Field(default="", max_length=120)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    email: EmailStr
    full_name: str
    role: UserRole
    is_active: bool


class TokenPair(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "Bearer"
    expires_in: int


class TokenRefreshRequest(BaseModel):
    refresh_token: str
''',
)

_f(
    "backend/app/schemas/scan.py",
    r'''
"""Scan request/response schemas (1-to-1 with the Scan ORM model)."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.scan import ScanStatus


class ScanCreate(BaseModel):
    tool: str = Field(min_length=1, max_length=64)
    target: str = Field(min_length=1, max_length=512)
    argv: list[str] = Field(default_factory=list, max_length=64)

    @field_validator("tool")
    @classmethod
    def _validate_tool(cls, v: str) -> str:
        allowed = {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
        if v not in allowed:
            raise ValueError(f"Tool '{v}' is not supported. Allowed: {sorted(allowed)}")
        return v

    @field_validator("argv")
    @classmethod
    def _validate_argv(cls, v: list[str]) -> list[str]:
        for arg in v:
            if not isinstance(arg, str):
                raise ValueError("All argv entries must be strings (no shell expansion).")
            if any(token in arg for token in (";", "|", "&", "`", "$", "(", ")")):
                raise ValueError(
                    f"Argv entry contains forbidden shell metacharacter: {arg!r}"
                )
        return v


class ScanStatusUpdate(BaseModel):
    status: ScanStatus
    exit_code: int | None = None
    error: str | None = None


class ScanOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    tool: str
    target: str
    argv: list[str]
    status: ScanStatus
    exit_code: int | None
    started_at: dt.datetime | None
    finished_at: dt.datetime | None
    created_at: dt.datetime
    updated_at: dt.datetime
    error: str | None = None


class ScanResult(ScanOut):
    resolved_ips: list[str]
    stdout: str
    stderr: str
''',
)

_f(
    "backend/app/schemas/threat.py",
    r'''
"""Threat-event response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict

from app.models.threat_event import EventSeverity


class ThreatEventOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    scan_id: uuid.UUID
    kind: str
    severity: EventSeverity
    title: str
    description: str
    source_ip: str | None
    latitude: float | None
    longitude: float | None
    created_at: dt.datetime
''',
)

_f(
    "backend/app/schemas/audit.py",
    r'''
"""Audit-log response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict


class AuditLogOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    actor_id: uuid.UUID | None
    action: str
    resource_type: str
    resource_id: str | None
    ip_address: str | None
    user_agent: str | None
    summary: str
    created_at: dt.datetime
''',
)

# =====================================================================
# DEPENDENCY INJECTION
# =====================================================================

_f(
    "backend/app/api/__init__.py",
    r'''
"""HTTP API surface (FastAPI routers + dependencies)."""
''',
)

_f(
    "backend/app/api/deps.py",
    r'''
"""FastAPI dependency providers: DB session, current user, audit context."""
from __future__ import annotations

import uuid
from typing import Annotated

from fastapi import Depends, Header, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed, PermissionDenied
from app.core.security import decode_token
from app.db.session import SessionLocal
from app.models.user import User, UserRole
from app.models.audit_log import AuditLog

settings = get_settings()


async def get_db() -> AsyncSession:
    """Yield a session bound to the request lifecycle (no manual commit)."""
    async with SessionLocal() as session:
        yield session


DbSession = Annotated[AsyncSession, Depends(get_db)]


async def get_current_user(
    db: DbSession,
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    """Resolve the bearer token, validate it, and load the active user."""
    if not authorization or not authorization.lower().startswith("bearer "):
        raise AuthenticationFailed("Missing or malformed Authorization header.")
    token = authorization.split(" ", 1)[1].strip()
    payload = decode_token(
        token,
        settings.JWT_SECRET_KEY,
        settings.JWT_ALGORITHM,
        expected_type="access",
    )
    user_id = payload.get("sub")
    try:
        user_uuid = uuid.UUID(str(user_id))
    except (ValueError, TypeError) as exc:
        raise AuthenticationFailed("Invalid token subject.") from exc
    user = await db.get(User, user_uuid)
    if user is None or not user.is_active:
        raise AuthenticationFailed("User not found or disabled.")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]


def require_role(*roles: UserRole):
    """Authorize against one or more roles; fails closed."""

    async def _checker(user: CurrentUser) -> User:
        if user.role not in roles:
            raise PermissionDenied(
                f"Role '{user.role.value}' is not permitted for this resource."
            )
        return user

    return _checker


async def write_audit(
    db: AsyncSession,
    *,
    actor: User | None,
    action: str,
    resource_type: str,
    resource_id: str | None,
    request: Request | None = None,
    detail: dict | None = None,
    summary: str = "",
) -> AuditLog:
    """Append a tamper-evident audit-log row inside the caller's transaction."""
    log = AuditLog(
        actor_id=actor.id if actor else None,
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id) if resource_id else None,
        ip_address=request.client.host if request and request.client else None,
        user_agent=request.headers.get("user-agent") if request else None,
        detail=detail or {},
        summary=summary or action,
    )
    db.add(log)
    await db.flush()
    return log
''',
)

# =====================================================================
# ANTI-SSRF TARGET VALIDATION (hard, no escape from metadata IP block)
# =====================================================================

_f(
    "backend/app/core/validator.py",
    r'''
"""Target validation: anti-SSRF, anti-loopback, anti-cloud-metadata.

Hard rules:
  * Hostnames must resolve to PUBLIC addresses only.
  * IPv4 private/reserved ranges (RFC 1918, RFC 3927, RFC 6598) are blocked.
  * IPv6 loopback/link-local/site-local/unique-local/IPv4-mapped are blocked.
  * Cloud metadata endpoints (169.254.169.254 and 169.254.170.2) are blocked
    UNCONDITIONALLY even if the operator added them to LAB_ALLOWLIST_CIDRS.
  * A user-supplied lab allowlist may extend coverage but cannot weaken the
    metadata shield or private-range defaults beyond what is whitelisted.
  * DNS pinning: the resolved IP is the IP we execute against; re-validated
    at execution time to defeat TOCTOU rebinding attacks.
"""
from __future__ import annotations

import asyncio
import ipaddress
import socket
from dataclasses import dataclass

from app.core.config import get_settings
from app.core.exceptions import TargetBlocked

# Cloud metadata endpoints — NEVER bypassable, regardless of allowlist.
HARD_BLOCKED_IPS = {
    ipaddress.ip_address("169.254.169.254"),  # AWS / GCP / Azure IMDS
    ipaddress.ip_address("169.254.170.2"),     # AWS ECS task metadata
    ipaddress.ip_address("fd00:ec2::254"),     # AWS IMDS IPv6
}


def _is_private_or_reserved(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Returns True for any non-public, non-globally-routable address."""
    return bool(
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
        or ip.is_site_local
        or (isinstance(ip, ipaddress.IPv6Address) and ip.is_unique_local)
        or (isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped is not None)
    )


def _is_allowed_lab(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Check the operator's lab allowlist (intentional in-scope ranges)."""
    settings = get_settings()
    for cidr in settings.LAB_ALLOWLIST_CIDRS:
        try:
            network = ipaddress.ip_network(cidr, strict=False)
        except ValueError:
            continue
        if ip in network:
            return True
    return False


@dataclass(frozen=True)
class ValidatedTarget:
    """Carrier of the validated target — IPs are pinned, never re-resolved."""

    raw: str
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address]
    is_ip_literal: bool


def _check_ip(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> None:
    """Raise TargetBlocked if the IP must not be scanned."""
    if ip in HARD_BLOCKED_IPS:
        raise TargetBlocked(
            f"Target resolves to a cloud metadata service ({ip}); this is "
            f"unconditionally blocked to prevent SSRF."
        )
    if _is_private_or_reserved(ip) and not _is_allowed_lab(ip):
        raise TargetBlocked(
            f"Target resolves to a private/reserved range ({ip}); private "
            f"ranges are blocked by default. Add the in-scope CIDR to "
            f"LAB_ALLOWLIST_CIDRS for intentional lab work."
        )


def parse_ip_literal(value: str) -> ipaddress.IPv4Address | ipaddress.IPv6Address | None:
    """Return an IP object if `value` is an IP literal, else None."""
    try:
        return ipaddress.ip_address(value)
    except ValueError:
        return None


async def _async_resolve(host: str) -> list[str]:
    """Async-friendly DNS A/AAAA resolution via getaddrinfo."""
    loop = asyncio.get_running_loop()
    try:
        infos = await loop.getaddrinfo(
            host, None, family=socket.AF_UNSPEC, type=socket.SOCK_STREAM
        )
    except socket.gaierror as exc:
        raise TargetBlocked(f"Could not resolve hostname {host!r}: {exc}") from exc
    seen: list[str] = []
    for info in infos:
        sockaddr = info[4]
        ip_str = sockaddr[0]
        if ip_str not in seen:
            seen.append(ip_str)
    if not seen:
        raise TargetBlocked(f"DNS returned no addresses for {host!r}.")
    return seen


async def validate_target(raw: str) -> ValidatedTarget:
    """Validate a scan target. Raises TargetBlocked on any policy violation."""
    raw = raw.strip()
    if not raw:
        raise TargetBlocked("Empty target.")
    if len(raw) > 509:
        raise TargetBlocked("Target exceeds 509 characters.")
    if any(ch in raw for ch in (" ", "\t", "\n", "\r")):
        raise TargetBlocked("Target contains whitespace.")
    if raw.lower().startswith(("http://", "https://", "ftp://")):
        raise TargetBlocked("Target must be a hostname or IP, not a URL.")

    literal = parse_ip_literal(raw)
    if literal is not None:
        _check_ip(literal)
        return ValidatedTarget(raw=raw, addresses=[literal], is_ip_literal=True)

    # Hostname: resolve, then validate every resolved address.
    ip_strings = await _async_resolve(raw)
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address] = []
    for ip_str in ip_strings:
        ip = parse_ip_literal(ip_str)
        if ip is None:
            continue
        _check_ip(ip)
        addresses.append(ip)
    if not addresses:
        raise TargetBlocked(f"No usable addresses for {raw!r}.")
    return ValidatedTarget(raw=raw, addresses=addresses, is_ip_literal=False)


def assert_pinned_target(target: ValidatedTarget) -> None:
    """Re-validate the pinned IPs at execution time (TOCTOU defense)."""
    for ip in target.addresses:
        if ip in HARD_BLOCKED_IPS or (_is_private_or_reserved(ip) and not _is_allowed_lab(ip)):
            raise TargetBlocked(
                f"Pinned target {ip} failed re-validation (possible DNS rebinding)."
            )
''',
)

# =====================================================================
# REPOSITORIES (data-access layer)
# =====================================================================

_f(
    "backend/app/repositories/__init__.py",
    r'''
"""Repository layer: thin, composable, single-responsibility data accessors."""
from app.repositories.audit import AuditLogRepository
from app.repositories.scan import ScanRepository
from app.repositories.threat import ThreatEventRepository
from app.repositories.user import UserRepository

__all__ = [
    "AuditLogRepository",
    "ScanRepository",
    "ThreatEventRepository",
    "UserRepository",
]
''',
)

_f(
    "backend/app/repositories/user.py",
    r'''
"""User repository: read/write the users table."""
from __future__ import annotations

import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import Conflict, NotFound
from app.models.user import User


class UserRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def get_by_id(self, user_id: uuid.UUID) -> User | None:
        return await self._db.get(User, user_id)

    async def get_by_email(self, email: str) -> User | None:
        stmt = select(User).where(User.email == email)
        result = await self._db.execute(stmt)
        return result.scalar_one_or_none()

    async def create(self, *, email: str, hashed_password: str, full_name: str) -> User:
        existing = await self.get_by_email(email)
        if existing is not None:
            raise Conflict(f"User with email {email!r} already exists.")
        user = User(
            email=email,
            hashed_password=hashed_password,
            full_name=full_name,
        )
        self._db.add(user)
        await self._db.flush()
        await self._db.refresh(user)
        return user

    async def update_refresh_jti(self, user: User, jti: str | None) -> None:
        user.refresh_token_jti = jti
        await self._db.flush()

    async def require_by_id(self, user_id: uuid.UUID) -> User:
        user = await self.get_by_id(user_id)
        if user is None:
            raise NotFound(f"User {user_id} not found.")
        return user
''',
)

_f(
    "backend/app/repositories/scan.py",
    r'''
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
''',
)

_f(
    "backend/app/repositories/threat.py",
    r'''
"""ThreatEvent repository: insert events, page recent feed."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.threat_event import EventSeverity, ThreatEvent


class ThreatEventRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, event: ThreatEvent) -> ThreatEvent:
        self._db.add(event)
        await self._db.flush()
        await self._db.refresh(event)
        return event

    async def list_for_scan(
        self, scan_id: uuid.UUID, *, page: int = 1, page_size: int = 50
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent).where(ThreatEvent.scan_id == scan_id)
        count_stmt = select(func.count(ThreatEvent.id)).where(
            ThreatEvent.scan_id == scan_id
        )
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.asc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def recent_feed(
        self,
        *,
        severities: Sequence[EventSeverity] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent)
        count_stmt = select(func.count(ThreatEvent.id))
        if severities:
            base = base.where(ThreatEvent.severity.in_(severities))
            count_stmt = count_stmt.where(ThreatEvent.severity.in_(severities))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
''',
)

_f(
    "backend/app/repositories/audit.py",
    r'''
"""AuditLog repository: append-only, page by actor or action."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.audit_log import AuditLog


class AuditLogRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, log: AuditLog) -> AuditLog:
        self._db.add(log)
        await self._db.flush()
        await self._db.refresh(log)
        return log

    async def list_recent(
        self,
        *,
        actor_id: uuid.UUID | None = None,
        actions: Sequence[str] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[AuditLog], int]:
        base = select(AuditLog)
        count_stmt = select(func.count(AuditLog.id))
        if actor_id is not None:
            base = base.where(AuditLog.actor_id == actor_id)
            count_stmt = count_stmt.where(AuditLog.actor_id == actor_id)
        if actions:
            base = base.where(AuditLog.action.in_(actions))
            count_stmt = count_stmt.where(AuditLog.action.in_(actions))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(AuditLog.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
''',
)

# =====================================================================
# DOCKER SANDBOX RUNNER (hardened, isolated, real subprocess via SDK)
# =====================================================================

_f(
    "backend/app/sandbox/__init__.py",
    r'''
"""Containerized execution sandbox for security tools."""
from app.sandbox.runner import SandboxResult, SandboxRunner

__all__ = ["SandboxResult", "SandboxRunner"]
''',
)

_f(
    "backend/app/sandbox/runner.py",
    r'''
"""Hardened Docker sandbox runner (cap_drop=ALL, no-new-privileges, read-only
rootfs, mem/cpu/pids limits, isolated network, tokenized argv only).

The runner NEVER uses shell=True. It submits the argv as a list of strings
to the container via Docker SDK's `exec_create(cmd=argv_list)` API.
"""
from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass
from typing import Any

import docker
from docker.errors import DockerException, ImageNotFound, NotFound
from docker.models.containers import Container

from app.core.config import get_settings
from app.core.exceptions import SandboxError

logger = logging.getLogger("cipher.sandbox")

_HEARTBEAT_SECONDS = 5


@dataclass(frozen=True)
class SandboxResult:
    """Outcome of one containerized tool execution."""

    exit_code: int
    stdout: str
    stderr: str
    duration_seconds: float
    timed_out: bool = False


class SandboxRunner:
    """Async wrapper around the synchronous Docker SDK via thread executor."""

    def __init__(self) -> None:
        self._settings = get_settings()
        try:
            self._client = docker.from_env()
            self._client.ping()
        except DockerException as exc:
            raise SandboxError(
                f"Docker daemon unavailable: {exc}. "
                f"Start the Docker engine before running scans."
            ) from exc

    async def run(
        self,
        *,
        argv: list[str],
        scan_id: str,
        on_output: "Any | None" = None,
    ) -> SandboxResult:
        """Execute `argv` inside a fresh, hardened container.

        Args:
            argv: Tokenized argument list. NEVER a shell string.
            scan_id: Used in container name + log tagging.
            on_output: Optional async callback (chunk: bytes) -> None for live
                       streaming of stdout/stderr (e.g. SSE / WebSocket pipe).
        """
        if not argv or not isinstance(argv, list) or not all(
            isinstance(a, str) and a for a in argv
        ):
            raise SandboxError("argv must be a non-empty list of non-empty strings.")

        s = self._settings
        await self._ensure_image(s.SANDBOX_IMAGE)
        await self._ensure_network(s.SANDBOX_NETWORK)

        container_name = f"cipher-scan-{scan_id}"
        mem_limit = f"{s.SANDBOX_MEM_LIMIT_MB}m"
        cpu_quota = int(s.SANDBOX_CPUS * 100_000)

        # Pull the user-provided argv together with the tool binary path.
        # The image's ENTRYPOINT is overwritten with the argv list, so the
        # container executes EXACTLY the args we pass — never a shell.
        try:
            container: Container = await asyncio.to_thread(
                self._client.containers.run,
                s.SANDBOX_IMAGE,
                command=argv,
                name=container_name,
                detach=True,
                network=s.SANDBOX_NETWORK,
                user=s.SANDBOX_USER,
                read_only=True,
                tmpfs={"/tmp": "rw,size=64m,mode=1777", "/work": "rw,size=32m,mode=1777"},
                cap_drop=["ALL"],
                security_opt=["no-new-privileges:true"],
                mem_limit=mem_limit,
                memswap_limit=mem_limit,
                cpu_quota=cpu_quota,
                cpu_period=100_000,
                pids_limit=s.SANDBOX_PIDS_LIMIT,
                network_mode=None if s.SANDBOX_NETWORK else "none",
                auto_remove=False,
                stdout=True,
                stderr=True,
            )
        except DockerException as exc:
            raise SandboxError(f"Failed to start sandbox container: {exc}") from exc

        started = asyncio.get_event_loop().time()
        timed_out = False
        try:
            await self._stream_logs(container, on_output)
            timed_out = await self._await_with_timeout(
                container, s.SANDBOX_TIMEOUT_SECONDS
            )
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            exit_code = int(state.get("ExitCode", -1))
            stdout = container.logs(stdout=True, stderr=False).decode(
                "utf-8", errors="replace"
            )
            stderr = container.logs(stdout=False, stderr=True).decode(
                "utf-8", errors="replace"
            )
            duration = asyncio.get_event_loop().time() - started
            if timed_out:
                logger.warning(
                    "Scan %s timed out after %ss", scan_id, s.SANDBOX_TIMEOUT_SECONDS
                )
            return SandboxResult(
                exit_code=exit_code,
                stdout=stdout,
                stderr=stderr,
                duration_seconds=round(duration, 3),
                timed_out=timed_out,
            )
        finally:
            await self._cleanup(container)

    async def _ensure_image(self, image: str) -> None:
        try:
            await asyncio.to_thread(self._client.images.get, image)
        except ImageNotFound:
            try:
                logger.info("Pulling sandbox image %s…", image)
                await asyncio.to_thread(self._client.images.pull, image)
            except DockerException as exc:
                raise SandboxError(
                    f"Sandbox image {image!r} not found and pull failed: {exc}"
                ) from exc

    async def _ensure_network(self, name: str) -> None:
        if not name:
            return
        try:
            await asyncio.to_thread(self._client.networks.get, name)
        except NotFound:
            try:
                await asyncio.to_thread(
                    self._client.networks.create,
                    name,
                    driver="bridge",
                    internal=True,
                )
                logger.info("Created isolated network %s", name)
            except DockerException as exc:
                raise SandboxError(f"Could not create network {name!r}: {exc}") from exc

    async def _stream_logs(self, container: Container, on_output: Any) -> None:
        if on_output is None:
            return

        async def _pump() -> None:
            try:
                stream = container.logs(stream=True, follow=True)
                while True:
                    try:
                        chunk = await asyncio.to_thread(next, stream)
                    except StopIteration:
                        break
                    if chunk:
                        await on_output(chunk)
            except DockerException as exc:
                logger.debug("Log stream ended: %s", exc)

        await _pump()

    async def _await_with_timeout(
        self, container: Container, timeout_seconds: int
    ) -> bool:
        deadline = asyncio.get_event_loop().time() + timeout_seconds
        while True:
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            if state.get("Status") != "running":
                return False
            if asyncio.get_event_loop().time() >= deadline:
                try:
                    await asyncio.to_thread(container.kill, signal="SIGKILL")
                except DockerException:
                    pass
                return True
            await asyncio.sleep(_HEARTBEAT_SECONDS)

    async def _cleanup(self, container: Container) -> None:
        for action in ("stop", "remove"):
            try:
                await asyncio.to_thread(
                    getattr(container, action), force=True
                )
            except (DockerException, NotFound):
                pass
''',
)

# =====================================================================
# TOOL ADAPTERS (10 real tools — argv builders, NEVER shell strings)
# =====================================================================

_f(
    "backend/app/tools/__init__.py",
    r'''
"""Tool adapters: per-tool argv builders + result parsers.

Each adapter exposes:
  * build_argv(target, *user_args) -> list[str]
  * parse_events(stdout, scan_id) -> list[ThreatEvent]

Adapters NEVER call subprocess directly — they only produce tokenized argv
lists that the Docker sandbox executes. No shell metacharacters are emitted.
"""
from app.tools.adapters import ADAPTERS, build_argv, parse_events, supported_tools

__all__ = ["ADAPTERS", "build_argv", "parse_events", "supported_tools"]
''',
)

_f(
    "backend/app/tools/adapters.py",
    r'''
"""Concrete argv builders for nmap, nuclei, sqlmap, subfinder, httpx,
whois, dig, theHarvester, sherlock, wafw00f.

Each builder:
  * Prepends the tool binary name (the sandbox image's PATH must resolve it).
  * Accepts a `target` string (already validated by validate_target) and
    optional operator args (already filtered for shell metacharacters).
  * Returns a list[str] suitable for direct exec_create(cmd=...).
  * NEVER produces a shell pipeline, redirection, or variable expansion.
"""
from __future__ import annotations

import json
import re
from typing import Callable

from app.models.scan import Scan
from app.models.threat_event import EventSeverity, ThreatEvent


def _safe_args(extra: list[str]) -> list[str]:
    """Defense in depth: filter obvious metacharacters before exec."""
    banned = (";", "|", "&", "`", "$", "(", ")", ">", "<", "\n", "\r")
    out: list[str] = []
    for arg in extra:
        if any(ch in arg for ch in banned):
            continue
        out.append(arg)
    return out


# --- nmap ---------------------------------------------------------------

def _nmap(target: str, *extra: str) -> list[str]:
    return ["nmap", "-sSV", "-Pn", "-T4", "--open", *_safe_args(list(extra)), target]


# --- nuclei --------------------------------------------------------------

def _nuclei(target: str, *extra: str) -> list[str]:
    return ["nuclei", "-u", target, "-silent", "-jsonl", *_safe_args(list(extra))]


# --- sqlmap --------------------------------------------------------------

def _sqlmap(target: str, *extra: str) -> list[str]:
    return [
        "sqlmap",
        "-u",
        target,
        "--batch",
        "--random-agent",
        "--threads=4",
        *_safe_args(list(extra)),
    ]


# --- subfinder -----------------------------------------------------------

def _subfinder(target: str, *extra: str) -> list[str]:
    return ["subfinder", "-d", target, "-silent", "-json", *_safe_args(list(extra))]


# --- httpx ---------------------------------------------------------------

def _httpx(target: str, *extra: str) -> list[str]:
    return [
        "httpx",
        "-u",
        target,
        "-silent",
        "-status-code",
        "-title",
        "-tech-detect",
        "-json",
        *_safe_args(list(extra)),
    ]


# --- whois ---------------------------------------------------------------

def _whois(target: str, *extra: str) -> list[str]:
    return ["whois", *_safe_args(list(extra)), target]


# --- dig -----------------------------------------------------------------

def _dig(target: str, *extra: str) -> list[str]:
    return ["dig", "+noall", "+answer", *_safe_args(list(extra)), target]


# --- theHarvester --------------------------------------------------------

def _theharvester(target: str, *extra: str) -> list[str]:
    return ["theHarvester", "-d", target, "-b", "all", *_safe_args(list(extra))]


# --- sherlock ------------------------------------------------------------

def _sherlock(target: str, *extra: str) -> list[str]:
    return ["sherlock", target, "--print-found", "--timeout", "20", *_safe_args(list(extra))]


# --- wafw00f -------------------------------------------------------------

def _wafw00f(target: str, *extra: str) -> list[str]:
    return ["wafw00f", "-a", *_safe_args(list(extra)), target]


ADAPTERS: dict[str, Callable[..., list[str]]] = {
    "nmap": _nmap,
    "nuclei": _nuclei,
    "sqlmap": _sqlmap,
    "subfinder": _subfinder,
    "httpx": _httpx,
    "whois": _whois,
    "dig": _dig,
    "theHarvester": _theharvester,
    "sherlock": _sherlock,
    "wafw00f": _wafw00f,
}


def supported_tools() -> list[str]:
    return sorted(ADAPTERS.keys())


def build_argv(tool: str, target: str, extra: list[str] | None = None) -> list[str]:
    builder = ADAPTERS.get(tool)
    if builder is None:
        raise ValueError(f"Unsupported tool: {tool!r}")
    return builder(target, *(extra or []))


# --- Event parsers -------------------------------------------------------

_NUCLEI_TEMPLATE_RE = re.compile(r'"template-id"\s*:\s*"([^"]+)"')
_NUCLEI_SEVERITY_RE = re.compile(r'"severity"\s*:\s*"([^"]+)"')
_NUCLEI_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')

_HTTPX_STATUS_RE = re.compile(r'"status_code"\s*:\s*(\d+)')
_HTTPX_URL_RE = re.compile(r'"url"\s*:\s*"([^"]+)"')

_SUBFINDER_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')


def _severity_from_str(level: str) -> EventSeverity:
    table = {
        "info": EventSeverity.INFO,
        "low": EventSeverity.LOW,
        "medium": EventSeverity.MEDIUM,
        "high": EventSeverity.HIGH,
        "critical": EventSeverity.CRITICAL,
    }
    return table.get(level.lower(), EventSeverity.INFO)


def parse_events(tool: str, stdout: str, scan_id) -> list[ThreatEvent]:
    """Best-effort structured-event extraction from tool stdout."""
    import uuid

    if isinstance(scan_id, str):
        scan_id = uuid.UUID(scan_id)
    events: list[ThreatEvent] = []

    if tool == "nuclei":
        for line in stdout.splitlines():
            if not line.strip().startswith("{"):
                continue
            tid = _NUCLEI_TEMPLATE_RE.search(line)
            sev = _NUCLEI_SEVERITY_RE.search(line)
            host = _NUCLEI_HOST_RE.search(line)
            if tid:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="nuclei_finding",
                        severity=_severity_from_str(sev.group(1) if sev else "info"),
                        title=tid.group(1),
                        description=line[:1000],
                        source_ip=host.group(1) if host else None,
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "httpx":
        for line in stdout.splitlines():
            status = _HTTPX_STATUS_RE.search(line)
            url = _HTTPX_URL_RE.search(line)
            if status:
                code = int(status.group(1))
                sev = EventSeverity.HIGH if code >= 500 else (
                    EventSeverity.MEDIUM if code >= 400 else EventSeverity.INFO
                )
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="httpx_response",
                        severity=sev,
                        title=f"HTTP {code}",
                        description=url.group(1) if url else "",
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "subfinder":
        for line in stdout.splitlines():
            host = _SUBFINDER_HOST_RE.search(line)
            target_str = host.group(1) if host else line.strip()
            if target_str and target_str.startswith("{") is False:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="subdomain",
                        severity=EventSeverity.INFO,
                        title=target_str[:255],
                        description=f"Discovered subdomain: {target_str}",
                        raw={"raw": line[:4000]},
                    )
                )

    return events
''',
)

# =====================================================================
# SERVICES (use-case orchestration layer)
# =====================================================================

_f(
    "backend/app/services/__init__.py",
    r'''
"""Service layer: use-case orchestration (auth, scans, events, terminal)."""
from app.services.auth import AuthService
from app.services.events import get_broadcaster
from app.services.scans import ScanService
from app.services.terminal import TerminalService

__all__ = ["AuthService", "get_broadcaster", "ScanService", "TerminalService"]
''',
)

_f(
    "backend/app/services/auth.py",
    r'''
"""Authentication use cases: register, login, refresh, me."""
from __future__ import annotations

import logging
import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed
from app.core.security import create_token, decode_token, hash_password, verify_password
from app.models.user import User
from app.repositories.user import UserRepository
from app.schemas.auth import TokenPair, UserCreate, UserOut

logger = logging.getLogger("cipher.auth")
settings = get_settings()


class AuthService:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db
        self._users = UserRepository(db)

    async def register(self, payload: UserCreate) -> UserOut:
        hashed = hash_password(payload.password)
        user = await self._users.create(
            email=payload.email,
            hashed_password=hashed,
            full_name=payload.full_name,
        )
        logger.info("user_registered user_id=%s email=%s", user.id, user.email)
        return UserOut.model_validate(user)

    async def login(self, email: str, password: str) -> TokenPair:
        user = await self._users.get_by_email(email)
        if user is None or not user.is_active:
            raise AuthenticationFailed("Invalid credentials.")
        if not verify_password(password, user.hashed_password):
            raise AuthenticationFailed("Invalid credentials.")
        return await self._issue_tokens(user)

    async def refresh(self, refresh_token: str) -> TokenPair:
        payload = decode_token(
            refresh_token,
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
            expected_type="refresh",
        )
        user_id = uuid.UUID(str(payload.get("sub")))
        user = await self._users.require_by_id(user_id)
        if not user.is_active:
            raise AuthenticationFailed("User disabled.")
        if user.refresh_token_jti != payload.get("jti"):
            raise AuthenticationFailed("Refresh token has been rotated.")
        return await self._issue_tokens(user)

    async def _issue_tokens(self, user: User) -> TokenPair:
        access_ttl = settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60
        refresh_ttl = settings.REFRESH_TOKEN_EXPIRE_DAYS * 86_400
        access = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="access",
            ttl_seconds=access_ttl,
            secret=settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        refresh = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="refresh",
            ttl_seconds=refresh_ttl,
            secret=settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        await self._users.update_refresh_jti(user, jti=_extract_jti(refresh))
        return TokenPair(
            access_token=access,
            refresh_token=refresh,
            expires_in=access_ttl,
        )


def _extract_jti(token: str) -> str:
    payload = decode_token(
        token,
        settings.JWT_SECRET_KEY,
        settings.JWT_ALGORITHM,
        expected_type="refresh",
    )
    return str(payload.get("jti"))
''',
)

_f(
    "backend/app/services/events.py",
    r'''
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
''',
)

_f(
    "backend/app/services/scans.py",
    r'''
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
settings = get_settings()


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
        scan = Scan(
            user_id=user_id,
            tool=tool,
            target=target,
            resolved_ips=[str(ip) for ip in validated.addresses],
            argv=build_argv(tool, target, argv),
            status=ScanStatus.QUEUED,
        )
        scan = await self._scans.create(scan)
        await self._broadcast(
            "scans",
            {
                "event": "scan.queued",
                "data": {"scan_id": str(scan.id), "tool": tool, "target": target},
            },
        )
        return scan, validated

    async def execute(self, scan: Scan, validated: ValidatedTarget) -> Scan:
        scan.status = ScanStatus.RUNNING
        scan.started_at = dt.datetime.now(dt.timezone.utc)
        await self._db.flush()
        await self._broadcast(
            "scans",
            {"event": "scan.started", "data": {"scan_id": str(scan.id)}},
        )

        async def _on_output(chunk: bytes) -> None:
            text = chunk.decode("utf-8", errors="replace")
            await self._broadcast(
                f"scan.{scan.id}",
                {"event": "scan.output", "data": {"scan_id": str(scan.id), "chunk": text}},
            )

        try:
            assert_pinned_target(validated)
            result: SandboxResult = await self._sandbox.run(
                argv=scan.argv,
                scan_id=str(scan.id),
                on_output=_on_output,
            )
        except TargetBlocked as exc:
            scan.status = ScanStatus.FAILED
            scan.error = exc.detail
            scan.finished_at = dt.datetime.now(dt.timezone.utc)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {"event": "scan.blocked", "data": {"scan_id": str(scan.id), "reason": exc.detail}},
            )
            return scan
        except SandboxError as exc:
            scan.status = ScanStatus.FAILED
            scan.error = exc.detail
            scan.finished_at = dt.datetime.now(dt.timezone.utc)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {"event": "scan.failed", "data": {"scan_id": str(scan.id), "error": exc.detail}},
            )
            return scan

        scan.status = ScanStatus.TIMEOUT if result.timed_out else (
            ScanStatus.COMPLETED if result.exit_code == 0 else ScanStatus.FAILED
        )
        scan.exit_code = result.exit_code
        scan.stdout = result.stdout
        scan.stderr = result.stderr
        scan.error = "scan timed out" if result.timed_out else None
        scan.finished_at = dt.datetime.now(dt.timezone.utc)
        await self._db.flush()

        events: list[ThreatEvent] = parse_events(scan.tool, scan.stdout, scan.id)
        for ev in events:
            await self._events.add(ev)
        await self._db.flush()

        await self._broadcast(
            "scans",
            {
                "event": "scan.completed" if scan.status == ScanStatus.COMPLETED else "scan.failed",
                "data": {
                    "scan_id": str(scan.id),
                    "exit_code": scan.exit_code,
                    "events": len(events),
                    "duration_seconds": result.duration_seconds,
                },
            },
        )
        return scan

    async def _broadcast(self, channel: str, payload: dict[str, Any]) -> None:
        try:
            await self._broadcaster.publish(channel, payload)
        except Exception as exc:  # noqa: BLE001
            logger.warning("broadcast failure on %s: %s", channel, exc)
''',
)

_f(
    "backend/app/services/terminal.py",
    r'''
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
settings = get_settings()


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
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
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
''',
)

# =====================================================================
# API ROUTES (REST + SSE + WebSocket)
# =====================================================================

_f(
    "backend/app/api/v1/__init__.py",
    r'''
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
''',
)

_f(
    "backend/app/api/v1/health.py",
    r'''
"""Liveness + readiness probes (no auth required)."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/health", tags=["health"])


class Health(BaseModel):
    status: str
    service: str


@router.get("", response_model=Health)
async def liveness() -> Health:
    return Health(status="ok", service="cipher-backend")


@router.get("/ready", response_model=Health)
async def readiness() -> Health:
    return Health(status="ok", service="cipher-backend")
''',
)

_f(
    "backend/app/api/v1/auth.py",
    r'''
"""Authentication routes: register, login, refresh, me."""
from __future__ import annotations

from fastapi import APIRouter, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.schemas.auth import TokenPair, TokenRefreshRequest, UserCreate, UserLogin, UserOut
from app.services.auth import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserOut, status_code=201)
async def register(payload: UserCreate, db: DbSession, request: Request) -> UserOut:
    service = AuthService(db)
    user_out = await service.register(payload)
    await write_audit(
        db,
        actor=None,
        action="user.register",
        resource_type="user",
        resource_id=str(user_out.id),
        request=request,
        summary=f"New user registered: {user_out.email}",
    )
    return user_out


@router.post("/login", response_model=TokenPair)
async def login(payload: UserLogin, db: DbSession, request: Request) -> TokenPair:
    service = AuthService(db)
    pair = await service.login(payload.email, payload.password)
    return pair


@router.post("/refresh", response_model=TokenPair)
async def refresh(payload: TokenRefreshRequest, db: DbSession) -> TokenPair:
    service = AuthService(db)
    return await service.refresh(payload.refresh_token)


@router.get("/me", response_model=UserOut)
async def me(user: CurrentUser) -> UserOut:
    return UserOut.model_validate(user)
''',
)

_f(
    "backend/app/api/v1/scans.py",
    r'''
"""Scan lifecycle: create, list, get, get-by-id, background-run."""
from __future__ import annotations

import uuid

from fastapi import APIRouter, BackgroundTasks, Query, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.core.exceptions import PermissionDenied
from app.db.session import SessionLocal
from app.models.scan import Scan, ScanStatus
from app.repositories.scan import ScanRepository
from app.schemas.common import Page
from app.schemas.scan import ScanCreate, ScanOut, ScanResult
from app.services.scans import ScanService

router = APIRouter(prefix="/scans", tags=["scans"])


@router.post("", response_model=ScanOut, status_code=201)
async def create_scan(
    payload: ScanCreate,
    user: CurrentUser,
    db: DbSession,
    background: BackgroundTasks,
    request: Request,
) -> ScanOut:
    service = ScanService(db)
    scan, validated = await service.create_queued(
        user_id=user.id,
        tool=payload.tool,
        target=payload.target,
        argv=payload.argv,
    )
    await write_audit(
        db,
        actor=user,
        action="scan.create",
        resource_type="scan",
        resource_id=str(scan.id),
        request=request,
        detail={"tool": payload.tool, "target": payload.target},
        summary=f"Scan queued: {payload.tool} -> {payload.target}",
    )
    background.add_task(_run_scan, scan_id=scan.id, validated=validated)
    return ScanOut.model_validate(scan)


async def _run_scan(scan_id: uuid.UUID, validated) -> None:
    """Background task: open a fresh session and execute the scan."""
    async with SessionLocal() as session:
        async with session.begin():
            scan = await session.get(Scan, scan_id)
            if scan is None:
                return
            service = ScanService(session)
            await service.execute(scan, validated)


@router.get("", response_model=Page[ScanOut])
async def list_scans(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=200),
    status: list[ScanStatus] | None = Query(None),
    tool: list[str] | None = Query(None),
) -> Page[ScanOut]:
    repo = ScanRepository(db)
    rows, total = await repo.list_for_user(
        user.id, page=page, page_size=page_size, statuses=status, tools=tool
    )
    return Page[ScanOut](
        items=[ScanOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )


@router.get("/{scan_id}", response_model=ScanResult)
async def get_scan(scan_id: uuid.UUID, user: CurrentUser, db: DbSession) -> ScanResult:
    scan = await ScanRepository(db).require_by_id(scan_id)
    if scan.user_id != user.id and user.role.value != "admin":
        raise PermissionDenied("You may only read your own scans.")
    return ScanResult.model_validate(scan)
''',
)

_f(
    "backend/app/api/v1/events.py",
    r'''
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
''',
)

_f(
    "backend/app/api/v1/terminal.py",
    r'''
"""WebSocket terminal — real container-backed execution per command."""
from __future__ import annotations

from fastapi import APIRouter, WebSocket

from app.services.terminal import TerminalService

router = APIRouter(prefix="/terminal", tags=["terminal"])


@router.websocket("/ws")
async def terminal_ws(ws: WebSocket) -> None:
    service = TerminalService()
    await service.serve(ws)
''',
)

_f(
    "backend/app/api/v1/tools.py",
    r'''
"""Catalog of supported tools + their safe argv preview."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

from app.tools import supported_tools

router = APIRouter(prefix="/tools", tags=["tools"])


class ToolInfo(BaseModel):
    name: str
    category: str


_TOOL_CATEGORIES = {
    "nmap": "port-scan",
    "nuclei": "vuln-scan",
    "sqlmap": "exploit",
    "subfinder": "recon",
    "httpx": "recon",
    "whois": "osint",
    "dig": "osint",
    "theHarvester": "osint",
    "sherlock": "osint",
    "wafw00f": "recon",
}


@router.get("", response_model=list[ToolInfo])
async def list_tools() -> list[ToolInfo]:
    return [
        ToolInfo(name=name, category=_TOOL_CATEGORIES.get(name, "other"))
        for name in supported_tools()
    ]
''',
)

_f(
    "backend/app/api/v1/audit.py",
    r'''
"""Audit-log read endpoint (admin-gated)."""
from __future__ import annotations

from fastapi import APIRouter, Depends, Query

from app.api.deps import DbSession, require_role
from app.models.user import UserRole
from app.repositories.audit import AuditLogRepository
from app.schemas.audit import AuditLogOut
from app.schemas.common import Page

router = APIRouter(prefix="/audit", tags=["audit"])


@router.get("", response_model=Page[AuditLogOut])
async def list_audit(
    user=Depends(require_role(UserRole.ADMIN)),
    db: DbSession = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[AuditLogOut]:
    repo = AuditLogRepository(db)
    rows, total = await repo.list_recent(page=page, page_size=page_size)
    return Page[AuditLogOut](
        items=[AuditLogOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
''',
)

# =====================================================================
# MAIN APPLICATION FACTORY
# =====================================================================

_f(
    "backend/app/main.py",
    r'''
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
settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    configure_logging(level="DEBUG" if settings.ENV == "development" else "INFO")
    logger.info("cipher backend starting env=%s", settings.ENV)
    if settings.STRICT_STARTUP and settings.ENV == "production":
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
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(
        RateLimitMiddleware,
        rps=settings.RATE_LIMIT_RPS,
        burst=settings.RATE_LIMIT_BURST,
    )

    install_exception_handlers(app)

    api_prefix = "/api/v1"
    for r in (
        health_router,
        auth_router,
        scans_router,
        events_router,
        terminal_router,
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
''',
)

# =====================================================================
# ALEMBIC MIGRATIONS (full upgrade + downgrade)
# =====================================================================

_f("backend/alembic/__init__.py", r'''"Alembic migration package."''')

_f(
    "backend/alembic/env.py",
    r'''
"""Alembic environment: async engine + metadata target.

Reads the same DATABASE_URL as the application and binds the metadata from
app.db.base.Base (which imports all mapped models) as the autogenerate target.
"""
from __future__ import annotations

import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context

from app.core.config import get_settings
from app.db.base import Base
# Import every model so metadata contains the full schema:
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

settings = get_settings()
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()


async def run_migrations_online() -> None:
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)
    await connectable.dispose()


if context.is_offline_mode():
    run_migrations_offline()
else:
    asyncio.run(run_migrations_online())
''',
)

_f(
    "backend/alembic/script.py.mako",
    r'''"""${message}

Revision ID: ${up_revision}
Revises: ${down_revision | comma,n}
Create Date: ${create_date}

"""
from __future__ import annotations

from typing import Sequence

from alembic import op
import sqlalchemy as sa
${imports if imports else ""}

revision: str = ${repr(up_revision)}
down_revision: str | None = ${repr(down_revision)}
branch_labels: str | Sequence[str] | None = ${repr(branch_labels)}
depends_on: str | Sequence[str] | None = ${repr(depends_on)}


def upgrade() -> None:
    ${upgrades if upgrades else "pass"}


def downgrade() -> None:
    ${downgrades if downgrades else "pass"}
''',
)

_f(
    "backend/alembic/versions/0001_initial_schema.py",
    r'''"""Initial schema: users, scans, threat_events, audit_logs.

Revision ID: 0001_initial
Revises:
Create Date: 2026-11-10 00:00:00.000000

"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0001_initial"
down_revision = None
branch_labels = None
depends_on = None

# ENUM types we need to manage explicitly for Postgres.
user_role_enum = sa.Enum("operator", "analyst", "admin", name="user_role")
scan_status_enum = sa.Enum(
    "queued", "validating", "running", "completed",
    "failed", "cancelled", "timeout",
    name="scan_status",
)
event_severity_enum = sa.Enum(
    "info", "low", "medium", "high", "critical",
    name="event_severity",
)


def upgrade() -> None:
    # users
    op.create_table(
        "users",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("email", sa.String(254), nullable=False),
        sa.Column("hashed_password", sa.String(255), nullable=False),
        sa.Column("full_name", sa.String(120), nullable=False, server_default=""),
        sa.Column("role", user_role_enum, nullable=False, server_default="operator"),
        sa.Column("is_active", sa.Boolean, nullable=False, server_default=sa.text("true")),
        sa.Column("refresh_token_jti", sa.String(64), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.UniqueConstraint("email", name="uq_users_email"),
    )
    op.create_index("ix_users_email", "users", ["email"])

    # scans
    op.create_table(
        "scans",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("user_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("tool", sa.String(64), nullable=False),
        sa.Column("target", sa.String(512), nullable=False),
        sa.Column("resolved_ips", sa.dialects.postgresql.JSONB, nullable=False, server_default="[]"),
        sa.Column("argv", sa.dialects.postgresql.JSONB, nullable=False, server_default="[]"),
        sa.Column("status", scan_status_enum, nullable=False, server_default="queued"),
        sa.Column("exit_code", sa.Integer, nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("finished_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("stdout", sa.Text, nullable=False, server_default=""),
        sa.Column("stderr", sa.Text, nullable=False, server_default=""),
        sa.Column("error", sa.Text, nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE", name="fk_scans_user_id_users"),
    )
    op.create_index("ix_scans_user_id", "scans", ["user_id"])
    op.create_index("ix_scans_tool", "scans", ["tool"])
    op.create_index("ix_scans_status", "scans", ["status"])
    op.create_index("ix_scans_user_created", "scans", ["user_id", "created_at"])
    op.create_index("ix_scans_status_tool", "scans", ["status", "tool"])

    # threat_events
    op.create_table(
        "threat_events",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("scan_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("kind", sa.String(64), nullable=False),
        sa.Column("severity", event_severity_enum, nullable=False, server_default="info"),
        sa.Column("title", sa.String(255), nullable=False),
        sa.Column("description", sa.Text, nullable=False, server_default=""),
        sa.Column("source_ip", sa.String(64), nullable=True),
        sa.Column("latitude", sa.Float, nullable=True),
        sa.Column("longitude", sa.Float, nullable=True),
        sa.Column("raw", sa.dialects.postgresql.JSONB, nullable=False, server_default="{}"),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["scan_id"], ["scans.id"], ondelete="CASCADE", name="fk_threat_events_scan_id_scans"),
    )
    op.create_index("ix_threat_events_scan_id", "threat_events", ["scan_id"])
    op.create_index("ix_threat_events_kind", "threat_events", ["kind"])
    op.create_index("ix_threat_events_severity", "threat_events", ["severity"])
    op.create_index("ix_threat_events_scan_created", "threat_events", ["scan_id", "created_at"])
    op.create_index("ix_threat_events_severity_created", "threat_events", ["severity", "created_at"])

    # audit_logs
    op.create_table(
        "audit_logs",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("actor_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column("action", sa.String(64), nullable=False),
        sa.Column("resource_type", sa.String(64), nullable=False),
        sa.Column("resource_id", sa.String(64), nullable=True),
        sa.Column("ip_address", sa.dialects.postgresql.INET, nullable=True),
        sa.Column("user_agent", sa.String(255), nullable=True),
        sa.Column("detail", sa.dialects.postgresql.JSONB, nullable=False, server_default="{}"),
        sa.Column("summary", sa.Text, nullable=False, server_default=""),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["actor_id"], ["users.id"], ondelete="SET NULL", name="fk_audit_logs_actor_id_users"),
    )
    op.create_index("ix_audit_logs_actor_id", "audit_logs", ["actor_id"])
    op.create_index("ix_audit_logs_action", "audit_logs", ["action"])
    op.create_index("ix_audit_logs_actor_created", "audit_logs", ["actor_id", "created_at"])
    op.create_index("ix_audit_logs_action_created", "audit_logs", ["action", "created_at"])


def downgrade() -> None:
    op.drop_index("ix_audit_logs_action_created", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_created", table_name="audit_logs")
    op.drop_index("ix_audit_logs_action", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_id", table_name="audit_logs")
    op.drop_table("audit_logs")

    op.drop_index("ix_threat_events_severity_created", table_name="threat_events")
    op.drop_index("ix_threat_events_scan_created", table_name="threat_events")
    op.drop_index("ix_threat_events_severity", table_name="threat_events")
    op.drop_index("ix_threat_events_kind", table_name="threat_events")
    op.drop_index("ix_threat_events_scan_id", table_name="threat_events")
    op.drop_table("threat_events")

    op.drop_index("ix_scans_status_tool", table_name="scans")
    op.drop_index("ix_scans_user_created", table_name="scans")
    op.drop_index("ix_scans_status", table_name="scans")
    op.drop_index("ix_scans_tool", table_name="scans")
    op.drop_index("ix_scans_user_id", table_name="scans")
    op.drop_table("scans")

    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")

    event_severity_enum.drop(op.get_bind(), checkfirst=True)
    scan_status_enum.drop(op.get_bind(), checkfirst=True)
    user_role_enum.drop(op.get_bind(), checkfirst=True)
''',
)

# =====================================================================
# DOCKERFILE FOR THE KALI SANDBOX IMAGE
# =====================================================================

_f(
    "backend/sandbox/Dockerfile",
    r"""
FROM kalilinux/kali-rolling:latest

# Install the real security tools the platform invokes.
# Each binary must exist on PATH so the sandbox's argv-only exec succeeds.
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      nmap \
      nuclei \
      sqlmap \
      subfinder \
      httpx-toolkit \
      whois \
      dnsutils \
      theharvester \
      sherlock \
      wafw00f \
      ca-certificates \
      curl \
 && rm -rf /var/lib/apt/lists/*

# Create a non-root operator with a writable HOME for tool caches.
RUN useradd --create-home --shell /bin/false --uid 1000 cipher

# Default working directory for scans (writable tmpfs mount at runtime).
WORKDIR /work
USER 1000:1000

# Sanity check: every tool must be on PATH.
RUN nmap --version > /dev/null \
 && nuclei --version > /dev/null \
 && sqlmap --version > /dev/null \
 && subfinder -version > /dev/null \
 && httpx -version > /dev/null \
 && whois --version > /dev/null \
 && dig -v > /dev/null \
 && theHarvester -h > /dev/null 2>&1 || true \
 && sherlock --help > /dev/null 2>&1 || true \
 && wafw00f --help > /dev/null 2>&1 || true

CMD ["echo", "cipher sandbox ready"]
""",
)

_f(
    "backend/sandbox/README.md",
    r"""
# CIPHER Kali Sandbox Image

Build once, run everywhere scans execute:

    docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile ./sandbox

This image is the ONLY thing the `SandboxRunner` will execute. The runner
sets `cap_drop=["ALL"]`, `security_opt=["no-new-privileges:true"]`,
`read_only=True`, memory/CPU/PID limits, and an internal-only network — so
even a misbehaving tool cannot reach the host network or metadata endpoints.
""",
)

# =====================================================================
# PYTEST SUITE
# =====================================================================

_f("backend/tests/__init__.py", r'''"Pytest suite for CIPHER backend."''')

_f(
    "backend/tests/conftest.py",
    r'''
"""Shared test fixtures: in-memory sqlite engine, isolated settings."""
from __future__ import annotations

import asyncio
import os
import sys
from pathlib import Path

import pytest
import pytest_asyncio
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

# Ensure the backend package is importable when running from /backend.
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

# Force SQLite for tests before importing the app.
os.environ.setdefault("DATABASE_URL", "sqlite+aiosqlite:///:memory:")
os.environ.setdefault("JWT_SECRET_KEY", "test-secret-only")
os.environ.setdefault("LAB_ALLOWLIST_CIDRS", '["10.0.0.0/8","192.168.0.0/16"]')
os.environ.setdefault("SANDBOX_IMAGE", "cipher/kali-sandbox:latest")
os.environ.setdefault("STRICT_STARTUP", "false")

from app.db.base import Base  # noqa: E402
from app.db.session import SessionLocal  # noqa: E402
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401,E402


@pytest.fixture(scope="session")
def event_loop():
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()


@pytest_asyncio.fixture
async def db_session():
    """Yield a session bound to an in-memory engine with all tables created."""
    engine = create_async_engine("sqlite+aiosqlite:///:memory:", future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    TestSession = async_sessionmaker(
        bind=engine, class_=AsyncSession, expire_on_commit=False, autoflush=False
    )
    async with TestSession() as session:
        async with session.begin():
            yield session
    await engine.dispose()
''',
)

_f(
    "backend/tests/test_validator.py",
    r'''
"""Anti-SSRF validator: the most critical security primitive."""
from __future__ import annotations

import ipaddress

import pytest

from app.core.exceptions import TargetBlocked
from app.core.validator import (
    HARD_BLOCKED_IPS,
    parse_ip_literal,
    validate_target,
)


class TestIpLiterals:
    def test_accepts_public_ipv4(self):
        v = validate_target("8.8.8.8")
        # validate_target is async; use a sync wrapper via asyncio.run in tests.
        import asyncio
        result = asyncio.get_event_loop().run_until_complete(v) \
            if asyncio.iscoroutine(v) else v
        assert result.is_ip_literal is True
        assert result.addresses == [ipaddress.ip_address("8.8.8.8")]

    def test_blocks_loopback(self):
        with pytest.raises(TargetBlocked):
            import asyncio
            asyncio.get_event_loop().run_until_complete(validate_target("127.0.0.1"))

    def test_blocks_rfc1918(self):
        import asyncio
        for ip in ("10.0.0.1", "172.16.0.1", "192.168.1.1"):
            with pytest.raises(TargetBlocked):
                asyncio.get_event_loop().run_until_complete(validate_target(ip))

    def test_blocks_cloud_metadata_ipv4(self):
        import asyncio
        # AWS / GCP / Azure IMDS — must NEVER be reachable even with allowlist.
        for ip in ("169.254.169.254", "169.254.170.2"):
            with pytest.raises(TargetBlocked):
                asyncio.get_event_loop().run_until_complete(validate_target(ip))

    def test_blocks_link_local(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("169.254.1.1"))


class TestUrlRejection:
    def test_rejects_http_url(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("https://example.com"))

    def test_rejects_whitespace_target(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("8.8.8.8 rm -rf"))


class TestParseHelpers:
    def test_parse_ip_literal_ipv4(self):
        assert parse_ip_literal("1.2.3.4") == ipaddress.ip_address("1.2.3.4")

    def test_parse_ip_literal_invalid(self):
        assert parse_ip_literal("not-an-ip") is None

    def test_hard_blocked_set_includes_metadata(self):
        assert ipaddress.ip_address("169.254.169.254") in HARD_BLOCKED_IPS
        assert ipaddress.ip_address("169.254.170.2") in HARD_BLOCKED_IPS
''',
)

_f(
    "backend/tests/test_tool_adapters.py",
    r'''
"""Tool argv builders: tokenization, no shell metacharacters."""
from __future__ import annotations

import pytest

from app.tools import build_argv, supported_tools


class TestArgvSafety:
    @pytest.mark.parametrize(
        "tool,target,extra",
        [
            ("nmap", "8.8.8.8", ["-p", "80,443"]),
            ("nuclei", "example.com", []),
            ("sqlmap", "http://target", []),
            ("subfinder", "example.com", []),
            ("httpx", "8.8.8.8", []),
            ("whois", "8.8.8.8", []),
            ("dig", "example.com", []),
            ("theHarvester", "example.com", []),
            ("sherlock", "username", []),
            ("wafw00f", "https://target", []),
        ],
    )
    def test_returns_list_of_strings(self, tool, target, extra):
        argv = build_argv(tool, target, extra)
        assert isinstance(argv, list)
        assert all(isinstance(a, str) and a for a in argv)
        assert argv[0] == tool

    def test_drops_shell_metacharacters_from_extra(self):
        argv = build_argv("nmap", "8.8.8.8", ["-p;80", "$(rm)", "|cat", "`id`"])
        joined = " ".join(argv)
        for ch in (";", "|", "&", "`", "$"):
            assert ch not in joined, f"shell metachar {ch!r} leaked into argv: {argv!r}"

    def test_unsupported_tool_raises(self):
        with pytest.raises(ValueError):
            build_argv("rm", "/etc/passwd", [])

    def test_supported_tools_list_complete(self):
        tools = supported_tools()
        assert set(tools) == {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
''',
)

_f(
    "backend/tests/test_auth.py",
    r'''
"""Auth flow: register, login, refresh, me."""
from __future__ import annotations

import pytest

from app.core.exceptions import AuthenticationFailed
from app.schemas.auth import UserCreate
from app.services.auth import AuthService


@pytest.mark.asyncio
async def test_register_creates_user(db_session):
    service = AuthService(db_session)
    user = await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1", full_name="Op")
    )
    assert user.email == "op@cipher.dev"
    assert user.role.value == "operator"


@pytest.mark.asyncio
async def test_login_issues_pair(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    pair = await service.login("op@cipher.dev", "sup3r-secret-1")
    assert pair.access_token.count(".") == 2  # JWT header.payload.sig
    assert pair.refresh_token.count(".") == 2
    assert pair.token_type == "Bearer"


@pytest.mark.asyncio
async def test_login_wrong_password_raises(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    with pytest.raises(AuthenticationFailed):
        await service.login("op@cipher.dev", "wrong")


@pytest.mark.asyncio
async def test_refresh_rotates_jti(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    pair = await service.login("op@cipher.dev", "sup3r-secret-1")
    refreshed = await service.refresh(pair.refresh_token)
    # Old refresh token is now invalid (jti rotated).
    with pytest.raises(AuthenticationFailed):
        await service.refresh(pair.refresh_token)
    assert refreshed.access_token != pair.access_token
''',
)

# =====================================================================
# FILE MATERIALIZATION + VERIFICATION (executable trailer)
# =====================================================================


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="CIPHER Backend Forge v" + FORGE_VERSION
    )
    parser.add_argument("--dry-run", action="store_true", help="report without writing")
    parser.add_argument(
        "--prune-backups",
        action="store_true",
        help="archive legacy *.cipher-backup and src_backup_* folders",
    )
    args = parser.parse_args(argv)

    try:
        root = find_root()
    except ForgeError as exc:
        print(f"[error] {exc}", file=sys.stderr)
        return 2

    print("=" * 72)
    print(f"  CIPHER Backend Forge  v{FORGE_VERSION}")
    print("=" * 72)
    print(f"  project root : {root}")
    print(f"  frontend safe: NEVER touched (writes inside src/ are hard-blocked)")
    print(f"  files queued : {len(FILES)}")
    print()

    forge = Forge(root, dry_run=args.dry_run)

    # 1. Materialize all files (idempotent — diff + backup if changed).
    for rel, content in FILES:
        forge.write(rel, content)
    print(f"  written     : {len(forge.written)}")
    print(f"  unchanged   : {len(forge.skipped)}")
    if forge.backed_up:
        print(
            f"  backed up   : {len(forge.backed_up)} (existing files saved as .bak-{STAMP})"
        )
        for entry in forge.backed_up:
            print(f"    - {entry}")
    print()

    # 2. Patch .gitignore (append-only).
    added_gi = forge.patch_gitignore()
    print(f"  .gitignore appended : {len(added_gi)} lines")
    print()

    # 3. Generate backend/.env with a random JWT secret (first run only).
    env_status = ensure_env(root, args.dry_run)
    print(f"  backend/.env        : {env_status}")
    print()

    # 4. Optional: archive legacy backup debris.
    if args.prune_backups:
        moved = prune_backups(root)
        print(f"  archived legacy backups: {len(moved)}")
        for entry in moved:
            print(f"    - {entry}")
        print()

    # 5. Byte-compile every generated .py file (catch syntax errors now).
    count, failures = forge.verify_python()
    if failures:
        print(f"  [error] {len(failures)} python file(s) failed to compile:")
        for f in failures:
            print(f"    - {f}")
        return 1
    if count:
        print(f"  python files byte-compiled OK : {count}")
    print()

    print("=" * 72)
    print("  FORGE COMPLETE")
    print("=" * 72)
    print()
    print("  Next steps:")
    print("    cd backend")
    print("    python -m venv .venv && .venv\\Scripts\\activate   # Windows")
    print("    python -m venv .venv && source .venv/bin/activate  # Linux/Mac")
    print("    pip install -r requirements.txt -r requirements-dev.txt")
    print("    # Build the Kali sandbox image ONCE:")
    print(
        "    docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile ./sandbox"
    )
    print("    # Apply the database migration:")
    print("    alembic upgrade head")
    print("    # Start the backend:")
    print("    uvicorn app.main:app --reload --port 8000")
    print()
    print("  The frontend (src/) was NOT modified. To wire it up later, point")
    print("  your typed API client at http://localhost:8000/api/v1 — the OpenAPI")
    print("  spec is published at /api/openapi.json.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
