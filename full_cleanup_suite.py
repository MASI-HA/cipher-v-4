#!/usr/bin/env python3
"""
AegisSec Comprehensive Full-Repository Cleanup & Remediation Suite
==================================================================
Standalone Python remediation script covering all detected weaknesses
across backend routers, sandbox runner, validator, database models,
eager settings calls, async tests, and legacy scripts.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
import re
import shutil
import sys
from typing import Callable


SKIP_DIRS: set[str] = {
    ".git", ".hg", ".svn", "__pycache__", ".pytest_cache", ".mypy_cache",
    ".ruff_cache", ".venv", "venv", "env", ".tox", "node_modules", ".next",
    ".nuxt", "dist", "build", ".audit_backups", ".cleanup_backups",
    "_archive_backups", "_legacy_archive",
}

ACTIVE_SETTINGS_TARGETS: tuple[str, ...] = (
    "backend/alembic/env.py",
    "backend/app/api/deps.py",
    "backend/app/main.py",
    "backend/app/services/auth.py",
    "backend/app/services/scans.py",
    "backend/app/services/terminal.py",
)


@dataclass
class RemediationRecord:
    rule_id: str
    severity: str
    rel_path: str
    summary: str
    status: str = "DETECTED"
    detail: str = ""
    changes: list[str] = field(default_factory=list)


def now_stamp() -> str:
    return datetime.now().strftime("%Y%m%d_%H%M%S")


def human_now() -> str:
    return datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S %Z")


def is_skipped_path(rel_path: Path, script_name: str) -> bool:
    if set(rel_path.parts) & SKIP_DIRS:
        return True
    if rel_path.name == script_name:
        return True
    return False


def walk_files(root: Path, script_name: str, glob_pattern: str = "*") -> list[Path]:
    found: list[Path] = []
    for p in root.rglob(glob_pattern):
        if not p.is_file():
            continue
        if is_skipped_path(p.relative_to(root), script_name):
            continue
        found.append(p)
    return sorted(found, key=lambda item: item.as_posix().lower())


def read_utf8(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="replace")


def write_utf8(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def make_backup(root: Path, backup_root: Path, file_path: Path) -> Path:
    dest = backup_root / file_path.relative_to(root)
    dest.parent.mkdir(parents=True, exist_ok=True)
    if not dest.exists():
        shutil.copy2(file_path, dest)
    return dest


def ensure_import_line(text: str, import_stmt: str) -> str:
    if re.search(rf"^\s*{re.escape(import_stmt)}\s*$", text, re.MULTILINE):
        return text
    lines = text.splitlines(keepends=True)
    insert_idx = 0
    for idx, line in enumerate(lines):
        s = line.strip()
        if s.startswith("#") or s.startswith('"""') or s.startswith("'''") or s == "":
            insert_idx = idx + 1
            continue
        if s.startswith("from __future__ import"):
            insert_idx = idx + 1
            continue
        break
    lines.insert(insert_idx, import_stmt + "\n")
    return "".join(lines)


def ensure_sqlalchemy_string_import(text: str) -> str:
    if re.search(r"\bString\b", text):
        return text
    m = re.search(r"^(from\s+sqlalchemy(?:\.orm)?\s+import\s+)([^\n]+)$", text, re.MULTILINE)
    if m:
        prefix, imported = m.group(1), m.group(2)
        if not imported.strip().startswith("("):
            return text[: m.start()] + f"{prefix}{imported.rstrip()}, String" + text[m.end() :]
    return ensure_import_line(text, "from sqlalchemy import String")


