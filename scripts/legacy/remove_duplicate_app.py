#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Remove duplicate old app/ folder
The user's project has BOTH `app/` (old v3.4.2) AND `src/app/` (new v3.5).
Next.js is loading from `app/` (the old one) because that's the default
Next.js App Router location when no `src/` dir is configured properly.

This script removes the duplicate `app/`, `lib/`, `hooks/`, `components/`
folders at the project ROOT, keeping only the ones inside `src/`.

After this, Next.js will correctly use `src/app/` (the v3.5 version).
"""

import os, sys, shutil
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

SRC = ROOT / "src"

print("=" * 70)
print("  CIPHER — Remove duplicate old folders (keep src/ only)")
print("=" * 70)
print(f"[INFO] Project root: {ROOT}")
print()

# Check that src/ exists and has the new structure
if not (SRC / "app").is_dir():
    print("[ERROR] src/app/ does not exist!")
    print("        Your project doesn't have the src/ layout.")
    print("        Aborting to avoid breaking things.")
    sys.exit(1)

# List the duplicate folders we want to remove
# (only remove if same-name folder exists in src/)
duplicate_folders = []
for name in ["app", "lib", "hooks", "components"]:
    root_folder = ROOT / name
    src_folder = SRC / name
    if root_folder.is_dir() and src_folder.is_dir():
        duplicate_folders.append((name, root_folder))

if not duplicate_folders:
    print("[INFO] No duplicate folders found at project root.")
    print("       Your project is already using the src/ layout.")
    print()
    print("If you're still seeing the old version, the problem is elsewhere.")
    sys.exit(0)

print("[STEP 1] Found duplicate folders at project root:")
for name, root_folder in duplicate_folders:
    # Count files
    file_count = sum(1 for _ in root_folder.rglob("*") if _.is_file())
    print(f"  - {name}/  ({file_count} files)")
print()

# Ask for confirmation
print("[STEP 2] About to DELETE these duplicate folders.")
print("         This will free Next.js to use src/ (the v3.5 version).")
print()
answer = input("Type YES to confirm deletion: ").strip().upper()
if answer != "YES":
    print("[INFO] Aborted. No changes made.")
    sys.exit(0)

print()
print("[STEP 3] Deleting duplicate folders...")
for name, root_folder in duplicate_folders:
    try:
        shutil.rmtree(root_folder)
        print(f"  [OK] Removed {name}/")
    except Exception as e:
        print(f"  [FAIL] Could not remove {name}/: {e}")

print()

# Also remove .next cache
print("[STEP 4] Removing .next cache...")
next_dir = ROOT / ".next"
if next_dir.exists():
    try:
        shutil.rmtree(next_dir, ignore_errors=True)
        print("  [OK] Removed .next/")
    except Exception as e:
        print(f"  [WARN] Could not remove .next/: {e}")
else:
    print("  [OK] .next/ not present")

print()
print("=" * 70)
print("  DONE — now restart your dev server")
print("=" * 70)
print()
print("Next steps:")
print("  1. Run:  npm run dev")
print("  2. Open INCOGNITO window: http://localhost:3000")
print()
print("You should now see the v3.5 version with:")
print("  - 'Cyber Intelligence Platform · OSINT + Pentest' badge")
print("  - 'CIPHER' large title")
print("  - Live device fingerprint dashboard")
print()
