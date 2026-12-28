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

_is_sqlite = _settings.DATABASE_URL.startswith("sqlite")
_engine_kwargs: dict[str, object] = {
    "echo": _settings.DB_ECHO,
    "pool_pre_ping": True,
    "future": True,
}
if not _is_sqlite:
    _engine_kwargs.update(
        {
            "pool_size": _settings.DB_POOL_SIZE,
            "max_overflow": _settings.DB_MAX_OVERFLOW,
            "pool_timeout": _settings.DB_POOL_TIMEOUT,
            "pool_recycle": _settings.DB_POOL_RECYCLE,
        }
    )

engine: AsyncEngine = create_async_engine(
    _settings.DATABASE_URL,
    **_engine_kwargs,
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
