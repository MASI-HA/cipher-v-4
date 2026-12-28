"""Anti-SSRF validator: the most critical security primitive."""
from __future__ import annotations

import ipaddress

import pytest

from app.core.exceptions import TargetBlocked
from app.core.validator import (
    HARD_BLOCKED_IPS,
    parse_ip_literal,
    validate_target,
)


class TestIpLiterals:
    def test_accepts_public_ipv4(self):
        v = validate_target("8.8.8.8")
        # validate_target is async; use a sync wrapper via asyncio.run in tests.
        import asyncio
        result = asyncio.run(v) \
            if asyncio.iscoroutine(v) else v
        assert result.is_ip_literal is True
        assert result.addresses == [ipaddress.ip_address("8.8.8.8")]

    def test_blocks_loopback(self):
        with pytest.raises(TargetBlocked):
            import asyncio
            asyncio.run(validate_target("127.0.0.1"))

    def test_blocks_rfc1918(self):
        import asyncio
        for ip in ("10.0.0.1", "172.16.0.1", "192.168.1.1"):
            with pytest.raises(TargetBlocked):
                asyncio.run(validate_target(ip))

    def test_blocks_cloud_metadata_ipv4(self):
        import asyncio
        # AWS / GCP / Azure IMDS — must NEVER be reachable even with allowlist.
        for ip in ("169.254.169.254", "169.254.170.2"):
            with pytest.raises(TargetBlocked):
                asyncio.run(validate_target(ip))

    def test_blocks_link_local(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.run(validate_target("169.254.1.1"))


class TestUrlRejection:
    def test_rejects_http_url(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.run(validate_target("https://example.com"))

    def test_rejects_whitespace_target(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.run(validate_target("8.8.8.8 rm -rf"))


class TestParseHelpers:
    def test_parse_ip_literal_ipv4(self):
        assert parse_ip_literal("1.2.3.4") == ipaddress.ip_address("1.2.3.4")

    def test_parse_ip_literal_invalid(self):
        assert parse_ip_literal("not-an-ip") is None

    def test_hard_blocked_set_includes_metadata(self):
        assert ipaddress.ip_address("169.254.169.254") in HARD_BLOCKED_IPS
        assert ipaddress.ip_address("169.254.170.2") in HARD_BLOCKED_IPS
