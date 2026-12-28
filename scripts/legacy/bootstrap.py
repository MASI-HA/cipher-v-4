from sqlalchemy import String
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER Backend bootstrap (cross-platform Python edition).
No PowerShell, no ExecutionPolicy, no shell quoting issues.

Run from anywhere — auto-detects the backend/ folder:

    py bootstrap.py            # full setup + start server
    py bootstrap.py --skip-docker
    py bootstrap.py --run-tests
    py bootstrap.py --skip-start
    py bootstrap.py --skip-migrate
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

CYAN = "\033[36m"
GREEN = "\033[32m"
YELLOW = "\033[33m"
RED = "\033[31m"
RESET = "\033[0m"

if os.name == "nt":
    os.system("")  # enable ANSI in Windows console


def step(msg: str) -> None:
    print(f"\n{CYAN}==> {msg}{RESET}")


def ok(msg: str) -> None:
    print(f"    {GREEN}[OK]{RESET} {msg}")


def warn(msg: str) -> None:
    print(f"    {YELLOW}[!] {msg}{RESET}")


def err(msg: str) -> None:
    print(f"    {RED}[X]  {msg}{RESET}")


def run(
    cmd: list[str],
    *,
    cwd: Path | None = None,
    env: dict | None = None,
    check: bool = True,
    quiet: bool = False,
) -> int:
    """Run a command; print stdout/stderr only on failure."""
    if not quiet:
        print(f"    $ {' '.join(cmd)}")
    result = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)
    if result.returncode != 0:
        if result.stdout:
            print(result.stdout[-2000:])
        if result.stderr:
            print(result.stderr[-2000:])
        if check:
            raise SystemExit(result.returncode)
    return result.returncode


def find_python() -> tuple[str, str]:
    """Find a Python interpreter, preferring 3.12 then 3.11 then 3.10.

    Returns (executable_name, version_str). Prefers versions that have
    pre-built wheels for pydantic-core / asyncpg (i.e. NOT 3.13/3.14 yet).
    """
    # Prefer a specific known-good version first via the py launcher.
    for ver in ("3.12", "3.11", "3.10"):
        try:
            result = subprocess.run(
                ["py", f"-{ver}", "--version"],
                capture_output=True,
                text=True,
                timeout=5,
            )
            version_str = (result.stdout + result.stderr).strip()
            if result.returncode == 0 and "Python 3." in version_str:
                return f"py -{ver}", version_str
        except Exception:
            continue

    # Fall back to whatever 'python' / 'python3' resolves to.
    for candidate in ("python", "python3"):
        if shutil.which(candidate):
            try:
                result = subprocess.run(
                    [candidate, "--version"], capture_output=True, text=True, timeout=5
                )
                version_str = (result.stdout + result.stderr).strip()
                if "Python 3." in version_str:
                    # Warn if it's 3.13+ — pydantic-core may not have wheels yet.
                    parts = version_str.replace("Python ", "").split(".")
                    if len(parts) >= 2:
                        try:
                            minor_int = int(parts[1])
                            if int(parts[0]) == 3 and minor_int >= 13:
                                warn(
                                    f"{version_str} detected — pydantic-core/asyncpg may need compiling."
                                )
                                print(
                                    "    Install Python 3.12 from https://www.python.org/downloads/"
                                )
                                print(
                                    "    Then re-run this script — it will auto-pick 3.12."
                                )
                        except Exception:
                            pass
                    return candidate, version_str
            except Exception:
                continue
    err("No Python 3.x found on PATH. Install Python 3.12 from https://python.org")
    raise SystemExit(2)


def _split_command(cmd: str) -> list[str]:
    """Split a command string like 'py -3.12' into a list."""
    return cmd.split()


def find_backend_dir(start: Path | None = None) -> Path:
    """Auto-detect the backend/ folder containing app/main.py."""
    start = start or Path(__file__).resolve().parent
    # Case 1: we are inside backend/ already
    if (start / "app" / "main.py").exists():
        return start
    # Case 2: we are in project root, backend/ is a sibling
    if (start / "backend" / "app" / "main.py").exists():
        return start / "backend"
    # Case 3: search parents
    for parent in start.parents:
        if (parent / "backend" / "app" / "main.py").exists():
            return parent / "backend"
        if (parent / "app" / "main.py").exists():
            return parent
    err(f"Could not locate app/main.py from {start}")
    print("    Place bootstrap.py either in <project>/ or in <project>/backend/")
    raise SystemExit(1)