def fix_scans_commit_before_background(text: str) -> tuple[str, list[str]]:
    notes: list[str] = []
    updated = text
    block_pattern = re.compile(
        r"((?:create_queued|write_audit)[\s\S]{0,1800}?)"
        r"(^[ \t]*)(background(?:_tasks)?\.add_task\()",
        re.MULTILINE,
    )
    match = block_pattern.search(updated)
    if match and "commit()" not in match.group(1):
        snippet = match.group(1)
        indent = match.group(2)
        add_task_call = match.group(3)
        session_var = "db" if re.search(r"\bdb\b", snippet) else "session"
        is_async = bool(re.search(rf"\bawait\s+{re.escape(session_var)}\.", updated))
        commit_line = f"{indent}await {session_var}.commit()\n" if is_async else f"{indent}{session_var}.commit()\n"
        updated = updated[: match.start()] + f"{snippet}{commit_line}{indent}{add_task_call}" + updated[match.end() :]
        notes.append(f"Ensured `{commit_line.strip()}` runs before `add_task(...)`.")
    return updated, notes


def fix_runner_concurrency_and_network(text: str) -> tuple[str, list[str]]:
    notes: list[str] = []
    updated = text
    seq_pattern = re.compile(
        r"^([ \t]*)await\s+self\._stream_logs\(([^)]+)\)\s*\n"
        r"^([ \t]*)(?:([A-Za-z_][A-Za-z0-9_]*)\s*=\s*)?await\s+self\._await_with_timeout\(([^)]+)\)",
        re.MULTILINE,
    )
    m_seq = seq_pattern.search(updated)
    if m_seq:
        indent = m_seq.group(1)
        stream_args = m_seq.group(2)
        assigned_var = m_seq.group(4)
        wait_args = m_seq.group(5)
        lhs = f"{assigned_var} = " if assigned_var else ""
        concurrent_code = (
            f"{indent}log_stream_task = asyncio.create_task(self._stream_logs({stream_args}))\n"
            f"{indent}try:\n"
            f"{indent}    {lhs}await self._await_with_timeout({wait_args})\n"
            f"{indent}finally:\n"
            f"{indent}    if not log_stream_task.done():\n"
            f"{indent}        log_stream_task.cancel()\n"
            f"{indent}    await asyncio.gather(log_stream_task, return_exceptions=True)"
        )
        updated = updated[: m_seq.start()] + concurrent_code + updated[m_seq.end() :]
        updated = ensure_import_line(updated, "import asyncio")
        notes.append("Converted sequential log streaming + timeout wait into concurrent asyncio task.")
    if "internal=True" in updated and "network" in updated.lower():
        updated = updated.replace("internal=True", "internal=getattr(self, 'internal_network', False)")
        notes.append("Replaced hardcoded `internal=True` with configurable `getattr(self, 'internal_network', False)`.")
    return updated, notes


def fix_validator_http_schemes(text: str) -> tuple[str, list[str]]:
    notes: list[str] = []
    updated = text
    scheme_block_re = re.compile(
        r"^([ \t]*)if\s+[^\n:]*(?:http://|https://)[^\n:]*:\s*\n(?:\1[ \t]+[^\n]*\n)+",
        re.MULTILINE,
    )
    if scheme_block_re.search(updated):
        updated = scheme_block_re.sub(
            "# HTTP/HTTPS schemes allowed here; target host/IP is checked by address/SSRF validation.\n",
            updated,
        )
        notes.append("Removed unconditional rejection of http:// and https:// URLs in validator.")
    return updated, notes


def fix_inet_sqlite_variant(text: str) -> tuple[str, list[str]]:
    notes: list[str] = []
    if "INET" not in text or "with_variant" in text:
        return text, notes
    updated = text
    call_pattern = re.compile(r"\bINET\(\)")
    bare_pattern = re.compile(r"(?<![A-Za-z0-9_.])\bINET\b(?!\s*\()")
    changed = False
    if call_pattern.search(updated):
        updated = call_pattern.sub("INET().with_variant(String(45), 'sqlite')", updated)
        changed = True
    if bare_pattern.search(updated):
        updated = bare_pattern.sub("INET().with_variant(String(45), 'sqlite')", updated)
        changed = True
    if changed:
        updated = ensure_sqlalchemy_string_import(updated)
        notes.append("Added `.with_variant(String(45), 'sqlite')` for SQLite test portability.")
    return updated, notes


