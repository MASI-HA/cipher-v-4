"""Password hashing and JWT issuing/verification (stateless auth primitives)."""
from __future__ import annotations

import datetime as dt
import uuid
from typing import Any

import jwt
from passlib.context import CryptContext

from app.core.exceptions import AuthenticationFailed

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
_MIN_SECRET_LEN = 32


def _validate_secret(secret: str) -> None:
    if not isinstance(secret, str) or len(secret.encode("utf-8")) < _MIN_SECRET_LEN:
        raise AuthenticationFailed("JWT signing secret is missing or too weak.")


def hash_password(plain: str) -> str:
    if not plain:
        raise ValueError("Password must not be empty.")
    return pwd_context.hash(plain)


def verify_password(plain: str, hashed: str) -> bool:
    if not plain or not hashed:
        return False
    try:
        return pwd_context.verify(plain, hashed)
    except ValueError:
        return False


def _build_claims(
    subject: str,
    role: str,
    token_type: str,
    ttl_seconds: int,
    issuer: str | None = None,
    audience: str | None = None,
) -> dict[str, Any]:
    now = dt.datetime.now(dt.timezone.utc)
    claims: dict[str, Any] = {
        "sub": subject,
        "role": role,
        "type": token_type,
        "jti": uuid.uuid4().hex,
        "iat": now,
        "nbf": now,
        "exp": now + dt.timedelta(seconds=ttl_seconds),
    }
    if issuer:
        claims["iss"] = issuer
    if audience:
        claims["aud"] = audience
    return claims


def create_token(
    subject: str,
    role: str,
    token_type: str,
    ttl_seconds: int,
    secret: str,
    algorithm: str,
    issuer: str | None = None,
    audience: str | None = None,
) -> str:
    _validate_secret(secret)
    if algorithm not in {"HS256", "HS384", "HS512"}:
        raise AuthenticationFailed(f"Unsupported JWT algorithm: {algorithm}")
    claims = _build_claims(
        subject, role, token_type, ttl_seconds, issuer=issuer, audience=audience
    )
    return jwt.encode(claims, secret, algorithm=algorithm)


def decode_token(
    token: str,
    secret: str,
    algorithm: str,
    expected_type: str,
    issuer: str | None = None,
    audience: str | None = None,
) -> dict[str, Any]:
    _validate_secret(secret)
    if algorithm not in {"HS256", "HS384", "HS512"}:
        raise AuthenticationFailed(f"Unsupported JWT algorithm: {algorithm}")
    options: dict[str, Any] = {
        "require": ["exp", "nbf", "sub", "type", "jti"],
        "verify_aud": audience is not None,
        "verify_iss": issuer is not None,
    }
    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=[algorithm],
            audience=audience,
            issuer=issuer,
            options=options,
        )
    except jwt.ExpiredSignatureError as exc:
        raise AuthenticationFailed("Token has expired.") from exc
    except jwt.InvalidTokenError as exc:
        raise AuthenticationFailed("Invalid token.") from exc
    if payload.get("type") != expected_type:
        raise AuthenticationFailed("Token type mismatch.")
    return payload