def detect_venv_python(backend_dir: Path) -> Path:
    """Return path to venv's python.exe (Windows) or python (Unix)."""
    if os.name == "nt":
        return backend_dir / ".venv" / "Scripts" / "python.exe"
    return backend_dir / ".venv" / "bin" / "python"


def create_venv(python_cmd: str, backend_dir: Path) -> Path:
    """Create venv if missing; return path to venv python.

    python_cmd may be a multi-token command like 'py -3.12'.
    """
    venv_python = detect_venv_python(backend_dir)
    if venv_python.exists():
        ok("venv already exists — skipping creation")
        return venv_python
    step(f"Creating virtual environment at {backend_dir / '.venv'}")
    run([*_split_command(python_cmd), "-m", "venv", ".venv"], cwd=backend_dir)
    if not venv_python.exists():
        err(f"venv creation failed — {venv_python} not found")
        raise SystemExit(3)
    ok("venv created")
    return venv_python


def pip_install(venv_python: Path, backend_dir: Path, *requirements: str) -> None:
    """Run pip install via venv python."""
    args = [str(venv_python), "-m", "pip", "install"]
    for req in requirements:
        args.extend(["-r", req])
    args.append("--quiet")
    run(args, cwd=backend_dir)


def upgrade_pip(venv_python: Path, backend_dir: Path) -> None:
    step("Upgrading pip, setuptools, wheel")
    run(
        [
            str(venv_python),
            "-m",
            "pip",
            "install",
            "--upgrade",
            "pip",
            "setuptools",
            "wheel",
            "--quiet",
        ],
        cwd=backend_dir,
    )
    ok("pip upgraded")


def docker_daemon_ok() -> bool:
    if not shutil.which("docker"):
        return False
    try:
        result = subprocess.run(
            ["docker", "version"], capture_output=True, text=True, timeout=10
        )
        return result.returncode == 0
    except Exception:
        return False


def docker_image_exists(image: str) -> bool:
    try:
        result = subprocess.run(
            ["docker", "image", "inspect", image],
            capture_output=True,
            text=True,
            timeout=10,
        )
        return result.returncode == 0
    except Exception:
        return False


def build_sandbox(backend_dir: Path) -> None:
    step("Checking Docker daemon")
    if not docker_daemon_ok():
        warn("Docker daemon not reachable — skipping sandbox image build")
        print("    Start Docker Desktop, then run:")
        print(
            f"      docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile {backend_dir}/sandbox"
        )
        return
    ok("Docker daemon reachable")
    if docker_image_exists("cipher/kali-sandbox:latest"):
        ok("cipher/kali-sandbox:latest already built — skipping")
        return
    step("Building Kali sandbox image (this may take a few minutes)")
    sandbox_dir = backend_dir / "sandbox"
    dockerfile = sandbox_dir / "Dockerfile"
    run(
        [
            "docker",
            "build",
            "-t",
            "cipher/kali-sandbox:latest",
            "-f",
            str(dockerfile),
            str(sandbox_dir),
        ]
    )
    ok("sandbox image built")


def read_env_var(backend_dir: Path, key: str) -> str | None:
    """Read a var from backend/.env or environment."""
    if key in os.environ:
        return os.environ[key]
    env_file = backend_dir / ".env"
    if not env_file.exists():
        return None
    for line in env_file.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line.startswith("#") or "=" not in line:
            continue
        k, _, v = line.partition("=")
        if k.strip() == key:
            return v.strip().strip('"').strip("'")
    return None


def probe_database(backend_dir: Path) -> None:
    step("Probing DATABASE_URL")
    db_url = read_env_var(backend_dir, "DATABASE_URL")
    if not db_url:
        err("DATABASE_URL not set in env or .env")
        raise SystemExit(7)
    ok(f"DATABASE_URL = {db_url}")
    if db_url.startswith(("postgresql", "postgres")):
        # extract host:port
        import re

        match = re.search(r"://[^@]+@([^:/]+)(?::(\d+))?", db_url)
        if match:
            host = match.group(1)
            port = int(match.group(2)) if match.group(2) else 5432
            step(f"Probing PostgreSQL at {host}:{port}")
            try:
                import socket

                sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                sock.settimeout(3)
                result = sock.connect_ex((host, port))
                sock.close()
                if result == 0:
                    ok(f"TCP reachable on {host}:{port}")
                else:
                    warn(f"PostgreSQL not reachable on {host}:{port}")
                    print("    Start PostgreSQL, e.g.:")
                    print("      docker run -d --name cipher-postgres \\")
                    print(
                        "        -e POSTGRES_USER=cipher -e POSTGRES_PASSWORD=cipher \\"
                    )
                    print(
                        "        -e POSTGRES_DB=cipher -p 5432:5432 postgres:16-alpine"
                    )
            except Exception as exc:
                warn(f"TCP probe failed: {exc}")
    elif db_url.startswith("sqlite"):
        ok("SQLite mode — no external server needed")


