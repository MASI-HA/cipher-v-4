"""Scan request/response schemas (1-to-1 with the Scan ORM model)."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.scan import ScanStatus


class ScanCreate(BaseModel):
    tool: str = Field(min_length=1, max_length=64)
    target: str = Field(min_length=1, max_length=512)
    argv: list[str] = Field(default_factory=list, max_length=64)

    @field_validator("tool")
    @classmethod
    def _validate_tool(cls, v: str) -> str:
        allowed = {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
        if v not in allowed:
            raise ValueError(f"Tool '{v}' is not supported. Allowed: {sorted(allowed)}")
        return v

    @field_validator("argv")
    @classmethod
    def _validate_argv(cls, v: list[str]) -> list[str]:
        if v:
            raise ValueError("Custom argv is disabled.")
        for arg in v:
            if not isinstance(arg, str):
                raise ValueError("All argv entries must be strings (no shell expansion).")
            if any(token in arg for token in (";", "|", "&", "`", "$", "(", ")")):
                raise ValueError(
                    f"Argv entry contains forbidden shell metacharacter: {arg!r}"
                )
        return v


class ScanStatusUpdate(BaseModel):
    status: ScanStatus
    exit_code: int | None = None
    error: str | None = None


class ScanOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    tool: str
    target: str
    argv: list[str]
    status: ScanStatus
    exit_code: int | None
    started_at: dt.datetime | None
    finished_at: dt.datetime | None
    created_at: dt.datetime
    updated_at: dt.datetime
    error: str | None = None


class ScanResult(ScanOut):
    resolved_ips: list[str]
    stdout: str
    stderr: str
