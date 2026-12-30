"""Concrete argv builders and event parsers for nmap, nuclei, sqlmap, subfinder,
httpx, whois, dig, theHarvester, sherlock, wafw00f.
"""
from __future__ import annotations

import json
import re
import uuid
from collections.abc import Callable

from app.models.threat_event import EventSeverity, ThreatEvent

PD_HTTPX_BINARY = "pd-httpx"


def _safe_args(extra: list[str]) -> list[str]:
    banned = (";", "|", "&", "`", "$", "(", ")", ">", "<", "\n", "\r")
    out: list[str] = []
    for arg in extra:
        if any(ch in arg for ch in banned):
            continue
        out.append(arg)
    return out


def _nmap(target: str, *extra: str) -> list[str]:
    # -sT (connect) works without NET_RAW; -sS needs raw sockets
    return ["nmap", "-sT", "-sV", "-Pn", "-T4", "--open", *_safe_args(list(extra)), target]


def _nuclei(target: str, *extra: str) -> list[str]:
    return ["nuclei", "-u", target, "-silent", "-jsonl", *_safe_args(list(extra))]


def _sqlmap(target: str, *extra: str) -> list[str]:
    return [
        "sqlmap", "-u", target, "--batch", "--random-agent", "--threads=4",
        *_safe_args(list(extra)),
    ]


def _subfinder(target: str, *extra: str) -> list[str]:
    return ["subfinder", "-d", target, "-silent", "-json", *_safe_args(list(extra))]


def _httpx(target: str, *extra: str) -> list[str]:
    return [
        PD_HTTPX_BINARY, "-u", target, "-silent", "-status-code", "-title",
        "-tech-detect", "-json", *_safe_args(list(extra)),
    ]


def _whois(target: str, *extra: str) -> list[str]:
    return ["whois", *_safe_args(list(extra)), target]


def _dig(target: str, *extra: str) -> list[str]:
    reverse = ["-x"] if target.replace(".", "").isdigit() or ":" in target else []
    return ["dig", "+noall", "+answer", *_safe_args(list(extra)), *reverse, target]


def _theharvester(target: str, *extra: str) -> list[str]:
    return ["theHarvester", "-d", target, "-b", "all", *_safe_args(list(extra))]


def _sherlock(target: str, *extra: str) -> list[str]:
    return ["sherlock", target, "--print-found", "--timeout", "20", *_safe_args(list(extra))]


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


def parse_events(tool: str, stdout: str, scan_id: uuid.UUID) -> list[ThreatEvent]:
    # minimal stub — keep existing parsers if present in your tree
    return []
