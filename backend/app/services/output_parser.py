"""Lightweight parsers converting real tool stdout into normalized threat event payloads."""

from __future__ import annotations

import re
from dataclasses import dataclass


@dataclass
class ParsedEvent:
    kind: str
    severity: str  # "info" | "low" | "medium" | "high" | "critical"
    title: str
    description: str
    source_ip: str | None = None


_NMAP_PORT_RE = re.compile(
    r"^(\d+)/(tcp|udp)\s+open\s+([^\s]+)(?:\s+(.*))?$", re.MULTILINE
)
_NUCLEI_LINE_RE = re.compile(r"\[([^\]]+)\]\s+\[([^\]]+)\]\s+([^\s]+)(?:\s+(.*))?")


def parse_tool_output(
    *,
    tool: str,
    target: str,
    stdout: str,
    simulation: bool = False,
    pinned_ip: str | None = None,
) -> list[ParsedEvent]:
    events: list[ParsedEvent] = []
    prefix = "[SIM] " if simulation else ""

    if tool == "nmap":
        for match in _NMAP_PORT_RE.finditer(stdout):
            port, proto, service, banner = match.groups()
            sev = "medium" if port in {"21", "23", "445", "3389", "5900"} else "info"
            events.append(
                ParsedEvent(
                    kind="open_port",
                    severity=sev,
                    title=f"{prefix}Open {proto.upper()} port {port} ({service})",
                    description=(
                        banner or f"Service {service} detected on {target}:{port}"
                    ).strip(),
                    source_ip=pinned_ip,
                )
            )
    elif tool == "subfinder":
        for line in stdout.splitlines():
            sub = line.strip()
            if not sub or sub.startswith("["):
                continue
            events.append(
                ParsedEvent(
                    kind="subdomain",
                    severity="info",
                    title=f"{prefix}Discovered subdomain: {sub}",
                    description=f"Subdomain enumerated for {target}.",
                    source_ip=pinned_ip,
                )
            )
    elif tool == "httpx":
        for line in stdout.splitlines():
            s = line.strip()
            if not s or s.startswith("["):
                continue
            events.append(
                ParsedEvent(
                    kind="http_probe",
                    severity="low",
                    title=f"{prefix}HTTP endpoint active",
                    description=s,
                    source_ip=pinned_ip,
                )
            )
    elif tool == "wafw00f":
        for line in stdout.splitlines():
            if "is behind" in line.lower() or "waf" in line.lower():
                events.append(
                    ParsedEvent(
                        kind="waf_detection",
                        severity="info",
                        title=f"{prefix}WAF fingerprint result",
                        description=line.strip(),
                        source_ip=pinned_ip,
                    )
                )
                break
    elif tool == "nuclei":
        for line in stdout.splitlines():
            m = _NUCLEI_LINE_RE.search(line.strip())
            if not m:
                continue
            template_id, sev_raw, matched, extra = m.groups()
            sev_map = {
                "info": "info",
                "low": "low",
                "medium": "medium",
                "high": "high",
                "critical": "critical",
            }
            events.append(
                ParsedEvent(
                    kind="vulnerability",
                    severity=sev_map.get(sev_raw.lower(), "medium"),
                    title=f"{prefix}Nuclei: {template_id}",
                    description=f"{matched} {extra or ''}".strip(),
                    source_ip=pinned_ip,
                )
            )

    return events
