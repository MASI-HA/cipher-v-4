#!/usr/bin/env python3
"""
CIPHER :: Ultimate Complete Markdown Snapshot (Professional Edition)

Generates a complete, navigable Markdown snapshot of a project:
- Directory tree
- Table of contents with anchors
- Full file contents in fenced code blocks
- Optional .gitignore enforcement
- Rich CLI, structured logging, and detailed stats

Usage:
    python generate_snapshot.py
    python generate_snapshot.py --root ./myproject --output SNAPSHOT.md
    python generate_snapshot.py --use-gitignore --verbose
"""

from __future__ import annotations

import argparse
import fnmatch
import logging
import os
import re
import sys
import time
from collections.abc import Iterable, Iterator
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

DEFAULT_OUTPUT_FILE = "PROJECT_SNAPSHOT.md"

IGNORE_DIRS: set[str] = {
    "node_modules",
    ".next",
    ".venv",
    "venv",
    "__pycache__",
    ".git",
    "_archive",
    "_legacy",
    ".idea",
    ".vscode",
    "dist",
    "build",
    ".mypy_cache",
    ".pytest_cache",
    ".ruff_cache",
    ".tox",
    "coverage",
    ".turbo",
    ".parcel-cache",
    ".cache",
}

IGNORE_FILES: set[str] = {
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    ".env",
    ".env.local",
    ".env.production",
    "cipher.db",
    "test.db",
    DEFAULT_OUTPUT_FILE,
    "generate_snapshot.py",
    "generate_snapshot_final.py",
    "README.md",
    ".DS_Store",
    "Thumbs.db",
}

TEXT_EXTENSIONS: set[str] = {
    ".py",
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".mjs",
    ".cjs",
    ".json",
    ".css",
    ".scss",
    ".sass",
    ".less",
    ".md",
    ".mdx",
    ".html",
    ".htm",
    ".xml",
    ".svg",
    ".yml",
    ".yaml",
    ".toml",
    ".ini",
    ".cfg",
    ".conf",
    ".txt",
    ".sh",
    ".bash",
    ".zsh",
    ".ps1",
    ".bat",
    ".cmd",
    ".sql",
    ".graphql",
    ".gql",
    ".prisma",
    ".proto",
    ".go",
    ".rs",
    ".java",
    ".kt",
    ".swift",
    ".rb",
    ".php",
    ".c",
    ".h",
    ".cpp",
    ".hpp",
    ".cs",
    ".vue",
    ".svelte",
}

SPECIAL_FILENAMES: set[str] = {
    "Dockerfile",
    "Makefile",
    "Procfile",
    "Vagrantfile",
    "Jenkinsfile",
    ".gitignore",
    ".dockerignore",
    ".editorconfig",
    ".prettierrc",
    ".eslintrc",
    "tsconfig.json",
    "pyproject.toml",
}

LANG_MAP: dict[str, str] = {
    ".py": "python",
    ".ts": "typescript",
    ".tsx": "tsx",
    ".js": "javascript",
    ".jsx": "jsx",
    ".mjs": "javascript",
    ".cjs": "javascript",
    ".json": "json",
    ".css": "css",
    ".scss": "scss",
    ".sass": "sass",
    ".less": "less",
    ".md": "markdown",
    ".mdx": "mdx",
    ".html": "html",
    ".htm": "html",
    ".xml": "xml",
    ".svg": "xml",
    ".yml": "yaml",
    ".yaml": "yaml",
    ".toml": "toml",
    ".ini": "ini",
    ".cfg": "ini",
    ".conf": "ini",
    ".txt": "text",
    ".sh": "bash",
    ".bash": "bash",
    ".zsh": "bash",
    ".ps1": "powershell",
    ".bat": "batch",
    ".cmd": "batch",
    ".sql": "sql",
    ".graphql": "graphql",
    ".gql": "graphql",
    ".prisma": "prisma",
    ".proto": "protobuf",
    ".go": "go",
    ".rs": "rust",
    ".java": "java",
    ".kt": "kotlin",
    ".swift": "swift",
    ".rb": "ruby",
    ".php": "php",
    ".c": "c",
    ".h": "c",
    ".cpp": "cpp",
    ".hpp": "cpp",
    ".cs": "csharp",
    ".vue": "vue",
    ".svelte": "svelte",
    "Dockerfile": "dockerfile",
    "Makefile": "makefile",
    ".gitignore": "gitignore",
    ".dockerignore": "gitignore",
}

