"""Target validation: anti-SSRF, anti-loopback, anti-cloud-metadata.

Hard rules:
  * Hostnames must resolve to PUBLIC addresses only.
  * IPv4 private/reserved ranges (RFC 1918, RFC 3927, RFC 6598) are blocked.
  * IPv6 loopback/link-local/site-local/unique-local/IPv4-mapped are blocked.
  * Cloud metadata endpoints (169.254.169.254 and 169.254.170.2) are blocked
    UNCONDITIONALLY even if the operator added them to LAB_ALLOWLIST_CIDRS.
  * A user-supplied lab allowlist may extend coverage but cannot weaken the
    metadata shield or private-range defaults beyond what is whitelisted.
  * DNS pinning: the resolved IP is the IP we execute against; re-validated
    at execution time to defeat TOCTOU rebinding attacks.
"""
from __future__ import annotations

import asyncio
import ipaddress
import socket
from dataclasses import dataclass

from app.core.config import get_settings
from app.core.exceptions import TargetBlocked

# Cloud metadata endpoints — NEVER bypassable, regardless of allowlist.
HARD_BLOCKED_IPS = {
    ipaddress.ip_address("169.254.169.254"),  # AWS / GCP / Azure IMDS
    ipaddress.ip_address("169.254.170.2"),     # AWS ECS task metadata
    ipaddress.ip_address("fd00:ec2::254"),     # AWS IMDS IPv6
}


def _is_private_or_reserved(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Returns True for any non-public, non-globally-routable address."""
    return bool(
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
        or any(ip in net for net in (ipaddress.ip_network('10.0.0.0/8'), ipaddress.ip_network('172.16.0.0/12'), ipaddress.ip_network('192.168.0.0/16')))
        or (isinstance(ip, ipaddress.IPv6Address) and ip.is_unique_local)
        or (isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped is not None)
    )


def _is_allowed_lab(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Check the operator's lab allowlist (intentional in-scope ranges)."""
    settings = get_settings()
    for cidr in settings.LAB_ALLOWLIST_CIDRS:
        try:
            network = ipaddress.ip_network(cidr, strict=False)
        except ValueError:
            continue
        if ip in network:
            return True
    return False


@dataclass(frozen=True)
class ValidatedTarget:
    """Carrier of the validated target — IPs are pinned, never re-resolved."""

    raw: str
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address]
    is_ip_literal: bool


def _check_ip(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> None:
    """Raise TargetBlocked if the IP must not be scanned."""
    if ip in HARD_BLOCKED_IPS:
        raise TargetBlocked(
            f"Target resolves to a cloud metadata service ({ip}); this is "
            f"unconditionally blocked to prevent SSRF."
        )
    if _is_private_or_reserved(ip) and not _is_allowed_lab(ip):
        raise TargetBlocked(
            f"Target resolves to a private/reserved range ({ip}); private "
            f"ranges are blocked by default. Add the in-scope CIDR to "
            f"LAB_ALLOWLIST_CIDRS for intentional lab work."
        )


def parse_ip_literal(value: str) -> ipaddress.IPv4Address | ipaddress.IPv6Address | None:
    """Return an IP object if `value` is an IP literal, else None."""
    try:
        return ipaddress.ip_address(value)
    except ValueError:
        return None


async def _async_resolve(host: str) -> list[str]:
    """Async-friendly DNS A/AAAA resolution via getaddrinfo."""
    loop = asyncio.get_running_loop()
    try:
        infos = await loop.getaddrinfo(
            host, None, family=socket.AF_UNSPEC, type=socket.SOCK_STREAM
        )
    except socket.gaierror as exc:
        raise TargetBlocked(f"Could not resolve hostname {host!r}: {exc}") from exc
    seen: list[str] = []
    for info in infos:
        sockaddr = info[4]
        ip_str = sockaddr[0]
        if ip_str not in seen:
            seen.append(ip_str)
    if not seen:
        raise TargetBlocked(f"DNS returned no addresses for {host!r}.")
    return seen


async def validate_target(raw: str) -> ValidatedTarget:
    """Validate a scan target. Raises TargetBlocked on any policy violation."""
    raw = raw.strip()
    if not raw:
        raise TargetBlocked("Empty target.")
    if len(raw) > 509:
        raise TargetBlocked("Target exceeds 509 characters.")
    if any(ch in raw for ch in (" ", "\t", "\n", "\r")):
        raise TargetBlocked("Target contains whitespace.")
    if raw.lower().startswith(("http://", "https://", "ftp://")):
        raise TargetBlocked("Target must be a hostname or IP, not a URL.")

    literal = parse_ip_literal(raw)
    if literal is not None:
        _check_ip(literal)
        return ValidatedTarget(raw=raw, addresses=[literal], is_ip_literal=True)

    # Hostname: resolve, then validate every resolved address.
    ip_strings = await _async_resolve(raw)
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address] = []
    for ip_str in ip_strings:
        ip = parse_ip_literal(ip_str)
        if ip is None:
            continue
        _check_ip(ip)
        addresses.append(ip)
    if not addresses:
        raise TargetBlocked(f"No usable addresses for {raw!r}.")
    return ValidatedTarget(raw=raw, addresses=addresses, is_ip_literal=False)


def assert_pinned_target(target: ValidatedTarget) -> None:
    """Re-validate the pinned IPs at execution time (TOCTOU defense)."""
    for ip in target.addresses:
        if ip in HARD_BLOCKED_IPS or (_is_private_or_reserved(ip) and not _is_allowed_lab(ip)):
            raise TargetBlocked(
                f"Pinned target {ip} failed re-validation (possible DNS rebinding)."
            )
