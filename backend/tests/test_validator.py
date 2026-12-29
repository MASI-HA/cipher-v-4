"""Anti-SSRF validator: the most critical security primitive."""

from __future__ import annotations

import ipaddress
from unittest.mock import patch

import pytest
from app.core.exceptions import TargetBlocked
from app.core.validator import (
    HARD_BLOCKED_IPS,
    parse_ip_literal,
    validate_target,
)


class TestIpLiterals:
    @pytest.mark.asyncio
    async def test_accepts_public_ipv4(self):
        result = await validate_target("8.8.8.8")
        assert result.is_ip_literal is True
        assert result.addresses == [ipaddress.ip_address("8.8.8.8")]

    @pytest.mark.asyncio
    async def test_blocks_loopback(self):
        with pytest.raises(TargetBlocked):
            await validate_target("127.0.0.1")

    @pytest.mark.asyncio
    async def test_blocks_rfc1918(self):
        for ip in ("10.0.0.1", "172.16.0.1", "192.168.1.1"):
            with pytest.raises(TargetBlocked):
                await validate_target(ip)

    @pytest.mark.asyncio
    async def test_blocks_cloud_metadata_ipv4(self):
        # AWS / GCP / Azure IMDS — must NEVER be reachable even with allowlist.
        for ip in ("169.254.169.254", "169.254.170.2"):
            with pytest.raises(TargetBlocked):
                await validate_target(ip)

    @pytest.mark.asyncio
    async def test_blocks_link_local(self):
        with pytest.raises(TargetBlocked):
            await validate_target("169.254.1.1")


class TestUrlPolicy:
    @pytest.mark.asyncio
    async def test_accepts_https_url_with_pinned_public_ip(self):
        with patch(
            "app.core.validator._async_resolve",
            return_value=["93.184.216.34"],
        ):
            result = await validate_target("https://example.com/path")
        assert result.scheme == "https"
        assert result.host == "example.com"
        assert result.is_ip_literal is False
        assert result.addresses == [ipaddress.ip_address("93.184.216.34")]

    @pytest.mark.asyncio
    async def test_rejects_ftp_url(self):
        with pytest.raises(TargetBlocked):
            await validate_target("ftp://example.com/file")

    @pytest.mark.asyncio
    async def test_rejects_url_with_credentials(self):
        with pytest.raises(TargetBlocked):
            await validate_target("https://user:pass@example.com")

    @pytest.mark.asyncio
    async def test_rejects_whitespace_target(self):
        with pytest.raises(TargetBlocked):
            await validate_target("8.8.8.8 rm -rf")


class TestParseHelpers:
    def test_parse_ip_literal_ipv4(self):
        assert parse_ip_literal("1.2.3.4") == ipaddress.ip_address("1.2.3.4")

    def test_parse_ip_literal_invalid(self):
        assert parse_ip_literal("not-an-ip") is None

    def test_hard_blocked_set_includes_metadata(self):
        assert ipaddress.ip_address("169.254.169.254") in HARD_BLOCKED_IPS
        assert ipaddress.ip_address("169.254.170.2") in HARD_BLOCKED_IPS
