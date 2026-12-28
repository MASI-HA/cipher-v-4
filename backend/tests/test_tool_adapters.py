"""Tool argv builders: tokenization, no shell metacharacters."""
from __future__ import annotations

import pytest

from app.tools import build_argv, supported_tools


class TestArgvSafety:
    @pytest.mark.parametrize(
        "tool,target,extra",
        [
            ("nmap", "8.8.8.8", ["-p", "80,443"]),
            ("nuclei", "example.com", []),
            ("sqlmap", "http://target", []),
            ("subfinder", "example.com", []),
            ("httpx", "8.8.8.8", []),
            ("whois", "8.8.8.8", []),
            ("dig", "example.com", []),
            ("theHarvester", "example.com", []),
            ("sherlock", "username", []),
            ("wafw00f", "https://target", []),
        ],
    )
    def test_returns_list_of_strings(self, tool, target, extra):
        argv = build_argv(tool, target, extra)
        assert isinstance(argv, list)
        assert all(isinstance(a, str) and a for a in argv)
        assert argv[0] == tool

    def test_drops_shell_metacharacters_from_extra(self):
        argv = build_argv("nmap", "8.8.8.8", ["-p;80", "$(rm)", "|cat", "`id`"])
        joined = " ".join(argv)
        for ch in (";", "|", "&", "`", "$"):
            assert ch not in joined, f"shell metachar {ch!r} leaked into argv: {argv!r}"

    def test_unsupported_tool_raises(self):
        with pytest.raises(ValueError):
            build_argv("rm", "/etc/passwd", [])

    def test_supported_tools_list_complete(self):
        tools = supported_tools()
        assert set(tools) == {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
