#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Aggressive globals.css fixer
Searches EVERY possible location for globals.css and rewrites each one
to a clean version without tw-animate-css. Then removes .next cache.
"""

import os, sys, shutil, base64, zlib
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

print("=" * 70)
print("  CIPHER — Aggressive globals.css fixer")
print("=" * 70)
print(f"[INFO] Project root: {ROOT}")
print()

# Find ALL globals.css files anywhere in the project (excluding node_modules)
print("[STEP 1] Searching for all globals.css files...")
found = []
for path in ROOT.rglob("globals.css"):
    # Skip node_modules
    if "node_modules" in str(path):
        continue
    found.append(path)

if not found:
    print("[WARN] No globals.css files found!")
else:
    for p in found:
        rel = p.relative_to(ROOT)
        size = p.stat().st_size
        # Read first 3 lines to see state
        try:
            text = p.read_text(encoding="utf-8")
            has_tw = "tw-animate-css" in text
            status = "DIRTY (has tw-animate-css)" if has_tw else "clean"
            print(f"  {rel} ({size} bytes) — {status}")
        except Exception as e:
            print(f"  {rel} — could not read: {e}")

print()


# This is the clean header (no tw-animate-css)
# We'll replace just the import section, keeping the rest of the file
def clean_globals(content: str) -> str:
    """Remove any @import "tw-animate-css"; line, and remove the line
    entirely (including whitespace)."""
    lines = content.split("\n")
    cleaned = []
    for line in lines:
        stripped = line.strip()
        if (
            stripped == '@import "tw-animate-css";'
            or stripped == "@import 'tw-animate-css';"
        ):
            continue
        cleaned.append(line)
    return "\n".join(cleaned)


print("[STEP 2] Cleaning all globals.css files...")
for p in found:
    try:
        text = p.read_text(encoding="utf-8")
        cleaned = clean_globals(text)
        if cleaned != text:
            p.write_text(cleaned, encoding="utf-8")
            print(f"  [FIXED] {p.relative_to(ROOT)}")
        else:
            print(f"  [OK]    {p.relative_to(ROOT)} (already clean)")
    except Exception as e:
        print(f"  [FAIL]  {p.relative_to(ROOT)}: {e}")

print()

# Also check for any stale layout.tsx that might be importing Toaster
print("[STEP 3] Checking layout.tsx files for Toaster imports...")
for path in ROOT.rglob("layout.tsx"):
    if "node_modules" in str(path):
        continue
    try:
        text = path.read_text(encoding="utf-8")
        if "Toaster" in text:
            print(f"  [WARN] {path.relative_to(ROOT)} still imports Toaster")
            print(f"         — removing the import line...")
            cleaned_lines = []
            for line in text.split("\n"):
                if "Toaster" in line and (
                    "import" in line or "<Toaster" in line or "</Toaster" in line
                ):
                    continue
                cleaned_lines.append(line)
            cleaned = "\n".join(cleaned_lines)
            path.write_text(cleaned, encoding="utf-8")
            print(f"  [FIXED] {path.relative_to(ROOT)}")
        else:
            print(f"  [OK]    {path.relative_to(ROOT)} (no Toaster)")
    except Exception as e:
        print(f"  [FAIL]  {path.relative_to(ROOT)}: {e}")

print()

# Now remove ALL caches
print("[STEP 4] Removing ALL caches (.next, node_modules/.cache)...")
for cache_dir in [".next", "node_modules/.cache", ".turbo"]:
    p = ROOT / cache_dir
    if p.exists():
        try:
            shutil.rmtree(p, ignore_errors=True)
            print(f"  [OK] Removed {cache_dir}/")
        except Exception as e:
            print(f"  [WARN] Could not remove {cache_dir}/: {e}")
    else:
        print(f"  [OK] {cache_dir}/ not present")

print()
print("=" * 70)
print("  DONE — now restart your dev server")
print("=" * 70)
print()
print("Next steps:")
print("  1. If dev server is running, press Ctrl+C to stop it")
print("  2. Run:  npm run dev")
print("  3. Open INCOGNITO window: http://localhost:3000")
print("     (do NOT use 172.25.144.1:3000)")
print()
print("If you STILL see the error after this, that means Next.js is")
print("somehow finding a globals.css file outside your project.")
print("Run this PowerShell command to find it:")
print(
    "  Get-ChildItem -Path . -Recurse -Filter globals.css | Where-Object { $_.FullName -notlike '*node_modules*' } | Select FullName, Length"
)
print()
print("And send me the output.")
