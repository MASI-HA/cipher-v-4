"""Concrete argv builders and event parsers for nmap, nuclei, sqlmap, subfinder,
httpx, whois, dig, theHarvester, sherlock, wafw00f.

Each builder:
  * Prepends the tool binary name (the sandbox image's PATH must resolve it).
  * Accepts a `target` string (already validated by validate_target) and
    optional operator args (already filtered for shell metacharacters).
  * Returns a list[str] suitable for direct container command execution.
  * NEVER produces a shell pipeline, redirection, or variable expansion.
"""

from __future__ import annotations

import json
import re
import uuid
from collections.abc import Callable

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
    return [
        "sherlock",
        target,
        "--print-found",
        "--timeout",
        "20",
        *_safe_args(list(extra)),
    ]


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

_NMAP_PORT_RE = re.compile(
    r"^(\d+)/(tcp|udp)\s+open\s+([^\s]+)(?:\s+(.*))?$",
    re.MULTILINE,
)
_WAF_RE = re.compile(r"(is behind|detected|waf)", re.IGNORECASE)


def _severity_from_str(level: str) -> EventSeverity:
    table = {
        "info": EventSeverity.INFO,
        "low": EventSeverity.LOW,
        "medium": EventSeverity.MEDIUM,
        "high": EventSeverity.HIGH,
        "critical": EventSeverity.CRITICAL,
    }
    return table.get(level.lower(), EventSeverity.INFO)


def _try_json_line(line: str) -> dict | None:
    stripped = line.strip()
    if not stripped.startswith("{"):
        return None
    try:
        parsed = json.loads(stripped)
        return parsed if isinstance(parsed, dict) else None
    except json.JSONDecodeError:
        return None


def parse_events(tool: str, stdout: str, scan_id: uuid.UUID | str) -> list[ThreatEvent]:
    """Best-effort structured-event extraction from tool stdout."""
    scan_uuid = uuid.UUID(scan_id) if isinstance(scan_id, str) else scan_id
    events: list[ThreatEvent] = []

    if tool == "nuclei":
        for line in stdout.splitlines():
            data = _try_json_line(line)
            if not data:
                continue
            tid = str(data.get("template-id") or data.get("templateID") or "").strip()
            if not tid:
                continue
            info = data.get("info") if isinstance(data.get("info"), dict) else {}
            sev_raw = str(data.get("severity") or info.get("severity") or "info")
            host = str(data.get("host") or data.get("matched-at") or "").strip() or None
            events.append(
                ThreatEvent(
                    scan_id=scan_uuid,
                    kind="nuclei_finding",
                    severity=_severity_from_str(sev_raw),
                    title=tid[:255],
                    description=(host or line.strip())[:1000],
                    source_ip=host,
                    raw={"raw": line[:4000]},
                )
            )

    elif tool == "httpx":
        for line in stdout.splitlines():
            data = _try_json_line(line)
            if not data:
                continue
            code_raw = data.get("status_code") or data.get("status-code")
            if code_raw is None:
                continue
            code = int(code_raw)
            url = str(data.get("url") or data.get("input") or "").strip()
            title = str(data.get("title") or "").strip()
            host_ip = str(data.get("host") or "").strip() or None
            sev = (
                EventSeverity.HIGH
                if code >= 500
                else (EventSeverity.MEDIUM if code >= 400 else EventSeverity.INFO)
            )
            desc = f"{url} — {title}".strip(" —") if (url or title) else line.strip()
            events.append(
                ThreatEvent(
                    scan_id=scan_uuid,
                    kind="httpx_response",
                    severity=sev,
                    title=f"HTTP {code}",
                    description=desc[:1000],
                    source_ip=host_ip,
                    raw={"raw": line[:4000]},
                )
            )

    elif tool == "subfinder":
        seen: set[str] = set()
        for line in stdout.splitlines():
            stripped = line.strip()
            if not stripped:
                continue
            data = _try_json_line(stripped)
            host = str(data.get("host") or "").strip() if data else stripped
            if not host or host.startswith("[") or host in seen:
                continue
            seen.add(host)
            events.append(
                ThreatEvent(
                    scan_id=scan_uuid,
                    kind="subdomain",
                    severity=EventSeverity.INFO,
                    title=host[:255],
                    description=f"Discovered subdomain: {host}",
                    raw={"raw": stripped[:4000]},
                )
            )

    elif tool == "nmap":
        risky_ports = {"21", "23", "445", "3389", "5900"}
        for match in _NMAP_PORT_RE.finditer(stdout):
            port, proto, service, banner = match.groups()
            sev = EventSeverity.MEDIUM if port in risky_ports else EventSeverity.INFO
            detail = (banner or f"Service {service} open on {proto}").strip()
            events.append(
                ThreatEvent(
                    scan_id=scan_uuid,
                    kind="open_port",
                    severity=sev,
                    title=f"{proto.upper()}/{port} ({service})"[:255],
                    description=detail[:1000],
                    raw={
                        "port": int(port),
                        "proto": proto,
                        "service": service,
                        "banner": banner or "",
                    },
                )
            )

    elif tool == "wafw00f":
        for line in stdout.splitlines():
            stripped = line.strip()
            if stripped and _WAF_RE.search(stripped):
                events.append(
                    ThreatEvent(
                        scan_id=scan_uuid,
                        kind="waf_detection",
                        severity=EventSeverity.INFO,
                        title="WAF fingerprint result",
                        description=stripped[:1000],
                        raw={"raw": stripped[:4000]},
                    )
                )
                break

    return events