def run_alembic(venv_python: Path, backend_dir: Path) -> None:
    step("Running alembic upgrade head")
    run([str(venv_python), "-m", "alembic", "upgrade", "head"], cwd=backend_dir)
    ok("migrations applied")


def run_tests(venv_python: Path, backend_dir: Path) -> int:
    step("Running pytest -v")
    return run([str(venv_python), "-m", "pytest", "-v"], cwd=backend_dir, check=False)


def start_uvicorn(venv_python: Path, backend_dir: Path) -> None:
    step("Starting uvicorn on http://localhost:8000")
    print("    Press Ctrl+C to stop.")
    print("    Docs:    http://localhost:8000/api/docs")
    print("    OpenAPI: http://localhost:8000/api/openapi.json")
    print("    Health:  http://localhost:8000/api/v1/health")
    # Run in foreground (no capture) so logs stream live.
    proc = subprocess.Popen(
        [
            str(venv_python),
            "-m",
            "uvicorn",
            "app.main:app",
            "--reload",
            "--host",
            "0.0.0.0",
            "--port",
            "8000",
        ],
        cwd=backend_dir,
    )
    try:
        proc.wait()
    except KeyboardInterrupt:
        proc.terminate()
        proc.wait()


def main() -> int:
    parser = argparse.ArgumentParser(
        description="CIPHER Backend bootstrap (cross-platform)."
    )
    parser.add_argument(
        "--skip-docker", action="store_true", help="skip the Docker sandbox image build"
    )
    parser.add_argument(
        "--skip-migrate", action="store_true", help="skip alembic upgrade head"
    )
    parser.add_argument(
        "--skip-start", action="store_true", help="do not start uvicorn after setup"
    )
    parser.add_argument(
        "--run-tests",
        action="store_true",
        help="run pytest instead of starting the server",
    )
    args = parser.parse_args()

    print("=" * 72)
    print("  CIPHER Backend Bootstrap (Python edition)")
    print("=" * 72)

    backend_dir = find_backend_dir()
    ok(f"Working directory: {backend_dir}")

    # 1. Python interpreter
    step("Detecting Python interpreter")
    python_cmd, version = find_python()
    ok(f"Using {version} ({python_cmd})")

    # 2. venv
    venv_python = create_venv(python_cmd, backend_dir)

    # 3. pip upgrade
    upgrade_pip(venv_python, backend_dir)

    # 4. requirements
    step("Installing requirements.txt")
    pip_install(venv_python, backend_dir, "requirements.txt")
    ok("production deps installed")

    step("Installing requirements-dev.txt")
    pip_install(venv_python, backend_dir, "requirements-dev.txt")
    ok("dev deps installed")

    # 5. Docker sandbox image
    if not args.skip_docker:
        build_sandbox(backend_dir)
    else:
        warn("Docker step skipped (--skip-docker)")

    # 6. Database probe
    probe_database(backend_dir)

    # 7. Alembic migration
    if not args.skip_migrate:
        run_alembic(venv_python, backend_dir)
    else:
        warn("Migration step skipped (--skip-migrate)")

    # 8. Tests or server
    if args.run_tests:
        code = run_tests(venv_python, backend_dir)
        if code == 0:
            ok("tests passed")
        else:
            err("tests failed")
        return code

    if not args.skip_start:
        start_uvicorn(venv_python, backend_dir)
    else:
        warn("Server start skipped (--skip-start)")
        print()
        print(f"{GREEN}Bootstrap complete. To start the server now:{RESET}")
        print(f"  {venv_python} -m uvicorn app.main:app --reload --port 8000")

    print()
    print(f"{GREEN}Done.{RESET}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
