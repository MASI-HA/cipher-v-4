#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Nuclear Reset
"""

import os, sys, shutil, json, time
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

print("=" * 70)
print("  CIPHER — NUCLEAR RESET")
print("=" * 70)
print(f"[INFO] Project root: {ROOT}")
print()

# STEP 1: Backup src/
print("[STEP 1] Backing up your existing src/ folder...")
src = ROOT / "src"
if src.exists():
    timestamp = time.strftime("%Y%m%d_%H%M%S")
    backup = ROOT / f"src_backup_{timestamp}"
    try:
        shutil.copytree(src, backup)
        print(f"  [OK] Backed up to: {backup.name}/")
    except Exception as e:
        print(f"  [WARN] Could not backup: {e}")
else:
    print("  [INFO] No src/ folder to backup.")
print()

# STEP 2: Remove duplicate root-level folders
print("[STEP 2] Removing any duplicate root-level folders...")
for name in ["app", "lib", "hooks", "components"]:
    p = ROOT / name
    if p.is_dir():
        try:
            shutil.rmtree(p)
            print(f"  [OK] Removed {name}/")
        except Exception as e:
            print(f"  [WARN] Could not remove {name}/: {e}")
    else:
        print(f"  [OK] {name}/ not at root")
print()

# STEP 3: Recreate src/ structure
print("[STEP 3] Recreating src/ structure...")
for d in [
    "src/app",
    "src/lib",
    "src/hooks",
    "src/components/cipher",
    "src/components/ui",
]:
    p = ROOT / d
    p.mkdir(parents=True, exist_ok=True)
    print(f"  [OK] {d}/")
print()

# STEP 4: Write minimal working files
print("[STEP 4] Writing minimal working files...")

LAYOUT = """import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CIPHER — Cyber Intelligence Platform",
  description: "OSINT + Pentest platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
"""
(ROOT / "src/app/layout.tsx").write_text(LAYOUT, encoding="utf-8")
print("  [OK] src/app/layout.tsx")

PAGE = """"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#02030A",
      color: "#ECF1FF",
      fontFamily: "ui-monospace, monospace",
      padding: "2rem",
    }}>
      <div style={{ fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#22D3EE", marginBottom: "1rem" }}>
        Cyber Intelligence Platform · OSINT + Pentest
      </div>
      <h1 style={{
        fontSize: "clamp(3rem, 10vw, 7rem)",
        fontWeight: 800,
        letterSpacing: "-0.05em",
        margin: 0,
        background: "linear-gradient(135deg, #22D3EE 0%, #A78BFA 50%, #E879F9 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}>
        CIPHER
      </h1>
      <p style={{ marginTop: "1.5rem", fontSize: "1rem", color: "#6E7BA3", textAlign: "center", maxWidth: "32rem" }}>
        Zero-trust reconnaissance, threat intelligence, and adversary emulation.
      </p>
      <div style={{ marginTop: "2rem", fontSize: "0.75rem", color: "#34D399", letterSpacing: "0.2em", textTransform: "uppercase" }}>
        ● SYSTEM ONLINE · {time}
      </div>
      <div style={{ marginTop: "3rem", fontSize: "0.75rem", color: "#6E7BA3" }}>
        If you can see this, the project structure works.
      </div>
      <div style={{ marginTop: "0.5rem", fontSize: "0.75rem", color: "#6E7BA3" }}>
        Now run: py .\\cipher_rebuilder_v353.py  to get the full v3.5 experience
      </div>
    </main>
  );
}
"""
(ROOT / "src/app/page.tsx").write_text(PAGE, encoding="utf-8")
print("  [OK] src/app/page.tsx")

GLOBALS = """@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

:root {
  --cipher-bg: #02030A;
  --cipher-text: #ECF1FF;
  --cipher-muted: #6E7BA3;
  --cipher-cyan: #22D3EE;
}

html, body {
  background-color: var(--cipher-bg);
  color: var(--cipher-text);
}
"""
(ROOT / "src/app/globals.css").write_text(GLOBALS, encoding="utf-8")
print("  [OK] src/app/globals.css")

UTILS = """import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
"""
(ROOT / "src/lib/utils.ts").write_text(UTILS, encoding="utf-8")
print("  [OK] src/lib/utils.ts")

USE_MOBILE = """import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    onChange();
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
"""
(ROOT / "src/hooks/use-mobile.ts").write_text(USE_MOBILE, encoding="utf-8")
print("  [OK] src/hooks/use-mobile.ts")

print()

# STEP 5: Rewrite config files
print("[STEP 5] Rewriting config files...")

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
    "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    "exclude": ["node_modules"],
}
(ROOT / "tsconfig.json").write_text(json.dumps(TSCONFIG, indent=2), encoding="utf-8")
print("  [OK] tsconfig.json")

NEXT_CONFIG = """import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: { ignoreBuildErrors: true },
  reactStrictMode: false,
  allowedDevOrigins: ["172.25.144.1", "localhost", "127.0.0.1"],
};

export default nextConfig;
"""
(ROOT / "next.config.ts").write_text(NEXT_CONFIG, encoding="utf-8")
print("  [OK] next.config.ts")

POSTCSS = """const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
"""
(ROOT / "postcss.config.mjs").write_text(POSTCSS, encoding="utf-8")
print("  [OK] postcss.config.mjs")
print()

# STEP 6: Clean caches
print("[STEP 6] Cleaning ALL caches...")
for cache_dir in [".next", ".turbo", "node_modules/.cache"]:
    p = ROOT / cache_dir
    if p.exists():
        try:
            shutil.rmtree(p, ignore_errors=True)
            print(f"  [OK] Removed {cache_dir}/")
        except Exception as e:
            print(f"  [WARN] {cache_dir}/: {e}")
    else:
        print(f"  [OK] {cache_dir}/ not present")
print()

print("=" * 70)
print("  DONE — NUCLEAR RESET COMPLETE")
print("=" * 70)
print()
print("NOW:")
print("  1. Stop dev server (Ctrl+C)")
print("  2. Run:  npm run dev")
print("  3. Open INCOGNITO window: http://localhost:3000")
print()
print("You should see a minimal CIPHER page (title + live clock).")
print("This proves the project structure works.")
print()
print("THEN for full v3.5 experience:")
print("  py .\\cipher_rebuilder_v353.py")
print("  npm run dev")
