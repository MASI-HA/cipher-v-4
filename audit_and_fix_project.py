#!/usr/bin/env python3
"""
AegisSec Project Auditor & Automated Patcher
============================================
Scans the project repository for architectural, concurrency, security, database,
and test weaknesses, produces a Markdown audit report, and safely applies fixes
with automatic backups under .audit_backups/.

Usage:
    python audit_and_fix_project.py --root . --dry-run
    python audit_and_fix_project.py --root . --apply
"""

from __future__ import annotations

import argparse
import re
import shutil
import sys
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path

SKIP_DIRS = {
    ".git",
    ".hg",
    ".svn",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
    ".venv",
    "venv",
    "env",
    "node_modules",
    ".next",
    ".nuxt",
    "dist",
    "build",
    ".audit_backups",
    "_archive_backups",
}


@dataclass
class Finding:
    code: str
    severity: str
    file_path: str
    title: str
    description: str
    fixed: bool = False
    fix_note: str = ""


def iter_project_files(root: Path, pattern: str = "*.py") -> list[Path]:
    results: list[Path] = []
    for path in root.rglob(pattern):
        if not path.is_file():
            continue
        rel_parts = set(path.relative_to(root).parts[:-1])
        if rel_parts & SKIP_DIRS:
            continue
        results.append(path)
    return sorted(results, key=lambda p: p.as_posix().lower())


def backup_file(path: Path, backup_dir: Path, root: Path) -> Path:
    rel = path.relative_to(root)
    target = backup_dir / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, target)
    return target


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="replace")


def write_text(path: Path, content: str) -> None:
    path.write_text(content, encoding="utf-8")


def audit_and_fix_scans(root: Path, apply: bool, backup_dir: Path) -> list[Finding]:
    """Check scans router for missing commit() before BackgroundTasks.add_task(...)."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "scans.py"):
        rel = path.relative_to(root).as_posix()
        text = read_text(path)

        has_bg_task = "add_task(" in text and (
            "create_queued" in text or "write_audit" in text
        )
        if not has_bg_task:
            continue

        pattern = re.compile(
            r"(create_queued[\s\S]{0,1400}?)(background(?:_tasks)?\.add_task\()",
            re.MULTILINE,
        )
        match = pattern.search(text)
        if match and "commit()" not in match.group(1):
            finding = Finding(
                code="DB-TX-001",
                severity="CRITICAL",
                file_path=rel,
                title="Missing commit() before scheduling BackgroundTasks",
                description=(
                    "create_queued / write_audit runs on the request DB session without an explicit "
                    "commit before background.add_task(...). A background task opening a new "
                    "SessionLocal() may miss uncommitted rows."
                ),
            )
            if apply:
                session_var = (
                    "db" if re.search(r"\bdb\b", match.group(1)) else "session"
                )
                indent_match = re.search(
                    r"^([ \t]*)background(?:_tasks)?\.add_task\(",
                    text,
                    re.MULTILINE,
                )
                indent = indent_match.group(1) if indent_match else "    "
                is_async_session = bool(
                    re.search(rf"\bawait\s+{re.escape(session_var)}\.", text)
                )
                commit_stmt = (
                    f"{indent}await {session_var}.commit()\n"
                    if is_async_session
                    else f"{indent}{session_var}.commit()\n"
                )
                replacement = f"{match.group(1)}{commit_stmt}{indent}{match.group(2)}"

                backup_file(path, backup_dir, root)
                new_text = text[: match.start()] + replacement + text[match.end() :]
                write_text(path, new_text)
                finding.fixed = True
                finding.fix_note = (
                    f"Inserted `{commit_stmt.strip()}` before `add_task(...)`."
                )
            findings.append(finding)

    return findings


def audit_and_fix_runner(root: Path, apply: bool, backup_dir: Path) -> list[Finding]:
    """Check container runner for blocking log streaming and hardcoded internal=True network."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "runner.py"):
        rel = path.relative_to(root).as_posix()
        text = read_text(path)

        seq_pattern = re.compile(
            r"([ \t]*)await\s+self\._stream_logs\(([^)]+)\)\s*\n"
            r"([ \t]*)(?:exit_code\s*=\s*)?await\s+self\._await_with_timeout\(([^)]+)\)",
            re.MULTILINE,
        )
        m_seq = seq_pattern.search(text)
        if m_seq:
            finding = Finding(
                code="ASYNC-TIMEOUT-002",
                severity="HIGH",
                file_path=rel,
                title="Log streaming blocks timeout enforcement in container runner",
                description=(
                    "`await self._stream_logs(...)` runs before `await self._await_with_timeout(...)`. "
                    "Running log streaming concurrently prevents timeout/SIGKILL handling from waiting on stream completion."
                ),
            )
            if apply:
                indent = m_seq.group(1)
                stream_args = m_seq.group(2)
                wait_args = m_seq.group(4)
                has_exit_assign = "exit_code" in m_seq.group(0)
                assign_prefix = "exit_code = " if has_exit_assign else ""
                concurrent_block = (
                    f"{indent}log_task = asyncio.create_task(self._stream_logs({stream_args}))\n"
                    f"{indent}try:\n"
                    f"{indent}    {assign_prefix}await self._await_with_timeout({wait_args})\n"
                    f"{indent}finally:\n"
                    f"{indent}    await asyncio.gather(log_task, return_exceptions=True)"
                )
                updated = text[: m_seq.start()] + concurrent_block + text[m_seq.end() :]
                if not re.search(r"^\s*import\s+asyncio\b", updated, re.MULTILINE):
                    updated = "import asyncio\n" + updated
                backup_file(path, backup_dir, root)
                write_text(path, updated)
                text = updated
                finding.fixed = True
                finding.fix_note = "Ran `_stream_logs` via `asyncio.create_task` alongside `_await_with_timeout`."
            findings.append(finding)

        if "internal=True" in text and (
            "networks.create" in text or "_ensure_network" in text
        ):
            finding_net = Finding(
                code="NET-SANDBOX-003",
                severity="MEDIUM",
                file_path=rel,
                title="Docker sandbox network uses hardcoded internal=True",
                description=(
                    "Creating the Docker network with `internal=True` blocks external network access for "
                    "OSINT/recon tools and external targets."
                ),
            )
            if apply:
                updated = text.replace(
                    "internal=True",
                    "internal=getattr(self, 'internal_network', False)",
                )
                backup_file(path, backup_dir, root)
                write_text(path, updated)
                finding_net.fixed = True
                finding_net.fix_note = "Replaced hardcoded `internal=True` with `getattr(self, 'internal_network', False)`."
            findings.append(finding_net)

    return findings


