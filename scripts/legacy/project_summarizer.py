#!/usr/bin/env python3
"""
project_summarizer.py
تولید خلاصه جامع از یک پروژه به صورت فایل Markdown.

Features:
- Recursive directory scan with ignore rules.
- Markdown directory tree.
- File content embedding with language detection.
- Python AST extraction for classes/functions.
- Size limits and error handling.
- CLI via argparse.
"""

import argparse
import ast
import os
import sys
from datetime import datetime
from pathlib import Path

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
DEFAULT_IGNORE_DIRS = {
    ".git",
    ".hg",
    ".svn",
    "__pycache__",
    ".mypy_cache",
    ".pytest_cache",
    ".tox",
    ".venv",
    "venv",
    "env",
    "node_modules",
    "dist",
    "build",
    ".eggs",
    "*.egg-info",
    ".idea",
    ".vscode",
    ".DS_Store",
}

DEFAULT_IGNORE_FILES = {
    "*.pyc",
    "*.pyo",
    "*.pyd",
    "*.so",
    "*.dll",
    "*.dylib",
    "*.exe",
    "*.bin",
    "*.png",
    "*.jpg",
    "*.jpeg",
    "*.gif",
    "*.svg",
    "*.ico",
    "*.pdf",
    "*.zip",
    "*.tar",
    "*.gz",
    "*.7z",
    "*.rar",
    "*.mp3",
    "*.mp4",
    "*.avi",
    "*.mov",
    "*.woff",
    "*.woff2",
    "*.ttf",
    "*.eot",
    "*.lock",
    "*.log",
    "*.tmp",
    "*.bak",
}

MAX_FILE_SIZE_BYTES = 200 * 1024  # 200 KB per file by default
MAX_LINES_PER_FILE = 500  # truncate very long files
MAX_TREE_DEPTH = 6

# Language mapping for syntax highlighting
LANG_MAP = {
    ".py": "python",
    ".js": "javascript",
    ".ts": "typescript",
    ".jsx": "jsx",
    ".tsx": "tsx",
    ".java": "java",
    ".c": "c",
    ".h": "c",
    ".cpp": "cpp",
    ".hpp": "cpp",
    ".cs": "csharp",
    ".go": "go",
    ".rs": "rust",
    ".rb": "ruby",
    ".php": "php",
    ".swift": "swift",
    ".kt": "kotlin",
    ".scala": "scala",
    ".sh": "bash",
    ".bash": "bash",
    ".zsh": "bash",
    ".ps1": "powershell",
    ".sql": "sql",
    ".html": "html",
    ".htm": "html",
    ".css": "css",
    ".scss": "scss",
    ".sass": "sass",
    ".less": "less",
    ".xml": "xml",
    ".json": "json",
    ".yaml": "yaml",
    ".yml": "yaml",
    ".toml": "toml",
    ".ini": "ini",
    ".cfg": "ini",
    ".md": "markdown",
    ".rst": "rst",
    ".tex": "latex",
    ".dockerfile": "dockerfile",
    "Dockerfile": "dockerfile",
    ".makefile": "makefile",
    "Makefile": "makefile",
}


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def load_gitignore_patterns(root: Path) -> list[str]:
    """Read .gitignore and return list of patterns (simple glob support)."""
    gitignore = root / ".gitignore"
    patterns = []
    if gitignore.is_file():
        try:
            for line in gitignore.read_text(
                encoding="utf-8", errors="ignore"
            ).splitlines():
                line = line.strip()
                if line and not line.startswith("#"):
                    patterns.append(line)
        except Exception:
            pass
    return patterns


def is_ignored(
    path: Path,
    root: Path,
    ignore_dirs: set,
    ignore_files: set,
    gitignore_patterns: list[str],
) -> bool:
    """Check whether a path should be ignored."""
    rel = path.relative_to(root)
    parts = rel.parts

    # Ignore directories by name (any component)
    for part in parts:
        if part in ignore_dirs:
            return True

    # Ignore files by simple glob patterns
    name = path.name
    for pat in ignore_files:
        if path.match(pat):
            return True

    # .gitignore patterns (basic implementation)
    for pat in gitignore_patterns:
        if path.match(pat) or (path.is_dir() and path.match(pat + "/**")):
            return True

    return False


def detect_language(file_path: Path) -> str:
    """Return a Markdown language tag for syntax highlighting."""
    name = file_path.name
    if name in LANG_MAP:
        return LANG_MAP[name]
    ext = file_path.suffix.lower()
    return LANG_MAP.get(ext, "")


def extract_python_defs(source: str) -> tuple[list[str], list[str]]:
    """Extract class and function names from Python source via AST."""
    classes, functions = [], []
    try:
        tree = ast.parse(source)
        for node in ast.walk(tree):
            if isinstance(node, ast.ClassDef):
                classes.append(node.name)
            elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                functions.append(node.name)
    except Exception:
        pass
    return classes, functions


def read_file_safe(path: Path, max_bytes: int, max_lines: int) -> str | None:
    """Read text file with size/line limits and error handling."""
    try:
        if path.stat().st_size > max_bytes:
            return f"[File too large: {path.stat().st_size} bytes, skipped]"
        text = path.read_text(encoding="utf-8", errors="ignore")
        lines = text.splitlines()
        if len(lines) > max_lines:
            text = (
                "\n".join(lines[:max_lines])
                + f"\n... [truncated after {max_lines} lines]"
            )
        return text
    except Exception as e:
        return f"[Error reading file: {e}]"


