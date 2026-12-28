"""Tool adapters: per-tool argv builders + result parsers.

Each adapter exposes:
  * build_argv(target, *user_args) -> list[str]
  * parse_events(stdout, scan_id) -> list[ThreatEvent]

Adapters NEVER call subprocess directly — they only produce tokenized argv
lists that the Docker sandbox executes. No shell metacharacters are emitted.
"""
from app.tools.adapters import ADAPTERS, build_argv, parse_events, supported_tools

__all__ = ["ADAPTERS", "build_argv", "parse_events", "supported_tools"]
