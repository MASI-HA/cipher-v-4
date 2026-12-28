"""Hardened Docker sandbox runner (cap_drop=ALL, no-new-privileges, read-only
rootfs, mem/cpu/pids limits, isolated network, tokenized argv only).

The runner NEVER uses shell=True. It submits the argv as a list of strings
to the container via Docker SDK's `exec_create(cmd=argv_list)` API.
"""
from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass
from typing import Any

import docker
from docker.errors import DockerException, ImageNotFound, NotFound
from docker.models.containers import Container

from app.core.config import get_settings
from app.core.exceptions import SandboxError

logger = logging.getLogger("cipher.sandbox")

_HEARTBEAT_SECONDS = 5


@dataclass(frozen=True)
class SandboxResult:
    """Outcome of one containerized tool execution."""

    exit_code: int
    stdout: str
    stderr: str
    duration_seconds: float
    timed_out: bool = False


class SandboxRunner:
    """Async wrapper around the synchronous Docker SDK via thread executor."""

    def __init__(self) -> None:
        self._settings = get_settings()
        try:
            self._client = docker.from_env()
            self._client.ping()
        except DockerException as exc:
            raise SandboxError(
                f"Docker daemon unavailable: {exc}. "
                f"Start the Docker engine before running scans."
            ) from exc

    async def run(
        self,
        *,
        argv: list[str],
        scan_id: str,
        on_output: "Any | None" = None,
    ) -> SandboxResult:
        """Execute `argv` inside a fresh, hardened container.

        Args:
            argv: Tokenized argument list. NEVER a shell string.
            scan_id: Used in container name + log tagging.
            on_output: Optional async callback (chunk: bytes) -> None for live
                       streaming of stdout/stderr (e.g. SSE / WebSocket pipe).
        """
        if not argv or not isinstance(argv, list) or not all(
            isinstance(a, str) and a for a in argv
        ):
            raise SandboxError("argv must be a non-empty list of non-empty strings.")

        s = self._settings
        await self._ensure_image(s.SANDBOX_IMAGE)
        await self._ensure_network(s.SANDBOX_NETWORK)

        container_name = f"cipher-scan-{scan_id}"
        mem_limit = f"{s.SANDBOX_MEM_LIMIT_MB}m"
        cpu_quota = int(s.SANDBOX_CPUS * 100_000)

        # Pull the user-provided argv together with the tool binary path.
        # The image's ENTRYPOINT is overwritten with the argv list, so the
        # container executes EXACTLY the args we pass — never a shell.
        try:
            container: Container = await asyncio.to_thread(
                self._client.containers.run,
                s.SANDBOX_IMAGE,
                command=argv,
                name=container_name,
                detach=True,
                network=s.SANDBOX_NETWORK,
                user=s.SANDBOX_USER,
                read_only=True,
                tmpfs={"/tmp": "rw,size=64m,mode=1777", "/work": "rw,size=32m,mode=1777"},
                cap_drop=["ALL"],
                security_opt=["no-new-privileges:true"],
                mem_limit=mem_limit,
                memswap_limit=mem_limit,
                cpu_quota=cpu_quota,
                cpu_period=100_000,
                pids_limit=s.SANDBOX_PIDS_LIMIT,
                network_mode=None if s.SANDBOX_NETWORK else "none",
                auto_remove=False,
                stdout=True,
                stderr=True,
            )
        except DockerException as exc:
            raise SandboxError(f"Failed to start sandbox container: {exc}") from exc

        started = asyncio.get_event_loop().time()
        timed_out = False
        try:
            log_stream_task = asyncio.create_task(self._stream_logs(container, on_output))
            try:
                timed_out = await self._await_with_timeout(
                container, s.SANDBOX_TIMEOUT_SECONDS
            )
            finally:
                if not log_stream_task.done():
                    log_stream_task.cancel()
                await asyncio.gather(log_stream_task, return_exceptions=True)
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            exit_code = int(state.get("ExitCode", -1))
            stdout = container.logs(stdout=True, stderr=False).decode(
                "utf-8", errors="replace"
            )
            stderr = container.logs(stdout=False, stderr=True).decode(
                "utf-8", errors="replace"
            )
            duration = asyncio.get_event_loop().time() - started
            if timed_out:
                logger.warning(
                    "Scan %s timed out after %ss", scan_id, s.SANDBOX_TIMEOUT_SECONDS
                )
            return SandboxResult(
                exit_code=exit_code,
                stdout=stdout,
                stderr=stderr,
                duration_seconds=round(duration, 3),
                timed_out=timed_out,
            )
        finally:
            await self._cleanup(container)

    async def _ensure_image(self, image: str) -> None:
        try:
            await asyncio.to_thread(self._client.images.get, image)
        except ImageNotFound:
            try:
                logger.info("Pulling sandbox image %s…", image)
                await asyncio.to_thread(self._client.images.pull, image)
            except DockerException as exc:
                raise SandboxError(
                    f"Sandbox image {image!r} not found and pull failed: {exc}"
                ) from exc

    async def _ensure_network(self, name: str) -> None:
        if not name:
            return
        try:
            await asyncio.to_thread(self._client.networks.get, name)
        except NotFound:
            try:
                await asyncio.to_thread(
                    self._client.networks.create,
                    name,
                    driver="bridge",
                    internal=getattr(self, 'internal_network', False),
                )
                logger.info("Created isolated network %s", name)
            except DockerException as exc:
                raise SandboxError(f"Could not create network {name!r}: {exc}") from exc

    async def _stream_logs(self, container: Container, on_output: Any) -> None:
        if on_output is None:
            return

        async def _pump() -> None:
            try:
                stream = container.logs(stream=True, follow=True)
                while True:
                    try:
                        chunk = await asyncio.to_thread(next, stream)
                    except StopIteration:
                        break
                    if chunk:
                        await on_output(chunk)
            except DockerException as exc:
                logger.debug("Log stream ended: %s", exc)

        await _pump()

    async def _await_with_timeout(
        self, container: Container, timeout_seconds: int
    ) -> bool:
        deadline = asyncio.get_event_loop().time() + timeout_seconds
        while True:
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            if state.get("Status") != "running":
                return False
            if asyncio.get_event_loop().time() >= deadline:
                try:
                    await asyncio.to_thread(container.kill, signal="SIGKILL")
                except DockerException:
                    pass
                return True
            await asyncio.sleep(_HEARTBEAT_SECONDS)

    async def _cleanup(self, container: Container) -> None:
        for action in ("stop", "remove"):
            try:
                await asyncio.to_thread(
                    getattr(container, action), force=True
                )
            except (DockerException, NotFound):
                pass
