"""Hardened Docker sandbox runner (cap_drop=ALL, no-new-privileges, read-only
rootfs, mem/cpu/pids limits, isolated network, tokenized argv only).

The runner NEVER uses shell=True. It submits the argv as a list of strings
to the container via Docker SDK's `containers.run(command=argv_list)` API.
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
MAX_OUTPUT_BYTES = 512_000


@dataclass(frozen=True)
class SandboxResult:
    """Outcome of one containerized tool execution."""

    exit_code: int
    stdout: str
    stderr: str
    duration_seconds: float
    timed_out: bool = False


def _decode_bounded(data: bytes, limit: int = MAX_OUTPUT_BYTES) -> str:
    if len(data) <= limit:
        return data.decode("utf-8", errors="replace")
    head = data[:limit].decode("utf-8", errors="replace")
    return f"{head}\n... [TRUNCATED: {len(data)} bytes total] ..."


class SandboxRunner:
    """Async wrapper around the synchronous Docker SDK via thread executor."""

    def __init__(self, *, internal_network: bool = False) -> None:
        self._settings = get_settings()
        self.internal_network = internal_network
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
        on_output: Any | None = None,
    ) -> SandboxResult:
        """Execute `argv` inside a fresh, hardened container.

        Args:
            argv: Tokenized argument list. NEVER a shell string.
            scan_id: Used in container name + log tagging.
            on_output: Optional async callback (chunk: bytes) -> None for live
                       streaming of stdout/stderr (e.g. SSE / WebSocket pipe).
        """
        if (
            not argv
            or not isinstance(argv, list)
            or not all(isinstance(a, str) and a for a in argv)
        ):
            raise SandboxError("argv must be a non-empty list of non-empty strings.")

        s = self._settings
        await self._ensure_image(s.SANDBOX_IMAGE)
        await self._ensure_network(s.SANDBOX_NETWORK)

        container_name = f"cipher-scan-{scan_id}"
        mem_limit = f"{s.SANDBOX_MEM_LIMIT_MB}m"
        cpu_quota = int(s.SANDBOX_CPUS * 100_000)

        run_kwargs: dict[str, Any] = {
            "command": argv,
            "name": container_name,
            "detach": True,
            "user": s.SANDBOX_USER,
            "read_only": True,
            "tmpfs": {
                "/tmp": "rw,size=64m,mode=1777",
                "/work": "rw,size=32m,mode=1777",
            },
            "cap_drop": ["ALL"],
            "security_opt": ["no-new-privileges:true"],
            "mem_limit": mem_limit,
            "memswap_limit": mem_limit,
            "cpu_quota": cpu_quota,
            "cpu_period": 100_000,
            "pids_limit": s.SANDBOX_PIDS_LIMIT,
            "auto_remove": False,
            "stdout": True,
            "stderr": True,
        }
        if s.SANDBOX_NETWORK:
            run_kwargs["network"] = s.SANDBOX_NETWORK
        else:
            run_kwargs["network_mode"] = "none"

        try:
            container: Container = await asyncio.to_thread(
                self._client.containers.run,
                s.SANDBOX_IMAGE,
                **run_kwargs,
            )
        except DockerException as exc:
            raise SandboxError(f"Failed to start sandbox container: {exc}") from exc

        loop = asyncio.get_running_loop()
        started = loop.time()
        timed_out = False
        try:
            log_stream_task = asyncio.create_task(
                self._stream_logs(container, on_output)
            )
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

            stdout_raw, stderr_raw = await asyncio.to_thread(self._read_logs, container)
            stdout = _decode_bounded(stdout_raw)
            stderr = _decode_bounded(stderr_raw)

            duration = loop.time() - started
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

    @staticmethod
    def _read_logs(container: Container) -> tuple[bytes, bytes]:
        stdout_raw = container.logs(stdout=True, stderr=False)
        stderr_raw = container.logs(stdout=False, stderr=True)
        return (
            stdout_raw if isinstance(stdout_raw, bytes) else b"",
            stderr_raw if isinstance(stderr_raw, bytes) else b"",
        )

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
                    internal=self.internal_network,
                )
                logger.info("Created isolated network %s", name)
            except DockerException as exc:
                raise SandboxError(f"Could not create network {name!r}: {exc}") from exc

    async def _stream_logs(self, container: Container, on_output: Any) -> None:
        if on_output is None:
            return

        def _next_chunk(iterator: Any) -> bytes | None:
            try:
                item = next(iterator)
                return item if isinstance(item, bytes) else None
            except StopIteration:
                return None

        try:
            stream = await asyncio.to_thread(
                lambda: container.logs(stream=True, follow=True)
            )
            while True:
                chunk = await asyncio.to_thread(_next_chunk, stream)
                if chunk is None:
                    break
                if chunk:
                    await on_output(chunk)
        except asyncio.CancelledError:
            raise
        except DockerException as exc:
            logger.debug("Log stream ended: %s", exc)

    async def _await_with_timeout(
        self, container: Container, timeout_seconds: int
    ) -> bool:
        loop = asyncio.get_running_loop()
        deadline = loop.time() + timeout_seconds
        while True:
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            if state.get("Status") != "running":
                return False
            if loop.time() >= deadline:
                try:
                    await asyncio.to_thread(container.kill, signal="SIGKILL")
                except DockerException:
                    pass
                return True
            await asyncio.sleep(_HEARTBEAT_SECONDS)

    async def _cleanup(self, container: Container) -> None:
        try:
            await asyncio.to_thread(container.remove, force=True)
        except (DockerException, NotFound):
            pass
