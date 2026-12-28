"""Application configuration via pydantic-settings (Twelve-Factor)."""
from __future__ import annotations

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """All runtime settings are environment-driven (12-Factor)."""

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    ENV: str = "development"
    APP_NAME: str = "CIPHER Apex Backend"

    # Database / connection lifecycle
    DATABASE_URL: str = "postgresql+asyncpg://cipher:cipher@localhost:5432/cipher"
    DB_POOL_SIZE: int = 10
    DB_MAX_OVERFLOW: int = 20
    DB_POOL_TIMEOUT: int = 30
    DB_POOL_RECYCLE: int = 1800
    DB_ECHO: bool = False

    # Auth / JWT
    JWT_SECRET_KEY: str = "change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 14

    # HTTP surface
    CORS_ORIGINS: list[str] = ["http://localhost:3000"]
    RATE_LIMIT_RPS: float = 10.0
    RATE_LIMIT_BURST: int = 20

    # Docker sandbox
    SANDBOX_IMAGE: str = "cipher/kali-sandbox:latest"
    SANDBOX_NETWORK: str = "cipher-sandbox"
    SANDBOX_MEM_LIMIT_MB: int = 512
    SANDBOX_CPUS: float = 1.0
    SANDBOX_PIDS_LIMIT: int = 128
    SANDBOX_TIMEOUT_SECONDS: int = 600
    SANDBOX_START_TIMEOUT: int = 30
    SANDBOX_USER: str = "1000:1000"

    # Anti-SSRF escape hatch for intentional lab ranges (metadata IPs stay hard-blocked)
    LAB_ALLOWLIST_CIDRS: list[str] = []

    # Startup behaviour: fail hard when the database is unreachable in production
    STRICT_STARTUP: bool = False


@lru_cache
def get_settings() -> Settings:
    return Settings()
