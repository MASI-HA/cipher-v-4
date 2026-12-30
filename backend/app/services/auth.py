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


def get_runtime_settings():
    return get_settings()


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
        await self._db.commit()
        await self._db.refresh(user)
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
            get_runtime_settings().JWT_SECRET_KEY,
            get_runtime_settings().JWT_ALGORITHM,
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
        access_ttl = get_runtime_settings().ACCESS_TOKEN_EXPIRE_MINUTES * 60
        refresh_ttl = get_runtime_settings().REFRESH_TOKEN_EXPIRE_DAYS * 86_400
        access = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="access",
            ttl_seconds=access_ttl,
            secret=get_runtime_settings().JWT_SECRET_KEY,
            algorithm=get_runtime_settings().JWT_ALGORITHM,
        )
        refresh = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="refresh",
            ttl_seconds=refresh_ttl,
            secret=get_runtime_settings().JWT_SECRET_KEY,
            algorithm=get_runtime_settings().JWT_ALGORITHM,
        )
        await self._users.update_refresh_jti(user, jti=_extract_jti(refresh))
        await self._db.commit()
        return TokenPair(
            access_token=access,
            refresh_token=refresh,
            expires_in=access_ttl,
        )


def _extract_jti(token: str) -> str:
    payload = decode_token(
        token,
        get_runtime_settings().JWT_SECRET_KEY,
        get_runtime_settings().JWT_ALGORITHM,
        expected_type="refresh",
    )
    return str(payload.get("jti"))
