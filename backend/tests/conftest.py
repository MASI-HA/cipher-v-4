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