# ---------------------------------------------------------------------------
# Data models
# ---------------------------------------------------------------------------


@dataclass
class SnapshotStats:
    included: int = 0
    skipped: int = 0
    errors: int = 0
    total_bytes: int = 0
    skipped_reasons: dict[str, int] = field(default_factory=dict)

    def record_skip(self, reason: str) -> None:
        self.skipped += 1
        self.skipped_reasons[reason] = self.skipped_reasons.get(reason, 0) + 1


# ---------------------------------------------------------------------------
# Core helpers
# ---------------------------------------------------------------------------


class GitIgnoreMatcher:
    """Minimal .gitignore matcher (supports basic patterns)."""

    def __init__(self, patterns: Iterable[str]):
        self._patterns: list[tuple[bool, bool, str]] = []
        for raw in patterns:
            line = raw.strip()
            if not line or line.startswith("#"):
                continue
            negate = line.startswith("!")
            if negate:
                line = line[1:]
            dir_only = line.endswith("/")
            if dir_only:
                line = line.rstrip("/")
            self._patterns.append((negate, dir_only, line))

    @classmethod
    def from_file(cls, path: Path) -> GitIgnoreMatcher:
        if not path.is_file():
            return cls([])
        return cls(path.read_text(encoding="utf-8", errors="ignore").splitlines())

    def is_ignored(self, rel_path: Path, is_dir: bool) -> bool:
        rel_str = rel_path.as_posix()
        ignored = False
        for negate, dir_only, pattern in self._patterns:
            if dir_only and not is_dir:
                # dir pattern still matches files inside that dir
                if not rel_str.startswith(pattern + "/") and not fnmatch.fnmatch(
                    rel_str, pattern + "/*"
                ):
                    continue
            if fnmatch.fnmatch(rel_str, pattern) or fnmatch.fnmatch(
                rel_path.name, pattern
            ):
                ignored = not negate
        return ignored


def should_ignore(
    path: Path,
    rel_root: Path,
    gitignore: GitIgnoreMatcher | None,
    extra_globs: list[str],
) -> str | None:
    """Return a reason string if the path should be ignored, else None."""
    if path.name.startswith("_backup_"):
        return "backup"
    if path.is_dir() and path.name in IGNORE_DIRS:
        return "ignored_dir"
    if path.is_file() and path.name in IGNORE_FILES:
        return "ignored_file"

    if extra_globs:
        rel = path.relative_to(rel_root).as_posix()
        for g in extra_globs:
            if fnmatch.fnmatch(rel, g) or fnmatch.fnmatch(path.name, g):
                return "extra_glob"

    if gitignore is not None:
        try:
            rel = path.relative_to(rel_root)
        except ValueError:
            rel = Path(path.name)
        if gitignore.is_ignored(rel, path.is_dir()):
            return "gitignore"

    return None


def is_text_file(path: Path, include_ext: set[str] | None = None) -> bool:
    if path.name in SPECIAL_FILENAMES:
        return True
    ext = path.suffix.lower()
    if include_ext is not None:
        return ext in include_ext
    return ext in TEXT_EXTENSIONS


def detect_language(path: Path) -> str:
    if path.name in LANG_MAP:
        return LANG_MAP[path.name]
    return LANG_MAP.get(path.suffix.lower(), "")


