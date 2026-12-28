"""Concrete argv builders for nmap, nuclei, sqlmap, subfinder, httpx,
whois, dig, theHarvester, sherlock, wafw00f.

Each builder:
  * Prepends the tool binary name (the sandbox image's PATH must resolve it).
  * Accepts a `target` string (already validated by validate_target) and
    optional operator args (already filtered for shell metacharacters).
  * Returns a list[str] suitable for direct exec_create(cmd=...).
  * NEVER produces a shell pipeline, redirection, or variable expansion.
"""
from __future__ import annotations

import json
import re
from typing import Callable

from app.models.scan import Scan
from app.models.threat_event import EventSeverity, ThreatEvent


def _safe_args(extra: list[str]) -> list[str]:
    """Defense in depth: filter obvious metacharacters before exec."""
    banned = (";", "|", "&", "`", "$", "(", ")", ">", "<", "\n", "\r")
    out: list[str] = []
    for arg in extra:
        if any(ch in arg for ch in banned):
            continue
        out.append(arg)
    return out


# --- nmap ---------------------------------------------------------------

def _nmap(target: str, *extra: str) -> list[str]:
    return ["nmap", "-sSV", "-Pn", "-T4", "--open", *_safe_args(list(extra)), target]


# --- nuclei --------------------------------------------------------------

def _nuclei(target: str, *extra: str) -> list[str]:
    return ["nuclei", "-u", target, "-silent", "-jsonl", *_safe_args(list(extra))]


# --- sqlmap --------------------------------------------------------------

def _sqlmap(target: str, *extra: str) -> list[str]:
    return [
        "sqlmap",
        "-u",
        target,
        "--batch",
        "--random-agent",
        "--threads=4",
        *_safe_args(list(extra)),
    ]


# --- subfinder -----------------------------------------------------------

def _subfinder(target: str, *extra: str) -> list[str]:
    return ["subfinder", "-d", target, "-silent", "-json", *_safe_args(list(extra))]


# --- httpx ---------------------------------------------------------------

def _httpx(target: str, *extra: str) -> list[str]:
    return [
        "httpx",
        "-u",
        target,
        "-silent",
        "-status-code",
        "-title",
        "-tech-detect",
        "-json",
        *_safe_args(list(extra)),
    ]


# --- whois ---------------------------------------------------------------

def _whois(target: str, *extra: str) -> list[str]:
    return ["whois", *_safe_args(list(extra)), target]


# --- dig -----------------------------------------------------------------

def _dig(target: str, *extra: str) -> list[str]:
    return ["dig", "+noall", "+answer", *_safe_args(list(extra)), target]


# --- theHarvester --------------------------------------------------------

def _theharvester(target: str, *extra: str) -> list[str]:
    return ["theHarvester", "-d", target, "-b", "all", *_safe_args(list(extra))]


# --- sherlock ------------------------------------------------------------

def _sherlock(target: str, *extra: str) -> list[str]:
    return ["sherlock", target, "--print-found", "--timeout", "20", *_safe_args(list(extra))]


# --- wafw00f -------------------------------------------------------------

def _wafw00f(target: str, *extra: str) -> list[str]:
    return ["wafw00f", "-a", *_safe_args(list(extra)), target]


ADAPTERS: dict[str, Callable[..., list[str]]] = {
    "nmap": _nmap,
    "nuclei": _nuclei,
    "sqlmap": _sqlmap,
    "subfinder": _subfinder,
    "httpx": _httpx,
    "whois": _whois,
    "dig": _dig,
    "theHarvester": _theharvester,
    "sherlock": _sherlock,
    "wafw00f": _wafw00f,
}


def supported_tools() -> list[str]:
    return sorted(ADAPTERS.keys())


def build_argv(tool: str, target: str, extra: list[str] | None = None) -> list[str]:
    builder = ADAPTERS.get(tool)
    if builder is None:
        raise ValueError(f"Unsupported tool: {tool!r}")
    return builder(target, *(extra or []))


# --- Event parsers -------------------------------------------------------

_NUCLEI_TEMPLATE_RE = re.compile(r'"template-id"\s*:\s*"([^"]+)"')
_NUCLEI_SEVERITY_RE = re.compile(r'"severity"\s*:\s*"([^"]+)"')
_NUCLEI_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')

_HTTPX_STATUS_RE = re.compile(r'"status_code"\s*:\s*(\d+)')
_HTTPX_URL_RE = re.compile(r'"url"\s*:\s*"([^"]+)"')

_SUBFINDER_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')


def _severity_from_str(level: str) -> EventSeverity:
    table = {
        "info": EventSeverity.INFO,
        "low": EventSeverity.LOW,
        "medium": EventSeverity.MEDIUM,
        "high": EventSeverity.HIGH,
        "critical": EventSeverity.CRITICAL,
    }
    return table.get(level.lower(), EventSeverity.INFO)


def parse_events(tool: str, stdout: str, scan_id) -> list[ThreatEvent]:
    """Best-effort structured-event extraction from tool stdout."""
    import uuid

    if isinstance(scan_id, str):
        scan_id = uuid.UUID(scan_id)
    events: list[ThreatEvent] = []

    if tool == "nuclei":
        for line in stdout.splitlines():
            if not line.strip().startswith("{"):
                continue
            tid = _NUCLEI_TEMPLATE_RE.search(line)
            sev = _NUCLEI_SEVERITY_RE.search(line)
            host = _NUCLEI_HOST_RE.search(line)
            if tid:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="nuclei_finding",
                        severity=_severity_from_str(sev.group(1) if sev else "info"),
                        title=tid.group(1),
                        description=line[:1000],
                        source_ip=host.group(1) if host else None,
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "httpx":
        for line in stdout.splitlines():
            status = _HTTPX_STATUS_RE.search(line)
            url = _HTTPX_URL_RE.search(line)
            if status:
                code = int(status.group(1))
                sev = EventSeverity.HIGH if code >= 500 else (
                    EventSeverity.MEDIUM if code >= 400 else EventSeverity.INFO
                )
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="httpx_response",
                        severity=sev,
                        title=f"HTTP {code}",
                        description=url.group(1) if url else "",
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "subfinder":
        for line in stdout.splitlines():
            host = _SUBFINDER_HOST_RE.search(line)
            target_str = host.group(1) if host else line.strip()
            if target_str and target_str.startswith("{") is False:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="subdomain",
                        severity=EventSeverity.INFO,
                        title=target_str[:255],
                        description=f"Discovered subdomain: {target_str}",
                        raw={"raw": line[:4000]},
                    )
                )

    return events
