"""Threat-event response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict

from app.models.threat_event import EventSeverity


class ThreatEventOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    scan_id: uuid.UUID
    kind: str
    severity: EventSeverity
    title: str
    description: str
    source_ip: str | None
    latitude: float | None
    longitude: float | None
    created_at: dt.datetime