def fix_eager_module_settings(text: str, rel_path: str) -> tuple[str, list[str]]:
    notes: list[str] = []
    pattern = re.compile(r"^settings\s*=\s*get_settings\(\)\s*$", re.MULTILINE)
    if not pattern.search(text):
        return text, notes
    helper_def = "def get_runtime_settings():\n    return get_settings()"
    updated = pattern.sub(helper_def, text)
    updated = re.sub(r"\bsettings\.", "get_runtime_settings().", updated)
    notes.append(f"Converted eager module-level `settings = get_settings()` to lazy helper in `{rel_path}`.")
    return updated, notes


def fix_deprecated_event_loop_in_tests(text: str) -> tuple[str, list[str]]:
    notes: list[str] = []
    target = "asyncio.get_event_loop().run_until_complete("
    if target not in text:
        return text, notes
    updated = text.replace(target, "asyncio.run(")
    updated = ensure_import_line(updated, "import asyncio")
    notes.append("Replaced `asyncio.get_event_loop().run_until_complete(` with `asyncio.run(`.")
    return updated, notes


def apply_transform_to_file(
    root: Path,
    backup_root: Path,
    file_path: Path,
    rule_id: str,
    severity: str,
    summary: str,
    transform_fn: Callable[[str], tuple[str, list[str]]],
    apply_changes: bool,
) -> RemediationRecord | None:
    rel_posix = file_path.relative_to(root).as_posix()
    original = read_utf8(file_path)
    updated, notes = transform_fn(original)
    if not notes or updated == original:
        return None
    record = RemediationRecord(
        rule_id=rule_id,
        severity=severity,
        rel_path=rel_posix,
        summary=summary,
        status="FIXED" if apply_changes else "PENDING_FIX",
        detail="; ".join(notes),
        changes=notes,
    )
    if apply_changes:
        make_backup(root, backup_root, file_path)
        write_utf8(file_path, updated)
    return record


def audit_legacy_files(
    root: Path,
    backup_root: Path,
    apply_changes: bool,
    archive_legacy: bool,
) -> list[RemediationRecord]:
    records: list[RemediationRecord] = []
    legacy_dir = root / "scripts" / "legacy"
    if not legacy_dir.exists() or not legacy_dir.is_dir():
        return records
    archive_dir = root / "_legacy_archive" / now_stamp()
    for file_path in sorted(legacy_dir.rglob("*"), key=lambda p: p.as_posix().lower()):
        if not file_path.is_file():
            continue
        rel_posix = file_path.relative_to(root).as_posix()
        status = "REVIEW_ONLY"
        detail = "Legacy maintenance script detected under scripts/legacy/."
        if apply_changes and archive_legacy:
            make_backup(root, backup_root, file_path)
            target_path = archive_dir / file_path.relative_to(root / "scripts" / "legacy")
            target_path.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(file_path), str(target_path))
            status = "ARCHIVED"
            detail = f"Archived to `{target_path.relative_to(root).as_posix()}`."
        records.append(
            RemediationRecord(
                rule_id="REPO-LEGACY-008",
                severity="INFO",
                rel_path=rel_posix,
                summary="Legacy repository script isolation",
                status=status,
                detail=detail,
                changes=[detail],
            )
        )
    return records