def collapse_blank_lines(content: str) -> str:
    """Collapse 3+ consecutive newlines into 2 — safe for most code, preserves structure."""
    return re.sub(r"\n{3,}", "\n\n", content)


def read_text_safely(path: Path) -> tuple[str | None, str | None]:
    """Return (content, encoding_used) or (None, None) on failure."""
    for enc in ("utf-8", "utf-8-sig", "latin-1"):
        try:
            return path.read_text(encoding=enc), enc
        except (UnicodeDecodeError, UnicodeError):
            continue
        except OSError:
            return None, None
    return None, None


def build_tree(
    dir_path: Path,
    rel_root: Path,
    gitignore: GitIgnoreMatcher | None,
    extra_globs: list[str],
    prefix: str = "",
) -> str:
    tree_str = ""
    try:
        entries = sorted(
            [
                e
                for e in dir_path.iterdir()
                if should_ignore(e, rel_root, gitignore, extra_globs) is None
            ],
            key=lambda x: (x.is_file(), x.name.lower()),
        )
    except PermissionError:
        return ""

    for i, entry in enumerate(entries):
        is_last = i == len(entries) - 1
        connector = "└── " if is_last else "├── "
        tree_str += f"{prefix}{connector}{entry.name}{'/' if entry.is_dir() else ''}\n"
        if entry.is_dir():
            extension = "    " if is_last else "│   "
            tree_str += build_tree(
                entry, rel_root, gitignore, extra_globs, prefix + extension
            )
    return tree_str


def iter_files(
    root: Path, gitignore: GitIgnoreMatcher | None, extra_globs: list[str]
) -> Iterator[Path]:
    for dirpath, dirnames, filenames in os.walk(root):
        current = Path(dirpath)
        dirnames[:] = sorted(
            d
            for d in dirnames
            if should_ignore(current / d, root, gitignore, extra_globs) is None
        )
        for filename in sorted(filenames):
            yield current / filename


def anchor_for(rel_path: str) -> str:
    slug = rel_path.lower()
    slug = re.sub(r"[^\w\s-]", "", slug)
    slug = re.sub(r"\s+", "-", slug)
    return f"file-{slug}"


# ---------------------------------------------------------------------------
# Snapshot generation
# ---------------------------------------------------------------------------


