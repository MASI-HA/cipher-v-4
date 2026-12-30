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
    await db.commit()
    return user_out


@router.post("/login", response_model=TokenPair)
async def login(payload: UserLogin, db: DbSession, request: Request) -> TokenPair:
    service = AuthService(db)
    pair = await service.login(payload.email, payload.password)
    await db.commit()
    return pair


@router.post("/refresh", response_model=TokenPair)
async def refresh(payload: TokenRefreshRequest, db: DbSession) -> TokenPair:
    service = AuthService(db)
    pair = await service.refresh(payload.refresh_token)
    await db.commit()
    return pair


@router.get("/me", response_model=UserOut)
async def me(user: CurrentUser) -> UserOut:
    return UserOut.model_validate(user)