def write_report(
    report_path: Path,
    root: Path,
    records: list[RemediationRecord],
    applied: bool,
    backup_root: Path | None,
) -> None:
    resolved_count = sum(1 for r in records if r.status in {"FIXED", "ARCHIVED"})
    lines: list[str] = [
        "# Comprehensive Repository Cleanup & Remediation Report",
        "",
        f"- **Generated At:** {human_now()}",
        f"- **Repository Root:** `{root}`",
        f"- **Mode:** {'APPLY' if applied else 'DRY-RUN'}",
        f"- **Total Findings:** {len(records)}",
        f"- **Resolved / Archived:** {resolved_count}",
    ]
    if applied and backup_root is not None:
        lines.append(f"- **Backup Directory:** `{backup_root}`")
    lines.extend(["", "## Summary Table", "", "| Rule ID | Severity | File | Summary | Status |", "| :--- | :--- | :--- | :--- | :--- |"])
    for rec in records:
        lines.append(f"| `{rec.rule_id}` | **{rec.severity}** | `{rec.rel_path}` | {rec.summary} | `{rec.status}` |")
    lines.extend(["", "## Detailed Findings", ""])
    for idx, rec in enumerate(records, start=1):
        lines.append(f"### {idx}. `{rec.rule_id}` — `{rec.rel_path}`")
        lines.append(f"- **Severity:** {rec.severity}")
        lines.append(f"- **Status:** {rec.status}")
        lines.append(f"- **Detail:** {rec.detail}")
        lines.append("")
    write_utf8(report_path, "\n".join(lines).rstrip() + "\n")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Full repository cleanup and remediation script.")
    parser.add_argument("--root", type=Path, default=Path("."), help="Repository root path.")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="Audit without changing files.")
    mode.add_argument("--apply", action="store_true", help="Apply fixes with backups.")
    parser.add_argument("--archive-legacy", action="store_true", help="Archive scripts/legacy/* on --apply.")
    parser.add_argument("--report", type=str, default="CLEANUP_REPORT.md", help="Report output filename.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    root = args.root.resolve()
    if not root.is_dir():
        print(f"Error: Directory not found: {root}", file=sys.stderr)
        return 1
    script_name = Path(__file__).name
    apply_changes = bool(args.apply)
    backup_root = root / ".cleanup_backups" / now_stamp()
    records: list[RemediationRecord] = []

    for path in walk_files(root, script_name, "scans.py"):
        if "services" in path.parts:
            continue
        rec = apply_transform_to_file(
            root, backup_root, path, "DB-TX-001", "CRITICAL",
            "Ensure DB commit before BackgroundTasks.add_task()",
            fix_scans_commit_before_background, apply_changes,
        )
        if rec:
            records.append(rec)

    for path in walk_files(root, script_name, "runner.py"):
        rec = apply_transform_to_file(
            root, backup_root, path, "ASYNC-NET-002", "HIGH",
            "Concurrent log streaming + configurable Docker internal network",
            fix_runner_concurrency_and_network, apply_changes,
        )
        if rec:
            records.append(rec)

    for path in walk_files(root, script_name, "validator.py"):
        rec = apply_transform_to_file(
            root, backup_root, path, "VAL-HTTP-003", "HIGH",
            "Allow http/https URLs while keeping host/IP validation",
            fix_validator_http_schemes, apply_changes,
        )
        if rec:
            records.append(rec)

    for path in walk_files(root, script_name, "*.py"):
        if "legacy" in path.parts or "tests" in path.parts:
            continue
        rec = apply_transform_to_file(
            root, backup_root, path, "DB-INET-004", "MEDIUM",
            "Add SQLite String(45) variant for INET columns",
            fix_inet_sqlite_variant, apply_changes,
        )
        if rec:
            records.append(rec)

    for rel_target in ACTIVE_SETTINGS_TARGETS:
        target_path = root / rel_target
        if target_path.is_file():
            rec = apply_transform_to_file(
                root, backup_root, target_path, "CFG-LAZY-005", "MEDIUM",
                "Replace eager module-level get_settings() with lazy helper",
                lambda txt, rp=rel_target: fix_eager_module_settings(txt, rp), apply_changes,
            )
            if rec:
                records.append(rec)

    for path in walk_files(root, script_name, "test_*.py"):
        rec = apply_transform_to_file(
            root, backup_root, path, "TEST-LOOP-006", "MEDIUM",
            "Replace deprecated get_event_loop().run_until_complete() with asyncio.run()",
            fix_deprecated_event_loop_in_tests, apply_changes,
        )
        if rec:
            records.append(rec)

    records.extend(
        audit_legacy_files(root, backup_root, apply_changes, bool(args.archive_legacy))
    )

    report_path = root / args.report
    write_report(report_path, root, records, apply_changes, backup_root if apply_changes else None)
    print(f"Processed {len(records)} item(s). Mode: {'APPLY' if apply_changes else 'DRY-RUN'}.")
    print(f"Report written to: {report_path}")
    if apply_changes:
        print(f"Backups written to: {backup_root}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
