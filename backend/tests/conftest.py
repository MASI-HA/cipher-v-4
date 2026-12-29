"""Shared test fixtures: in-memory sqlite engine, isolated settings."""

from __future__ import annotations

import os
import sys
from pathlib import Path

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
os.environ.setdefault(
    "JWT_SECRET_KEY",
    "test-cipher-v4-secret-key-must-be-at-least-32-bytes-long!",
)
os.environ.setdefault("LAB_ALLOWLIST_CIDRS", "[]")
os.environ.setdefault("SANDBOX_IMAGE", "cipher/kali-sandbox:latest")
os.environ.setdefault("STRICT_STARTUP", "false")

from app.db.base import Base
from app.db.session import SessionLocal  # noqa: F401
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401


@pytest_asyncio.fixture
async def db_session():
    """Yield a session bound to an in-memory engine with all tables created."""
    engine = create_async_engine("sqlite+aiosqlite:///:memory:", future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    test_session_factory = async_sessionmaker(
        bind=engine,
        class_=AsyncSession,
        expire_on_commit=False,
        autoflush=False,
    )
    async with test_session_factory() as session, session.begin():
        yield session
    await engine.dispose()
