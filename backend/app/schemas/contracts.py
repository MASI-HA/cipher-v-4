"""Shared domain contracts for Tools, Runs, Reports, Missions, and ThreatEvents."""

from __future__ import annotations

import datetime as dt
import uuid
from enum import Enum
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from app.models.scan import ScanStatus
from app.models.threat_event import EventSeverity

ALLOWED_TOOLS: tuple[str, ...] = (
    "nmap",
    "nuclei",
    "sqlmap",
    "subfinder",
    "httpx",
    "whois",
    "dig",
    "theHarvester",
    "sherlock",
    "wafw00f",
)

ToolName = Literal[
    "nmap",
    "nuclei",
    "sqlmap",
    "subfinder",
    "httpx",
    "whois",
    "dig",
    "theHarvester",
    "sherlock",
    "wafw00f",
]


class ToolCategory(str, Enum):
    RECON = "recon"
    WEB = "web"
    NETWORK = "network"
    OSINT = "osint"


class ToolDescriptor(BaseModel):
    name: ToolName
    display_name: str
    category: ToolCategory
    supports_url_target: bool = False
    default_args: list[str] = Field(default_factory=list)
    description: str = ""


class RunContract(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    mission_id: uuid.UUID | None = None
    tool: ToolName
    target: str
    resolved_ips: list[str] = Field(default_factory=list)
    argv: list[str] = Field(default_factory=list)
    status: ScanStatus
    exit_code: int | None = None
    started_at: dt.datetime | None = None
    finished_at: dt.datetime | None = None
    created_at: dt.datetime
    updated_at: dt.datetime
    error: str | None = None


class ThreatEventContract(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    scan_id: uuid.UUID
    mission_id: uuid.UUID | None = None
    kind: str
    severity: EventSeverity
    title: str
    description: str = ""
    source_ip: str | None = None
    latitude: float | None = None
    longitude: float | None = None
    created_at: dt.datetime


class ReportFormat(str, Enum):
    JSON = "json"
    MARKDOWN = "markdown"
    PDF = "pdf"


class ReportSnapshot(BaseModel):
    id: uuid.UUID
    mission_id: uuid.UUID | None = None
    scan_ids: list[uuid.UUID] = Field(default_factory=list)
    title: str
    format: ReportFormat = ReportFormat.JSON
    summary: str = ""
    generated_at: dt.datetime


class MissionStatus(str, Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    COMPLETED = "completed"
    ARCHIVED = "archived"


class MissionContract(BaseModel):
    id: uuid.UUID
    title: str
    objective: str = ""
    targets: list[str] = Field(default_factory=list)
    status: MissionStatus = MissionStatus.DRAFT
    run_ids: list[uuid.UUID] = Field(default_factory=list)
    report_ids: list[uuid.UUID] = Field(default_factory=list)
    created_at: dt.datetime
    updated_at: dt.datetime
