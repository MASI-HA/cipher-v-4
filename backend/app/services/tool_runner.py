"""Unified tool execution layer with real sandbox/binary support and explicit fallback."""

from __future__ import annotations

import asyncio
import shutil
from collections.abc import Sequence
from dataclasses import dataclass, field

from app.core.config import get_settings
from app.core.validator import ValidatedTarget, assert_pinned_target

MAX_OUTPUT_CHARS = 200_000

TOOL_TIMEOUTS_SECONDS: dict[str, int] = {
    "dig": 20,
    "whois": 25,
    "httpx": 60,
    "wafw00f": 45,
    "subfinder": 90,
    "nmap": 180,
    "nuclei": 180,
    "theHarvester": 120,
    "sherlock": 120,
    "sqlmap": 180,
}

WEB_TOOLS = {"nuclei", "sqlmap", "httpx", "wafw00f"}


@dataclass
class ExecutionResult:
    tool: str
    target: str
    command: list[str]
    mode: str  # "docker_sandbox" | "local_binary" | "simulated"
    simulation: bool
    exit_code: int
    stdout: str
    stderr: str
    timed_out: bool = False
    error: str | None = None
    metadata: dict[str, object] = field(default_factory=dict)


def _truncate(text: str, limit: int = MAX_OUTPUT_CHARS) -> str:
    if len(text) <= limit:
        return text
    return text[:limit] + "\n... [TRUNCATED] ..."


def _build_command(
    tool: str, validated: ValidatedTarget, extra_argv: Sequence[str]
) -> list[str]:
    effective_target = (
        validated.raw
        if (tool in WEB_TOOLS and validated.scheme in {"http", "https"})
        else (
            validated.host
            or (str(validated.addresses[0]) if validated.addresses else validated.raw)
        )
    )
    sanitized_extra = [str(a) for a in extra_argv if isinstance(a, str)]

    if tool == "dig":
        return ["dig", "+noall", "+answer", effective_target, *sanitized_extra]
    if tool == "whois":
        return ["whois", effective_target, *sanitized_extra]
    if tool == "httpx":
        return [
            "httpx",
            "-u",
            effective_target,
            "-silent",
            "-status-code",
            "-title",
            *sanitized_extra,
        ]
    if tool == "wafw00f":
        return ["wafw00f", effective_target, *sanitized_extra]
    if tool == "subfinder":
        return [
            "subfinder",
            "-d",
            validated.host or effective_target,
            "-silent",
            *sanitized_extra,
        ]
    if tool == "nmap":
        ip_target = (
            str(validated.addresses[0]) if validated.addresses else effective_target
        )
        return ["nmap", "-T4", "-F", ip_target, *sanitized_extra]
    if tool == "nuclei":
        return ["nuclei", "-u", effective_target, "-silent", *sanitized_extra]
    return [tool, effective_target, *sanitized_extra]


async def _run_subprocess(cmd: list[str], timeout_s: int) -> tuple[int, str, str, bool]:
    proc = await asyncio.create_subprocess_exec(
        *cmd,
        stdout=asyncio.subprocess.PIPE,
        stderr=asyncio.subprocess.PIPE,
    )
    try:
        stdout_b, stderr_b = await asyncio.wait_for(
            proc.communicate(), timeout=timeout_s
        )
        return (
            proc.returncode if proc.returncode is not None else 1,
            _truncate(stdout_b.decode("utf-8", errors="replace")),
            _truncate(stderr_b.decode("utf-8", errors="replace")),
            False,
        )
    except TimeoutError:
        proc.kill()
        await proc.communicate()
        return 124, "", f"Execution timed out after {timeout_s}s.", True


class ToolRunner:
    """Executes security tools safely with DNS pinning, sandbox preference, and explicit fallback."""

    def __init__(
        self, *, allow_simulation: bool = False, prefer_docker: bool = True
    ) -> None:
        self.allow_simulation = allow_simulation
        self.prefer_docker = prefer_docker

    async def run(
        self,
        *,
        tool: str,
        validated: ValidatedTarget,
        extra_argv: Sequence[str] = (),
    ) -> ExecutionResult:
        # TOCTOU re-check right before execution
        assert_pinned_target(validated)

        timeout_s = TOOL_TIMEOUTS_SECONDS.get(tool, 90)
        tool_cmd = _build_command(tool, validated, extra_argv)
        settings = get_settings()
        sandbox_image = getattr(settings, "SANDBOX_IMAGE", "")

        # 1) Prefer isolated Docker sandbox if configured and docker CLI exists
        if self.prefer_docker and sandbox_image and shutil.which("docker"):
            docker_cmd = [
                "docker",
                "run",
                "--rm",
                "--network=bridge",
                "--cap-drop=ALL",
                "--pids-limit=128",
                "--memory=512m",
                sandbox_image,
                *tool_cmd,
            ]
            code, out, err, timed_out = await _run_subprocess(docker_cmd, timeout_s)
            if code == 0 or not timed_out:
                return ExecutionResult(
                    tool=tool,
                    target=validated.raw,
                    command=docker_cmd,
                    mode="docker_sandbox",
                    simulation=False,
                    exit_code=code,
                    stdout=out,
                    stderr=err,
                    timed_out=timed_out,
                    error=None
                    if code == 0
                    else (err or f"{tool} exited with code {code}"),
                )

        # 2) Local / WSL binary execution
        if shutil.which(tool):
            code, out, err, timed_out = await _run_subprocess(tool_cmd, timeout_s)
            return ExecutionResult(
                tool=tool,
                target=validated.raw,
                command=tool_cmd,
                mode="local_binary",
                simulation=False,
                exit_code=code,
                stdout=out,
                stderr=err,
                timed_out=timed_out,
                error=None if code == 0 else (err or f"{tool} exited with code {code}"),
            )

        # 3) Explicit fallback: never silently fake a real scan
        if not self.allow_simulation:
            return ExecutionResult(
                tool=tool,
                target=validated.raw,
                command=tool_cmd,
                mode="local_binary",
                simulation=False,
                exit_code=127,
                stdout="",
                stderr=f"Binary '{tool}' not found in PATH and sandbox unavailable.",
                error=f"Tool '{tool}' is not installed. Enable simulation only for demos.",
            )

        pinned_ips = [str(ip) for ip in validated.addresses]
        sim_stdout = (
            f"[SIMULATED OUTPUT - NOT A REAL SCAN]\n"
            f"tool={tool} target={validated.raw} pinned_ips={','.join(pinned_ips)}\n"
            f"status=demo_fixture"
        )
        return ExecutionResult(
            tool=tool,
            target=validated.raw,
            command=tool_cmd,
            mode="simulated",
            simulation=True,
            exit_code=0,
            stdout=sim_stdout,
            stderr="",
            metadata={"pinned_ips": pinned_ips},
        )