# ---------------------------------------------------------------------------
# Markdown generation
# ---------------------------------------------------------------------------
def build_tree_markdown(
    root: Path,
    ignore_dirs: set,
    ignore_files: set,
    gitignore_patterns: list[str],
    max_depth: int,
) -> str:
    """Generate a Markdown representation of the directory tree."""
    lines = ["```", root.name + "/"]
    _walk_tree(
        root,
        root,
        "",
        ignore_dirs,
        ignore_files,
        gitignore_patterns,
        max_depth,
        1,
        lines,
    )
    lines.append("```")
    return "\n".join(lines)


def _walk_tree(
    current: Path,
    root: Path,
    prefix: str,
    ignore_dirs: set,
    ignore_files: set,
    gitignore_patterns: list[str],
    max_depth: int,
    depth: int,
    lines: list[str],
):
    if depth > max_depth:
        lines.append(prefix + "└── ...")
        return

    try:
        entries = sorted(current.iterdir(), key=lambda p: (p.is_file(), p.name.lower()))
    except PermissionError:
        return

    # Filter ignored entries
    entries = [
        e
        for e in entries
        if not is_ignored(e, root, ignore_dirs, ignore_files, gitignore_patterns)
    ]

    for i, entry in enumerate(entries):
        is_last = i == len(entries) - 1
        connector = "└── " if is_last else "├── "
        lines.append(prefix + connector + entry.name + ("/" if entry.is_dir() else ""))

        if entry.is_dir():
            extension = "    " if is_last else "│   "
            _walk_tree(
                entry,
                root,
                prefix + extension,
                ignore_dirs,
                ignore_files,
                gitignore_patterns,
                max_depth,
                depth + 1,
                lines,
            )


def generate_summary(
    root: Path,
    output_path: Path,
    ignore_dirs: set,
    ignore_files: set,
    max_file_size: int,
    max_lines: int,
    include_content: bool = True,
    include_defs: bool = True,
) -> None:
    """Main function: scan project and write Markdown summary."""
    gitignore_patterns = load_gitignore_patterns(root)

    sections = []
    sections.append(f"# Project Summary: `{root.name}`\n")
    sections.append(f"**Generated:** {datetime.now().isoformat()}\n")
    sections.append(f"**Root path:** `{root.resolve()}`\n")

    # ---------- Directory Tree ----------
    sections.append("## Directory Structure\n")
    tree_md = build_tree_markdown(
        root, ignore_dirs, ignore_files, gitignore_patterns, MAX_TREE_DEPTH
    )
    sections.append(tree_md + "\n")

    # ---------- File Contents ----------
    if include_content:
        sections.append("## File Contents\n")
        for dirpath, dirnames, filenames in os.walk(root):
            # Modify dirnames in-place to prune ignored directories
            dirnames[:] = [
                d
                for d in dirnames
                if d not in ignore_dirs
                and not is_ignored(
                    Path(dirpath) / d,
                    root,
                    ignore_dirs,
                    ignore_files,
                    gitignore_patterns,
                )
            ]

            for fname in sorted(filenames):
                fpath = Path(dirpath) / fname
                if is_ignored(
                    fpath, root, ignore_dirs, ignore_files, gitignore_patterns
                ):
                    continue

                rel = fpath.relative_to(root)
                lang = detect_language(fpath)
                content = read_file_safe(fpath, max_file_size, max_lines)
                if content is None:
                    continue

                sections.append(f"### `{rel}`\n")

                # Optional: Python definitions
                if include_defs and lang == "python":
                    classes, funcs = extract_python_defs(content)
                    if classes:
                        sections.append(f"**Classes:** {', '.join(classes)}\n")
                    if funcs:
                        sections.append(f"**Functions:** {', '.join(funcs)}\n")

                fence = "```"
                sections.append(f"{fence}{lang}\n{content}\n{fence}\n")

    # ---------- Write output ----------
    output_path.write_text("\n".join(sections), encoding="utf-8")
    print(f"[✓] Summary written to: {output_path}")


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------
def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a comprehensive Markdown summary of a project.",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    parser.add_argument(
        "project_root", type=Path, help="Path to the project root directory."
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=Path("project_summary.md"),
        help="Output Markdown file.",
    )
    parser.add_argument(
        "--no-content",
        action="store_true",
        help="Do not include file contents (only tree & metadata).",
    )
    parser.add_argument(
        "--no-defs",
        action="store_true",
        help="Do not extract Python class/function definitions.",
    )
    parser.add_argument(
        "--max-file-size",
        type=int,
        default=MAX_FILE_SIZE_BYTES,
        help="Maximum file size in bytes to read.",
    )
    parser.add_argument(
        "--max-lines",
        type=int,
        default=MAX_LINES_PER_FILE,
        help="Maximum lines per file to include.",
    )
    parser.add_argument(
        "--exclude-dir",
        action="append",
        default=[],
        help="Additional directory names to exclude (repeatable).",
    )
    parser.add_argument(
        "--exclude-file",
        action="append",
        default=[],
        help="Additional file glob patterns to exclude (repeatable).",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    root = args.project_root.resolve()
    if not root.is_dir():
        sys.exit(f"Error: '{root}' is not a directory.")

    ignore_dirs = DEFAULT_IGNORE_DIRS | set(args.exclude_dir)
    ignore_files = DEFAULT_IGNORE_FILES | set(args.exclude_file)

    generate_summary(
        root=root,
        output_path=args.output,
        ignore_dirs=ignore_dirs,
        ignore_files=ignore_files,
        max_file_size=args.max_file_size,
        max_lines=args.max_lines,
        include_content=not args.no_content,
        include_defs=not args.no_defs,
    )


if __name__ == "__main__":
    main()