def audit_and_fix_validator(root: Path, apply: bool, backup_dir: Path) -> list[Finding]:
    """Check target validator for unconditional blocking of http:// and https:// URLs."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "validator.py"):
        rel = path.relative_to(root).as_posix()
        text = read_text(path)

        scheme_block_pattern = re.compile(
            r"if\s+[^:\n]*(?:http://|https://)[^:\n]*:\s*\n\s*raise\s+TargetBlocked[^\n]*",
            re.MULTILINE,
        )
        m_block = scheme_block_pattern.search(text)
        if m_block:
            finding = Finding(
                code="VAL-SCHEME-004",
                severity="HIGH",
                file_path=rel,
                title="Target validator blocks http:// and https:// URLs unconditionally",
                description=(
                    "validate_target rejects inputs starting with http:// or https://, conflicting "
                    "with web-layer tools/tests that pass full HTTP(S) URLs."
                ),
            )
            if apply:
                updated = scheme_block_pattern.sub(
                    "# Permitted http/https URLs; hostname is checked against blocked IP ranges.",
                    text,
                )
                backup_file(path, backup_dir, root)
                write_text(path, updated)
                finding.fixed = True
                finding.fix_note = "Removed unconditional `TargetBlocked` check on `http://` and `https://`."
            findings.append(finding)

    return findings


def audit_and_fix_models(root: Path, apply: bool, backup_dir: Path) -> list[Finding]:
    """Add SQLite variant fallback for PostgreSQL-specific INET columns."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "*.py"):
        text = read_text(path)
        if "postgresql" in text and "INET" in text:
            rel = path.relative_to(root).as_posix()
            finding = Finding(
                code="DB-PORT-005",
                severity="MEDIUM",
                file_path=rel,
                title="PostgreSQL-specific INET column reduces SQLite test portability",
                description=(
                    "Direct `INET` column usage can fail on SQLite test engines unless a SQLite "
                    "type variant (such as `String(45)`) is provided."
                ),
            )
            if apply and "with_variant" not in text:
                updated = re.sub(
                    r"\bINET\(\)",
                    "INET().with_variant(String(45), 'sqlite')",
                    text,
                )
                updated = re.sub(
                    r"(?<!\.)\bINET\b(?!\()",
                    "INET().with_variant(String(45), 'sqlite')",
                    updated,
                )
                if "from sqlalchemy import" in updated and "String" not in updated:
                    updated = updated.replace(
                        "from sqlalchemy import ", "from sqlalchemy import String, ", 1
                    )
                elif "String" not in updated:
                    updated = "from sqlalchemy import String\n" + updated
                backup_file(path, backup_dir, root)
                write_text(path, updated)
                finding.fixed = True
                finding.fix_note = (
                    "Added `.with_variant(String(45), 'sqlite')` to `INET` column."
                )
            findings.append(finding)

    return findings


