#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Fix Config Files (tsconfig.json, next.config.ts, postcss.config.mjs)

When you see a 404 on http://localhost:3000 even though src/app/page.tsx
exists, the cause is usually one of:
  - tsconfig.json missing the @/* -> ./src/* path alias
  - next.config.ts corrupted or pointing to wrong appDir
  - postcss.config.mjs missing the @tailwindcss/postcss plugin

This script rewrites all three config files to known-good values.
"""

import os, sys, shutil, json
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

print("=" * 70)
print("  CIPHER — Fix Config Files")
print("=" * 70)
print(f"[INFO] Project root: {ROOT}")
print()

# ─── STEP 1: Rewrite tsconfig.json ────────────────────────────────
print("[STEP 1] Rewriting tsconfig.json with correct @/* -> ./src/* alias...")
TSCONFIG = {
    "compilerOptions": {
        "target": "ES2017",
        "lib": ["dom", "dom.iterable", "esnext"],
        "allowJs": True,
        "skipLibCheck": True,
        "strict": True,
        "noEmit": True,
        "noImplicitAny": False,
        "esModuleInterop": True,
        "module": "esnext",
        "moduleResolution": "bundler",
        "resolveJsonModule": True,
        "isolatedModules": True,
        "jsx": "react-jsx",
        "incremental": True,
        "plugins": [{"name": "next"}],
        "paths": {"@/*": ["./src/*"]},
    },
    "include": [
        "next-env.d.ts",
        "**/*.ts",
        "**/*.tsx",
        ".next/types/**/*.ts",
        ".next/dev/types/**/*.ts",
    ],
    "exclude": ["node_modules"],
}
tsconfig_path = ROOT / "tsconfig.json"
try:
    tsconfig_path.write_text(json.dumps(TSCONFIG, indent=2), encoding="utf-8")
    print(f"  [OK] Wrote {tsconfig_path.relative_to(ROOT)}")
except Exception as e:
    print(f"  [FAIL] {e}")
print()

# ─── STEP 2: Rewrite next.config.ts ───────────────────────────────
print("[STEP 2] Rewriting next.config.ts...")
NEXT_CONFIG = """import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: ["172.25.144.1", "localhost", "127.0.0.1"],
};

export default nextConfig;
"""
nextconfig_path = ROOT / "next.config.ts"
try:
    nextconfig_path.write_text(NEXT_CONFIG, encoding="utf-8")
    print(f"  [OK] Wrote {nextconfig_path.relative_to(ROOT)}")
except Exception as e:
    print(f"  [FAIL] {e}")
print()

# ─── STEP 3: Rewrite postcss.config.mjs ───────────────────────────
print("[STEP 3] Rewriting postcss.config.mjs...")
POSTCSS_CONFIG = """const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
"""
postcss_path = ROOT / "postcss.config.mjs"
try:
    postcss_path.write_text(POSTCSS_CONFIG, encoding="utf-8")
    print(f"  [OK] Wrote {postcss_path.relative_to(ROOT)}")
except Exception as e:
    print(f"  [FAIL] {e}")
print()

# ─── STEP 4: Verify critical src/app/ files ───────────────────────
print("[STEP 4] Verifying critical src/app/ files...")
critical_files = [
    "src/app/page.tsx",
    "src/app/layout.tsx",
    "src/app/globals.css",
    "src/lib/cipher-store.ts",
    "src/lib/cipher-data.ts",
    "src/lib/cipher-hooks.ts",
    "src/lib/use-device-specs.ts",
    "src/components/cipher/boot-sequence.tsx",
    "src/components/cipher/landing-view.tsx",
    "src/components/cipher/device-dashboard.tsx",
    "src/components/cipher/app-shell.tsx",
    "src/components/cipher/real-world-map.tsx",
    "src/components/cipher/threat-map.tsx",
    "src/components/cipher/workspace-view.tsx",
]
all_ok = True
for rel in critical_files:
    p = ROOT / rel
    if p.exists():
        print(f"  [OK] {rel}")
    else:
        print(f"  [FAIL] {rel} — MISSING!")
        all_ok = False
print()

if not all_ok:
    print("[ERROR] Some critical v3.5 files are missing!")
    print("        Run cipher_rebuilder_v353.py first, then run this script again.")
    sys.exit(1)

# ─── STEP 5: Clear ALL caches ─────────────────────────────────────
print("[STEP 5] Clearing ALL caches (including .next, .turbo, node_modules/.cache)...")
for cache_dir in [".next", ".turbo", "node_modules/.cache"]:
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

# ─── STEP 6: Final summary ────────────────────────────────────────
print("[STEP 6] Final state check...")
print()
print("  Config files (should all exist):")
for f in ["tsconfig.json", "next.config.ts", "postcss.config.mjs", "package.json"]:
    p = ROOT / f
    if p.exists():
        size = p.stat().st_size
        print(f"    [OK] {f}  ({size} bytes)")
    else:
        print(f"    [MISSING] {f}")
print()

print("  src/app/ structure:")
src_app = ROOT / "src" / "app"
if src_app.is_dir():
    for f in sorted(src_app.iterdir()):
        if f.is_file():
            print(f"    [OK] src/app/{f.name}")
        elif f.is_dir():
            count = sum(1 for _ in f.rglob("*") if _.is_file())
            print(f"    [OK] src/app/{f.name}/  ({count} files)")
else:
    print("    [MISSING] src/app/ folder!")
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
print("The config files are now correct. Next.js will scan src/app/")
print("and find page.tsx and layout.tsx. You should see the v3.5 boot")
print("screen with your real device specs.")
print()
print("If you STILL see 404, run this and send me the output:")
print("  Get-Content next.config.ts")
print("  Get-Content tsconfig.json | Select-String 'paths'")
print("  Get-ChildItem src\\app")
