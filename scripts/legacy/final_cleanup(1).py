#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Final Cleanup Script (no questions asked)

This script:
1. Removes any duplicate root-level app/, lib/, hooks/, components/ folders
   (so Next.js is forced to use src/ versions)
2. Verifies that critical v3.5 files exist in src/app/
3. Removes .next cache
4. Tells you exactly what to do next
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
print("  CIPHER — Final Cleanup")
print("=" * 70)
print(f"[INFO] Project root: {ROOT}")
print()

# ─── STEP 1: Remove duplicate root-level folders ─────────────────
print("[STEP 1] Removing duplicate root-level folders (no questions)...")
removed_any = False
for name in ["app", "lib", "hooks", "components"]:
    root_folder = ROOT / name
    src_folder = SRC / name
    if root_folder.is_dir():
        # Only remove if src/<name> also exists (so we don't break things)
        if src_folder.is_dir():
            try:
                shutil.rmtree(root_folder)
                print(f"  [OK] Removed {name}/ (duplicate of src/{name}/)")
                removed_any = True
            except Exception as e:
                print(f"  [WARN] Could not remove {name}/: {e}")
        else:
            print(f"  [SKIP] {name}/ exists at root but no src/{name}/ — keeping it")
    else:
        print(f"  [OK] {name}/ not at root (good)")

if not removed_any:
    print("  [INFO] No duplicates were found at root.")
print()

# ─── STEP 2: Verify critical files exist in src/app/ ─────────────
print("[STEP 2] Verifying critical files in src/app/...")
critical_files = [
    "src/app/page.tsx",
    "src/app/layout.tsx",
    "src/app/globals.css",
    "src/lib/cipher-store.ts",
    "src/components/cipher/boot-sequence.tsx",
    "src/components/cipher/landing-view.tsx",
]

all_ok = True
for rel in critical_files:
    p = ROOT / rel
    if p.exists():
        size = p.stat().st_size
        print(f"  [OK] {rel}  ({size} bytes)")
    else:
        print(f"  [FAIL] {rel}  — MISSING!")
        all_ok = False

print()

if not all_ok:
    print("[ERROR] Some critical v3.5 files are missing from src/!")
    print("        You need to RE-RUN the rebuilder script:")
    print("          py .\\cipher_rebuilder_v353.py")
    print()
    print("        Then run this cleanup script again.")
    sys.exit(1)

# ─── STEP 3: Verify tsconfig has @/* alias ───────────────────────
print("[STEP 3] Checking tsconfig.json for @/* path alias...")
tsconfig = ROOT / "tsconfig.json"
if tsconfig.exists():
    try:
        import json

        cfg = json.loads(tsconfig.read_text(encoding="utf-8"))
        paths = cfg.get("compilerOptions", {}).get("paths", {})
        if "@/*" in paths:
            target = paths["@/*"][0] if paths["@/*"] else ""
            print(f"  [OK] @/* -> {target}")
            if "src" not in target:
                print(f"  [WARN] Path should be './src/*' but is '{target}'")
                print("         Fixing it...")
                cfg["compilerOptions"]["paths"]["@/*"] = ["./src/*"]
                tsconfig.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
                print(f"  [FIXED] @/* -> ./src/*")
        else:
            print("  [WARN] No @/* alias found — adding it...")
            cfg.setdefault("compilerOptions", {}).setdefault("paths", {})
            cfg["compilerOptions"]["paths"]["@/*"] = ["./src/*"]
            tsconfig.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
            print(f"  [FIXED] Added @/* -> ./src/*")
    except Exception as e:
        print(f"  [WARN] Could not read tsconfig.json: {e}")
else:
    print("  [WARN] tsconfig.json not found")
print()

# ─── STEP 4: Clear all caches ────────────────────────────────────
print("[STEP 4] Clearing all caches...")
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

# ─── STEP 5: Final state check ───────────────────────────────────
print("[STEP 5] Final state check...")
print()
print("  Root-level duplicate folders (should be EMPTY):")
found_dups = False
for name in ["app", "lib", "hooks", "components"]:
    if (ROOT / name).is_dir():
        print(f"    [STILL EXISTS] {name}/")
        found_dups = True
if not found_dups:
    print("    [OK] No duplicates at root")
print()
print("  src/ folder structure (should have app, lib, components, hooks):")
for name in ["app", "lib", "components", "hooks"]:
    p = SRC / name
    if p.is_dir():
        file_count = sum(1 for _ in p.rglob("*") if _.is_file())
        print(f"    [OK] src/{name}/  ({file_count} files)")
    else:
        print(f"    [MISSING] src/{name}/")
print()

print("=" * 70)
print("  DONE — restart your dev server now")
print("=" * 70)
print()
print("Next steps:")
print("  1. Stop dev server (Ctrl+C in the dev terminal)")
print("  2. Run:  npm run dev")
print("  3. Open INCOGNITO window: http://localhost:3000")
print()
print("If you STILL see 404 or errors, send me the output of:")
print("  Get-ChildItem -Path src -Recurse -File | Measure-Object | Select Count")
print("  Get-Content src\\app\\page.tsx | Select-Object -First 5")
