"""Password hashing + JWT token helpers."""
from __future__ import annotations

import uuid
from datetime import datetime, timedelta, timezone
from typing import Any

import bcrypt
import jwt

from app.core.exceptions import AuthenticationFailed


def hash_password(plain: str) -> str:
    if not plain:
        raise ValueError("Password must not be empty.")
    raw = plain.encode("utf-8")
    if len(raw) > 72:
        raise ValueError("Password must not exceed 72 bytes.")
    return bcrypt.hashpw(raw, bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    if not plain or not hashed:
        return False
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except ValueError:
        return False


def create_token(
    *,
    subject: str,
    role: str,
    token_type: str,
    ttl_seconds: int,
    secret: str,
    algorithm: str,
) -> str:
    """Issue a signed JWT. token_type is 'access' or 'refresh'."""
    now = datetime.now(timezone.utc)
    jti = str(uuid.uuid4())
    payload: dict[str, Any] = {
        "sub": subject,
        "role": role,
        "type": token_type,
        "jti": jti,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(seconds=ttl_seconds)).timestamp()),
    }
    return jwt.encode(payload, secret, algorithm=algorithm)


def decode_token(
    token: str,
    secret: str,
    algorithm: str,
    *,
    expected_type: str | None = None,
) -> dict[str, Any]:
    """Validate and decode a JWT. Raises AuthenticationFailed on any failure."""
    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=[algorithm],
            options={"require": ["sub", "exp", "type", "jti"]},
        )
    except jwt.ExpiredSignatureError as exc:
        raise AuthenticationFailed("Token has expired.") from exc
    except jwt.InvalidTokenError as exc:
        raise AuthenticationFailed("Invalid token.") from exc

    if expected_type is not None and payload.get("type") != expected_type:
        raise AuthenticationFailed(
            f"Expected token type '{expected_type}', got '{payload.get('type')}'."
        )
    return payload
