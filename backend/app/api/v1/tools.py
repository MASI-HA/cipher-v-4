"""Catalog of supported tools + their safe argv preview."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

from app.tools import supported_tools

router = APIRouter(prefix="/tools", tags=["tools"])


class ToolInfo(BaseModel):
    name: str
    category: str


_TOOL_CATEGORIES = {
    "nmap": "port-scan",
    "nuclei": "vuln-scan",
    "sqlmap": "exploit",
    "subfinder": "recon",
    "httpx": "recon",
    "whois": "osint",
    "dig": "osint",
    "theHarvester": "osint",
    "sherlock": "osint",
    "wafw00f": "recon",
}


@router.get("", response_model=list[ToolInfo])
async def list_tools() -> list[ToolInfo]:
    return [
        ToolInfo(name=name, category=_TOOL_CATEGORIES.get(name, "other"))
        for name in supported_tools()
    ]
