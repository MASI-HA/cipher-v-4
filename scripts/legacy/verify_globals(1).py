#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Verify globals.css content
This script just reads your src/app/globals.css (or app/globals.css)
and tells you whether it has the tw-animate-css import or not.
"""

from pathlib import Path

ROOT = Path.cwd()
SRC = ROOT / "src"
HAS_SRC = SRC.is_dir() and (SRC / "app").is_dir()
APP_DIR = (SRC / "app") if HAS_SRC else (ROOT / "app")
GLOBALS = APP_DIR / "globals.css"

print("=" * 60)
if not GLOBALS.exists():
    print(f"[ERROR] globals.css not found at: {GLOBALS}")
    print("        Are you running this from your cipher-v4 project root?")
    raise SystemExit(1)

print(f"Reading: {GLOBALS}")
print(f"Size:    {GLOBALS.stat().st_size} bytes")
print("=" * 60)
print()

text = GLOBALS.read_text(encoding="utf-8")
print("=== First 5 lines ===")
for i, line in enumerate(text.split("\n")[:5], 1):
    marker = " ← THIS IS THE PROBLEM" if "tw-animate-css" in line else ""
    print(f"  {i}: {line}{marker}")

print()
print("=" * 60)
count = text.count("tw-animate-css")
if count == 0:
    print("[OK] globals.css is CLEAN — no tw-animate-css import")
    print()
    print("If you still see the error, the cause is Turbopack cache.")
    print("Run these commands:")
    print("  1. Stop dev server (Ctrl+C)")
    print("  2. Remove-Item -Recurse -Force .next")
    print("  3. npm run dev")
    print("  4. Open INCOGNITO window: http://localhost:3000")
else:
    print(f"[FAIL] globals.css still has {count} reference(s) to tw-animate-css")
    print()
    print("To fix manually, edit globals.css and DELETE this line:")
    print('  @import "tw-animate-css";')
    print()
    print("Or run the v3.5.3 rebuilder script again.")
print("=" * 60)
