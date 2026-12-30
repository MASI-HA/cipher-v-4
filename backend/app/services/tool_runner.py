"""Unified tool execution layer with real sandbox/binary support and explicit fallback."""

from __future__ import annotations

import asyncio
import shutil
from collections.abc import Sequence
from dataclasses import dataclass, field

from app.core.config import get_settings
from app.core.validator import ValidatedTarget, assert_pinned_target
from app.tools.adapters import build_argv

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


def _select_target(tool: str, validated: ValidatedTarget) -> str:
    if tool in WEB_TOOLS and validated.scheme in {"http", "https"}:
        return validated.raw
    if tool == "nmap" and validated.addresses:
        return str(validated.addresses[0])
    return validated.host or (
        str(validated.addresses[0]) if validated.addresses else validated.raw
    )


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
        effective_target = _select_target(tool, validated)
        tool_cmd = build_argv(tool, effective_target, list(extra_argv))
        binary_name = tool_cmd[0]

        settings = get_settings()
        sandbox_image = getattr(settings, "SANDBOX_IMAGE", "")
        sandbox_network = getattr(settings, "SANDBOX_NETWORK", "cipher-sandbox")

        # 1) Prefer isolated Docker sandbox if configured and docker CLI exists
        if self.prefer_docker and sandbox_image and shutil.which("docker"):
            docker_cmd = [
                "docker",
                "run",
                "--rm",
                f"--network={sandbox_network}",
                "--user",
                "1000:1000",
                "--read-only",
                "--tmpfs",
                "/tmp:rw,size=64m,mode=1777",
                "--tmpfs",
                "/work:rw,size=32m,mode=1777",
                "--cap-drop=ALL",
                "--security-opt=no-new-privileges:true",
                "--pids-limit=128",
                "--memory=512m",
                sandbox_image,
                *tool_cmd,
            ]
            code, out, err, timed_out = await _run_subprocess(docker_cmd, timeout_s)

            # Missing binary inside sandbox (127) or successful/non-timeout run
            if code == 127 and tool == "httpx" and binary_name != "httpx":
                return ExecutionResult(
                    tool=tool,
                    target=validated.raw,
                    command=docker_cmd,
                    mode="docker_sandbox",
                    simulation=False,
                    exit_code=code,
                    stdout=out,
                    stderr=err or f"Binary '{binary_name}' not found in sandbox image.",
                    timed_out=timed_out,
                    error=(
                        f"ProjectDiscovery binary '{binary_name}' is not installed in "
                        f"'{sandbox_image}' (avoiding conflict with Python httpx CLI)."
                    ),
                )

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
                    error=(
                        None
                        if code == 0
                        else (err or f"{binary_name} exited with code {code}")
                    ),
                )

        # 2) Local / WSL binary execution
        local_binary = (
            "httpx"
            if (tool == "httpx" and not shutil.which(binary_name))
            else binary_name
        )
        if shutil.which(local_binary):
            local_cmd = [local_binary, *tool_cmd[1:]]
            code, out, err, timed_out = await _run_subprocess(local_cmd, timeout_s)
            return ExecutionResult(
                tool=tool,
                target=validated.raw,
                command=local_cmd,
                mode="local_binary",
                simulation=False,
                exit_code=code,
                stdout=out,
                stderr=err,
                timed_out=timed_out,
                error=(
                    None
                    if code == 0
                    else (err or f"{local_binary} exited with code {code}")
                ),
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
                stderr=f"Binary '{binary_name}' not found in PATH and sandbox unavailable.",
                error=f"Tool '{tool}' ({binary_name}) is not installed. Enable simulation only for demos.",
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