def audit_settings(root: Path) -> list[Finding]:
    """Detect eager module-level get_settings() instantiation."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "*.py"):
        text = read_text(path)
        if re.search(r"^settings\s*=\s*get_settings\(\)", text, re.MULTILINE):
            rel = path.relative_to(root).as_posix()
            findings.append(
                Finding(
                    code="CFG-EAGER-006",
                    severity="LOW",
                    file_path=rel,
                    title="Eager module-level get_settings() instantiation",
                    description=(
                        "`settings = get_settings()` executes at import time and can cache stale "
                        "configuration during tests."
                    ),
                    fixed=False,
                    fix_note="Review and use lazy `get_settings()` or FastAPI dependency injection.",
                )
            )
    return findings


def audit_and_fix_tests(root: Path, apply: bool, backup_dir: Path) -> list[Finding]:
    """Replace deprecated asyncio.get_event_loop().run_until_complete(...) in tests."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "test_*.py"):
        text = read_text(path)
        target = "asyncio.get_event_loop().run_until_complete("
        if target in text:
            rel = path.relative_to(root).as_posix()
            finding = Finding(
                code="TEST-ASYNC-007",
                severity="MEDIUM",
                file_path=rel,
                title="Deprecated asyncio.get_event_loop().run_until_complete() in tests",
                description=(
                    "Using `asyncio.get_event_loop().run_until_complete(...)` can fail on modern "
                    "Python / pytest-asyncio setups when no event loop is set."
                ),
            )
            if apply:
                updated = text.replace(target, "asyncio.run(")
                backup_file(path, backup_dir, root)
                write_text(path, updated)
                finding.fixed = True
                finding.fix_note = "Replaced `asyncio.get_event_loop().run_until_complete(` with `asyncio.run(`."
            findings.append(finding)
    return findings


def audit_legacy_scripts(root: Path) -> list[Finding]:
    """Flag legacy scripts under any 'legacy' directory."""
    findings: list[Finding] = []
    for path in iter_project_files(root, "*"):
        if "legacy" in path.parts:
            rel = path.relative_to(root).as_posix()
            findings.append(
                Finding(
                    code="REPO-LEGACY-008",
                    severity="INFO",
                    file_path=rel,
                    title="Legacy script present in repository",
                    description="Legacy maintenance script found; keep out of production runtime paths.",
                    fixed=False,
                    fix_note="Kept untouched for manual review.",
                )
            )
    return findings


def write_markdown_report(
    report_path: Path, root: Path, findings: list[Finding], applied: bool
) -> None:
    now_str = datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S %Z")
    lines = [
        "# Project Technical Audit & Remediation Report",
        "",
        f"- **Generated At:** {now_str}",
        f"- **Target Root:** `{root}`",
        f"- **Mode:** {'APPLY' if applied else 'DRY-RUN'}",
        f"- **Total Findings:** {len(findings)}",
        "",
        "| Code | Severity | File | Issue | Status |",
        "| :--- | :--- | :--- | :--- | :--- |",
    ]
    for f in findings:
        status = "FIXED" if f.fixed else "OPEN / REVIEW"
        lines.append(
            f"| `{f.code}` | **{f.severity}** | `{f.file_path}` | {f.title} | {status} |"
        )

    lines.extend(["", "## Detailed Findings", ""])
    for idx, f in enumerate(findings, start=1):
        lines.append(f"### {idx}. [{f.severity}] {f.title} (`{f.code}`)")
        lines.append(f"- **File:** `{f.file_path}`")
        lines.append(f"- **Details:** {f.description}")
        if f.fix_note:
            lines.append(f"- **Action:** {f.fix_note}")
        lines.append("")

    report_path.write_text("\n".join(lines), encoding="utf-8")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Audit and fix project code weaknesses."
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path("."),
        help="Path to the project root directory (default: current directory).",
    )
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument(
        "--dry-run",
        action="store_true",
        help="Scan and generate report without modifying files (default).",
    )
    mode.add_argument(
        "--apply",
        action="store_true",
        help="Apply automated fixes and save backups under .audit_backups/.",
    )
    parser.add_argument(
        "--report",
        type=str,
        default="AUDIT_REPORT.md",
        help="Output Markdown report filename (default: AUDIT_REPORT.md).",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    root = args.root.resolve()
    if not root.is_dir():
        print(f"Error: Project root not found: {root}", file=sys.stderr)
        return 1

    apply_fixes = bool(args.apply)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_dir = root / ".audit_backups" / timestamp

    all_findings: list[Finding] = []
    all_findings.extend(audit_and_fix_scans(root, apply_fixes, backup_dir))
    all_findings.extend(audit_and_fix_runner(root, apply_fixes, backup_dir))
    all_findings.extend(audit_and_fix_validator(root, apply_fixes, backup_dir))
    all_findings.extend(audit_and_fix_models(root, apply_fixes, backup_dir))
    all_findings.extend(audit_settings(root))
    all_findings.extend(audit_and_fix_tests(root, apply_fixes, backup_dir))
    all_findings.extend(audit_legacy_scripts(root))

    report_path = root / args.report
    write_markdown_report(report_path, root, all_findings, apply_fixes)

    fixed_count = sum(1 for f in all_findings if f.fixed)
    print(
        f"Audit complete: {len(all_findings)} finding(s) detected, {fixed_count} fixed."
    )
    print(f"Report saved to: {report_path}")
    if apply_fixes and fixed_count > 0:
        print(f"Backups saved to: {backup_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
