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
