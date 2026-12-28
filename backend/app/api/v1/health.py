"""Liveness + readiness probes (no auth required)."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/health", tags=["health"])


class Health(BaseModel):
    status: str
    service: str


@router.get("", response_model=Health)
async def liveness() -> Health:
    return Health(status="ok", service="cipher-backend")


@router.get("/ready", response_model=Health)
async def readiness() -> Health:
    return Health(status="ok", service="cipher-backend")
