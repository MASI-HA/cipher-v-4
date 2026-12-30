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


def get_runtime_settings():
    return get_settings()


async def get_db() -> AsyncSession:
    """Yield a session; commit on success, rollback on error."""
    async with SessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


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
        get_runtime_settings().JWT_SECRET_KEY,
        get_runtime_settings().JWT_ALGORITHM,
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