def generate_snapshot(
    root: Path,
    output: Path,
    use_gitignore: bool,
    extra_globs: list[str],
    include_ext: set[str] | None,
    dry_run: bool,
    verbose: bool,
) -> SnapshotStats:
    logger = logging.getLogger("snapshot")
    stats = SnapshotStats()
    started = time.time()

    gitignore = (
        GitIgnoreMatcher.from_file(root / ".gitignore") if use_gitignore else None
    )

    logger.info("Scanning %s ...", root)
    logger.info("Output target: %s", output)

    # Pre-scan to build file list (so TOC & tree are consistent)
    file_paths: list[Path] = []
    for p in iter_files(root, gitignore, extra_globs):
        reason = should_ignore(p, root, gitignore, extra_globs)
        if reason:
            stats.record_skip(reason)
            continue
        if not is_text_file(p, include_ext):
            stats.record_skip("non_text")
            continue
        file_paths.append(p)

    # Build TOC + contents
    toc_lines: list[str] = []
    body_lines: list[str] = []

    for fp in file_paths:
        rel = fp.relative_to(root).as_posix()
        content, enc = read_text_safely(fp)
        if content is None:
            stats.errors += 1
            logger.warning("Could not read %s", rel)
            continue

        content = collapse_blank_lines(content).strip()
        lang = detect_language(fp)
        anchor = anchor_for(rel)

        toc_lines.append(f"- [`{rel}`](#{anchor})")
        body_lines.append(f'<a id="{anchor}"></a>')
        body_lines.append(f"### `{rel}`\n")
        body_lines.append(f"```{lang}\n{content}\n```\n")

        stats.included += 1
        stats.total_bytes += len(content.encode("utf-8", errors="ignore"))
        if verbose and enc not in (None, "utf-8"):
            logger.debug("Decoded %s with %s", rel, enc)

    # Assemble markdown
    md: list[str] = [
        "# CIPHER — Project Snapshot",
        "",
        f"**Generated:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        f"**Root Path:** `{root}`",
        f"**Files Included:** {stats.included}",
        f"**Files Skipped:** {stats.skipped}",
        f"**Total Source Size:** {stats.total_bytes / 1024:.1f} KB",
        "",
        "> Full source included. Dependencies, lock-files, and excessive blank lines were removed.",
        "",
        "---",
        "",
        "## 📂 Directory Structure",
        "",
        "```text",
        f"{root.name}/",
        build_tree(root, root, gitignore, extra_globs).rstrip(),
        "```",
        "",
        "---",
        "",
        "## 📑 Table of Contents",
        "",
        *toc_lines,
        "",
        "---",
        "",
        "## 📄 File Contents",
        "",
        *body_lines,
    ]

    if dry_run:
        logger.info(
            "Dry-run: would write %d bytes to %s",
            len("\n".join(md).encode("utf-8")),
            output,
        )
    else:
        output.write_text("\n".join(md), encoding="utf-8")
        logger.info("Wrote %s", output)

    elapsed = time.time() - started
    logger.info(
        "Done. included=%d skipped=%d errors=%d size=%.1fKB elapsed=%.2fs",
        stats.included,
        stats.skipped,
        stats.errors,
        stats.total_bytes / 1024,
        elapsed,
    )
    if verbose and stats.skipped_reasons:
        logger.info("Skipped breakdown: %s", stats.skipped_reasons)
    return stats


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a complete Markdown snapshot of a project.",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).parent.resolve(),
        help="Project root directory.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=None,
        help=f"Output Markdown file (default: <root>/{DEFAULT_OUTPUT_FILE}).",
    )
    parser.add_argument(
        "--use-gitignore",
        action="store_true",
        help="Respect .gitignore rules if present.",
    )
    parser.add_argument(
        "--exclude-glob",
        action="append",
        default=[],
        help="Additional glob pattern to exclude (repeatable).",
    )
    parser.add_argument(
        "--include-ext",
        action="append",
        default=None,
        help="Restrict to these extensions only (repeatable), e.g. .py",
    )
    parser.add_argument(
        "--dry-run", action="store_true", help="Do not write the output file."
    )
    parser.add_argument(
        "--verbose", "-v", action="store_true", help="Enable debug logging."
    )
    parser.add_argument(
        "--quiet", "-q", action="store_true", help="Suppress non-error logging."
    )
    return parser.parse_args(argv)


def configure_logging(verbose: bool, quiet: bool) -> None:
    level = logging.DEBUG if verbose else (logging.ERROR if quiet else logging.INFO)
    logging.basicConfig(
        level=level,
        format="%(asctime)s | %(levelname)-7s | %(message)s",
        datefmt="%H:%M:%S",
    )


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv if argv is not None else sys.argv[1:])
    configure_logging(args.verbose, args.quiet)

    root: Path = args.root.resolve()
    if not root.is_dir():
        logging.error("Root directory does not exist: %s", root)
        return 2

    output: Path = (args.output or (root / DEFAULT_OUTPUT_FILE)).resolve()

    include_ext: set[str] | None = None
    if args.include_ext:
        include_ext = {
            e.lower() if e.startswith(".") else f".{e.lower()}"
            for e in args.include_ext
        }

    try:
        generate_snapshot(
            root=root,
            output=output,
            use_gitignore=args.use_gitignore,
            extra_globs=args.exclude_glob,
            include_ext=include_ext,
            dry_run=args.dry_run,
            verbose=args.verbose,
        )
    except KeyboardInterrupt:
        logging.error("Interrupted by user.")
        return 130
    return 0


if __name__ == "__main__":
    sys.exit(main())
