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
