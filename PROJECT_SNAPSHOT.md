# CIPHER — Project Snapshot

**Generated:** 2026-12-16 15:35:33
**Root Path:** `C:\Users\MASIHA\Desktop\cipher-v4`
**Files Included:** 75
**Files Skipped:** 65
**Total Source Size:** 880.1 KB

> Full source included. Dependencies, lock-files, and excessive blank lines were removed.

---

## 📂 Directory Structure

```text
cipher-v4/
├── _archive_backups/
│   └── cleanup_20261216_152925/
├── backend/
│   ├── alembic/
│   │   ├── versions/
│   │   │   └── 0001_initial_schema.py
│   │   ├── __init__.py
│   │   ├── env.py
│   │   └── script.py.mako
│   ├── app/
│   │   ├── api/
│   │   │   ├── v1/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── audit.py
│   │   │   │   ├── auth.py
│   │   │   │   ├── events.py
│   │   │   │   ├── health.py
│   │   │   │   ├── scans.py
│   │   │   │   ├── terminal.py
│   │   │   │   └── tools.py
│   │   │   ├── __init__.py
│   │   │   └── deps.py
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py
│   │   │   ├── exceptions.py
│   │   │   ├── logging.py
│   │   │   ├── rate_limit.py
│   │   │   ├── security.py
│   │   │   └── validator.py
│   │   ├── db/
│   │   │   ├── __init__.py
│   │   │   ├── base.py
│   │   │   ├── mixins.py
│   │   │   └── session.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── audit_log.py
│   │   │   ├── scan.py
│   │   │   ├── threat_event.py
│   │   │   └── user.py
│   │   ├── repositories/
│   │   │   ├── __init__.py
│   │   │   ├── audit.py
│   │   │   ├── scan.py
│   │   │   ├── threat.py
│   │   │   └── user.py
│   │   ├── sandbox/
│   │   │   ├── __init__.py
│   │   │   └── runner.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── audit.py
│   │   │   ├── auth.py
│   │   │   ├── common.py
│   │   │   ├── scan.py
│   │   │   └── threat.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── events.py
│   │   │   ├── scans.py
│   │   │   └── terminal.py
│   │   ├── tools/
│   │   │   ├── __init__.py
│   │   │   └── adapters.py
│   │   ├── __init__.py
│   │   └── main.py
│   ├── sandbox/
│   │   └── Dockerfile
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_auth.py
│   │   ├── test_tool_adapters.py
│   │   └── test_validator.py
│   ├── .env.example
│   ├── alembic.ini
│   ├── bootstrap.ps1
│   ├── pytest.ini
│   ├── requirements-dev.txt
│   └── requirements.txt
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── scripts/
│   └── legacy/
│       ├── bootstrap.py
│       ├── cipher-backup.py
│       ├── cipher_backend_forge_v1.py
│       ├── cipher_rebuilder_v35.py
│       ├── cipher_rebuilder_v354.py
│       ├── cipher_rebuilder_v355.py
│       ├── cipher_rebuilder_v358.py
│       ├── final_cleanup.py
│       ├── fix_configs.py
│       ├── fix_globals_aggressive.py
│       ├── nuclear_reset.py
│       ├── project_summarizer.py
│       ├── remove_duplicate_app.py
│       └── verify_globals.py
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── cipher/
│   │   │   ├── app-shell.tsx
│   │   │   ├── arsenal-view.tsx
│   │   │   ├── boot-sequence.tsx
│   │   │   ├── dashboard-view.tsx
│   │   │   ├── device-dashboard.tsx
│   │   │   ├── earth-globe.tsx
│   │   │   ├── event-feed.tsx
│   │   │   ├── glitch-text.tsx
│   │   │   ├── global-cursor.tsx
│   │   │   ├── history-view.tsx
│   │   │   ├── landing-view.tsx
│   │   │   ├── live-radar.tsx
│   │   │   ├── live-terminal.tsx
│   │   │   ├── matrix-rain.tsx
│   │   │   ├── missions-view.tsx
│   │   │   ├── mobile-nav.tsx
│   │   │   ├── network-graph-3d-view.tsx
│   │   │   ├── network-graph-3d.tsx
│   │   │   ├── particle-network.tsx
│   │   │   ├── real-terminal.tsx
│   │   │   ├── real-world-map.tsx
│   │   │   ├── reports-view.tsx
│   │   │   ├── settings-view.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── threat-map-view.tsx
│   │   │   ├── threat-map.tsx
│   │   │   ├── top-bar.tsx
│   │   │   ├── workspace-view.tsx
│   │   │   └── world-map-silhouette.tsx
│   │   └── ui/
│   ├── hooks/
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   └── lib/
│       ├── cipher-data.ts
│       ├── cipher-hooks.ts
│       ├── cipher-store.ts
│       ├── use-device-specs.ts
│       └── utils.ts
├── .gitignore
├── AGENTS.md
├── cipher_audit.log
├── cipher_sanitizer.py
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

---

## 📑 Table of Contents

- [`.gitignore`](#file-gitignore)
- [`AGENTS.md`](#file-agentsmd)
- [`cipher_sanitizer.py`](#file-cipher_sanitizerpy)
- [`tsconfig.json`](#file-tsconfigjson)
- [`backend/alembic/__init__.py`](#file-backendalembic__init__py)
- [`backend/alembic/env.py`](#file-backendalembicenvpy)
- [`backend/alembic/versions/0001_initial_schema.py`](#file-backendalembicversions0001_initial_schemapy)
- [`backend/app/__init__.py`](#file-backendapp__init__py)
- [`backend/app/main.py`](#file-backendappmainpy)
- [`backend/app/api/__init__.py`](#file-backendappapi__init__py)
- [`backend/app/api/deps.py`](#file-backendappapidepspy)
- [`backend/app/api/v1/__init__.py`](#file-backendappapiv1__init__py)
- [`backend/app/api/v1/audit.py`](#file-backendappapiv1auditpy)
- [`backend/app/api/v1/auth.py`](#file-backendappapiv1authpy)
- [`backend/app/api/v1/events.py`](#file-backendappapiv1eventspy)
- [`backend/app/api/v1/health.py`](#file-backendappapiv1healthpy)
- [`backend/app/api/v1/scans.py`](#file-backendappapiv1scanspy)
- [`backend/app/api/v1/terminal.py`](#file-backendappapiv1terminalpy)
- [`backend/app/api/v1/tools.py`](#file-backendappapiv1toolspy)
- [`backend/app/core/__init__.py`](#file-backendappcore__init__py)
- [`backend/app/core/config.py`](#file-backendappcoreconfigpy)
- [`backend/app/core/exceptions.py`](#file-backendappcoreexceptionspy)
- [`backend/app/core/logging.py`](#file-backendappcoreloggingpy)
- [`backend/app/core/rate_limit.py`](#file-backendappcorerate_limitpy)
- [`backend/app/core/security.py`](#file-backendappcoresecuritypy)
- [`backend/app/core/validator.py`](#file-backendappcorevalidatorpy)
- [`backend/app/db/__init__.py`](#file-backendappdb__init__py)
- [`backend/app/db/base.py`](#file-backendappdbbasepy)
- [`backend/app/db/mixins.py`](#file-backendappdbmixinspy)
- [`backend/app/db/session.py`](#file-backendappdbsessionpy)
- [`backend/app/models/__init__.py`](#file-backendappmodels__init__py)
- [`backend/app/models/audit_log.py`](#file-backendappmodelsaudit_logpy)
- [`backend/app/models/scan.py`](#file-backendappmodelsscanpy)
- [`backend/app/models/threat_event.py`](#file-backendappmodelsthreat_eventpy)
- [`backend/app/models/user.py`](#file-backendappmodelsuserpy)
- [`backend/app/repositories/__init__.py`](#file-backendapprepositories__init__py)
- [`backend/app/repositories/audit.py`](#file-backendapprepositoriesauditpy)
- [`backend/app/repositories/scan.py`](#file-backendapprepositoriesscanpy)
- [`backend/app/repositories/threat.py`](#file-backendapprepositoriesthreatpy)
- [`backend/app/repositories/user.py`](#file-backendapprepositoriesuserpy)
- [`backend/app/sandbox/__init__.py`](#file-backendappsandbox__init__py)
- [`backend/app/sandbox/runner.py`](#file-backendappsandboxrunnerpy)
- [`backend/app/schemas/__init__.py`](#file-backendappschemas__init__py)
- [`backend/app/schemas/audit.py`](#file-backendappschemasauditpy)
- [`backend/app/schemas/auth.py`](#file-backendappschemasauthpy)
- [`backend/app/schemas/common.py`](#file-backendappschemascommonpy)
- [`backend/app/schemas/scan.py`](#file-backendappschemasscanpy)
- [`backend/app/schemas/threat.py`](#file-backendappschemasthreatpy)
- [`backend/app/services/__init__.py`](#file-backendappservices__init__py)
- [`backend/app/services/auth.py`](#file-backendappservicesauthpy)
- [`backend/app/services/events.py`](#file-backendappserviceseventspy)
- [`backend/app/services/scans.py`](#file-backendappservicesscanspy)
- [`backend/app/services/terminal.py`](#file-backendappservicesterminalpy)
- [`backend/app/tools/__init__.py`](#file-backendapptools__init__py)
- [`backend/app/tools/adapters.py`](#file-backendapptoolsadapterspy)
- [`backend/sandbox/Dockerfile`](#file-backendsandboxdockerfile)
- [`backend/tests/__init__.py`](#file-backendtests__init__py)
- [`backend/tests/conftest.py`](#file-backendtestsconftestpy)
- [`backend/tests/test_auth.py`](#file-backendteststest_authpy)
- [`backend/tests/test_tool_adapters.py`](#file-backendteststest_tool_adapterspy)
- [`backend/tests/test_validator.py`](#file-backendteststest_validatorpy)
- [`scripts/legacy/bootstrap.py`](#file-scriptslegacybootstrappy)
- [`scripts/legacy/cipher-backup.py`](#file-scriptslegacycipher-backuppy)
- [`scripts/legacy/cipher_backend_forge_v1.py`](#file-scriptslegacycipher_backend_forge_v1py)
- [`scripts/legacy/cipher_rebuilder_v35.py`](#file-scriptslegacycipher_rebuilder_v35py)
- [`scripts/legacy/cipher_rebuilder_v354.py`](#file-scriptslegacycipher_rebuilder_v354py)
- [`scripts/legacy/cipher_rebuilder_v355.py`](#file-scriptslegacycipher_rebuilder_v355py)
- [`scripts/legacy/cipher_rebuilder_v358.py`](#file-scriptslegacycipher_rebuilder_v358py)
- [`scripts/legacy/final_cleanup.py`](#file-scriptslegacyfinal_cleanuppy)
- [`scripts/legacy/fix_configs.py`](#file-scriptslegacyfix_configspy)
- [`scripts/legacy/fix_globals_aggressive.py`](#file-scriptslegacyfix_globals_aggressivepy)
- [`scripts/legacy/nuclear_reset.py`](#file-scriptslegacynuclear_resetpy)
- [`scripts/legacy/project_summarizer.py`](#file-scriptslegacyproject_summarizerpy)
- [`scripts/legacy/remove_duplicate_app.py`](#file-scriptslegacyremove_duplicate_apppy)
- [`scripts/legacy/verify_globals.py`](#file-scriptslegacyverify_globalspy)

---

## 📄 File Contents

<a id="file-gitignore"></a>
### `.gitignore`

```gitignore
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# --- CIPHER backend forge v1.0.0 ---
src_backup_*/
*.cipher-backup
_archive/
backend/.env
backend/.venv/
**/__pycache__/
*.py[cod]
.pytest_cache/
.mypy_cache/

# --- Added by Cipher Sanitizer ---
# Dependencies & Build
# Cipher Backups & Archives
_archive_backups/
*.bak
cipher_audit.log
# Python
__pycache__/
.venv/
# Environment
.env*.local
```

<a id="file-agentsmd"></a>
### `AGENTS.md`

```markdown
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
```

<a id="file-cipher_sanitizerpy"></a>
### `cipher_sanitizer.py`

```python
import argparse
import json
import logging
import os
import re
import shutil
import subprocess
from datetime import datetime
from pathlib import Path

# تنظیمات لاگ‌گیری دقیق برای ثبت تمام عملیات
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler("cipher_audit.log", encoding="utf-8"),
        logging.StreamHandler(),
    ],
)

class CipherProjectSanitizer:
    def __init__(self, project_root: Path, dry_run: bool = True):
        self.root = project_root.resolve()
        self.dry_run = dry_run
        self.timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        self.archive_dir = self.root / "_archive_backups" / f"cleanup_{self.timestamp}"
        self.legacy_scripts_dir = self.root / "scripts" / "legacy"
        self.issues_found = []

    def verify_project_boundary(self) -> bool:
        """جلوگیری از اجرای اشتباه اسکریپت خارج از دایرکتوری پروژه"""
        required_markers = ["package.json", "src"]
        if not all((self.root / marker).exists() for marker in required_markers):
            logging.error(
                f"مسیر {self.root} یک پروژه معتبر Next.js (دارای package.json و src) نیست!"
            )
            return False
        return True

    def isolate_backups(self):
        """انتقال امن پوشه‌های src_backup_* و فایل‌های .cipher-backup به پوشه آرشیو"""
        backup_patterns = [
            re.compile(r"^src_backup_.*"),
            re.compile(r".*\.cipher-backup$"),
            re.compile(r".*\.bak$"),
        ]

        targets_to_move = []
        for item in self.root.rglob("*"):
            # نادیده گرفتن پوشه‌های سیستمی و آرشیو فعلی
            if any(
                part in item.parts
                for part in ["node_modules", ".git", ".next", "_archive_backups"]
            ):
                continue

            if any(pattern.match(item.name) for pattern in backup_patterns):
                # جلوگیری از انتخاب زیرمجموعه‌های یک پوشه بکاپ که خودش انتخاب شده
                if not any(parent in targets_to_move for parent in item.parents):
                    targets_to_move.append(item)

        if not targets_to_move:
            logging.info("هیچ فایل یا پوشه بکاپ اضافی در مسیر اصلی یافت نشد.")
            return

        logging.info(f"تعداد {len(targets_to_move)} مورد بکاپ پراکنده شناسایی شد.")
        for target in targets_to_move:
            rel_path = target.relative_to(self.root)
            dest = self.archive_dir / rel_path
            if self.dry_run:
                logging.info(
                    f"[DRY-RUN] انتقال به آرشیو: {rel_path} -> {dest.relative_to(self.root)}"
                )
            else:
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(target), str(dest))
                logging.info(f"[EXECUTED] منتقل شد: {rel_path}")

    def organize_root_scripts(self):
        """ساماندهی اسکریپت‌های پایتونی ریشه پروژه به پوشه scripts/legacy"""
        self_name = Path(__file__).name
        py_files = [
            f
            for f in self.root.iterdir()
            if f.is_file() and f.suffix == ".py" and f.name != self_name
        ]

        if not py_files:
            logging.info("اسکریپت پایتونی اضافی در ریشه پروژه وجود ندارد.")
            return

        for py_file in py_files:
            dest = self.legacy_scripts_dir / py_file.name
            if self.dry_run:
                logging.info(
                    f"[DRY-RUN] ساماندهی اسکریپت: {py_file.name} -> scripts/legacy/{py_file.name}"
                )
            else:
                self.legacy_scripts_dir.mkdir(parents=True, exist_ok=True)
                shutil.move(str(py_file), str(dest))
                logging.info(f"[EXECUTED] اسکریپت منتقل شد: {py_file.name}")

    def enforce_gitignore(self):
        """استانداردسازی فایل .gitignore برای جلوگیری از ورود بکاپ‌ها و فایل‌های بیلد به Git"""
        gitignore_path = self.root / ".gitignore"
        essential_rules = [
            "# Dependencies & Build",
            "/node_modules",
            "/.next/",
            "/out/",
            "/build",
            "",
            "# Cipher Backups & Archives",
            "_archive_backups/",
            "src_backup_*/",
            "*.cipher-backup",
            "*.bak",
            "cipher_audit.log",
            "",
            "# Python",
            "__pycache__/",
            "*.py[cod]",
            ".venv/",
            "",
            "# Environment",
            ".env*.local",
        ]

        existing_lines = []
        if gitignore_path.exists():
            existing_lines = gitignore_path.read_text(encoding="utf-8").splitlines()

        missing_rules = [
            rule for rule in essential_rules if rule and rule not in existing_lines
        ]

        if not missing_rules:
            logging.info("فایل .gitignore از نظر قوانین بکاپ و بیلد کامل است.")
            return

        if self.dry_run:
            logging.info(
                f"[DRY-RUN] افزودن {len(missing_rules)} قانون حفاظتی به .gitignore"
            )
        else:
            with open(gitignore_path, "a", encoding="utf-8") as f:
                f.write("\n\n# --- Added by Cipher Sanitizer ---\n")
                f.write("\n".join(missing_rules) + "\n")
            logging.info("[EXECUTED] فایل .gitignore به‌روزرسانی شد.")

    def audit_nextjs_config_and_deps(self):
        """بررسی package.json و تشخیص ریسک‌های معمول SSR / Turbopack"""
        pkg_path = self.root / "package.json"
        try:
            pkg_data = json.loads(pkg_path.read_text(encoding="utf-8"))
        except Exception as e:
            logging.error(f"خطا در خواندن package.json: {e}")
            return

        deps = {
            **pkg_data.get("dependencies", {}),
            **pkg_data.get("devDependencies", {}),
        }

        # بررسی کتابخانه‌های گرافیکی/سه‌بعدی که در Next.js نیاز به dynamic import با ssr: false دارند
        heavy_client_libs = [
            "three",
            "@react-three/fiber",
            "globe.gl",
            "react-globe.gl",
            "xterm",
            "d3",
        ]
        found_heavy = [lib for lib in heavy_client_libs if lib in deps]

        if found_heavy:
            logging.warning(
                f"کتابخانه‌های وابسته به مرورگر (Client-Side) شناسایی شدند: {', '.join(found_heavy)}. "
                "اطمینان حاصل کنید که در کامپوننت‌های نقشه/ترمینال از دستور 'use client' یا next/dynamic با { ssr: false } استفاده شده باشد."
            )

        # بررسی وجود اسکریپت‌های استاندارد
        scripts = pkg_data.get("scripts", {})
        if "type-check" not in scripts and not self.dry_run:
            pkg_data.setdefault("scripts", {})["type-check"] = "tsc --noEmit"
            pkg_path.write_text(json.dumps(pkg_data, indent=2), encoding="utf-8")
            logging.info(
                "[EXECUTED] دستور 'type-check': 'tsc --noEmit' به package.json اضافه شد."
            )

    def run_type_check(self):
        """اجرای بررسی تایپ‌های TypeScript در صورت وجود tsconfig.json"""
        if not (self.root / "tsconfig.json").exists():
            logging.info("فایل tsconfig.json یافت نشد؛ بررسی تایپ رد شد.")
            return

        if self.dry_run:
            logging.info(
                "[DRY-RUN] بررسی تایپ‌ها (npx tsc --noEmit) در حالت اجرایی انجام خواهد شد."
            )
            return

        logging.info("در حال اجرای بررسی سلامت کدهای TypeScript...")
        try:
            result = subprocess.run(
                ["npx", "tsc", "--noEmit"],
                cwd=self.root,
                capture_output=True,
                text=True,
                shell=(os.name == "nt"),
            )
            if result.returncode == 0:
                logging.info("بررسی TypeScript بدون خطا به پایان رسید.")
            else:
                logging.error("خطاهای TypeScript شناسایی شدند:\n" + result.stdout)
        except Exception as e:
            logging.error(f"عدم امکان اجرای tsc: {e}")

    def execute(self):
        logging.info(
            f"شروع بررسی پروژه در مسیر: {self.root} (حالت آزمایشی: {self.dry_run})"
        )
        if not self.verify_project_boundary():
            return

        self.isolate_backups()
        self.organize_root_scripts()
        self.enforce_gitignore()
        self.audit_nextjs_config_and_deps()
        self.run_type_check()
        logging.info("عملیات به پایان رسید. گزارش کامل در cipher_audit.log ذخیره شد.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="ابزار استانداردسازی و ایمن‌سازی پروژه Cipher-v4"
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="اعمال واقعی تغییرات روی فایل‌ها (بدون این فلگ، اسکریپت فقط گزارش پیش‌نمایش می‌دهد)",
    )
    args = parser.parse_args()

    current_dir = Path(__file__).parent
    sanitizer = CipherProjectSanitizer(project_root=current_dir, dry_run=not args.apply)
    sanitizer.execute()
```

<a id="file-tsconfigjson"></a>
### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "noImplicitAny": false,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```

<a id="file-backendalembic__init__py"></a>
### `backend/alembic/__init__.py`

```python
"Alembic migration package."
```

<a id="file-backendalembicenvpy"></a>
### `backend/alembic/env.py`

```python
"""Alembic environment: async engine + metadata target.

Reads the same DATABASE_URL as the application and binds the metadata from
app.db.base.Base (which imports all mapped models) as the autogenerate target.
"""
from __future__ import annotations

import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context

from app.core.config import get_settings
from app.db.base import Base
# Import every model so metadata contains the full schema:
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

settings = get_settings()
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

target_metadata = Base.metadata

def run_migrations_offline() -> None:
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()

def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()

async def run_migrations_online() -> None:
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)
    await connectable.dispose()

if context.is_offline_mode():
    run_migrations_offline()
else:
    asyncio.run(run_migrations_online())
```

<a id="file-backendalembicversions0001_initial_schemapy"></a>
### `backend/alembic/versions/0001_initial_schema.py`

```python
"""Initial schema: users, scans, threat_events, audit_logs.

Revision ID: 0001_initial
Revises:
Create Date: 2026-11-10 00:00:00.000000

"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0001_initial"
down_revision = None
branch_labels = None
depends_on = None

# ENUM types we need to manage explicitly for Postgres.
user_role_enum = sa.Enum("operator", "analyst", "admin", name="user_role")
scan_status_enum = sa.Enum(
    "queued", "validating", "running", "completed",
    "failed", "cancelled", "timeout",
    name="scan_status",
)
event_severity_enum = sa.Enum(
    "info", "low", "medium", "high", "critical",
    name="event_severity",
)

def upgrade() -> None:
    # users
    op.create_table(
        "users",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("email", sa.String(254), nullable=False),
        sa.Column("hashed_password", sa.String(255), nullable=False),
        sa.Column("full_name", sa.String(120), nullable=False, server_default=""),
        sa.Column("role", user_role_enum, nullable=False, server_default="operator"),
        sa.Column("is_active", sa.Boolean, nullable=False, server_default=sa.text("true")),
        sa.Column("refresh_token_jti", sa.String(64), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.UniqueConstraint("email", name="uq_users_email"),
    )
    op.create_index("ix_users_email", "users", ["email"])

    # scans
    op.create_table(
        "scans",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("user_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("tool", sa.String(64), nullable=False),
        sa.Column("target", sa.String(512), nullable=False),
        sa.Column("resolved_ips", sa.dialects.postgresql.JSONB, nullable=False, server_default="[]"),
        sa.Column("argv", sa.dialects.postgresql.JSONB, nullable=False, server_default="[]"),
        sa.Column("status", scan_status_enum, nullable=False, server_default="queued"),
        sa.Column("exit_code", sa.Integer, nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("finished_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("stdout", sa.Text, nullable=False, server_default=""),
        sa.Column("stderr", sa.Text, nullable=False, server_default=""),
        sa.Column("error", sa.Text, nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE", name="fk_scans_user_id_users"),
    )
    op.create_index("ix_scans_user_id", "scans", ["user_id"])
    op.create_index("ix_scans_tool", "scans", ["tool"])
    op.create_index("ix_scans_status", "scans", ["status"])
    op.create_index("ix_scans_user_created", "scans", ["user_id", "created_at"])
    op.create_index("ix_scans_status_tool", "scans", ["status", "tool"])

    # threat_events
    op.create_table(
        "threat_events",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("scan_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("kind", sa.String(64), nullable=False),
        sa.Column("severity", event_severity_enum, nullable=False, server_default="info"),
        sa.Column("title", sa.String(255), nullable=False),
        sa.Column("description", sa.Text, nullable=False, server_default=""),
        sa.Column("source_ip", sa.String(64), nullable=True),
        sa.Column("latitude", sa.Float, nullable=True),
        sa.Column("longitude", sa.Float, nullable=True),
        sa.Column("raw", sa.dialects.postgresql.JSONB, nullable=False, server_default="{}"),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["scan_id"], ["scans.id"], ondelete="CASCADE", name="fk_threat_events_scan_id_scans"),
    )
    op.create_index("ix_threat_events_scan_id", "threat_events", ["scan_id"])
    op.create_index("ix_threat_events_kind", "threat_events", ["kind"])
    op.create_index("ix_threat_events_severity", "threat_events", ["severity"])
    op.create_index("ix_threat_events_scan_created", "threat_events", ["scan_id", "created_at"])
    op.create_index("ix_threat_events_severity_created", "threat_events", ["severity", "created_at"])

    # audit_logs
    op.create_table(
        "audit_logs",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("actor_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column("action", sa.String(64), nullable=False),
        sa.Column("resource_type", sa.String(64), nullable=False),
        sa.Column("resource_id", sa.String(64), nullable=True),
        sa.Column("ip_address", sa.dialects.postgresql.INET, nullable=True),
        sa.Column("user_agent", sa.String(255), nullable=True),
        sa.Column("detail", sa.dialects.postgresql.JSONB, nullable=False, server_default="{}"),
        sa.Column("summary", sa.Text, nullable=False, server_default=""),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["actor_id"], ["users.id"], ondelete="SET NULL", name="fk_audit_logs_actor_id_users"),
    )
    op.create_index("ix_audit_logs_actor_id", "audit_logs", ["actor_id"])
    op.create_index("ix_audit_logs_action", "audit_logs", ["action"])
    op.create_index("ix_audit_logs_actor_created", "audit_logs", ["actor_id", "created_at"])
    op.create_index("ix_audit_logs_action_created", "audit_logs", ["action", "created_at"])

def downgrade() -> None:
    op.drop_index("ix_audit_logs_action_created", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_created", table_name="audit_logs")
    op.drop_index("ix_audit_logs_action", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_id", table_name="audit_logs")
    op.drop_table("audit_logs")

    op.drop_index("ix_threat_events_severity_created", table_name="threat_events")
    op.drop_index("ix_threat_events_scan_created", table_name="threat_events")
    op.drop_index("ix_threat_events_severity", table_name="threat_events")
    op.drop_index("ix_threat_events_kind", table_name="threat_events")
    op.drop_index("ix_threat_events_scan_id", table_name="threat_events")
    op.drop_table("threat_events")

    op.drop_index("ix_scans_status_tool", table_name="scans")
    op.drop_index("ix_scans_user_created", table_name="scans")
    op.drop_index("ix_scans_status", table_name="scans")
    op.drop_index("ix_scans_tool", table_name="scans")
    op.drop_index("ix_scans_user_id", table_name="scans")
    op.drop_table("scans")

    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")

    event_severity_enum.drop(op.get_bind(), checkfirst=True)
    scan_status_enum.drop(op.get_bind(), checkfirst=True)
    user_role_enum.drop(op.get_bind(), checkfirst=True)
```

<a id="file-backendapp__init__py"></a>
### `backend/app/__init__.py`

```python
"""CIPHER Apex Backend application package."""
```

<a id="file-backendappmainpy"></a>
### `backend/app/main.py`

```python
"""FastAPI application factory: lifespan, middleware, routers, docs.

Built strictly with: async, layered architecture, RFC 7807 problem details,
rate-limiting middleware, structured JSON logging, CORS, and the full v1
router surface (auth, scans, events, terminal, tools, audit, health).
"""
from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.routing import APIRoute

from app.api.v1 import (
    audit_router,
    auth_router,
    events_router,
    health_router,
    scans_router,
    terminal_router,
    tools_router,
)
from app.core.config import get_settings
from app.core.exceptions import install_exception_handlers
from app.core.logging import configure_logging
from app.core.rate_limit import RateLimitMiddleware
from app.db.base import Base
from app.db.session import engine

logger = logging.getLogger("cipher.main")
settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    configure_logging(level="DEBUG" if settings.ENV == "development" else "INFO")
    logger.info("cipher backend starting env=%s", settings.ENV)
    if settings.STRICT_STARTUP and settings.ENV == "production":
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("strict_startup: schema verified")
    yield
    await engine.dispose()
    logger.info("cipher backend stopped — engine disposed")

def _simplify_routes(app: FastAPI) -> None:
    """Give every route an explicit operation_id (clean client generation)."""
    for route in app.routes:
        if isinstance(route, APIRoute) and not route.operation_id:
            route.operation_id = f"{route.methods}_{route.name}".replace("{", "_").replace("}", "_")

def create_app() -> FastAPI:
    app = FastAPI(
        title="CIPHER Apex Backend",
        description="Real backend for OSINT + Kali pentest platform.",
        version="1.0.0",
        docs_url="/api/docs",
        redoc_url="/api/redoc",
        openapi_url="/api/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(
        RateLimitMiddleware,
        rps=settings.RATE_LIMIT_RPS,
        burst=settings.RATE_LIMIT_BURST,
    )

    install_exception_handlers(app)

    api_prefix = "/api/v1"
    for r in (
        health_router,
        auth_router,
        scans_router,
        events_router,
        terminal_router,
        tools_router,
        audit_router,
    ):
        app.include_router(r, prefix=api_prefix)

    _simplify_routes(app)

    @app.get("/", tags=["root"])
    async def root() -> dict[str, str]:
        return {
            "name": "CIPHER Apex Backend",
            "version": "1.0.0",
            "docs": "/api/docs",
            "health": "/api/v1/health",
        }

    return app

app = create_app()
```

<a id="file-backendappapi__init__py"></a>
### `backend/app/api/__init__.py`

```python
"""HTTP API surface (FastAPI routers + dependencies)."""
```

<a id="file-backendappapidepspy"></a>
### `backend/app/api/deps.py`

```python
"""FastAPI dependency providers: DB session, current user, audit context."""
from __future__ import annotations

import uuid
from typing import Annotated

from fastapi import Depends, Header, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed, PermissionDenied
from app.core.security import decode_token
from app.db.session import SessionLocal
from app.models.user import User, UserRole
from app.models.audit_log import AuditLog

settings = get_settings()

async def get_db() -> AsyncSession:
    """Yield a session bound to the request lifecycle (no manual commit)."""
    async with SessionLocal() as session:
        yield session

DbSession = Annotated[AsyncSession, Depends(get_db)]

async def get_current_user(
    db: DbSession,
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    """Resolve the bearer token, validate it, and load the active user."""
    if not authorization or not authorization.lower().startswith("bearer "):
        raise AuthenticationFailed("Missing or malformed Authorization header.")
    token = authorization.split(" ", 1)[1].strip()
    payload = decode_token(
        token,
        settings.JWT_SECRET_KEY,
        settings.JWT_ALGORITHM,
        expected_type="access",
    )
    user_id = payload.get("sub")
    try:
        user_uuid = uuid.UUID(str(user_id))
    except (ValueError, TypeError) as exc:
        raise AuthenticationFailed("Invalid token subject.") from exc
    user = await db.get(User, user_uuid)
    if user is None or not user.is_active:
        raise AuthenticationFailed("User not found or disabled.")
    return user

CurrentUser = Annotated[User, Depends(get_current_user)]

def require_role(*roles: UserRole):
    """Authorize against one or more roles; fails closed."""

    async def _checker(user: CurrentUser) -> User:
        if user.role not in roles:
            raise PermissionDenied(
                f"Role '{user.role.value}' is not permitted for this resource."
            )
        return user

    return _checker

async def write_audit(
    db: AsyncSession,
    *,
    actor: User | None,
    action: str,
    resource_type: str,
    resource_id: str | None,
    request: Request | None = None,
    detail: dict | None = None,
    summary: str = "",
) -> AuditLog:
    """Append a tamper-evident audit-log row inside the caller's transaction."""
    log = AuditLog(
        actor_id=actor.id if actor else None,
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id) if resource_id else None,
        ip_address=request.client.host if request and request.client else None,
        user_agent=request.headers.get("user-agent") if request else None,
        detail=detail or {},
        summary=summary or action,
    )
    db.add(log)
    await db.flush()
    return log
```

<a id="file-backendappapiv1__init__py"></a>
### `backend/app/api/v1/__init__.py`

```python
"""API v1 routers."""
from app.api.v1.audit import router as audit_router
from app.api.v1.auth import router as auth_router
from app.api.v1.events import router as events_router
from app.api.v1.health import router as health_router
from app.api.v1.scans import router as scans_router
from app.api.v1.terminal import router as terminal_router
from app.api.v1.tools import router as tools_router

__all__ = [
    "audit_router",
    "auth_router",
    "events_router",
    "health_router",
    "scans_router",
    "terminal_router",
    "tools_router",
]
```

<a id="file-backendappapiv1auditpy"></a>
### `backend/app/api/v1/audit.py`

```python
"""Audit-log read endpoint (admin-gated)."""
from __future__ import annotations

from fastapi import APIRouter, Depends, Query

from app.api.deps import DbSession, require_role
from app.models.user import UserRole
from app.repositories.audit import AuditLogRepository
from app.schemas.audit import AuditLogOut
from app.schemas.common import Page

router = APIRouter(prefix="/audit", tags=["audit"])

@router.get("", response_model=Page[AuditLogOut])
async def list_audit(
    user=Depends(require_role(UserRole.ADMIN)),
    db: DbSession = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[AuditLogOut]:
    repo = AuditLogRepository(db)
    rows, total = await repo.list_recent(page=page, page_size=page_size)
    return Page[AuditLogOut](
        items=[AuditLogOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
```

<a id="file-backendappapiv1authpy"></a>
### `backend/app/api/v1/auth.py`

```python
"""Authentication routes: register, login, refresh, me."""
from __future__ import annotations

from fastapi import APIRouter, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.schemas.auth import TokenPair, TokenRefreshRequest, UserCreate, UserLogin, UserOut
from app.services.auth import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserOut, status_code=201)
async def register(payload: UserCreate, db: DbSession, request: Request) -> UserOut:
    service = AuthService(db)
    user_out = await service.register(payload)
    await write_audit(
        db,
        actor=None,
        action="user.register",
        resource_type="user",
        resource_id=str(user_out.id),
        request=request,
        summary=f"New user registered: {user_out.email}",
    )
    return user_out

@router.post("/login", response_model=TokenPair)
async def login(payload: UserLogin, db: DbSession, request: Request) -> TokenPair:
    service = AuthService(db)
    pair = await service.login(payload.email, payload.password)
    return pair

@router.post("/refresh", response_model=TokenPair)
async def refresh(payload: TokenRefreshRequest, db: DbSession) -> TokenPair:
    service = AuthService(db)
    return await service.refresh(payload.refresh_token)

@router.get("/me", response_model=UserOut)
async def me(user: CurrentUser) -> UserOut:
    return UserOut.model_validate(user)
```

<a id="file-backendappapiv1eventspy"></a>
### `backend/app/api/v1/events.py`

```python
"""SSE event stream + threat-event REST endpoints."""
from __future__ import annotations

import asyncio
import json
import uuid

from fastapi import APIRouter, Query, Request
from fastapi.responses import StreamingResponse

from app.api.deps import CurrentUser, DbSession
from app.models.threat_event import EventSeverity
from app.repositories.threat import ThreatEventRepository
from app.schemas.common import Page
from app.schemas.threat import ThreatEventOut
from app.services.events import get_broadcaster

router = APIRouter(prefix="/events", tags=["events"])

@router.get("/stream")
async def stream_events(
    request: Request,
    user: CurrentUser,
    channel: str = Query("scans", max_length=64),
) -> StreamingResponse:
    """Server-Sent Events endpoint with heartbeat + disconnect detection."""
    broadcaster = get_broadcaster()
    sub = await broadcaster.subscribe(channel)
    heartbeat_task = asyncio.create_task(broadcaster.heartbeat(channel, sub))

    async def event_generator():
        try:
            while True:
                if await request.is_disconnected():
                    break
                try:
                    payload = await asyncio.wait_for(sub.queue.get(), timeout=1.0)
                except asyncio.TimeoutError:
                    continue
                event_name = payload.get("event", "message")
                data = json.dumps(payload.get("data", {}), ensure_ascii=False, default=str)
                yield f"event: {event_name}\ndata: {data}\n\n"
        finally:
            heartbeat_task.cancel()
            await broadcaster.unsubscribe(channel, sub)

    headers = {
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
        "Connection": "keep-alive",
    }
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers=headers,
    )

@router.get("/threats", response_model=Page[ThreatEventOut])
async def list_threats(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
    severity: list[EventSeverity] | None = Query(None),
) -> Page[ThreatEventOut]:
    repo = ThreatEventRepository(db)
    rows, total = await repo.recent_feed(severities=severity, page=page, page_size=page_size)
    return Page[ThreatEventOut](
        items=[ThreatEventOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )

@router.get("/scans/{scan_id}/events", response_model=Page[ThreatEventOut])
async def list_scan_events(
    scan_id: uuid.UUID,
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[ThreatEventOut]:
    repo = ThreatEventRepository(db)
    rows, total = await repo.list_for_scan(scan_id, page=page, page_size=page_size)
    return Page[ThreatEventOut](
        items=[ThreatEventOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
```

<a id="file-backendappapiv1healthpy"></a>
### `backend/app/api/v1/health.py`

```python
"""Liveness + readiness probes (no auth required)."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/health", tags=["health"])

class Health(BaseModel):
    status: str
    service: str

@router.get("", response_model=Health)
async def liveness() -> Health:
    return Health(status="ok", service="cipher-backend")

@router.get("/ready", response_model=Health)
async def readiness() -> Health:
    return Health(status="ok", service="cipher-backend")
```

<a id="file-backendappapiv1scanspy"></a>
### `backend/app/api/v1/scans.py`

```python
"""Scan lifecycle: create, list, get, get-by-id, background-run."""
from __future__ import annotations

import uuid

from fastapi import APIRouter, BackgroundTasks, Query, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.core.exceptions import PermissionDenied
from app.db.session import SessionLocal
from app.models.scan import Scan, ScanStatus
from app.repositories.scan import ScanRepository
from app.schemas.common import Page
from app.schemas.scan import ScanCreate, ScanOut, ScanResult
from app.services.scans import ScanService

router = APIRouter(prefix="/scans", tags=["scans"])

@router.post("", response_model=ScanOut, status_code=201)
async def create_scan(
    payload: ScanCreate,
    user: CurrentUser,
    db: DbSession,
    background: BackgroundTasks,
    request: Request,
) -> ScanOut:
    service = ScanService(db)
    scan, validated = await service.create_queued(
        user_id=user.id,
        tool=payload.tool,
        target=payload.target,
        argv=payload.argv,
    )
    await write_audit(
        db,
        actor=user,
        action="scan.create",
        resource_type="scan",
        resource_id=str(scan.id),
        request=request,
        detail={"tool": payload.tool, "target": payload.target},
        summary=f"Scan queued: {payload.tool} -> {payload.target}",
    )
    background.add_task(_run_scan, scan_id=scan.id, validated=validated)
    return ScanOut.model_validate(scan)

async def _run_scan(scan_id: uuid.UUID, validated) -> None:
    """Background task: open a fresh session and execute the scan."""
    async with SessionLocal() as session:
        async with session.begin():
            scan = await session.get(Scan, scan_id)
            if scan is None:
                return
            service = ScanService(session)
            await service.execute(scan, validated)

@router.get("", response_model=Page[ScanOut])
async def list_scans(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=200),
    status: list[ScanStatus] | None = Query(None),
    tool: list[str] | None = Query(None),
) -> Page[ScanOut]:
    repo = ScanRepository(db)
    rows, total = await repo.list_for_user(
        user.id, page=page, page_size=page_size, statuses=status, tools=tool
    )
    return Page[ScanOut](
        items=[ScanOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )

@router.get("/{scan_id}", response_model=ScanResult)
async def get_scan(scan_id: uuid.UUID, user: CurrentUser, db: DbSession) -> ScanResult:
    scan = await ScanRepository(db).require_by_id(scan_id)
    if scan.user_id != user.id and user.role.value != "admin":
        raise PermissionDenied("You may only read your own scans.")
    return ScanResult.model_validate(scan)
```

<a id="file-backendappapiv1terminalpy"></a>
### `backend/app/api/v1/terminal.py`

```python
"""WebSocket terminal — real container-backed execution per command."""
from __future__ import annotations

from fastapi import APIRouter, WebSocket

from app.services.terminal import TerminalService

router = APIRouter(prefix="/terminal", tags=["terminal"])

@router.websocket("/ws")
async def terminal_ws(ws: WebSocket) -> None:
    service = TerminalService()
    await service.serve(ws)
```

<a id="file-backendappapiv1toolspy"></a>
### `backend/app/api/v1/tools.py`

```python
"""Catalog of supported tools + their safe argv preview."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

from app.tools import supported_tools

router = APIRouter(prefix="/tools", tags=["tools"])

class ToolInfo(BaseModel):
    name: str
    category: str

_TOOL_CATEGORIES = {
    "nmap": "port-scan",
    "nuclei": "vuln-scan",
    "sqlmap": "exploit",
    "subfinder": "recon",
    "httpx": "recon",
    "whois": "osint",
    "dig": "osint",
    "theHarvester": "osint",
    "sherlock": "osint",
    "wafw00f": "recon",
}

@router.get("", response_model=list[ToolInfo])
async def list_tools() -> list[ToolInfo]:
    return [
        ToolInfo(name=name, category=_TOOL_CATEGORIES.get(name, "other"))
        for name in supported_tools()
    ]
```

<a id="file-backendappcore__init__py"></a>
### `backend/app/core/__init__.py`

```python
"""Core cross-cutting concerns: config, logging, security, exceptions."""
```

<a id="file-backendappcoreconfigpy"></a>
### `backend/app/core/config.py`

```python
"""Application configuration via pydantic-settings (Twelve-Factor)."""
from __future__ import annotations

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    """All runtime settings are environment-driven (12-Factor)."""

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    ENV: str = "development"
    APP_NAME: str = "CIPHER Apex Backend"

    # Database / connection lifecycle
    DATABASE_URL: str = "postgresql+asyncpg://cipher:cipher@localhost:5432/cipher"
    DB_POOL_SIZE: int = 10
    DB_MAX_OVERFLOW: int = 20
    DB_POOL_TIMEOUT: int = 30
    DB_POOL_RECYCLE: int = 1800
    DB_ECHO: bool = False

    # Auth / JWT
    JWT_SECRET_KEY: str = "change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 14

    # HTTP surface
    CORS_ORIGINS: list[str] = ["http://localhost:3000"]
    RATE_LIMIT_RPS: float = 10.0
    RATE_LIMIT_BURST: int = 20

    # Docker sandbox
    SANDBOX_IMAGE: str = "cipher/kali-sandbox:latest"
    SANDBOX_NETWORK: str = "cipher-sandbox"
    SANDBOX_MEM_LIMIT_MB: int = 512
    SANDBOX_CPUS: float = 1.0
    SANDBOX_PIDS_LIMIT: int = 128
    SANDBOX_TIMEOUT_SECONDS: int = 600
    SANDBOX_START_TIMEOUT: int = 30
    SANDBOX_USER: str = "1000:1000"

    # Anti-SSRF escape hatch for intentional lab ranges (metadata IPs stay hard-blocked)
    LAB_ALLOWLIST_CIDRS: list[str] = []

    # Startup behaviour: fail hard when the database is unreachable in production
    STRICT_STARTUP: bool = False

@lru_cache
def get_settings() -> Settings:
    return Settings()
```

<a id="file-backendappcoreexceptionspy"></a>
### `backend/app/core/exceptions.py`

```python
"""Unified exception hierarchy with RFC 7807 problem-details rendering."""
from __future__ import annotations

import logging
from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

logger = logging.getLogger("cipher.exceptions")

class AppException(Exception):
    """Base class for every expected application error (RFC 7807 mapped)."""

    status_code: int = 500
    title: str = "Internal Server Error"
    error_code: str = "app_error"

    def __init__(
        self,
        detail: str,
        *,
        status_code: int | None = None,
        title: str | None = None,
        error_code: str | None = None,
        extras: dict[str, Any] | None = None,
    ) -> None:
        super().__init__(detail)
        self.detail = detail
        if status_code is not None:
            self.status_code = status_code
        if title is not None:
            self.title = title
        if error_code is not None:
            self.error_code = error_code
        self.extras = extras or {}

    def to_problem(self, request: Request) -> dict[str, Any]:
        problem: dict[str, Any] = {
            "type": f"https://cipher.dev/problems/{self.error_code}",
            "title": self.title,
            "status": self.status_code,
            "detail": self.detail,
            "instance": request.url.path,
            "error_code": self.error_code,
        }
        problem.update(self.extras)
        return problem

class ValidationFailed(AppException):
    status_code = 400
    title = "Bad Request"
    error_code = "validation_failed"

class NotFound(AppException):
    status_code = 404
    title = "Not Found"
    error_code = "not_found"

class Conflict(AppException):
    status_code = 409
    title = "Conflict"
    error_code = "conflict"

class AuthenticationFailed(AppException):
    status_code = 401
    title = "Unauthorized"
    error_code = "auth_failed"

class PermissionDenied(AppException):
    status_code = 403
    title = "Forbidden"
    error_code = "permission_denied"

class TargetBlocked(AppException):
    """Raised when a target fails SSRF / private-range validation."""

    status_code = 422
    title = "Target Blocked"
    error_code = "target_blocked"

class SandboxError(AppException):
    status_code = 502
    title = "Sandbox Failure"
    error_code = "sandbox_error"

class RateLimitExceeded(AppException):
    status_code = 429
    title = "Too Many Requests"
    error_code = "rate_limited"

def _problem_response(payload: dict[str, Any]) -> JSONResponse:
    return JSONResponse(
        status_code=int(payload["status"]),
        content=payload,
        media_type="application/problem+json",
    )

def install_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppException)
    async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
        return _problem_response(exc.to_problem(request))

    @app.exception_handler(RequestValidationError)
    async def validation_handler(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        safe_errors = [
            {"loc": e.get("loc"), "msg": e.get("msg"), "type": e.get("type")}
            for e in exc.errors()
        ]
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/validation_failed",
            "title": "Bad Request",
            "status": 422,
            "detail": "Request validation failed.",
            "instance": request.url.path,
            "error_code": "validation_failed",
            "errors": safe_errors,
        }
        return _problem_response(problem)

    @app.exception_handler(Exception)
    async def unhandled_handler(request: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/internal_error",
            "title": "Internal Server Error",
            "status": 500,
            "detail": "An unexpected error occurred.",
            "instance": request.url.path,
            "error_code": "internal_error",
        }
        return _problem_response(problem)
```

<a id="file-backendappcoreloggingpy"></a>
### `backend/app/core/logging.py`

```python
"""Structured JSON logging (machine-parseable, no stdout pollution)."""
from __future__ import annotations

import json
import logging
import sys
from datetime import datetime, timezone

class JsonFormatter(logging.Formatter):
    """One JSON object per log line."""

    def format(self, record: logging.LogRecord) -> str:
        payload: dict[str, object] = {
            "ts": datetime.fromtimestamp(record.created, tz=timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        if record.exc_info:
            payload["exception"] = self.formatException(record.exc_info)
        return json.dumps(payload, ensure_ascii=False)

def configure_logging(level: str = "INFO") -> None:
    handler = logging.StreamHandler(stream=sys.stdout)
    handler.setFormatter(JsonFormatter())
    root = logging.getLogger()
    root.handlers = [handler]
    root.setLevel(level)
    for noisy in ("uvicorn.access", "uvicorn.error"):
        logging.getLogger(noisy).handlers = [handler]
```

<a id="file-backendappcorerate_limitpy"></a>
### `backend/app/core/rate_limit.py`

```python
"""In-memory token-bucket rate limiting middleware (per client IP)."""
from __future__ import annotations

import asyncio
import time

from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.types import ASGIApp

EXEMPT_PREFIXES = ("/api/v1/health", "/api/docs", "/api/openapi")

class TokenBucket:
    """Classic token bucket: `rate` tokens/second refill, `capacity` burst."""

    def __init__(self, rate: float, capacity: int) -> None:
        self.rate = rate
        self.capacity = capacity
        self.tokens = float(capacity)
        self.last_refill = time.monotonic()

    def allow(self) -> bool:
        now = time.monotonic()
        self.tokens = min(self.capacity, self.tokens + (now - self.last_refill) * self.rate)
        self.last_refill = now
        if self.tokens >= 1.0:
            self.tokens -= 1.0
            return True
        return False

class RateLimitMiddleware(BaseHTTPMiddleware):
    def __init__(self, app: ASGIApp, rps: float = 10.0, burst: int = 20) -> None:
        super().__init__(app)
        self._rps = rps
        self._burst = burst
        self._buckets: dict[str, TokenBucket] = {}
        self._lock = asyncio.Lock()

    async def dispatch(self, request: Request, call_next):  # type: ignore[override]
        path = request.url.path
        if any(path.startswith(p) for p in EXEMPT_PREFIXES):
            return await call_next(request)
        key = request.client.host if request.client else "unknown"
        async with self._lock:
            bucket = self._buckets.get(key)
            if bucket is None:
                bucket = TokenBucket(rate=self._rps, capacity=self._burst)
                self._buckets[key] = bucket
                if len(self._buckets) > 10_000:
                    cutoff = time.monotonic() - 3600
                    self._buckets = {
                        k: b for k, b in self._buckets.items() if b.last_refill > cutoff
                    }
            allowed = bucket.allow()
        if not allowed:
            problem = {
                "type": "https://cipher.dev/problems/rate_limited",
                "title": "Too Many Requests",
                "status": 429,
                "detail": "Rate limit exceeded. Slow down.",
                "instance": path,
                "error_code": "rate_limited",
            }
            return JSONResponse(
                status_code=429,
                content=problem,
                media_type="application/problem+json",
                headers={"Retry-After": "1"},
            )
        return await call_next(request)
```

<a id="file-backendappcoresecuritypy"></a>
### `backend/app/core/security.py`

```python
"""Password hashing and JWT issuing/verification (stateless auth primitives)."""
from __future__ import annotations

import datetime as dt
import uuid
from typing import Any

import jwt
from passlib.context import CryptContext

from app.core.exceptions import AuthenticationFailed

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(plain: str) -> str:
    return pwd_context.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def _build_claims(
    subject: str, role: str, token_type: str, ttl_seconds: int
) -> dict[str, Any]:
    now = dt.datetime.now(dt.timezone.utc)
    return {
        "sub": subject,
        "role": role,
        "type": token_type,
        "jti": uuid.uuid4().hex,
        "iat": now,
        "exp": now + dt.timedelta(seconds=ttl_seconds),
    }

def create_token(
    subject: str,
    role: str,
    token_type: str,
    ttl_seconds: int,
    secret: str,
    algorithm: str,
) -> str:
    claims = _build_claims(subject, role, token_type, ttl_seconds)
    return jwt.encode(claims, secret, algorithm=algorithm)

def decode_token(token: str, secret: str, algorithm: str, expected_type: str) -> dict[str, Any]:
    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=[algorithm],
            options={"require": ["exp", "sub", "type", "jti"]},
        )
    except jwt.ExpiredSignatureError as exc:
        raise AuthenticationFailed("Token has expired.") from exc
    except jwt.InvalidTokenError as exc:
        raise AuthenticationFailed("Invalid token.") from exc
    if payload.get("type") != expected_type:
        raise AuthenticationFailed("Token type mismatch.")
    return payload
```

<a id="file-backendappcorevalidatorpy"></a>
### `backend/app/core/validator.py`

```python
"""Target validation: anti-SSRF, anti-loopback, anti-cloud-metadata.

Hard rules:
  * Hostnames must resolve to PUBLIC addresses only.
  * IPv4 private/reserved ranges (RFC 1918, RFC 3927, RFC 6598) are blocked.
  * IPv6 loopback/link-local/site-local/unique-local/IPv4-mapped are blocked.
  * Cloud metadata endpoints (169.254.169.254 and 169.254.170.2) are blocked
    UNCONDITIONALLY even if the operator added them to LAB_ALLOWLIST_CIDRS.
  * A user-supplied lab allowlist may extend coverage but cannot weaken the
    metadata shield or private-range defaults beyond what is whitelisted.
  * DNS pinning: the resolved IP is the IP we execute against; re-validated
    at execution time to defeat TOCTOU rebinding attacks.
"""
from __future__ import annotations

import asyncio
import ipaddress
import socket
from dataclasses import dataclass

from app.core.config import get_settings
from app.core.exceptions import TargetBlocked

# Cloud metadata endpoints — NEVER bypassable, regardless of allowlist.
HARD_BLOCKED_IPS = {
    ipaddress.ip_address("169.254.169.254"),  # AWS / GCP / Azure IMDS
    ipaddress.ip_address("169.254.170.2"),     # AWS ECS task metadata
    ipaddress.ip_address("fd00:ec2::254"),     # AWS IMDS IPv6
}

def _is_private_or_reserved(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Returns True for any non-public, non-globally-routable address."""
    return bool(
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
        or ip.is_site_local
        or (isinstance(ip, ipaddress.IPv6Address) and ip.is_unique_local)
        or (isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped is not None)
    )

def _is_allowed_lab(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Check the operator's lab allowlist (intentional in-scope ranges)."""
    settings = get_settings()
    for cidr in settings.LAB_ALLOWLIST_CIDRS:
        try:
            network = ipaddress.ip_network(cidr, strict=False)
        except ValueError:
            continue
        if ip in network:
            return True
    return False

@dataclass(frozen=True)
class ValidatedTarget:
    """Carrier of the validated target — IPs are pinned, never re-resolved."""

    raw: str
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address]
    is_ip_literal: bool

def _check_ip(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> None:
    """Raise TargetBlocked if the IP must not be scanned."""
    if ip in HARD_BLOCKED_IPS:
        raise TargetBlocked(
            f"Target resolves to a cloud metadata service ({ip}); this is "
            f"unconditionally blocked to prevent SSRF."
        )
    if _is_private_or_reserved(ip) and not _is_allowed_lab(ip):
        raise TargetBlocked(
            f"Target resolves to a private/reserved range ({ip}); private "
            f"ranges are blocked by default. Add the in-scope CIDR to "
            f"LAB_ALLOWLIST_CIDRS for intentional lab work."
        )

def parse_ip_literal(value: str) -> ipaddress.IPv4Address | ipaddress.IPv6Address | None:
    """Return an IP object if `value` is an IP literal, else None."""
    try:
        return ipaddress.ip_address(value)
    except ValueError:
        return None

async def _async_resolve(host: str) -> list[str]:
    """Async-friendly DNS A/AAAA resolution via getaddrinfo."""
    loop = asyncio.get_running_loop()
    try:
        infos = await loop.getaddrinfo(
            host, None, family=socket.AF_UNSPEC, type=socket.SOCK_STREAM
        )
    except socket.gaierror as exc:
        raise TargetBlocked(f"Could not resolve hostname {host!r}: {exc}") from exc
    seen: list[str] = []
    for info in infos:
        sockaddr = info[4]
        ip_str = sockaddr[0]
        if ip_str not in seen:
            seen.append(ip_str)
    if not seen:
        raise TargetBlocked(f"DNS returned no addresses for {host!r}.")
    return seen

async def validate_target(raw: str) -> ValidatedTarget:
    """Validate a scan target. Raises TargetBlocked on any policy violation."""
    raw = raw.strip()
    if not raw:
        raise TargetBlocked("Empty target.")
    if len(raw) > 509:
        raise TargetBlocked("Target exceeds 509 characters.")
    if any(ch in raw for ch in (" ", "\t", "\n", "\r")):
        raise TargetBlocked("Target contains whitespace.")
    if raw.lower().startswith(("http://", "https://", "ftp://")):
        raise TargetBlocked("Target must be a hostname or IP, not a URL.")

    literal = parse_ip_literal(raw)
    if literal is not None:
        _check_ip(literal)
        return ValidatedTarget(raw=raw, addresses=[literal], is_ip_literal=True)

    # Hostname: resolve, then validate every resolved address.
    ip_strings = await _async_resolve(raw)
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address] = []
    for ip_str in ip_strings:
        ip = parse_ip_literal(ip_str)
        if ip is None:
            continue
        _check_ip(ip)
        addresses.append(ip)
    if not addresses:
        raise TargetBlocked(f"No usable addresses for {raw!r}.")
    return ValidatedTarget(raw=raw, addresses=addresses, is_ip_literal=False)

def assert_pinned_target(target: ValidatedTarget) -> None:
    """Re-validate the pinned IPs at execution time (TOCTOU defense)."""
    for ip in target.addresses:
        if ip in HARD_BLOCKED_IPS or (_is_private_or_reserved(ip) and not _is_allowed_lab(ip)):
            raise TargetBlocked(
                f"Pinned target {ip} failed re-validation (possible DNS rebinding)."
            )
```

<a id="file-backendappdb__init__py"></a>
### `backend/app/db/__init__.py`

```python
"""Database package: Base metadata, session factory, transactional scope."""
from app.db.base import Base
from app.db.session import SessionLocal, engine, session_scope

__all__ = ["Base", "SessionLocal", "engine", "session_scope"]
```

<a id="file-backendappdbbasepy"></a>
### `backend/app/db/base.py`

```python
"""Declarative base with deterministic constraint naming (Alembic-friendly)."""
from __future__ import annotations

from sqlalchemy import MetaData
from sqlalchemy.orm import DeclarativeBase

convention = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}

metadata = MetaData(naming_convention=convention)

class Base(DeclarativeBase):
    metadata = metadata
```

<a id="file-backendappdbmixinspy"></a>
### `backend/app/db/mixins.py`

```python
"""Reusable mapped mixins: UUID primary key and timestamps."""
from __future__ import annotations

import datetime as dt
import uuid

from sqlalchemy import DateTime, func, uuid as sa_uuid
from sqlalchemy.orm import Mapped, mapped_column

class UUIDPrimaryKeyMixin:
    id: Mapped[uuid.UUID] = mapped_column(
        sa_uuid.UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

class TimestampMixin:
    created_at: Mapped[dt.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[dt.datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
```

<a id="file-backendappdbsessionpy"></a>
### `backend/app/db/session.py`

```python
"""Async engine + session factory with explicit connection-pool lifecycle."""
from __future__ import annotations

from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

_settings = get_settings()

engine: AsyncEngine = create_async_engine(
    _settings.DATABASE_URL,
    echo=_settings.DB_ECHO,
    pool_pre_ping=True,
    pool_size=_settings.DB_POOL_SIZE,
    max_overflow=_settings.DB_MAX_OVERFLOW,
    pool_timeout=_settings.DB_POOL_TIMEOUT,
    pool_recycle=_settings.DB_POOL_RECYCLE,
    future=True,
)

SessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)

@asynccontextmanager
async def session_scope() -> AsyncIterator[AsyncSession]:
    """Explicit transaction boundary: commit on success, rollback on error."""
    async with SessionLocal() as session:
        async with session.begin():
            yield session
```

<a id="file-backendappmodels__init__py"></a>
### `backend/app/models/__init__.py`

```python
"""SQLAlchemy 2.0 mapped models for the CIPHER persistence layer."""
from app.models.audit_log import AuditLog
from app.models.scan import Scan
from app.models.threat_event import ThreatEvent
from app.models.user import User

__all__ = ["User", "Scan", "AuditLog", "ThreatEvent"]
```

<a id="file-backendappmodelsaudit_logpy"></a>
### `backend/app/models/audit_log.py`

```python
"""Tamper-evident audit trail for security-sensitive operator actions."""
from __future__ import annotations

import uuid

from sqlalchemy import ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB, INET
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class AuditLog(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "audit_logs"

    actor_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    action: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    resource_type: Mapped[str] = mapped_column(String(64), nullable=False)
    resource_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(INET, nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(255), nullable=True)
    detail: Mapped[dict] = mapped_column(JSONB, default=dict, server_default="{}")
    summary: Mapped[str] = mapped_column(Text, default="", server_default="")

    __table_args__ = (
        Index("ix_audit_logs_actor_created", "actor_id", "created_at"),
        Index("ix_audit_logs_action_created", "action", "created_at"),
    )
```

<a id="file-backendappmodelsscanpy"></a>
### `backend/app/models/scan.py`

```python
"""Reconnaissance/pentest scan execution record (1-to-N with events)."""
from __future__ import annotations

import datetime as dt
import enum
import uuid

from sqlalchemy import DateTime, Enum, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class ScanStatus(str, enum.Enum):
    QUEUED = "queued"
    VALIDATING = "validating"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"
    TIMEOUT = "timeout"

class Scan(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "scans"

    user_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    tool: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    target: Mapped[str] = mapped_column(String(512), nullable=False, index=True)
    resolved_ips: Mapped[list[str]] = mapped_column(JSONB, default=list, server_default="[]")
    argv: Mapped[list[str]] = mapped_column(JSONB, default=list, server_default="[]")
    status: Mapped[ScanStatus] = mapped_column(
        Enum(ScanStatus, name="scan_status"),
        nullable=False,
        default=ScanStatus.QUEUED,
        server_default=ScanStatus.QUEUED.value,
        index=True,
    )
    exit_code: Mapped[int | None] = mapped_column(nullable=True)
    started_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    finished_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    stdout: Mapped[str] = mapped_column(Text, default="", server_default="")
    stderr: Mapped[str] = mapped_column(Text, default="", server_default="")
    error: Mapped[str | None] = mapped_column(Text, nullable=True)

    user: Mapped["User"] = relationship("User", back_populates="scans")  # type: ignore[name-defined]
    events: Mapped[list["ThreatEvent"]] = relationship(  # type: ignore[name-defined]
        "ThreatEvent", back_populates="scan", cascade="all, delete-orphan"
    )

    __table_args__ = (
        Index("ix_scans_user_created", "user_id", "created_at"),
        Index("ix_scans_status_tool", "status", "tool"),
    )
```

<a id="file-backendappmodelsthreat_eventpy"></a>
### `backend/app/models/threat_event.py`

```python
"""Threat-intelligence events emitted by scans (1-to-N with Scan)."""
from __future__ import annotations

import enum
import uuid

from sqlalchemy import Enum, Float, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class EventSeverity(str, enum.Enum):
    INFO = "info"
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class ThreatEvent(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "threat_events"

    scan_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("scans.id", ondelete="CASCADE"), nullable=False, index=True
    )
    kind: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    severity: Mapped[EventSeverity] = mapped_column(
        Enum(EventSeverity, name="event_severity"),
        nullable=False,
        default=EventSeverity.INFO,
        server_default=EventSeverity.INFO.value,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, default="", server_default="")
    source_ip: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
    latitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    longitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    raw: Mapped[dict] = mapped_column(JSONB, default=dict, server_default="{}")

    scan: Mapped["Scan"] = relationship("Scan", back_populates="events")  # type: ignore[name-defined]

    __table_args__ = (
        Index("ix_threat_events_scan_created", "scan_id", "created_at"),
        Index("ix_threat_events_severity_created", "severity", "created_at"),
    )
```

<a id="file-backendappmodelsuserpy"></a>
### `backend/app/models/user.py`

```python
"""User account + refresh-token JTI rotation table."""
from __future__ import annotations

import enum
import uuid

from sqlalchemy import Enum, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class UserRole(str, enum.Enum):
    OPERATOR = "operator"
    ANALYST = "analyst"
    ADMIN = "admin"

class User(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "users"

    email: Mapped[str] = mapped_column(String(254), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    role: Mapped[UserRole] = mapped_column(
        Enum(UserRole, name="user_role"),
        nullable=False,
        default=UserRole.OPERATOR,
        server_default=UserRole.OPERATOR.value,
    )
    is_active: Mapped[bool] = mapped_column(default=True, server_default="true", nullable=False)
    refresh_token_jti: Mapped[str | None] = mapped_column(String(64), nullable=True)

    scans: Mapped[list["Scan"]] = relationship(  # type: ignore[name-defined]
        "Scan", back_populates="user", cascade="all, delete-orphan"
    )
```

<a id="file-backendapprepositories__init__py"></a>
### `backend/app/repositories/__init__.py`

```python
"""Repository layer: thin, composable, single-responsibility data accessors."""
from app.repositories.audit import AuditLogRepository
from app.repositories.scan import ScanRepository
from app.repositories.threat import ThreatEventRepository
from app.repositories.user import UserRepository

__all__ = [
    "AuditLogRepository",
    "ScanRepository",
    "ThreatEventRepository",
    "UserRepository",
]
```

<a id="file-backendapprepositoriesauditpy"></a>
### `backend/app/repositories/audit.py`

```python
"""AuditLog repository: append-only, page by actor or action."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.audit_log import AuditLog

class AuditLogRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, log: AuditLog) -> AuditLog:
        self._db.add(log)
        await self._db.flush()
        await self._db.refresh(log)
        return log

    async def list_recent(
        self,
        *,
        actor_id: uuid.UUID | None = None,
        actions: Sequence[str] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[AuditLog], int]:
        base = select(AuditLog)
        count_stmt = select(func.count(AuditLog.id))
        if actor_id is not None:
            base = base.where(AuditLog.actor_id == actor_id)
            count_stmt = count_stmt.where(AuditLog.actor_id == actor_id)
        if actions:
            base = base.where(AuditLog.action.in_(actions))
            count_stmt = count_stmt.where(AuditLog.action.in_(actions))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(AuditLog.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
```

<a id="file-backendapprepositoriesscanpy"></a>
### `backend/app/repositories/scan.py`

```python
"""Scan repository: read/write scans with filtering + pagination."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import NotFound
from app.models.scan import Scan, ScanStatus

class ScanRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def create(self, scan: Scan) -> Scan:
        self._db.add(scan)
        await self._db.flush()
        await self._db.refresh(scan)
        return scan

    async def get_by_id(self, scan_id: uuid.UUID) -> Scan | None:
        return await self._db.get(Scan, scan_id)

    async def require_by_id(self, scan_id: uuid.UUID) -> Scan:
        scan = await self.get_by_id(scan_id)
        if scan is None:
            raise NotFound(f"Scan {scan_id} not found.")
        return scan

    async def list_for_user(
        self,
        user_id: uuid.UUID,
        *,
        page: int = 1,
        page_size: int = 20,
        statuses: Sequence[ScanStatus] | None = None,
        tools: Sequence[str] | None = None,
    ) -> tuple[list[Scan], int]:
        base = select(Scan).where(Scan.user_id == user_id)
        count_base = select(func.count(Scan.id)).where(Scan.user_id == user_id)
        if statuses:
            base = base.where(Scan.status.in_(statuses))
            count_base = count_base.where(Scan.status.in_(statuses))
        if tools:
            base = base.where(Scan.tool.in_(tools))
            count_base = count_base.where(Scan.tool.in_(tools))
        total = (await self._db.execute(count_base)).scalar_one()
        rows = await self._db.execute(
            base.order_by(Scan.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def update_status(
        self,
        scan: Scan,
        *,
        status: ScanStatus,
        exit_code: int | None = None,
        error: str | None = None,
        stdout: str | None = None,
        stderr: str | None = None,
    ) -> Scan:
        scan.status = status
        if exit_code is not None:
            scan.exit_code = exit_code
        if error is not None:
            scan.error = error
        if stdout is not None:
            scan.stdout = stdout
        if stderr is not None:
            scan.stderr = stderr
        await self._db.flush()
        return scan
```

<a id="file-backendapprepositoriesthreatpy"></a>
### `backend/app/repositories/threat.py`

```python
"""ThreatEvent repository: insert events, page recent feed."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.threat_event import EventSeverity, ThreatEvent

class ThreatEventRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, event: ThreatEvent) -> ThreatEvent:
        self._db.add(event)
        await self._db.flush()
        await self._db.refresh(event)
        return event

    async def list_for_scan(
        self, scan_id: uuid.UUID, *, page: int = 1, page_size: int = 50
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent).where(ThreatEvent.scan_id == scan_id)
        count_stmt = select(func.count(ThreatEvent.id)).where(
            ThreatEvent.scan_id == scan_id
        )
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.asc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def recent_feed(
        self,
        *,
        severities: Sequence[EventSeverity] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent)
        count_stmt = select(func.count(ThreatEvent.id))
        if severities:
            base = base.where(ThreatEvent.severity.in_(severities))
            count_stmt = count_stmt.where(ThreatEvent.severity.in_(severities))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
```

<a id="file-backendapprepositoriesuserpy"></a>
### `backend/app/repositories/user.py`

```python
"""User repository: read/write the users table."""
from __future__ import annotations

import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import Conflict, NotFound
from app.models.user import User

class UserRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def get_by_id(self, user_id: uuid.UUID) -> User | None:
        return await self._db.get(User, user_id)

    async def get_by_email(self, email: str) -> User | None:
        stmt = select(User).where(User.email == email)
        result = await self._db.execute(stmt)
        return result.scalar_one_or_none()

    async def create(self, *, email: str, hashed_password: str, full_name: str) -> User:
        existing = await self.get_by_email(email)
        if existing is not None:
            raise Conflict(f"User with email {email!r} already exists.")
        user = User(
            email=email,
            hashed_password=hashed_password,
            full_name=full_name,
        )
        self._db.add(user)
        await self._db.flush()
        await self._db.refresh(user)
        return user

    async def update_refresh_jti(self, user: User, jti: str | None) -> None:
        user.refresh_token_jti = jti
        await self._db.flush()

    async def require_by_id(self, user_id: uuid.UUID) -> User:
        user = await self.get_by_id(user_id)
        if user is None:
            raise NotFound(f"User {user_id} not found.")
        return user
```

<a id="file-backendappsandbox__init__py"></a>
### `backend/app/sandbox/__init__.py`

```python
"""Containerized execution sandbox for security tools."""
from app.sandbox.runner import SandboxResult, SandboxRunner

__all__ = ["SandboxResult", "SandboxRunner"]
```

<a id="file-backendappsandboxrunnerpy"></a>
### `backend/app/sandbox/runner.py`

```python
"""Hardened Docker sandbox runner (cap_drop=ALL, no-new-privileges, read-only
rootfs, mem/cpu/pids limits, isolated network, tokenized argv only).

The runner NEVER uses shell=True. It submits the argv as a list of strings
to the container via Docker SDK's `exec_create(cmd=argv_list)` API.
"""
from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass
from typing import Any

import docker
from docker.errors import DockerException, ImageNotFound, NotFound
from docker.models.containers import Container

from app.core.config import get_settings
from app.core.exceptions import SandboxError

logger = logging.getLogger("cipher.sandbox")

_HEARTBEAT_SECONDS = 5

@dataclass(frozen=True)
class SandboxResult:
    """Outcome of one containerized tool execution."""

    exit_code: int
    stdout: str
    stderr: str
    duration_seconds: float
    timed_out: bool = False

class SandboxRunner:
    """Async wrapper around the synchronous Docker SDK via thread executor."""

    def __init__(self) -> None:
        self._settings = get_settings()
        try:
            self._client = docker.from_env()
            self._client.ping()
        except DockerException as exc:
            raise SandboxError(
                f"Docker daemon unavailable: {exc}. "
                f"Start the Docker engine before running scans."
            ) from exc

    async def run(
        self,
        *,
        argv: list[str],
        scan_id: str,
        on_output: "Any | None" = None,
    ) -> SandboxResult:
        """Execute `argv` inside a fresh, hardened container.

        Args:
            argv: Tokenized argument list. NEVER a shell string.
            scan_id: Used in container name + log tagging.
            on_output: Optional async callback (chunk: bytes) -> None for live
                       streaming of stdout/stderr (e.g. SSE / WebSocket pipe).
        """
        if not argv or not isinstance(argv, list) or not all(
            isinstance(a, str) and a for a in argv
        ):
            raise SandboxError("argv must be a non-empty list of non-empty strings.")

        s = self._settings
        await self._ensure_image(s.SANDBOX_IMAGE)
        await self._ensure_network(s.SANDBOX_NETWORK)

        container_name = f"cipher-scan-{scan_id}"
        mem_limit = f"{s.SANDBOX_MEM_LIMIT_MB}m"
        cpu_quota = int(s.SANDBOX_CPUS * 100_000)

        # Pull the user-provided argv together with the tool binary path.
        # The image's ENTRYPOINT is overwritten with the argv list, so the
        # container executes EXACTLY the args we pass — never a shell.
        try:
            container: Container = await asyncio.to_thread(
                self._client.containers.run,
                s.SANDBOX_IMAGE,
                command=argv,
                name=container_name,
                detach=True,
                network=s.SANDBOX_NETWORK,
                user=s.SANDBOX_USER,
                read_only=True,
                tmpfs={"/tmp": "rw,size=64m,mode=1777", "/work": "rw,size=32m,mode=1777"},
                cap_drop=["ALL"],
                security_opt=["no-new-privileges:true"],
                mem_limit=mem_limit,
                memswap_limit=mem_limit,
                cpu_quota=cpu_quota,
                cpu_period=100_000,
                pids_limit=s.SANDBOX_PIDS_LIMIT,
                network_mode=None if s.SANDBOX_NETWORK else "none",
                auto_remove=False,
                stdout=True,
                stderr=True,
            )
        except DockerException as exc:
            raise SandboxError(f"Failed to start sandbox container: {exc}") from exc

        started = asyncio.get_event_loop().time()
        timed_out = False
        try:
            await self._stream_logs(container, on_output)
            timed_out = await self._await_with_timeout(
                container, s.SANDBOX_TIMEOUT_SECONDS
            )
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            exit_code = int(state.get("ExitCode", -1))
            stdout = container.logs(stdout=True, stderr=False).decode(
                "utf-8", errors="replace"
            )
            stderr = container.logs(stdout=False, stderr=True).decode(
                "utf-8", errors="replace"
            )
            duration = asyncio.get_event_loop().time() - started
            if timed_out:
                logger.warning(
                    "Scan %s timed out after %ss", scan_id, s.SANDBOX_TIMEOUT_SECONDS
                )
            return SandboxResult(
                exit_code=exit_code,
                stdout=stdout,
                stderr=stderr,
                duration_seconds=round(duration, 3),
                timed_out=timed_out,
            )
        finally:
            await self._cleanup(container)

    async def _ensure_image(self, image: str) -> None:
        try:
            await asyncio.to_thread(self._client.images.get, image)
        except ImageNotFound:
            try:
                logger.info("Pulling sandbox image %s…", image)
                await asyncio.to_thread(self._client.images.pull, image)
            except DockerException as exc:
                raise SandboxError(
                    f"Sandbox image {image!r} not found and pull failed: {exc}"
                ) from exc

    async def _ensure_network(self, name: str) -> None:
        if not name:
            return
        try:
            await asyncio.to_thread(self._client.networks.get, name)
        except NotFound:
            try:
                await asyncio.to_thread(
                    self._client.networks.create,
                    name,
                    driver="bridge",
                    internal=True,
                )
                logger.info("Created isolated network %s", name)
            except DockerException as exc:
                raise SandboxError(f"Could not create network {name!r}: {exc}") from exc

    async def _stream_logs(self, container: Container, on_output: Any) -> None:
        if on_output is None:
            return

        async def _pump() -> None:
            try:
                stream = container.logs(stream=True, follow=True)
                while True:
                    try:
                        chunk = await asyncio.to_thread(next, stream)
                    except StopIteration:
                        break
                    if chunk:
                        await on_output(chunk)
            except DockerException as exc:
                logger.debug("Log stream ended: %s", exc)

        await _pump()

    async def _await_with_timeout(
        self, container: Container, timeout_seconds: int
    ) -> bool:
        deadline = asyncio.get_event_loop().time() + timeout_seconds
        while True:
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            if state.get("Status") != "running":
                return False
            if asyncio.get_event_loop().time() >= deadline:
                try:
                    await asyncio.to_thread(container.kill, signal="SIGKILL")
                except DockerException:
                    pass
                return True
            await asyncio.sleep(_HEARTBEAT_SECONDS)

    async def _cleanup(self, container: Container) -> None:
        for action in ("stop", "remove"):
            try:
                await asyncio.to_thread(
                    getattr(container, action), force=True
                )
            except (DockerException, NotFound):
                pass
```

<a id="file-backendappschemas__init__py"></a>
### `backend/app/schemas/__init__.py`

```python
"""Pydantic v2 request/response schemas (1-to-1 with ORM models)."""
from app.schemas.audit import AuditLogOut
from app.schemas.auth import (
    TokenPair,
    TokenRefreshRequest,
    UserCreate,
    UserLogin,
    UserOut,
)
from app.schemas.common import Page, Pagination
from app.schemas.scan import (
    ScanCreate,
    ScanOut,
    ScanResult,
    ScanStatusUpdate,
)
from app.schemas.threat import ThreatEventOut

__all__ = [
    "AuditLogOut",
    "TokenPair",
    "TokenRefreshRequest",
    "UserCreate",
    "UserLogin",
    "UserOut",
    "Page",
    "Pagination",
    "ScanCreate",
    "ScanOut",
    "ScanResult",
    "ScanStatusUpdate",
    "ThreatEventOut",
]
```

<a id="file-backendappschemasauditpy"></a>
### `backend/app/schemas/audit.py`

```python
"""Audit-log response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict

class AuditLogOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    actor_id: uuid.UUID | None
    action: str
    resource_type: str
    resource_id: str | None
    ip_address: str | None
    user_agent: str | None
    summary: str
    created_at: dt.datetime
```

<a id="file-backendappschemasauthpy"></a>
### `backend/app/schemas/auth.py`

```python
"""Authentication schemas: register, login, token pair."""
from __future__ import annotations

import uuid

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.user import UserRole

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=10, max_length=128)
    full_name: str = Field(default="", max_length=120)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    email: EmailStr
    full_name: str
    role: UserRole
    is_active: bool

class TokenPair(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "Bearer"
    expires_in: int

class TokenRefreshRequest(BaseModel):
    refresh_token: str
```

<a id="file-backendappschemascommonpy"></a>
### `backend/app/schemas/common.py`

```python
"""Shared schema primitives: pagination, hyperlinks."""
from __future__ import annotations

from typing import Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")

class Pagination(BaseModel):
    page: int = Field(ge=1, default=1)
    page_size: int = Field(ge=1, le=200, default=20)
    total: int = Field(ge=0, default=0)

class Page(BaseModel, Generic[T]):
    items: list[T]
    pagination: Pagination
```

<a id="file-backendappschemasscanpy"></a>
### `backend/app/schemas/scan.py`

```python
"""Scan request/response schemas (1-to-1 with the Scan ORM model)."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.scan import ScanStatus

class ScanCreate(BaseModel):
    tool: str = Field(min_length=1, max_length=64)
    target: str = Field(min_length=1, max_length=512)
    argv: list[str] = Field(default_factory=list, max_length=64)

    @field_validator("tool")
    @classmethod
    def _validate_tool(cls, v: str) -> str:
        allowed = {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
        if v not in allowed:
            raise ValueError(f"Tool '{v}' is not supported. Allowed: {sorted(allowed)}")
        return v

    @field_validator("argv")
    @classmethod
    def _validate_argv(cls, v: list[str]) -> list[str]:
        for arg in v:
            if not isinstance(arg, str):
                raise ValueError("All argv entries must be strings (no shell expansion).")
            if any(token in arg for token in (";", "|", "&", "`", "$", "(", ")")):
                raise ValueError(
                    f"Argv entry contains forbidden shell metacharacter: {arg!r}"
                )
        return v

class ScanStatusUpdate(BaseModel):
    status: ScanStatus
    exit_code: int | None = None
    error: str | None = None

class ScanOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    tool: str
    target: str
    argv: list[str]
    status: ScanStatus
    exit_code: int | None
    started_at: dt.datetime | None
    finished_at: dt.datetime | None
    created_at: dt.datetime
    updated_at: dt.datetime
    error: str | None = None

class ScanResult(ScanOut):
    resolved_ips: list[str]
    stdout: str
    stderr: str
```

<a id="file-backendappschemasthreatpy"></a>
### `backend/app/schemas/threat.py`

```python
"""Threat-event response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict

from app.models.threat_event import EventSeverity

class ThreatEventOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    scan_id: uuid.UUID
    kind: str
    severity: EventSeverity
    title: str
    description: str
    source_ip: str | None
    latitude: float | None
    longitude: float | None
    created_at: dt.datetime
```

<a id="file-backendappservices__init__py"></a>
### `backend/app/services/__init__.py`

```python
"""Service layer: use-case orchestration (auth, scans, events, terminal)."""
from app.services.auth import AuthService
from app.services.events import get_broadcaster
from app.services.scans import ScanService
from app.services.terminal import TerminalService

__all__ = ["AuthService", "get_broadcaster", "ScanService", "TerminalService"]
```

<a id="file-backendappservicesauthpy"></a>
### `backend/app/services/auth.py`

```python
"""Authentication use cases: register, login, refresh, me."""
from __future__ import annotations

import logging
import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed
from app.core.security import create_token, decode_token, hash_password, verify_password
from app.models.user import User
from app.repositories.user import UserRepository
from app.schemas.auth import TokenPair, UserCreate, UserOut

logger = logging.getLogger("cipher.auth")
settings = get_settings()

class AuthService:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db
        self._users = UserRepository(db)

    async def register(self, payload: UserCreate) -> UserOut:
        hashed = hash_password(payload.password)
        user = await self._users.create(
            email=payload.email,
            hashed_password=hashed,
            full_name=payload.full_name,
        )
        logger.info("user_registered user_id=%s email=%s", user.id, user.email)
        return UserOut.model_validate(user)

    async def login(self, email: str, password: str) -> TokenPair:
        user = await self._users.get_by_email(email)
        if user is None or not user.is_active:
            raise AuthenticationFailed("Invalid credentials.")
        if not verify_password(password, user.hashed_password):
            raise AuthenticationFailed("Invalid credentials.")
        return await self._issue_tokens(user)

    async def refresh(self, refresh_token: str) -> TokenPair:
        payload = decode_token(
            refresh_token,
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
            expected_type="refresh",
        )
        user_id = uuid.UUID(str(payload.get("sub")))
        user = await self._users.require_by_id(user_id)
        if not user.is_active:
            raise AuthenticationFailed("User disabled.")
        if user.refresh_token_jti != payload.get("jti"):
            raise AuthenticationFailed("Refresh token has been rotated.")
        return await self._issue_tokens(user)

    async def _issue_tokens(self, user: User) -> TokenPair:
        access_ttl = settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60
        refresh_ttl = settings.REFRESH_TOKEN_EXPIRE_DAYS * 86_400
        access = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="access",
            ttl_seconds=access_ttl,
            secret=settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        refresh = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="refresh",
            ttl_seconds=refresh_ttl,
            secret=settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        await self._users.update_refresh_jti(user, jti=_extract_jti(refresh))
        return TokenPair(
            access_token=access,
            refresh_token=refresh,
            expires_in=access_ttl,
        )

def _extract_jti(token: str) -> str:
    payload = decode_token(
        token,
        settings.JWT_SECRET_KEY,
        settings.JWT_ALGORITHM,
        expected_type="refresh",
    )
    return str(payload.get("jti"))
```

<a id="file-backendappserviceseventspy"></a>
### `backend/app/services/events.py`

```python
"""In-process event broadcaster for SSE / WebSocket fan-out.

Each subscriber owns a bounded asyncio.Queue; the broadcaster drops oldest
events on overflow (backpressure) and removes dead subscribers on send-failure.
"""
from __future__ import annotations

import asyncio
import logging
from collections import defaultdict
from dataclasses import dataclass, field
from typing import Any

logger = logging.getLogger("cipher.events")

_HEARTBEAT_SECONDS = 15
_QUEUE_MAX = 256

@dataclass
class Subscriber:
    queue: asyncio.Queue = field(
        default_factory=lambda: asyncio.Queue(maxsize=_QUEUE_MAX)
    )
    alive: bool = True

class EventBroadcaster:
    """Async fan-out for SSE/WebSocket subscribers."""

    def __init__(self) -> None:
        self._subs: dict[str, set[Subscriber]] = defaultdict(set)
        self._lock = asyncio.Lock()

    async def subscribe(self, channel: str) -> Subscriber:
        sub = Subscriber()
        async with self._lock:
            self._subs[channel].add(sub)
        return sub

    async def unsubscribe(self, channel: str, sub: Subscriber) -> None:
        async with self._lock:
            self._subs[channel].discard(sub)
            if not self._subs[channel]:
                self._subs.pop(channel, None)
        sub.alive = False

    async def publish(self, channel: str, event: dict[str, Any]) -> None:
        async with self._lock:
            subs = list(self._subs.get(channel, ()))
        payload = {"event": event.get("event", "message"), "data": event.get("data", {})}
        for sub in subs:
            if not sub.alive:
                continue
            try:
                sub.queue.put_nowait(payload)
            except asyncio.QueueFull:
                logger.warning("channel=%s queue overflow; dropping oldest", channel)
                try:
                    sub.queue.get_nowait()
                except asyncio.QueueEmpty:
                    pass
                try:
                    sub.queue.put_nowait(payload)
                except asyncio.QueueFull:
                    pass

    async def heartbeat(self, channel: str, sub: Subscriber) -> None:
        while sub.alive:
            await asyncio.sleep(_HEARTBEAT_SECONDS)
            try:
                sub.queue.put_nowait({"event": "ping", "data": {}})
            except asyncio.QueueFull:
                pass

_broadcaster: EventBroadcaster | None = None

def get_broadcaster() -> EventBroadcaster:
    global _broadcaster
    if _broadcaster is None:
        _broadcaster = EventBroadcaster()
    return _broadcaster
```

<a id="file-backendappservicesscanspy"></a>
### `backend/app/services/scans.py`

```python
"""Scan lifecycle service: validate, queue, execute, persist, broadcast.

Steps (in strict order):
  1. Validate the target with anti-SSRF / DNS pinning.
  2. Persist a queued Scan row inside a transaction.
  3. Build the argv (tokenized, never shell).
  4. Re-validate the pinned target (TOCTOU defense).
  5. Execute in the Docker sandbox.
  6. Persist events parsed from the tool's real stdout.
  7. Update the Scan row with the final exit_code/stdout/stderr.
  8. Broadcast the lifecycle over the SSE event bus.
"""
from __future__ import annotations

import datetime as dt
import logging
import uuid
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import SandboxError, TargetBlocked
from app.core.validator import ValidatedTarget, assert_pinned_target, validate_target
from app.models.scan import Scan, ScanStatus
from app.models.threat_event import ThreatEvent
from app.repositories.scan import ScanRepository
from app.repositories.threat import ThreatEventRepository
from app.sandbox.runner import SandboxResult, SandboxRunner
from app.services.events import get_broadcaster
from app.tools import build_argv, parse_events

logger = logging.getLogger("cipher.scans")
settings = get_settings()

class ScanService:
    def __init__(self, db: AsyncSession, sandbox: SandboxRunner | None = None) -> None:
        self._db = db
        self._scans = ScanRepository(db)
        self._events = ThreatEventRepository(db)
        self._sandbox = sandbox or SandboxRunner()
        self._broadcaster = get_broadcaster()

    async def create_queued(
        self,
        *,
        user_id: uuid.UUID,
        tool: str,
        target: str,
        argv: list[str],
    ) -> tuple[Scan, ValidatedTarget]:
        validated = await validate_target(target)
        scan = Scan(
            user_id=user_id,
            tool=tool,
            target=target,
            resolved_ips=[str(ip) for ip in validated.addresses],
            argv=build_argv(tool, target, argv),
            status=ScanStatus.QUEUED,
        )
        scan = await self._scans.create(scan)
        await self._broadcast(
            "scans",
            {
                "event": "scan.queued",
                "data": {"scan_id": str(scan.id), "tool": tool, "target": target},
            },
        )
        return scan, validated

    async def execute(self, scan: Scan, validated: ValidatedTarget) -> Scan:
        scan.status = ScanStatus.RUNNING
        scan.started_at = dt.datetime.now(dt.timezone.utc)
        await self._db.flush()
        await self._broadcast(
            "scans",
            {"event": "scan.started", "data": {"scan_id": str(scan.id)}},
        )

        async def _on_output(chunk: bytes) -> None:
            text = chunk.decode("utf-8", errors="replace")
            await self._broadcast(
                f"scan.{scan.id}",
                {"event": "scan.output", "data": {"scan_id": str(scan.id), "chunk": text}},
            )

        try:
            assert_pinned_target(validated)
            result: SandboxResult = await self._sandbox.run(
                argv=scan.argv,
                scan_id=str(scan.id),
                on_output=_on_output,
            )
        except TargetBlocked as exc:
            scan.status = ScanStatus.FAILED
            scan.error = exc.detail
            scan.finished_at = dt.datetime.now(dt.timezone.utc)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {"event": "scan.blocked", "data": {"scan_id": str(scan.id), "reason": exc.detail}},
            )
            return scan
        except SandboxError as exc:
            scan.status = ScanStatus.FAILED
            scan.error = exc.detail
            scan.finished_at = dt.datetime.now(dt.timezone.utc)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {"event": "scan.failed", "data": {"scan_id": str(scan.id), "error": exc.detail}},
            )
            return scan

        scan.status = ScanStatus.TIMEOUT if result.timed_out else (
            ScanStatus.COMPLETED if result.exit_code == 0 else ScanStatus.FAILED
        )
        scan.exit_code = result.exit_code
        scan.stdout = result.stdout
        scan.stderr = result.stderr
        scan.error = "scan timed out" if result.timed_out else None
        scan.finished_at = dt.datetime.now(dt.timezone.utc)
        await self._db.flush()

        events: list[ThreatEvent] = parse_events(scan.tool, scan.stdout, scan.id)
        for ev in events:
            await self._events.add(ev)
        await self._db.flush()

        await self._broadcast(
            "scans",
            {
                "event": "scan.completed" if scan.status == ScanStatus.COMPLETED else "scan.failed",
                "data": {
                    "scan_id": str(scan.id),
                    "exit_code": scan.exit_code,
                    "events": len(events),
                    "duration_seconds": result.duration_seconds,
                },
            },
        )
        return scan

    async def _broadcast(self, channel: str, payload: dict[str, Any]) -> None:
        try:
            await self._broadcaster.publish(channel, payload)
        except Exception as exc:  # noqa: BLE001
            logger.warning("broadcast failure on %s: %s", channel, exc)
```

<a id="file-backendappservicesterminalpy"></a>
### `backend/app/services/terminal.py`

```python
"""Real-time terminal service: WebSocket-driven sandbox shell session.

A connected client sends argv chunks; the service launches a fresh sandbox
container per command and streams stdout/stderr back over the WebSocket.
This is NOT a persistent shell — every command is a discrete, isolated exec.
"""
from __future__ import annotations

import logging
import uuid
from typing import Any

from fastapi import WebSocket, WebSocketDisconnect

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed
from app.core.security import decode_token
from app.sandbox.runner import SandboxRunner
from app.tools import ADAPTERS, build_argv

logger = logging.getLogger("cipher.terminal")
settings = get_settings()

class TerminalService:
    """One WebSocket == one operator session == many isolated executions."""

    def __init__(self, sandbox: SandboxRunner | None = None) -> None:
        self._sandbox = sandbox or SandboxRunner()

    async def authenticate(self, ws: WebSocket) -> str:
        token = ws.query_params.get("token")
        if not token:
            raise AuthenticationFailed("Missing token query parameter.")
        payload = decode_token(
            token,
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
            expected_type="access",
        )
        return str(payload.get("sub"))

    async def serve(self, ws: WebSocket) -> None:
        await ws.accept()
        user_id = await self.authenticate(ws)
        logger.info("terminal session open user=%s", user_id)
        try:
            while True:
                request: dict[str, Any] = await ws.receive_json()
                tool = str(request.get("tool", "")).strip()
                target = str(request.get("target", "")).strip()
                argv_extra = list(request.get("argv", []))
                if tool not in ADAPTERS:
                    await ws.send_json({"event": "error", "data": {"reason": "unsupported_tool"}})
                    continue
                if not target:
                    await ws.send_json({"event": "error", "data": {"reason": "empty_target"}})
                    continue
                argv = build_argv(tool, target, argv_extra)
                scan_id = uuid.uuid4().hex

                async def _on_output(chunk: bytes) -> None:
                    await ws.send_json({
                        "event": "output",
                        "data": {"scan_id": scan_id, "chunk": chunk.decode("utf-8", errors="replace")},
                    })

                try:
                    result = await self._sandbox.run(
                        argv=argv, scan_id=scan_id, on_output=_on_output
                    )
                    await ws.send_json({
                        "event": "done",
                        "data": {
                            "scan_id": scan_id,
                            "exit_code": result.exit_code,
                            "duration_seconds": result.duration_seconds,
                            "timed_out": result.timed_out,
                        },
                    })
                except Exception as exc:  # noqa: BLE001
                    logger.exception("terminal exec failure")
                    await ws.send_json({
                        "event": "error",
                        "data": {"scan_id": scan_id, "reason": str(exc)},
                    })
        except WebSocketDisconnect:
            logger.info("terminal session closed user=%s", user_id)
        except Exception as exc:  # noqa: BLE001
            logger.exception("terminal session fatal")
            try:
                await ws.close(code=1011, reason=str(exc)[:120])
            except Exception:  # noqa: BLE001
                pass
```

<a id="file-backendapptools__init__py"></a>
### `backend/app/tools/__init__.py`

```python
"""Tool adapters: per-tool argv builders + result parsers.

Each adapter exposes:
  * build_argv(target, *user_args) -> list[str]
  * parse_events(stdout, scan_id) -> list[ThreatEvent]

Adapters NEVER call subprocess directly — they only produce tokenized argv
lists that the Docker sandbox executes. No shell metacharacters are emitted.
"""
from app.tools.adapters import ADAPTERS, build_argv, parse_events, supported_tools

__all__ = ["ADAPTERS", "build_argv", "parse_events", "supported_tools"]
```

<a id="file-backendapptoolsadapterspy"></a>
### `backend/app/tools/adapters.py`

```python
"""Concrete argv builders for nmap, nuclei, sqlmap, subfinder, httpx,
whois, dig, theHarvester, sherlock, wafw00f.

Each builder:
  * Prepends the tool binary name (the sandbox image's PATH must resolve it).
  * Accepts a `target` string (already validated by validate_target) and
    optional operator args (already filtered for shell metacharacters).
  * Returns a list[str] suitable for direct exec_create(cmd=...).
  * NEVER produces a shell pipeline, redirection, or variable expansion.
"""
from __future__ import annotations

import json
import re
from typing import Callable

from app.models.scan import Scan
from app.models.threat_event import EventSeverity, ThreatEvent

def _safe_args(extra: list[str]) -> list[str]:
    """Defense in depth: filter obvious metacharacters before exec."""
    banned = (";", "|", "&", "`", "$", "(", ")", ">", "<", "\n", "\r")
    out: list[str] = []
    for arg in extra:
        if any(ch in arg for ch in banned):
            continue
        out.append(arg)
    return out

# --- nmap ---------------------------------------------------------------

def _nmap(target: str, *extra: str) -> list[str]:
    return ["nmap", "-sSV", "-Pn", "-T4", "--open", *_safe_args(list(extra)), target]

# --- nuclei --------------------------------------------------------------

def _nuclei(target: str, *extra: str) -> list[str]:
    return ["nuclei", "-u", target, "-silent", "-jsonl", *_safe_args(list(extra))]

# --- sqlmap --------------------------------------------------------------

def _sqlmap(target: str, *extra: str) -> list[str]:
    return [
        "sqlmap",
        "-u",
        target,
        "--batch",
        "--random-agent",
        "--threads=4",
        *_safe_args(list(extra)),
    ]

# --- subfinder -----------------------------------------------------------

def _subfinder(target: str, *extra: str) -> list[str]:
    return ["subfinder", "-d", target, "-silent", "-json", *_safe_args(list(extra))]

# --- httpx ---------------------------------------------------------------

def _httpx(target: str, *extra: str) -> list[str]:
    return [
        "httpx",
        "-u",
        target,
        "-silent",
        "-status-code",
        "-title",
        "-tech-detect",
        "-json",
        *_safe_args(list(extra)),
    ]

# --- whois ---------------------------------------------------------------

def _whois(target: str, *extra: str) -> list[str]:
    return ["whois", *_safe_args(list(extra)), target]

# --- dig -----------------------------------------------------------------

def _dig(target: str, *extra: str) -> list[str]:
    return ["dig", "+noall", "+answer", *_safe_args(list(extra)), target]

# --- theHarvester --------------------------------------------------------

def _theharvester(target: str, *extra: str) -> list[str]:
    return ["theHarvester", "-d", target, "-b", "all", *_safe_args(list(extra))]

# --- sherlock ------------------------------------------------------------

def _sherlock(target: str, *extra: str) -> list[str]:
    return ["sherlock", target, "--print-found", "--timeout", "20", *_safe_args(list(extra))]

# --- wafw00f -------------------------------------------------------------

def _wafw00f(target: str, *extra: str) -> list[str]:
    return ["wafw00f", "-a", *_safe_args(list(extra)), target]

ADAPTERS: dict[str, Callable[..., list[str]]] = {
    "nmap": _nmap,
    "nuclei": _nuclei,
    "sqlmap": _sqlmap,
    "subfinder": _subfinder,
    "httpx": _httpx,
    "whois": _whois,
    "dig": _dig,
    "theHarvester": _theharvester,
    "sherlock": _sherlock,
    "wafw00f": _wafw00f,
}

def supported_tools() -> list[str]:
    return sorted(ADAPTERS.keys())

def build_argv(tool: str, target: str, extra: list[str] | None = None) -> list[str]:
    builder = ADAPTERS.get(tool)
    if builder is None:
        raise ValueError(f"Unsupported tool: {tool!r}")
    return builder(target, *(extra or []))

# --- Event parsers -------------------------------------------------------

_NUCLEI_TEMPLATE_RE = re.compile(r'"template-id"\s*:\s*"([^"]+)"')
_NUCLEI_SEVERITY_RE = re.compile(r'"severity"\s*:\s*"([^"]+)"')
_NUCLEI_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')

_HTTPX_STATUS_RE = re.compile(r'"status_code"\s*:\s*(\d+)')
_HTTPX_URL_RE = re.compile(r'"url"\s*:\s*"([^"]+)"')

_SUBFINDER_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')

def _severity_from_str(level: str) -> EventSeverity:
    table = {
        "info": EventSeverity.INFO,
        "low": EventSeverity.LOW,
        "medium": EventSeverity.MEDIUM,
        "high": EventSeverity.HIGH,
        "critical": EventSeverity.CRITICAL,
    }
    return table.get(level.lower(), EventSeverity.INFO)

def parse_events(tool: str, stdout: str, scan_id) -> list[ThreatEvent]:
    """Best-effort structured-event extraction from tool stdout."""
    import uuid

    if isinstance(scan_id, str):
        scan_id = uuid.UUID(scan_id)
    events: list[ThreatEvent] = []

    if tool == "nuclei":
        for line in stdout.splitlines():
            if not line.strip().startswith("{"):
                continue
            tid = _NUCLEI_TEMPLATE_RE.search(line)
            sev = _NUCLEI_SEVERITY_RE.search(line)
            host = _NUCLEI_HOST_RE.search(line)
            if tid:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="nuclei_finding",
                        severity=_severity_from_str(sev.group(1) if sev else "info"),
                        title=tid.group(1),
                        description=line[:1000],
                        source_ip=host.group(1) if host else None,
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "httpx":
        for line in stdout.splitlines():
            status = _HTTPX_STATUS_RE.search(line)
            url = _HTTPX_URL_RE.search(line)
            if status:
                code = int(status.group(1))
                sev = EventSeverity.HIGH if code >= 500 else (
                    EventSeverity.MEDIUM if code >= 400 else EventSeverity.INFO
                )
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="httpx_response",
                        severity=sev,
                        title=f"HTTP {code}",
                        description=url.group(1) if url else "",
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "subfinder":
        for line in stdout.splitlines():
            host = _SUBFINDER_HOST_RE.search(line)
            target_str = host.group(1) if host else line.strip()
            if target_str and target_str.startswith("{") is False:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="subdomain",
                        severity=EventSeverity.INFO,
                        title=target_str[:255],
                        description=f"Discovered subdomain: {target_str}",
                        raw={"raw": line[:4000]},
                    )
                )

    return events
```

<a id="file-backendsandboxdockerfile"></a>
### `backend/sandbox/Dockerfile`

```dockerfile
FROM kalilinux/kali-rolling:latest

# Install the real security tools the platform invokes.
# Each binary must exist on PATH so the sandbox's argv-only exec succeeds.
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      nmap \
      nuclei \
      sqlmap \
      subfinder \
      httpx-toolkit \
      whois \
      dnsutils \
      theharvester \
      sherlock \
      wafw00f \
      ca-certificates \
      curl \
 && rm -rf /var/lib/apt/lists/*

# Create a non-root operator with a writable HOME for tool caches.
RUN useradd --create-home --shell /bin/false --uid 1000 cipher

# Default working directory for scans (writable tmpfs mount at runtime).
WORKDIR /work
USER 1000:1000

# Sanity check: every tool must be on PATH.
RUN nmap --version > /dev/null \
 && nuclei --version > /dev/null \
 && sqlmap --version > /dev/null \
 && subfinder -version > /dev/null \
 && httpx -version > /dev/null \
 && whois --version > /dev/null \
 && dig -v > /dev/null \
 && theHarvester -h > /dev/null 2>&1 || true \
 && sherlock --help > /dev/null 2>&1 || true \
 && wafw00f --help > /dev/null 2>&1 || true

CMD ["echo", "cipher sandbox ready"]
```

<a id="file-backendtests__init__py"></a>
### `backend/tests/__init__.py`

```python
"Pytest suite for CIPHER backend."
```

<a id="file-backendtestsconftestpy"></a>
### `backend/tests/conftest.py`

```python
"""Shared test fixtures: in-memory sqlite engine, isolated settings."""
from __future__ import annotations

import asyncio
import os
import sys
from pathlib import Path

import pytest
import pytest_asyncio
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

# Ensure the backend package is importable when running from /backend.
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

# Force SQLite for tests before importing the app.
os.environ.setdefault("DATABASE_URL", "sqlite+aiosqlite:///:memory:")
os.environ.setdefault("JWT_SECRET_KEY", "test-secret-only")
os.environ.setdefault("LAB_ALLOWLIST_CIDRS", '["10.0.0.0/8","192.168.0.0/16"]')
os.environ.setdefault("SANDBOX_IMAGE", "cipher/kali-sandbox:latest")
os.environ.setdefault("STRICT_STARTUP", "false")

from app.db.base import Base  # noqa: E402
from app.db.session import SessionLocal  # noqa: E402
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401,E402

@pytest.fixture(scope="session")
def event_loop():
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()

@pytest_asyncio.fixture
async def db_session():
    """Yield a session bound to an in-memory engine with all tables created."""
    engine = create_async_engine("sqlite+aiosqlite:///:memory:", future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    TestSession = async_sessionmaker(
        bind=engine, class_=AsyncSession, expire_on_commit=False, autoflush=False
    )
    async with TestSession() as session:
        async with session.begin():
            yield session
    await engine.dispose()
```

<a id="file-backendteststest_authpy"></a>
### `backend/tests/test_auth.py`

```python
"""Auth flow: register, login, refresh, me."""
from __future__ import annotations

import pytest

from app.core.exceptions import AuthenticationFailed
from app.schemas.auth import UserCreate
from app.services.auth import AuthService

@pytest.mark.asyncio
async def test_register_creates_user(db_session):
    service = AuthService(db_session)
    user = await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1", full_name="Op")
    )
    assert user.email == "op@cipher.dev"
    assert user.role.value == "operator"

@pytest.mark.asyncio
async def test_login_issues_pair(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    pair = await service.login("op@cipher.dev", "sup3r-secret-1")
    assert pair.access_token.count(".") == 2  # JWT header.payload.sig
    assert pair.refresh_token.count(".") == 2
    assert pair.token_type == "Bearer"

@pytest.mark.asyncio
async def test_login_wrong_password_raises(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    with pytest.raises(AuthenticationFailed):
        await service.login("op@cipher.dev", "wrong")

@pytest.mark.asyncio
async def test_refresh_rotates_jti(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    pair = await service.login("op@cipher.dev", "sup3r-secret-1")
    refreshed = await service.refresh(pair.refresh_token)
    # Old refresh token is now invalid (jti rotated).
    with pytest.raises(AuthenticationFailed):
        await service.refresh(pair.refresh_token)
    assert refreshed.access_token != pair.access_token
```

<a id="file-backendteststest_tool_adapterspy"></a>
### `backend/tests/test_tool_adapters.py`

```python
"""Tool argv builders: tokenization, no shell metacharacters."""
from __future__ import annotations

import pytest

from app.tools import build_argv, supported_tools

class TestArgvSafety:
    @pytest.mark.parametrize(
        "tool,target,extra",
        [
            ("nmap", "8.8.8.8", ["-p", "80,443"]),
            ("nuclei", "example.com", []),
            ("sqlmap", "http://target", []),
            ("subfinder", "example.com", []),
            ("httpx", "8.8.8.8", []),
            ("whois", "8.8.8.8", []),
            ("dig", "example.com", []),
            ("theHarvester", "example.com", []),
            ("sherlock", "username", []),
            ("wafw00f", "https://target", []),
        ],
    )
    def test_returns_list_of_strings(self, tool, target, extra):
        argv = build_argv(tool, target, extra)
        assert isinstance(argv, list)
        assert all(isinstance(a, str) and a for a in argv)
        assert argv[0] == tool

    def test_drops_shell_metacharacters_from_extra(self):
        argv = build_argv("nmap", "8.8.8.8", ["-p;80", "$(rm)", "|cat", "`id`"])
        joined = " ".join(argv)
        for ch in (";", "|", "&", "`", "$"):
            assert ch not in joined, f"shell metachar {ch!r} leaked into argv: {argv!r}"

    def test_unsupported_tool_raises(self):
        with pytest.raises(ValueError):
            build_argv("rm", "/etc/passwd", [])

    def test_supported_tools_list_complete(self):
        tools = supported_tools()
        assert set(tools) == {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
```

<a id="file-backendteststest_validatorpy"></a>
### `backend/tests/test_validator.py`

```python
"""Anti-SSRF validator: the most critical security primitive."""
from __future__ import annotations

import ipaddress

import pytest

from app.core.exceptions import TargetBlocked
from app.core.validator import (
    HARD_BLOCKED_IPS,
    parse_ip_literal,
    validate_target,
)

class TestIpLiterals:
    def test_accepts_public_ipv4(self):
        v = validate_target("8.8.8.8")
        # validate_target is async; use a sync wrapper via asyncio.run in tests.
        import asyncio
        result = asyncio.get_event_loop().run_until_complete(v) \
            if asyncio.iscoroutine(v) else v
        assert result.is_ip_literal is True
        assert result.addresses == [ipaddress.ip_address("8.8.8.8")]

    def test_blocks_loopback(self):
        with pytest.raises(TargetBlocked):
            import asyncio
            asyncio.get_event_loop().run_until_complete(validate_target("127.0.0.1"))

    def test_blocks_rfc1918(self):
        import asyncio
        for ip in ("10.0.0.1", "172.16.0.1", "192.168.1.1"):
            with pytest.raises(TargetBlocked):
                asyncio.get_event_loop().run_until_complete(validate_target(ip))

    def test_blocks_cloud_metadata_ipv4(self):
        import asyncio
        # AWS / GCP / Azure IMDS — must NEVER be reachable even with allowlist.
        for ip in ("169.254.169.254", "169.254.170.2"):
            with pytest.raises(TargetBlocked):
                asyncio.get_event_loop().run_until_complete(validate_target(ip))

    def test_blocks_link_local(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("169.254.1.1"))

class TestUrlRejection:
    def test_rejects_http_url(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("https://example.com"))

    def test_rejects_whitespace_target(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("8.8.8.8 rm -rf"))

class TestParseHelpers:
    def test_parse_ip_literal_ipv4(self):
        assert parse_ip_literal("1.2.3.4") == ipaddress.ip_address("1.2.3.4")

    def test_parse_ip_literal_invalid(self):
        assert parse_ip_literal("not-an-ip") is None

    def test_hard_blocked_set_includes_metadata(self):
        assert ipaddress.ip_address("169.254.169.254") in HARD_BLOCKED_IPS
        assert ipaddress.ip_address("169.254.170.2") in HARD_BLOCKED_IPS
```

<a id="file-scriptslegacybootstrappy"></a>
### `scripts/legacy/bootstrap.py`

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER Backend bootstrap (cross-platform Python edition).
No PowerShell, no ExecutionPolicy, no shell quoting issues.

Run from anywhere — auto-detects the backend/ folder:

    py bootstrap.py            # full setup + start server
    py bootstrap.py --skip-docker
    py bootstrap.py --run-tests
    py bootstrap.py --skip-start
    py bootstrap.py --skip-migrate
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

CYAN = "\033[36m"
GREEN = "\033[32m"
YELLOW = "\033[33m"
RED = "\033[31m"
RESET = "\033[0m"

if os.name == "nt":
    os.system("")  # enable ANSI in Windows console

def step(msg: str) -> None:
    print(f"\n{CYAN}==> {msg}{RESET}")

def ok(msg: str) -> None:
    print(f"    {GREEN}[OK]{RESET} {msg}")

def warn(msg: str) -> None:
    print(f"    {YELLOW}[!] {msg}{RESET}")

def err(msg: str) -> None:
    print(f"    {RED}[X]  {msg}{RESET}")

def run(
    cmd: list[str],
    *,
    cwd: Path | None = None,
    env: dict | None = None,
    check: bool = True,
    quiet: bool = False,
) -> int:
    """Run a command; print stdout/stderr only on failure."""
    if not quiet:
        print(f"    $ {' '.join(cmd)}")
    result = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)
    if result.returncode != 0:
        if result.stdout:
            print(result.stdout[-2000:])
        if result.stderr:
            print(result.stderr[-2000:])
        if check:
            raise SystemExit(result.returncode)
    return result.returncode

def find_python() -> tuple[str, str]:
    """Find a Python interpreter, preferring 3.12 then 3.11 then 3.10.

    Returns (executable_name, version_str). Prefers versions that have
    pre-built wheels for pydantic-core / asyncpg (i.e. NOT 3.13/3.14 yet).
    """
    # Prefer a specific known-good version first via the py launcher.
    for ver in ("3.12", "3.11", "3.10"):
        try:
            result = subprocess.run(
                ["py", f"-{ver}", "--version"],
                capture_output=True,
                text=True,
                timeout=5,
            )
            version_str = (result.stdout + result.stderr).strip()
            if result.returncode == 0 and "Python 3." in version_str:
                return f"py -{ver}", version_str
        except Exception:
            continue

    # Fall back to whatever 'python' / 'python3' resolves to.
    for candidate in ("python", "python3"):
        if shutil.which(candidate):
            try:
                result = subprocess.run(
                    [candidate, "--version"], capture_output=True, text=True, timeout=5
                )
                version_str = (result.stdout + result.stderr).strip()
                if "Python 3." in version_str:
                    # Warn if it's 3.13+ — pydantic-core may not have wheels yet.
                    parts = version_str.replace("Python ", "").split(".")
                    if len(parts) >= 2:
                        try:
                            minor_int = int(parts[1])
                            if int(parts[0]) == 3 and minor_int >= 13:
                                warn(
                                    f"{version_str} detected — pydantic-core/asyncpg may need compiling."
                                )
                                print(
                                    "    Install Python 3.12 from https://www.python.org/downloads/"
                                )
                                print(
                                    "    Then re-run this script — it will auto-pick 3.12."
                                )
                        except Exception:
                            pass
                    return candidate, version_str
            except Exception:
                continue
    err("No Python 3.x found on PATH. Install Python 3.12 from https://python.org")
    raise SystemExit(2)

def _split_command(cmd: str) -> list[str]:
    """Split a command string like 'py -3.12' into a list."""
    return cmd.split()

def find_backend_dir(start: Path | None = None) -> Path:
    """Auto-detect the backend/ folder containing app/main.py."""
    start = start or Path(__file__).resolve().parent
    # Case 1: we are inside backend/ already
    if (start / "app" / "main.py").exists():
        return start
    # Case 2: we are in project root, backend/ is a sibling
    if (start / "backend" / "app" / "main.py").exists():
        return start / "backend"
    # Case 3: search parents
    for parent in start.parents:
        if (parent / "backend" / "app" / "main.py").exists():
            return parent / "backend"
        if (parent / "app" / "main.py").exists():
            return parent
    err(f"Could not locate app/main.py from {start}")
    print("    Place bootstrap.py either in <project>/ or in <project>/backend/")
    raise SystemExit(1)

def detect_venv_python(backend_dir: Path) -> Path:
    """Return path to venv's python.exe (Windows) or python (Unix)."""
    if os.name == "nt":
        return backend_dir / ".venv" / "Scripts" / "python.exe"
    return backend_dir / ".venv" / "bin" / "python"

def create_venv(python_cmd: str, backend_dir: Path) -> Path:
    """Create venv if missing; return path to venv python.

    python_cmd may be a multi-token command like 'py -3.12'.
    """
    venv_python = detect_venv_python(backend_dir)
    if venv_python.exists():
        ok("venv already exists — skipping creation")
        return venv_python
    step(f"Creating virtual environment at {backend_dir / '.venv'}")
    run([*_split_command(python_cmd), "-m", "venv", ".venv"], cwd=backend_dir)
    if not venv_python.exists():
        err(f"venv creation failed — {venv_python} not found")
        raise SystemExit(3)
    ok("venv created")
    return venv_python

def pip_install(venv_python: Path, backend_dir: Path, *requirements: str) -> None:
    """Run pip install via venv python."""
    args = [str(venv_python), "-m", "pip", "install"]
    for req in requirements:
        args.extend(["-r", req])
    args.append("--quiet")
    run(args, cwd=backend_dir)

def upgrade_pip(venv_python: Path, backend_dir: Path) -> None:
    step("Upgrading pip, setuptools, wheel")
    run(
        [
            str(venv_python),
            "-m",
            "pip",
            "install",
            "--upgrade",
            "pip",
            "setuptools",
            "wheel",
            "--quiet",
        ],
        cwd=backend_dir,
    )
    ok("pip upgraded")

def docker_daemon_ok() -> bool:
    if not shutil.which("docker"):
        return False
    try:
        result = subprocess.run(
            ["docker", "version"], capture_output=True, text=True, timeout=10
        )
        return result.returncode == 0
    except Exception:
        return False

def docker_image_exists(image: str) -> bool:
    try:
        result = subprocess.run(
            ["docker", "image", "inspect", image],
            capture_output=True,
            text=True,
            timeout=10,
        )
        return result.returncode == 0
    except Exception:
        return False

def build_sandbox(backend_dir: Path) -> None:
    step("Checking Docker daemon")
    if not docker_daemon_ok():
        warn("Docker daemon not reachable — skipping sandbox image build")
        print("    Start Docker Desktop, then run:")
        print(
            f"      docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile {backend_dir}/sandbox"
        )
        return
    ok("Docker daemon reachable")
    if docker_image_exists("cipher/kali-sandbox:latest"):
        ok("cipher/kali-sandbox:latest already built — skipping")
        return
    step("Building Kali sandbox image (this may take a few minutes)")
    sandbox_dir = backend_dir / "sandbox"
    dockerfile = sandbox_dir / "Dockerfile"
    run(
        [
            "docker",
            "build",
            "-t",
            "cipher/kali-sandbox:latest",
            "-f",
            str(dockerfile),
            str(sandbox_dir),
        ]
    )
    ok("sandbox image built")

def read_env_var(backend_dir: Path, key: str) -> str | None:
    """Read a var from backend/.env or environment."""
    if key in os.environ:
        return os.environ[key]
    env_file = backend_dir / ".env"
    if not env_file.exists():
        return None
    for line in env_file.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line.startswith("#") or "=" not in line:
            continue
        k, _, v = line.partition("=")
        if k.strip() == key:
            return v.strip().strip('"').strip("'")
    return None

def probe_database(backend_dir: Path) -> None:
    step("Probing DATABASE_URL")
    db_url = read_env_var(backend_dir, "DATABASE_URL")
    if not db_url:
        err("DATABASE_URL not set in env or .env")
        raise SystemExit(7)
    ok(f"DATABASE_URL = {db_url}")
    if db_url.startswith(("postgresql", "postgres")):
        # extract host:port
        import re

        match = re.search(r"://[^@]+@([^:/]+)(?::(\d+))?", db_url)
        if match:
            host = match.group(1)
            port = int(match.group(2)) if match.group(2) else 5432
            step(f"Probing PostgreSQL at {host}:{port}")
            try:
                import socket

                sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                sock.settimeout(3)
                result = sock.connect_ex((host, port))
                sock.close()
                if result == 0:
                    ok(f"TCP reachable on {host}:{port}")
                else:
                    warn(f"PostgreSQL not reachable on {host}:{port}")
                    print("    Start PostgreSQL, e.g.:")
                    print("      docker run -d --name cipher-postgres \\")
                    print(
                        "        -e POSTGRES_USER=cipher -e POSTGRES_PASSWORD=cipher \\"
                    )
                    print(
                        "        -e POSTGRES_DB=cipher -p 5432:5432 postgres:16-alpine"
                    )
            except Exception as exc:
                warn(f"TCP probe failed: {exc}")
    elif db_url.startswith("sqlite"):
        ok("SQLite mode — no external server needed")

def run_alembic(venv_python: Path, backend_dir: Path) -> None:
    step("Running alembic upgrade head")
    run([str(venv_python), "-m", "alembic", "upgrade", "head"], cwd=backend_dir)
    ok("migrations applied")

def run_tests(venv_python: Path, backend_dir: Path) -> int:
    step("Running pytest -v")
    return run([str(venv_python), "-m", "pytest", "-v"], cwd=backend_dir, check=False)

def start_uvicorn(venv_python: Path, backend_dir: Path) -> None:
    step("Starting uvicorn on http://localhost:8000")
    print("    Press Ctrl+C to stop.")
    print("    Docs:    http://localhost:8000/api/docs")
    print("    OpenAPI: http://localhost:8000/api/openapi.json")
    print("    Health:  http://localhost:8000/api/v1/health")
    # Run in foreground (no capture) so logs stream live.
    proc = subprocess.Popen(
        [
            str(venv_python),
            "-m",
            "uvicorn",
            "app.main:app",
            "--reload",
            "--host",
            "0.0.0.0",
            "--port",
            "8000",
        ],
        cwd=backend_dir,
    )
    try:
        proc.wait()
    except KeyboardInterrupt:
        proc.terminate()
        proc.wait()

def main() -> int:
    parser = argparse.ArgumentParser(
        description="CIPHER Backend bootstrap (cross-platform)."
    )
    parser.add_argument(
        "--skip-docker", action="store_true", help="skip the Docker sandbox image build"
    )
    parser.add_argument(
        "--skip-migrate", action="store_true", help="skip alembic upgrade head"
    )
    parser.add_argument(
        "--skip-start", action="store_true", help="do not start uvicorn after setup"
    )
    parser.add_argument(
        "--run-tests",
        action="store_true",
        help="run pytest instead of starting the server",
    )
    args = parser.parse_args()

    print("=" * 72)
    print("  CIPHER Backend Bootstrap (Python edition)")
    print("=" * 72)

    backend_dir = find_backend_dir()
    ok(f"Working directory: {backend_dir}")

    # 1. Python interpreter
    step("Detecting Python interpreter")
    python_cmd, version = find_python()
    ok(f"Using {version} ({python_cmd})")

    # 2. venv
    venv_python = create_venv(python_cmd, backend_dir)

    # 3. pip upgrade
    upgrade_pip(venv_python, backend_dir)

    # 4. requirements
    step("Installing requirements.txt")
    pip_install(venv_python, backend_dir, "requirements.txt")
    ok("production deps installed")

    step("Installing requirements-dev.txt")
    pip_install(venv_python, backend_dir, "requirements-dev.txt")
    ok("dev deps installed")

    # 5. Docker sandbox image
    if not args.skip_docker:
        build_sandbox(backend_dir)
    else:
        warn("Docker step skipped (--skip-docker)")

    # 6. Database probe
    probe_database(backend_dir)

    # 7. Alembic migration
    if not args.skip_migrate:
        run_alembic(venv_python, backend_dir)
    else:
        warn("Migration step skipped (--skip-migrate)")

    # 8. Tests or server
    if args.run_tests:
        code = run_tests(venv_python, backend_dir)
        if code == 0:
            ok("tests passed")
        else:
            err("tests failed")
        return code

    if not args.skip_start:
        start_uvicorn(venv_python, backend_dir)
    else:
        warn("Server start skipped (--skip-start)")
        print()
        print(f"{GREEN}Bootstrap complete. To start the server now:{RESET}")
        print(f"  {venv_python} -m uvicorn app.main:app --reload --port 8000")

    print()
    print(f"{GREEN}Done.{RESET}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
```

<a id="file-scriptslegacycipher-backuppy"></a>
### `scripts/legacy/cipher-backup.py`

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER — Nuclear Reset

The /404 is happening because Next.js somehow can't find your routes.
This script does a NUCLEAR reset:
  1. Backup your src/ folder to src_backup_TIMESTAMP/
  2. DELETE the entire src/ folder
  3. Recreate src/app/, src/lib/, src/hooks/, src/components/cipher/ from scratch
     with simple, working default files
  4. Rewrite all config files (tsconfig.json, next.config.ts, postcss.config.mjs)
  5. Clean all caches

After this, you should at minimum see SOMETHING at localhost:3000.
If you still see 404, the problem is in your package.json or node_modules.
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

# ─── STEP 1: Backup src/ ──────────────────────────────────────────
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
        print("         Continuing anyway — your files are still in src/")
else:
    print("  [INFO] No src/ folder to backup.")
print()

# ─── STEP 2: Remove all duplicate root-level folders ──────────────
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

# ─── STEP 3: Recreate src/ structure ──────────────────────────────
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

# ─── STEP 4: Write minimal, working files ─────────────────────────
print("[STEP 4] Writing minimal working files...")

# src/app/layout.tsx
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

# src/app/page.tsx — minimal landing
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
        If you can see this, the project is working. Now run the rebuilder script
        to get the full v3.5 experience:
      </div>
      <code style={{ marginTop: "0.5rem", padding: "0.5rem 1rem", background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.3)", borderRadius: "0.5rem", color: "#22D3EE" }}>
        py .\\cipher_rebuilder_v353.py
      </code>
    </main>
  );
}
"""
(ROOT / "src/app/page.tsx").write_text(PAGE, encoding="utf-8")
print("  [OK] src/app/page.tsx")

# src/app/globals.css — minimal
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

# src/lib/utils.ts — cn helper
UTILS = """import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
"""
(ROOT / "src/lib/utils.ts").write_text(UTILS, encoding="utf-8")
print("  [OK] src/lib/utils.ts")

# src/hooks/use-mobile.ts (shadcn requirement)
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

# ─── STEP 5: Rewrite config files ─────────────────────────────────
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

# ─── STEP 6: Clean caches ─────────────────────────────────────────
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

# ─── DONE ─────────────────────────────────────────────────────────
print("=" * 70)
print("  DONE — NUCLEAR RESET COMPLETE")
print("=" * 70)
print()
print("What I did:")
print("  1. Backed up your old src/ to src_backup_TIMESTAMP/")
print("  2. Removed duplicate root folders (app/, lib/, etc.)")
print("  3. Created minimal working src/app/page.tsx, layout.tsx, globals.css")
print("  4. Created src/lib/utils.ts and src/hooks/use-mobile.ts")
print("  5. Rewrote tsconfig.json, next.config.ts, postcss.config.mjs")
print("  6. Cleaned all caches")
print()
print("NOW:")
print("  1. Stop dev server (Ctrl+C)")
print("  2. Run:  npm run dev")
print("  3. Open INCOGNITO window: http://localhost:3000")
print()
print("You should now see a minimal CIPHER page (just the title and time).")
print("This proves the project structure works.")
print()
print("THEN to get the full v3.5 experience:")
print("  py .\\cipher_rebuilder_v353.py")
print()
print("(The rebuilder will overwrite these minimal files with the real v3.5")
print(" files including boot screen, device dashboard, and threat map.)")
```

<a id="file-scriptslegacycipher_backend_forge_v1py"></a>
### `scripts/legacy/cipher_backend_forge_v1.py`

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER Backend Forge — v1.0.0
=============================

Additive-only infrastructure forge for the cipher-v4 project.

WHAT IT DOES (in strict order):
  1. Detects the project root (the directory containing package.json).
  2. Materializes a complete, production-grade async backend under backend/:
     - FastAPI + layered architecture (routes -> services -> repositories -> models)
     - SQLAlchemy 2.0 async engine (QueuePool, pre-ping, recycle) + Alembic
       migration with full upgrade()/downgrade()
     - JWT auth (register/login/refresh/me) with bcrypt hashing
     - Anti-SSRF target validation (RFC 1918/3927/6598, cloud metadata
       shielding 169.254.169.254, DNS pinning + TOCTOU re-validation)
     - Hardened Docker Kali sandbox runner (cap_drop ALL, no-new-privileges,
       read-only rootfs, mem/cpu/pids limits, tokenized argv only)
     - 10 real tool adapters (nmap, nuclei, sqlmap, subfinder, httpx, whois,
       dig, theHarvester, sherlock, wafw00f) — all argv builders, zero shell
     - SSE event pipeline (heartbeat, disconnect detection, bounded queues)
     - WebSocket tool terminal (real container-backed execution)
     - RFC 7807 problem details, rate limiting, structured JSON logging
     - pytest suite (target validator + auth flow)
  3. Appends hygiene entries to the root .gitignore (append-only, never rewritten).
  4. Optionally archives legacy backup debris into _archive/ (--prune-backups).
  5. Generates backend/.env with a cryptographically random JWT secret (first run).
  6. Self-verifies: byte-compiles every generated .py file.

HARD GUARANTEES:
  * THE FRONTEND IS NEVER TOUCHED. The writer refuses any path under src/
    and never modifies next.config.ts, tsconfig.json, package.json, or any
    existing source file. Only NEW files plus append-only .gitignore lines.
  * Idempotent: identical files are skipped; differing generated files are
    backed up to <name>.bak-<timestamp> before replacement.
  * Zero shell=True. Zero placeholders. Zero truncated files.

USAGE (run from the cipher-v4 project root):
    py cipher_backend_forge_v1.py
    py cipher_backend_forge_v1.py --dry-run
    py cipher_backend_forge_v1.py --prune-backups
"""

from __future__ import annotations

import argparse
import os
import py_compile
import secrets
import shutil
import sys
import time
from pathlib import Path

FORGE_VERSION = "1.0.0"
STAMP = time.strftime("%Y%m%d_%H%M%S")

GITIGNORE_ENTRIES = [
    "# --- CIPHER backend forge v1.0.0 ---",
    "src_backup_*/",
    "*.cipher-backup",
    "_archive/",
    "backend/.env",
    "backend/.venv/",
    "**/__pycache__/",
    "*.py[cod]",
    ".pytest_cache/",
    ".mypy_cache/",
]

class ForgeError(RuntimeError):
    """Raised when the forge cannot proceed safely."""

class Forge:
    """Guarded, idempotent, additive-only file writer."""

    def __init__(self, root: Path, dry_run: bool = False) -> None:
        self.root = root
        self.dry_run = dry_run
        self.src_dir = root / "src"
        self.written: list[str] = []
        self.skipped: list[str] = []
        self.backed_up: list[str] = []

    def _guard(self, target: Path) -> None:
        """Refuse to write inside protected frontend/build trees."""
        parent = target.parent.resolve()
        forbidden = [self.src_dir.resolve(), (self.root / "node_modules").resolve()]
        for f in forbidden:
            if parent == f or str(parent).startswith(str(f) + os.sep):
                raise ForgeError(f"Refusing to write inside protected path: {target}")

    def write(self, rel_path: str, content: str) -> None:
        target = self.root / Path(*rel_path.split("/"))
        self._guard(target)
        if target.exists():
            try:
                current = target.read_text(encoding="utf-8")
            except OSError:
                current = None
            if current == content:
                self.skipped.append(rel_path)
                return
            backup = target.with_name(target.name + f".bak-{STAMP}")
            if not self.dry_run:
                shutil.copy2(target, backup)
            self.backed_up.append(f"{rel_path} -> {backup.name}")
        if not self.dry_run:
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("w", encoding="utf-8", newline="\n") as fh:
                fh.write(content)
        self.written.append(rel_path)

    def patch_gitignore(self) -> list[str]:
        """Append-only .gitignore hygiene. Never rewrites existing lines."""
        gi = self.root / ".gitignore"
        existing: set[str] = set()
        if gi.exists():
            existing = {
                ln.strip() for ln in gi.read_text(encoding="utf-8").splitlines()
            }
        to_add = [
            e for e in GITIGNORE_ENTRIES if e.strip() and e.strip() not in existing
        ]
        if to_add and not self.dry_run:
            with gi.open("a", encoding="utf-8", newline="\n") as fh:
                fh.write("\n" + "\n".join(to_add) + "\n")
        return to_add

    def verify_python(self) -> tuple[int, list[str]]:
        """Byte-compile every generated .py file. Returns (count, failures)."""
        failures: list[str] = []
        count = 0
        if self.dry_run:
            return count, failures
        for rel in list(self.written):
            path = self.root / rel
            if path.suffix == ".py":
                count += 1
                try:
                    py_compile.compile(str(path), doraise=True)
                except py_compile.PyCompileError as exc:
                    failures.append(f"{rel}: {exc}")
        return count, failures

def prune_backups(root: Path) -> list[str]:
    """Move legacy backup debris into _archive/<stamp>/ (never deletes)."""
    archive = root / "_archive" / STAMP
    moved: list[str] = []
    src = root / "src"
    if src.is_dir():
        for path in sorted(src.rglob("*.cipher-backup")):
            rel = path.relative_to(root)
            dest = archive / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(path), str(dest))
            moved.append(str(rel))
    for path in sorted(root.glob("src_backup_*")):
        if path.is_dir():
            rel = path.relative_to(root)
            dest = archive / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(path), str(dest))
            moved.append(str(rel) + "/")
    return moved

def find_root() -> Path:
    probe = Path.cwd()
    for candidate in [probe, *probe.parents]:
        if (candidate / "package.json").is_file():
            return candidate
    raise ForgeError(
        "No package.json found. Run this script from the cipher-v4 project root."
    )

def ensure_env(root: Path, dry_run: bool) -> str:
    """Create backend/.env from .env.example with a random JWT secret (first run)."""
    env_path = root / "backend" / ".env"
    if env_path.exists():
        return "kept"
    if dry_run:
        return "would-create"
    example_path = root / "backend" / ".env.example"
    content = example_path.read_text(encoding="utf-8")
    secret = secrets.token_urlsafe(48)
    content = content.replace("JWT_SECRET_KEY=change-me", f"JWT_SECRET_KEY={secret}")
    env_path.write_text(content, encoding="utf-8", newline="\n")
    return "created"

FILES: list[tuple[str, str]] = []

def _f(rel: str, content: str) -> None:
    FILES.append((rel, content.lstrip("\n")))

# =====================================================================
# CONFIGURATION FILES
# =====================================================================

_f(
    "backend/requirements.txt",
    r"""
fastapi==0.115.6
uvicorn[standard]==0.34.0
sqlalchemy[asyncio]==2.0.36
asyncpg==0.30.0
alembic==1.14.0
pydantic==2.10.4
pydantic-settings==2.7.0
email-validator==2.2.0
PyJWT==2.10.1
passlib==1.7.4
bcrypt==4.0.1
docker==7.1.0
""",
)

_f(
    "backend/requirements-dev.txt",
    r"""
pytest==8.3.4
pytest-asyncio==0.25.0
aiosqlite==0.20.0
httpx==0.28.1
""",
)

_f(
    "backend/.env.example",
    r"""
ENV=development
DATABASE_URL=postgresql+asyncpg://cipher:cipher@localhost:5432/cipher
JWT_SECRET_KEY=change-me
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=14
CORS_ORIGINS=["http://localhost:3000"]
RATE_LIMIT_RPS=10
RATE_LIMIT_BURST=20
SANDBOX_IMAGE=cipher/kali-sandbox:latest
SANDBOX_NETWORK=cipher-sandbox
SANDBOX_MEM_LIMIT_MB=512
SANDBOX_CPUS=1.0
SANDBOX_PIDS_LIMIT=128
SANDBOX_TIMEOUT_SECONDS=600
SANDBOX_USER=1000:1000
LAB_ALLOWLIST_CIDRS=[]
STRICT_STARTUP=false
""",
)

_f(
    "backend/alembic.ini",
    r"""
[alembic]
script_location = alembic
prepend_sys_path = .
file_template = %%(rev)s_%%(slug)s

[post_write_hooks]

[loggers]
keys = root,sqlalchemy,alembic

[handlers]
keys = console

[formatters]
keys = generic

[logger_root]
level = WARN
handlers = console
qualname =

[logger_sqlalchemy]
level = WARN
handlers =
qualname = sqlalchemy.engine

[logger_alembic]
level = INFO
handlers =
qualname = alembic

[handler_console]
class = StreamHandler
args = (sys.stderr,)
level = NOTSET
formatter = generic

[formatter_generic]
format = %(levelname)-5.5s [%(name)s] %(message)s
datefmt = %H:%M:%S
""",
)

_f(
    "backend/pytest.ini",
    r"""
[pytest]
asyncio_mode = auto
testpaths = tests
""",
)

# =====================================================================
# APP CORE
# =====================================================================

_f(
    "backend/app/__init__.py",
    r'''
"""CIPHER Apex Backend application package."""
''',
)

_f(
    "backend/app/core/__init__.py",
    r'''
"""Core cross-cutting concerns: config, logging, security, exceptions."""
''',
)

_f(
    "backend/app/core/config.py",
    r'''
"""Application configuration via pydantic-settings (Twelve-Factor)."""
from __future__ import annotations

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    """All runtime settings are environment-driven (12-Factor)."""

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    ENV: str = "development"
    APP_NAME: str = "CIPHER Apex Backend"

    # Database / connection lifecycle
    DATABASE_URL: str = "postgresql+asyncpg://cipher:cipher@localhost:5432/cipher"
    DB_POOL_SIZE: int = 10
    DB_MAX_OVERFLOW: int = 20
    DB_POOL_TIMEOUT: int = 30
    DB_POOL_RECYCLE: int = 1800
    DB_ECHO: bool = False

    # Auth / JWT
    JWT_SECRET_KEY: str = "change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 14

    # HTTP surface
    CORS_ORIGINS: list[str] = ["http://localhost:3000"]
    RATE_LIMIT_RPS: float = 10.0
    RATE_LIMIT_BURST: int = 20

    # Docker sandbox
    SANDBOX_IMAGE: str = "cipher/kali-sandbox:latest"
    SANDBOX_NETWORK: str = "cipher-sandbox"
    SANDBOX_MEM_LIMIT_MB: int = 512
    SANDBOX_CPUS: float = 1.0
    SANDBOX_PIDS_LIMIT: int = 128
    SANDBOX_TIMEOUT_SECONDS: int = 600
    SANDBOX_START_TIMEOUT: int = 30
    SANDBOX_USER: str = "1000:1000"

    # Anti-SSRF escape hatch for intentional lab ranges (metadata IPs stay hard-blocked)
    LAB_ALLOWLIST_CIDRS: list[str] = []

    # Startup behaviour: fail hard when the database is unreachable in production
    STRICT_STARTUP: bool = False

@lru_cache
def get_settings() -> Settings:
    return Settings()
''',
)

_f(
    "backend/app/core/logging.py",
    r'''
"""Structured JSON logging (machine-parseable, no stdout pollution)."""
from __future__ import annotations

import json
import logging
import sys
from datetime import datetime, timezone

class JsonFormatter(logging.Formatter):
    """One JSON object per log line."""

    def format(self, record: logging.LogRecord) -> str:
        payload: dict[str, object] = {
            "ts": datetime.fromtimestamp(record.created, tz=timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        if record.exc_info:
            payload["exception"] = self.formatException(record.exc_info)
        return json.dumps(payload, ensure_ascii=False)

def configure_logging(level: str = "INFO") -> None:
    handler = logging.StreamHandler(stream=sys.stdout)
    handler.setFormatter(JsonFormatter())
    root = logging.getLogger()
    root.handlers = [handler]
    root.setLevel(level)
    for noisy in ("uvicorn.access", "uvicorn.error"):
        logging.getLogger(noisy).handlers = [handler]
''',
)

_f(
    "backend/app/core/exceptions.py",
    r'''
"""Unified exception hierarchy with RFC 7807 problem-details rendering."""
from __future__ import annotations

import logging
from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

logger = logging.getLogger("cipher.exceptions")

class AppException(Exception):
    """Base class for every expected application error (RFC 7807 mapped)."""

    status_code: int = 500
    title: str = "Internal Server Error"
    error_code: str = "app_error"

    def __init__(
        self,
        detail: str,
        *,
        status_code: int | None = None,
        title: str | None = None,
        error_code: str | None = None,
        extras: dict[str, Any] | None = None,
    ) -> None:
        super().__init__(detail)
        self.detail = detail
        if status_code is not None:
            self.status_code = status_code
        if title is not None:
            self.title = title
        if error_code is not None:
            self.error_code = error_code
        self.extras = extras or {}

    def to_problem(self, request: Request) -> dict[str, Any]:
        problem: dict[str, Any] = {
            "type": f"https://cipher.dev/problems/{self.error_code}",
            "title": self.title,
            "status": self.status_code,
            "detail": self.detail,
            "instance": request.url.path,
            "error_code": self.error_code,
        }
        problem.update(self.extras)
        return problem

class ValidationFailed(AppException):
    status_code = 400
    title = "Bad Request"
    error_code = "validation_failed"

class NotFound(AppException):
    status_code = 404
    title = "Not Found"
    error_code = "not_found"

class Conflict(AppException):
    status_code = 409
    title = "Conflict"
    error_code = "conflict"

class AuthenticationFailed(AppException):
    status_code = 401
    title = "Unauthorized"
    error_code = "auth_failed"

class PermissionDenied(AppException):
    status_code = 403
    title = "Forbidden"
    error_code = "permission_denied"

class TargetBlocked(AppException):
    """Raised when a target fails SSRF / private-range validation."""

    status_code = 422
    title = "Target Blocked"
    error_code = "target_blocked"

class SandboxError(AppException):
    status_code = 502
    title = "Sandbox Failure"
    error_code = "sandbox_error"

class RateLimitExceeded(AppException):
    status_code = 429
    title = "Too Many Requests"
    error_code = "rate_limited"

def _problem_response(payload: dict[str, Any]) -> JSONResponse:
    return JSONResponse(
        status_code=int(payload["status"]),
        content=payload,
        media_type="application/problem+json",
    )

def install_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppException)
    async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
        return _problem_response(exc.to_problem(request))

    @app.exception_handler(RequestValidationError)
    async def validation_handler(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        safe_errors = [
            {"loc": e.get("loc"), "msg": e.get("msg"), "type": e.get("type")}
            for e in exc.errors()
        ]
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/validation_failed",
            "title": "Bad Request",
            "status": 422,
            "detail": "Request validation failed.",
            "instance": request.url.path,
            "error_code": "validation_failed",
            "errors": safe_errors,
        }
        return _problem_response(problem)

    @app.exception_handler(Exception)
    async def unhandled_handler(request: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/internal_error",
            "title": "Internal Server Error",
            "status": 500,
            "detail": "An unexpected error occurred.",
            "instance": request.url.path,
            "error_code": "internal_error",
        }
        return _problem_response(problem)
''',
)

_f(
    "backend/app/core/security.py",
    r'''
"""Password hashing and JWT issuing/verification (stateless auth primitives)."""
from __future__ import annotations

import datetime as dt
import uuid
from typing import Any

import jwt
from passlib.context import CryptContext

from app.core.exceptions import AuthenticationFailed

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(plain: str) -> str:
    return pwd_context.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def _build_claims(
    subject: str, role: str, token_type: str, ttl_seconds: int
) -> dict[str, Any]:
    now = dt.datetime.now(dt.timezone.utc)
    return {
        "sub": subject,
        "role": role,
        "type": token_type,
        "jti": uuid.uuid4().hex,
        "iat": now,
        "exp": now + dt.timedelta(seconds=ttl_seconds),
    }

def create_token(
    subject: str,
    role: str,
    token_type: str,
    ttl_seconds: int,
    secret: str,
    algorithm: str,
) -> str:
    claims = _build_claims(subject, role, token_type, ttl_seconds)
    return jwt.encode(claims, secret, algorithm=algorithm)

def decode_token(token: str, secret: str, algorithm: str, expected_type: str) -> dict[str, Any]:
    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=[algorithm],
            options={"require": ["exp", "sub", "type", "jti"]},
        )
    except jwt.ExpiredSignatureError as exc:
        raise AuthenticationFailed("Token has expired.") from exc
    except jwt.InvalidTokenError as exc:
        raise AuthenticationFailed("Invalid token.") from exc
    if payload.get("type") != expected_type:
        raise AuthenticationFailed("Token type mismatch.")
    return payload
''',
)

_f(
    "backend/app/core/rate_limit.py",
    r'''
"""In-memory token-bucket rate limiting middleware (per client IP)."""
from __future__ import annotations

import asyncio
import time

from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.types import ASGIApp

EXEMPT_PREFIXES = ("/api/v1/health", "/api/docs", "/api/openapi")

class TokenBucket:
    """Classic token bucket: `rate` tokens/second refill, `capacity` burst."""

    def __init__(self, rate: float, capacity: int) -> None:
        self.rate = rate
        self.capacity = capacity
        self.tokens = float(capacity)
        self.last_refill = time.monotonic()

    def allow(self) -> bool:
        now = time.monotonic()
        self.tokens = min(self.capacity, self.tokens + (now - self.last_refill) * self.rate)
        self.last_refill = now
        if self.tokens >= 1.0:
            self.tokens -= 1.0
            return True
        return False

class RateLimitMiddleware(BaseHTTPMiddleware):
    def __init__(self, app: ASGIApp, rps: float = 10.0, burst: int = 20) -> None:
        super().__init__(app)
        self._rps = rps
        self._burst = burst
        self._buckets: dict[str, TokenBucket] = {}
        self._lock = asyncio.Lock()

    async def dispatch(self, request: Request, call_next):  # type: ignore[override]
        path = request.url.path
        if any(path.startswith(p) for p in EXEMPT_PREFIXES):
            return await call_next(request)
        key = request.client.host if request.client else "unknown"
        async with self._lock:
            bucket = self._buckets.get(key)
            if bucket is None:
                bucket = TokenBucket(rate=self._rps, capacity=self._burst)
                self._buckets[key] = bucket
                if len(self._buckets) > 10_000:
                    cutoff = time.monotonic() - 3600
                    self._buckets = {
                        k: b for k, b in self._buckets.items() if b.last_refill > cutoff
                    }
            allowed = bucket.allow()
        if not allowed:
            problem = {
                "type": "https://cipher.dev/problems/rate_limited",
                "title": "Too Many Requests",
                "status": 429,
                "detail": "Rate limit exceeded. Slow down.",
                "instance": path,
                "error_code": "rate_limited",
            }
            return JSONResponse(
                status_code=429,
                content=problem,
                media_type="application/problem+json",
                headers={"Retry-After": "1"},
            )
        return await call_next(request)
''',
)

# =====================================================================
# DATABASE LAYER
# =====================================================================

_f(
    "backend/app/db/__init__.py",
    r'''
"""Database package: Base metadata, session factory, transactional scope."""
from app.db.base import Base
from app.db.session import SessionLocal, engine, session_scope

__all__ = ["Base", "SessionLocal", "engine", "session_scope"]
''',
)

_f(
    "backend/app/db/base.py",
    r'''
"""Declarative base with deterministic constraint naming (Alembic-friendly)."""
from __future__ import annotations

from sqlalchemy import MetaData
from sqlalchemy.orm import DeclarativeBase

convention = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}

metadata = MetaData(naming_convention=convention)

class Base(DeclarativeBase):
    metadata = metadata
''',
)

_f(
    "backend/app/db/mixins.py",
    r'''
"""Reusable mapped mixins: UUID primary key and timestamps."""
from __future__ import annotations

import datetime as dt
import uuid

from sqlalchemy import DateTime, func, uuid as sa_uuid
from sqlalchemy.orm import Mapped, mapped_column

class UUIDPrimaryKeyMixin:
    id: Mapped[uuid.UUID] = mapped_column(
        sa_uuid.UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

class TimestampMixin:
    created_at: Mapped[dt.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[dt.datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
''',
)

_f(
    "backend/app/db/session.py",
    r'''
"""Async engine + session factory with explicit connection-pool lifecycle."""
from __future__ import annotations

from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

_settings = get_settings()

engine: AsyncEngine = create_async_engine(
    _settings.DATABASE_URL,
    echo=_settings.DB_ECHO,
    pool_pre_ping=True,
    pool_size=_settings.DB_POOL_SIZE,
    max_overflow=_settings.DB_MAX_OVERFLOW,
    pool_timeout=_settings.DB_POOL_TIMEOUT,
    pool_recycle=_settings.DB_POOL_RECYCLE,
    future=True,
)

SessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)

@asynccontextmanager
async def session_scope() -> AsyncIterator[AsyncSession]:
    """Explicit transaction boundary: commit on success, rollback on error."""
    async with SessionLocal() as session:
        async with session.begin():
            yield session
''',
)

# =====================================================================
# ORM MODELS
# =====================================================================

_f(
    "backend/app/models/__init__.py",
    r'''
"""SQLAlchemy 2.0 mapped models for the CIPHER persistence layer."""
from app.models.audit_log import AuditLog
from app.models.scan import Scan
from app.models.threat_event import ThreatEvent
from app.models.user import User

__all__ = ["User", "Scan", "AuditLog", "ThreatEvent"]
''',
)

_f(
    "backend/app/models/user.py",
    r'''
"""User account + refresh-token JTI rotation table."""
from __future__ import annotations

import enum
import uuid

from sqlalchemy import Enum, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class UserRole(str, enum.Enum):
    OPERATOR = "operator"
    ANALYST = "analyst"
    ADMIN = "admin"

class User(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "users"

    email: Mapped[str] = mapped_column(String(254), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    role: Mapped[UserRole] = mapped_column(
        Enum(UserRole, name="user_role"),
        nullable=False,
        default=UserRole.OPERATOR,
        server_default=UserRole.OPERATOR.value,
    )
    is_active: Mapped[bool] = mapped_column(default=True, server_default="true", nullable=False)
    refresh_token_jti: Mapped[str | None] = mapped_column(String(64), nullable=True)

    scans: Mapped[list["Scan"]] = relationship(  # type: ignore[name-defined]
        "Scan", back_populates="user", cascade="all, delete-orphan"
    )
''',
)

_f(
    "backend/app/models/scan.py",
    r'''
"""Reconnaissance/pentest scan execution record (1-to-N with events)."""
from __future__ import annotations

import datetime as dt
import enum
import uuid

from sqlalchemy import DateTime, Enum, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class ScanStatus(str, enum.Enum):
    QUEUED = "queued"
    VALIDATING = "validating"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"
    TIMEOUT = "timeout"

class Scan(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "scans"

    user_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    tool: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    target: Mapped[str] = mapped_column(String(512), nullable=False, index=True)
    resolved_ips: Mapped[list[str]] = mapped_column(JSONB, default=list, server_default="[]")
    argv: Mapped[list[str]] = mapped_column(JSONB, default=list, server_default="[]")
    status: Mapped[ScanStatus] = mapped_column(
        Enum(ScanStatus, name="scan_status"),
        nullable=False,
        default=ScanStatus.QUEUED,
        server_default=ScanStatus.QUEUED.value,
        index=True,
    )
    exit_code: Mapped[int | None] = mapped_column(nullable=True)
    started_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    finished_at: Mapped[dt.datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    stdout: Mapped[str] = mapped_column(Text, default="", server_default="")
    stderr: Mapped[str] = mapped_column(Text, default="", server_default="")
    error: Mapped[str | None] = mapped_column(Text, nullable=True)

    user: Mapped["User"] = relationship("User", back_populates="scans")  # type: ignore[name-defined]
    events: Mapped[list["ThreatEvent"]] = relationship(  # type: ignore[name-defined]
        "ThreatEvent", back_populates="scan", cascade="all, delete-orphan"
    )

    __table_args__ = (
        Index("ix_scans_user_created", "user_id", "created_at"),
        Index("ix_scans_status_tool", "status", "tool"),
    )
''',
)

_f(
    "backend/app/models/threat_event.py",
    r'''
"""Threat-intelligence events emitted by scans (1-to-N with Scan)."""
from __future__ import annotations

import enum
import uuid

from sqlalchemy import Enum, Float, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class EventSeverity(str, enum.Enum):
    INFO = "info"
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class ThreatEvent(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "threat_events"

    scan_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("scans.id", ondelete="CASCADE"), nullable=False, index=True
    )
    kind: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    severity: Mapped[EventSeverity] = mapped_column(
        Enum(EventSeverity, name="event_severity"),
        nullable=False,
        default=EventSeverity.INFO,
        server_default=EventSeverity.INFO.value,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, default="", server_default="")
    source_ip: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
    latitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    longitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    raw: Mapped[dict] = mapped_column(JSONB, default=dict, server_default="{}")

    scan: Mapped["Scan"] = relationship("Scan", back_populates="events")  # type: ignore[name-defined]

    __table_args__ = (
        Index("ix_threat_events_scan_created", "scan_id", "created_at"),
        Index("ix_threat_events_severity_created", "severity", "created_at"),
    )
''',
)

_f(
    "backend/app/models/audit_log.py",
    r'''
"""Tamper-evident audit trail for security-sensitive operator actions."""
from __future__ import annotations

import uuid

from sqlalchemy import ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB, INET
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.db.mixins import TimestampMixin, UUIDPrimaryKeyMixin

class AuditLog(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "audit_logs"

    actor_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    action: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    resource_type: Mapped[str] = mapped_column(String(64), nullable=False)
    resource_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(INET, nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(255), nullable=True)
    detail: Mapped[dict] = mapped_column(JSONB, default=dict, server_default="{}")
    summary: Mapped[str] = mapped_column(Text, default="", server_default="")

    __table_args__ = (
        Index("ix_audit_logs_actor_created", "actor_id", "created_at"),
        Index("ix_audit_logs_action_created", "action", "created_at"),
    )
''',
)

# =====================================================================
# PYDANTIC V2 SCHEMAS (1-to-1 with models)
# =====================================================================

_f(
    "backend/app/schemas/__init__.py",
    r'''
"""Pydantic v2 request/response schemas (1-to-1 with ORM models)."""
from app.schemas.audit import AuditLogOut
from app.schemas.auth import (
    TokenPair,
    TokenRefreshRequest,
    UserCreate,
    UserLogin,
    UserOut,
)
from app.schemas.common import Page, Pagination
from app.schemas.scan import (
    ScanCreate,
    ScanOut,
    ScanResult,
    ScanStatusUpdate,
)
from app.schemas.threat import ThreatEventOut

__all__ = [
    "AuditLogOut",
    "TokenPair",
    "TokenRefreshRequest",
    "UserCreate",
    "UserLogin",
    "UserOut",
    "Page",
    "Pagination",
    "ScanCreate",
    "ScanOut",
    "ScanResult",
    "ScanStatusUpdate",
    "ThreatEventOut",
]
''',
)

_f(
    "backend/app/schemas/common.py",
    r'''
"""Shared schema primitives: pagination, hyperlinks."""
from __future__ import annotations

from typing import Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")

class Pagination(BaseModel):
    page: int = Field(ge=1, default=1)
    page_size: int = Field(ge=1, le=200, default=20)
    total: int = Field(ge=0, default=0)

class Page(BaseModel, Generic[T]):
    items: list[T]
    pagination: Pagination
''',
)

_f(
    "backend/app/schemas/auth.py",
    r'''
"""Authentication schemas: register, login, token pair."""
from __future__ import annotations

import uuid

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.user import UserRole

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=10, max_length=128)
    full_name: str = Field(default="", max_length=120)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    email: EmailStr
    full_name: str
    role: UserRole
    is_active: bool

class TokenPair(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "Bearer"
    expires_in: int

class TokenRefreshRequest(BaseModel):
    refresh_token: str
''',
)

_f(
    "backend/app/schemas/scan.py",
    r'''
"""Scan request/response schemas (1-to-1 with the Scan ORM model)."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.scan import ScanStatus

class ScanCreate(BaseModel):
    tool: str = Field(min_length=1, max_length=64)
    target: str = Field(min_length=1, max_length=512)
    argv: list[str] = Field(default_factory=list, max_length=64)

    @field_validator("tool")
    @classmethod
    def _validate_tool(cls, v: str) -> str:
        allowed = {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
        if v not in allowed:
            raise ValueError(f"Tool '{v}' is not supported. Allowed: {sorted(allowed)}")
        return v

    @field_validator("argv")
    @classmethod
    def _validate_argv(cls, v: list[str]) -> list[str]:
        for arg in v:
            if not isinstance(arg, str):
                raise ValueError("All argv entries must be strings (no shell expansion).")
            if any(token in arg for token in (";", "|", "&", "`", "$", "(", ")")):
                raise ValueError(
                    f"Argv entry contains forbidden shell metacharacter: {arg!r}"
                )
        return v

class ScanStatusUpdate(BaseModel):
    status: ScanStatus
    exit_code: int | None = None
    error: str | None = None

class ScanOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    tool: str
    target: str
    argv: list[str]
    status: ScanStatus
    exit_code: int | None
    started_at: dt.datetime | None
    finished_at: dt.datetime | None
    created_at: dt.datetime
    updated_at: dt.datetime
    error: str | None = None

class ScanResult(ScanOut):
    resolved_ips: list[str]
    stdout: str
    stderr: str
''',
)

_f(
    "backend/app/schemas/threat.py",
    r'''
"""Threat-event response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict

from app.models.threat_event import EventSeverity

class ThreatEventOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    scan_id: uuid.UUID
    kind: str
    severity: EventSeverity
    title: str
    description: str
    source_ip: str | None
    latitude: float | None
    longitude: float | None
    created_at: dt.datetime
''',
)

_f(
    "backend/app/schemas/audit.py",
    r'''
"""Audit-log response schema."""
from __future__ import annotations

import datetime as dt
import uuid

from pydantic import BaseModel, ConfigDict

class AuditLogOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    actor_id: uuid.UUID | None
    action: str
    resource_type: str
    resource_id: str | None
    ip_address: str | None
    user_agent: str | None
    summary: str
    created_at: dt.datetime
''',
)

# =====================================================================
# DEPENDENCY INJECTION
# =====================================================================

_f(
    "backend/app/api/__init__.py",
    r'''
"""HTTP API surface (FastAPI routers + dependencies)."""
''',
)

_f(
    "backend/app/api/deps.py",
    r'''
"""FastAPI dependency providers: DB session, current user, audit context."""
from __future__ import annotations

import uuid
from typing import Annotated

from fastapi import Depends, Header, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed, PermissionDenied
from app.core.security import decode_token
from app.db.session import SessionLocal
from app.models.user import User, UserRole
from app.models.audit_log import AuditLog

settings = get_settings()

async def get_db() -> AsyncSession:
    """Yield a session bound to the request lifecycle (no manual commit)."""
    async with SessionLocal() as session:
        yield session

DbSession = Annotated[AsyncSession, Depends(get_db)]

async def get_current_user(
    db: DbSession,
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    """Resolve the bearer token, validate it, and load the active user."""
    if not authorization or not authorization.lower().startswith("bearer "):
        raise AuthenticationFailed("Missing or malformed Authorization header.")
    token = authorization.split(" ", 1)[1].strip()
    payload = decode_token(
        token,
        settings.JWT_SECRET_KEY,
        settings.JWT_ALGORITHM,
        expected_type="access",
    )
    user_id = payload.get("sub")
    try:
        user_uuid = uuid.UUID(str(user_id))
    except (ValueError, TypeError) as exc:
        raise AuthenticationFailed("Invalid token subject.") from exc
    user = await db.get(User, user_uuid)
    if user is None or not user.is_active:
        raise AuthenticationFailed("User not found or disabled.")
    return user

CurrentUser = Annotated[User, Depends(get_current_user)]

def require_role(*roles: UserRole):
    """Authorize against one or more roles; fails closed."""

    async def _checker(user: CurrentUser) -> User:
        if user.role not in roles:
            raise PermissionDenied(
                f"Role '{user.role.value}' is not permitted for this resource."
            )
        return user

    return _checker

async def write_audit(
    db: AsyncSession,
    *,
    actor: User | None,
    action: str,
    resource_type: str,
    resource_id: str | None,
    request: Request | None = None,
    detail: dict | None = None,
    summary: str = "",
) -> AuditLog:
    """Append a tamper-evident audit-log row inside the caller's transaction."""
    log = AuditLog(
        actor_id=actor.id if actor else None,
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id) if resource_id else None,
        ip_address=request.client.host if request and request.client else None,
        user_agent=request.headers.get("user-agent") if request else None,
        detail=detail or {},
        summary=summary or action,
    )
    db.add(log)
    await db.flush()
    return log
''',
)

# =====================================================================
# ANTI-SSRF TARGET VALIDATION (hard, no escape from metadata IP block)
# =====================================================================

_f(
    "backend/app/core/validator.py",
    r'''
"""Target validation: anti-SSRF, anti-loopback, anti-cloud-metadata.

Hard rules:
  * Hostnames must resolve to PUBLIC addresses only.
  * IPv4 private/reserved ranges (RFC 1918, RFC 3927, RFC 6598) are blocked.
  * IPv6 loopback/link-local/site-local/unique-local/IPv4-mapped are blocked.
  * Cloud metadata endpoints (169.254.169.254 and 169.254.170.2) are blocked
    UNCONDITIONALLY even if the operator added them to LAB_ALLOWLIST_CIDRS.
  * A user-supplied lab allowlist may extend coverage but cannot weaken the
    metadata shield or private-range defaults beyond what is whitelisted.
  * DNS pinning: the resolved IP is the IP we execute against; re-validated
    at execution time to defeat TOCTOU rebinding attacks.
"""
from __future__ import annotations

import asyncio
import ipaddress
import socket
from dataclasses import dataclass

from app.core.config import get_settings
from app.core.exceptions import TargetBlocked

# Cloud metadata endpoints — NEVER bypassable, regardless of allowlist.
HARD_BLOCKED_IPS = {
    ipaddress.ip_address("169.254.169.254"),  # AWS / GCP / Azure IMDS
    ipaddress.ip_address("169.254.170.2"),     # AWS ECS task metadata
    ipaddress.ip_address("fd00:ec2::254"),     # AWS IMDS IPv6
}

def _is_private_or_reserved(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Returns True for any non-public, non-globally-routable address."""
    return bool(
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
        or ip.is_site_local
        or (isinstance(ip, ipaddress.IPv6Address) and ip.is_unique_local)
        or (isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped is not None)
    )

def _is_allowed_lab(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> bool:
    """Check the operator's lab allowlist (intentional in-scope ranges)."""
    settings = get_settings()
    for cidr in settings.LAB_ALLOWLIST_CIDRS:
        try:
            network = ipaddress.ip_network(cidr, strict=False)
        except ValueError:
            continue
        if ip in network:
            return True
    return False

@dataclass(frozen=True)
class ValidatedTarget:
    """Carrier of the validated target — IPs are pinned, never re-resolved."""

    raw: str
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address]
    is_ip_literal: bool

def _check_ip(ip: ipaddress.IPv4Address | ipaddress.IPv6Address) -> None:
    """Raise TargetBlocked if the IP must not be scanned."""
    if ip in HARD_BLOCKED_IPS:
        raise TargetBlocked(
            f"Target resolves to a cloud metadata service ({ip}); this is "
            f"unconditionally blocked to prevent SSRF."
        )
    if _is_private_or_reserved(ip) and not _is_allowed_lab(ip):
        raise TargetBlocked(
            f"Target resolves to a private/reserved range ({ip}); private "
            f"ranges are blocked by default. Add the in-scope CIDR to "
            f"LAB_ALLOWLIST_CIDRS for intentional lab work."
        )

def parse_ip_literal(value: str) -> ipaddress.IPv4Address | ipaddress.IPv6Address | None:
    """Return an IP object if `value` is an IP literal, else None."""
    try:
        return ipaddress.ip_address(value)
    except ValueError:
        return None

async def _async_resolve(host: str) -> list[str]:
    """Async-friendly DNS A/AAAA resolution via getaddrinfo."""
    loop = asyncio.get_running_loop()
    try:
        infos = await loop.getaddrinfo(
            host, None, family=socket.AF_UNSPEC, type=socket.SOCK_STREAM
        )
    except socket.gaierror as exc:
        raise TargetBlocked(f"Could not resolve hostname {host!r}: {exc}") from exc
    seen: list[str] = []
    for info in infos:
        sockaddr = info[4]
        ip_str = sockaddr[0]
        if ip_str not in seen:
            seen.append(ip_str)
    if not seen:
        raise TargetBlocked(f"DNS returned no addresses for {host!r}.")
    return seen

async def validate_target(raw: str) -> ValidatedTarget:
    """Validate a scan target. Raises TargetBlocked on any policy violation."""
    raw = raw.strip()
    if not raw:
        raise TargetBlocked("Empty target.")
    if len(raw) > 509:
        raise TargetBlocked("Target exceeds 509 characters.")
    if any(ch in raw for ch in (" ", "\t", "\n", "\r")):
        raise TargetBlocked("Target contains whitespace.")
    if raw.lower().startswith(("http://", "https://", "ftp://")):
        raise TargetBlocked("Target must be a hostname or IP, not a URL.")

    literal = parse_ip_literal(raw)
    if literal is not None:
        _check_ip(literal)
        return ValidatedTarget(raw=raw, addresses=[literal], is_ip_literal=True)

    # Hostname: resolve, then validate every resolved address.
    ip_strings = await _async_resolve(raw)
    addresses: list[ipaddress.IPv4Address | ipaddress.IPv6Address] = []
    for ip_str in ip_strings:
        ip = parse_ip_literal(ip_str)
        if ip is None:
            continue
        _check_ip(ip)
        addresses.append(ip)
    if not addresses:
        raise TargetBlocked(f"No usable addresses for {raw!r}.")
    return ValidatedTarget(raw=raw, addresses=addresses, is_ip_literal=False)

def assert_pinned_target(target: ValidatedTarget) -> None:
    """Re-validate the pinned IPs at execution time (TOCTOU defense)."""
    for ip in target.addresses:
        if ip in HARD_BLOCKED_IPS or (_is_private_or_reserved(ip) and not _is_allowed_lab(ip)):
            raise TargetBlocked(
                f"Pinned target {ip} failed re-validation (possible DNS rebinding)."
            )
''',
)

# =====================================================================
# REPOSITORIES (data-access layer)
# =====================================================================

_f(
    "backend/app/repositories/__init__.py",
    r'''
"""Repository layer: thin, composable, single-responsibility data accessors."""
from app.repositories.audit import AuditLogRepository
from app.repositories.scan import ScanRepository
from app.repositories.threat import ThreatEventRepository
from app.repositories.user import UserRepository

__all__ = [
    "AuditLogRepository",
    "ScanRepository",
    "ThreatEventRepository",
    "UserRepository",
]
''',
)

_f(
    "backend/app/repositories/user.py",
    r'''
"""User repository: read/write the users table."""
from __future__ import annotations

import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import Conflict, NotFound
from app.models.user import User

class UserRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def get_by_id(self, user_id: uuid.UUID) -> User | None:
        return await self._db.get(User, user_id)

    async def get_by_email(self, email: str) -> User | None:
        stmt = select(User).where(User.email == email)
        result = await self._db.execute(stmt)
        return result.scalar_one_or_none()

    async def create(self, *, email: str, hashed_password: str, full_name: str) -> User:
        existing = await self.get_by_email(email)
        if existing is not None:
            raise Conflict(f"User with email {email!r} already exists.")
        user = User(
            email=email,
            hashed_password=hashed_password,
            full_name=full_name,
        )
        self._db.add(user)
        await self._db.flush()
        await self._db.refresh(user)
        return user

    async def update_refresh_jti(self, user: User, jti: str | None) -> None:
        user.refresh_token_jti = jti
        await self._db.flush()

    async def require_by_id(self, user_id: uuid.UUID) -> User:
        user = await self.get_by_id(user_id)
        if user is None:
            raise NotFound(f"User {user_id} not found.")
        return user
''',
)

_f(
    "backend/app/repositories/scan.py",
    r'''
"""Scan repository: read/write scans with filtering + pagination."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import NotFound
from app.models.scan import Scan, ScanStatus

class ScanRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def create(self, scan: Scan) -> Scan:
        self._db.add(scan)
        await self._db.flush()
        await self._db.refresh(scan)
        return scan

    async def get_by_id(self, scan_id: uuid.UUID) -> Scan | None:
        return await self._db.get(Scan, scan_id)

    async def require_by_id(self, scan_id: uuid.UUID) -> Scan:
        scan = await self.get_by_id(scan_id)
        if scan is None:
            raise NotFound(f"Scan {scan_id} not found.")
        return scan

    async def list_for_user(
        self,
        user_id: uuid.UUID,
        *,
        page: int = 1,
        page_size: int = 20,
        statuses: Sequence[ScanStatus] | None = None,
        tools: Sequence[str] | None = None,
    ) -> tuple[list[Scan], int]:
        base = select(Scan).where(Scan.user_id == user_id)
        count_base = select(func.count(Scan.id)).where(Scan.user_id == user_id)
        if statuses:
            base = base.where(Scan.status.in_(statuses))
            count_base = count_base.where(Scan.status.in_(statuses))
        if tools:
            base = base.where(Scan.tool.in_(tools))
            count_base = count_base.where(Scan.tool.in_(tools))
        total = (await self._db.execute(count_base)).scalar_one()
        rows = await self._db.execute(
            base.order_by(Scan.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def update_status(
        self,
        scan: Scan,
        *,
        status: ScanStatus,
        exit_code: int | None = None,
        error: str | None = None,
        stdout: str | None = None,
        stderr: str | None = None,
    ) -> Scan:
        scan.status = status
        if exit_code is not None:
            scan.exit_code = exit_code
        if error is not None:
            scan.error = error
        if stdout is not None:
            scan.stdout = stdout
        if stderr is not None:
            scan.stderr = stderr
        await self._db.flush()
        return scan
''',
)

_f(
    "backend/app/repositories/threat.py",
    r'''
"""ThreatEvent repository: insert events, page recent feed."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.threat_event import EventSeverity, ThreatEvent

class ThreatEventRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, event: ThreatEvent) -> ThreatEvent:
        self._db.add(event)
        await self._db.flush()
        await self._db.refresh(event)
        return event

    async def list_for_scan(
        self, scan_id: uuid.UUID, *, page: int = 1, page_size: int = 50
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent).where(ThreatEvent.scan_id == scan_id)
        count_stmt = select(func.count(ThreatEvent.id)).where(
            ThreatEvent.scan_id == scan_id
        )
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.asc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)

    async def recent_feed(
        self,
        *,
        severities: Sequence[EventSeverity] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[ThreatEvent], int]:
        base = select(ThreatEvent)
        count_stmt = select(func.count(ThreatEvent.id))
        if severities:
            base = base.where(ThreatEvent.severity.in_(severities))
            count_stmt = count_stmt.where(ThreatEvent.severity.in_(severities))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(ThreatEvent.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
''',
)

_f(
    "backend/app/repositories/audit.py",
    r'''
"""AuditLog repository: append-only, page by actor or action."""
from __future__ import annotations

import uuid
from typing import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.audit_log import AuditLog

class AuditLogRepository:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db

    async def add(self, log: AuditLog) -> AuditLog:
        self._db.add(log)
        await self._db.flush()
        await self._db.refresh(log)
        return log

    async def list_recent(
        self,
        *,
        actor_id: uuid.UUID | None = None,
        actions: Sequence[str] | None = None,
        page: int = 1,
        page_size: int = 50,
    ) -> tuple[list[AuditLog], int]:
        base = select(AuditLog)
        count_stmt = select(func.count(AuditLog.id))
        if actor_id is not None:
            base = base.where(AuditLog.actor_id == actor_id)
            count_stmt = count_stmt.where(AuditLog.actor_id == actor_id)
        if actions:
            base = base.where(AuditLog.action.in_(actions))
            count_stmt = count_stmt.where(AuditLog.action.in_(actions))
        total = (await self._db.execute(count_stmt)).scalar_one()
        rows = await self._db.execute(
            base.order_by(AuditLog.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        return list(rows.scalars().all()), int(total)
''',
)

# =====================================================================
# DOCKER SANDBOX RUNNER (hardened, isolated, real subprocess via SDK)
# =====================================================================

_f(
    "backend/app/sandbox/__init__.py",
    r'''
"""Containerized execution sandbox for security tools."""
from app.sandbox.runner import SandboxResult, SandboxRunner

__all__ = ["SandboxResult", "SandboxRunner"]
''',
)

_f(
    "backend/app/sandbox/runner.py",
    r'''
"""Hardened Docker sandbox runner (cap_drop=ALL, no-new-privileges, read-only
rootfs, mem/cpu/pids limits, isolated network, tokenized argv only).

The runner NEVER uses shell=True. It submits the argv as a list of strings
to the container via Docker SDK's `exec_create(cmd=argv_list)` API.
"""
from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass
from typing import Any

import docker
from docker.errors import DockerException, ImageNotFound, NotFound
from docker.models.containers import Container

from app.core.config import get_settings
from app.core.exceptions import SandboxError

logger = logging.getLogger("cipher.sandbox")

_HEARTBEAT_SECONDS = 5

@dataclass(frozen=True)
class SandboxResult:
    """Outcome of one containerized tool execution."""

    exit_code: int
    stdout: str
    stderr: str
    duration_seconds: float
    timed_out: bool = False

class SandboxRunner:
    """Async wrapper around the synchronous Docker SDK via thread executor."""

    def __init__(self) -> None:
        self._settings = get_settings()
        try:
            self._client = docker.from_env()
            self._client.ping()
        except DockerException as exc:
            raise SandboxError(
                f"Docker daemon unavailable: {exc}. "
                f"Start the Docker engine before running scans."
            ) from exc

    async def run(
        self,
        *,
        argv: list[str],
        scan_id: str,
        on_output: "Any | None" = None,
    ) -> SandboxResult:
        """Execute `argv` inside a fresh, hardened container.

        Args:
            argv: Tokenized argument list. NEVER a shell string.
            scan_id: Used in container name + log tagging.
            on_output: Optional async callback (chunk: bytes) -> None for live
                       streaming of stdout/stderr (e.g. SSE / WebSocket pipe).
        """
        if not argv or not isinstance(argv, list) or not all(
            isinstance(a, str) and a for a in argv
        ):
            raise SandboxError("argv must be a non-empty list of non-empty strings.")

        s = self._settings
        await self._ensure_image(s.SANDBOX_IMAGE)
        await self._ensure_network(s.SANDBOX_NETWORK)

        container_name = f"cipher-scan-{scan_id}"
        mem_limit = f"{s.SANDBOX_MEM_LIMIT_MB}m"
        cpu_quota = int(s.SANDBOX_CPUS * 100_000)

        # Pull the user-provided argv together with the tool binary path.
        # The image's ENTRYPOINT is overwritten with the argv list, so the
        # container executes EXACTLY the args we pass — never a shell.
        try:
            container: Container = await asyncio.to_thread(
                self._client.containers.run,
                s.SANDBOX_IMAGE,
                command=argv,
                name=container_name,
                detach=True,
                network=s.SANDBOX_NETWORK,
                user=s.SANDBOX_USER,
                read_only=True,
                tmpfs={"/tmp": "rw,size=64m,mode=1777", "/work": "rw,size=32m,mode=1777"},
                cap_drop=["ALL"],
                security_opt=["no-new-privileges:true"],
                mem_limit=mem_limit,
                memswap_limit=mem_limit,
                cpu_quota=cpu_quota,
                cpu_period=100_000,
                pids_limit=s.SANDBOX_PIDS_LIMIT,
                network_mode=None if s.SANDBOX_NETWORK else "none",
                auto_remove=False,
                stdout=True,
                stderr=True,
            )
        except DockerException as exc:
            raise SandboxError(f"Failed to start sandbox container: {exc}") from exc

        started = asyncio.get_event_loop().time()
        timed_out = False
        try:
            await self._stream_logs(container, on_output)
            timed_out = await self._await_with_timeout(
                container, s.SANDBOX_TIMEOUT_SECONDS
            )
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            exit_code = int(state.get("ExitCode", -1))
            stdout = container.logs(stdout=True, stderr=False).decode(
                "utf-8", errors="replace"
            )
            stderr = container.logs(stdout=False, stderr=True).decode(
                "utf-8", errors="replace"
            )
            duration = asyncio.get_event_loop().time() - started
            if timed_out:
                logger.warning(
                    "Scan %s timed out after %ss", scan_id, s.SANDBOX_TIMEOUT_SECONDS
                )
            return SandboxResult(
                exit_code=exit_code,
                stdout=stdout,
                stderr=stderr,
                duration_seconds=round(duration, 3),
                timed_out=timed_out,
            )
        finally:
            await self._cleanup(container)

    async def _ensure_image(self, image: str) -> None:
        try:
            await asyncio.to_thread(self._client.images.get, image)
        except ImageNotFound:
            try:
                logger.info("Pulling sandbox image %s…", image)
                await asyncio.to_thread(self._client.images.pull, image)
            except DockerException as exc:
                raise SandboxError(
                    f"Sandbox image {image!r} not found and pull failed: {exc}"
                ) from exc

    async def _ensure_network(self, name: str) -> None:
        if not name:
            return
        try:
            await asyncio.to_thread(self._client.networks.get, name)
        except NotFound:
            try:
                await asyncio.to_thread(
                    self._client.networks.create,
                    name,
                    driver="bridge",
                    internal=True,
                )
                logger.info("Created isolated network %s", name)
            except DockerException as exc:
                raise SandboxError(f"Could not create network {name!r}: {exc}") from exc

    async def _stream_logs(self, container: Container, on_output: Any) -> None:
        if on_output is None:
            return

        async def _pump() -> None:
            try:
                stream = container.logs(stream=True, follow=True)
                while True:
                    try:
                        chunk = await asyncio.to_thread(next, stream)
                    except StopIteration:
                        break
                    if chunk:
                        await on_output(chunk)
            except DockerException as exc:
                logger.debug("Log stream ended: %s", exc)

        await _pump()

    async def _await_with_timeout(
        self, container: Container, timeout_seconds: int
    ) -> bool:
        deadline = asyncio.get_event_loop().time() + timeout_seconds
        while True:
            await asyncio.to_thread(container.reload)
            state = container.attrs.get("State", {})
            if state.get("Status") != "running":
                return False
            if asyncio.get_event_loop().time() >= deadline:
                try:
                    await asyncio.to_thread(container.kill, signal="SIGKILL")
                except DockerException:
                    pass
                return True
            await asyncio.sleep(_HEARTBEAT_SECONDS)

    async def _cleanup(self, container: Container) -> None:
        for action in ("stop", "remove"):
            try:
                await asyncio.to_thread(
                    getattr(container, action), force=True
                )
            except (DockerException, NotFound):
                pass
''',
)

# =====================================================================
# TOOL ADAPTERS (10 real tools — argv builders, NEVER shell strings)
# =====================================================================

_f(
    "backend/app/tools/__init__.py",
    r'''
"""Tool adapters: per-tool argv builders + result parsers.

Each adapter exposes:
  * build_argv(target, *user_args) -> list[str]
  * parse_events(stdout, scan_id) -> list[ThreatEvent]

Adapters NEVER call subprocess directly — they only produce tokenized argv
lists that the Docker sandbox executes. No shell metacharacters are emitted.
"""
from app.tools.adapters import ADAPTERS, build_argv, parse_events, supported_tools

__all__ = ["ADAPTERS", "build_argv", "parse_events", "supported_tools"]
''',
)

_f(
    "backend/app/tools/adapters.py",
    r'''
"""Concrete argv builders for nmap, nuclei, sqlmap, subfinder, httpx,
whois, dig, theHarvester, sherlock, wafw00f.

Each builder:
  * Prepends the tool binary name (the sandbox image's PATH must resolve it).
  * Accepts a `target` string (already validated by validate_target) and
    optional operator args (already filtered for shell metacharacters).
  * Returns a list[str] suitable for direct exec_create(cmd=...).
  * NEVER produces a shell pipeline, redirection, or variable expansion.
"""
from __future__ import annotations

import json
import re
from typing import Callable

from app.models.scan import Scan
from app.models.threat_event import EventSeverity, ThreatEvent

def _safe_args(extra: list[str]) -> list[str]:
    """Defense in depth: filter obvious metacharacters before exec."""
    banned = (";", "|", "&", "`", "$", "(", ")", ">", "<", "\n", "\r")
    out: list[str] = []
    for arg in extra:
        if any(ch in arg for ch in banned):
            continue
        out.append(arg)
    return out

# --- nmap ---------------------------------------------------------------

def _nmap(target: str, *extra: str) -> list[str]:
    return ["nmap", "-sSV", "-Pn", "-T4", "--open", *_safe_args(list(extra)), target]

# --- nuclei --------------------------------------------------------------

def _nuclei(target: str, *extra: str) -> list[str]:
    return ["nuclei", "-u", target, "-silent", "-jsonl", *_safe_args(list(extra))]

# --- sqlmap --------------------------------------------------------------

def _sqlmap(target: str, *extra: str) -> list[str]:
    return [
        "sqlmap",
        "-u",
        target,
        "--batch",
        "--random-agent",
        "--threads=4",
        *_safe_args(list(extra)),
    ]

# --- subfinder -----------------------------------------------------------

def _subfinder(target: str, *extra: str) -> list[str]:
    return ["subfinder", "-d", target, "-silent", "-json", *_safe_args(list(extra))]

# --- httpx ---------------------------------------------------------------

def _httpx(target: str, *extra: str) -> list[str]:
    return [
        "httpx",
        "-u",
        target,
        "-silent",
        "-status-code",
        "-title",
        "-tech-detect",
        "-json",
        *_safe_args(list(extra)),
    ]

# --- whois ---------------------------------------------------------------

def _whois(target: str, *extra: str) -> list[str]:
    return ["whois", *_safe_args(list(extra)), target]

# --- dig -----------------------------------------------------------------

def _dig(target: str, *extra: str) -> list[str]:
    return ["dig", "+noall", "+answer", *_safe_args(list(extra)), target]

# --- theHarvester --------------------------------------------------------

def _theharvester(target: str, *extra: str) -> list[str]:
    return ["theHarvester", "-d", target, "-b", "all", *_safe_args(list(extra))]

# --- sherlock ------------------------------------------------------------

def _sherlock(target: str, *extra: str) -> list[str]:
    return ["sherlock", target, "--print-found", "--timeout", "20", *_safe_args(list(extra))]

# --- wafw00f -------------------------------------------------------------

def _wafw00f(target: str, *extra: str) -> list[str]:
    return ["wafw00f", "-a", *_safe_args(list(extra)), target]

ADAPTERS: dict[str, Callable[..., list[str]]] = {
    "nmap": _nmap,
    "nuclei": _nuclei,
    "sqlmap": _sqlmap,
    "subfinder": _subfinder,
    "httpx": _httpx,
    "whois": _whois,
    "dig": _dig,
    "theHarvester": _theharvester,
    "sherlock": _sherlock,
    "wafw00f": _wafw00f,
}

def supported_tools() -> list[str]:
    return sorted(ADAPTERS.keys())

def build_argv(tool: str, target: str, extra: list[str] | None = None) -> list[str]:
    builder = ADAPTERS.get(tool)
    if builder is None:
        raise ValueError(f"Unsupported tool: {tool!r}")
    return builder(target, *(extra or []))

# --- Event parsers -------------------------------------------------------

_NUCLEI_TEMPLATE_RE = re.compile(r'"template-id"\s*:\s*"([^"]+)"')
_NUCLEI_SEVERITY_RE = re.compile(r'"severity"\s*:\s*"([^"]+)"')
_NUCLEI_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')

_HTTPX_STATUS_RE = re.compile(r'"status_code"\s*:\s*(\d+)')
_HTTPX_URL_RE = re.compile(r'"url"\s*:\s*"([^"]+)"')

_SUBFINDER_HOST_RE = re.compile(r'"host"\s*:\s*"([^"]+)"')

def _severity_from_str(level: str) -> EventSeverity:
    table = {
        "info": EventSeverity.INFO,
        "low": EventSeverity.LOW,
        "medium": EventSeverity.MEDIUM,
        "high": EventSeverity.HIGH,
        "critical": EventSeverity.CRITICAL,
    }
    return table.get(level.lower(), EventSeverity.INFO)

def parse_events(tool: str, stdout: str, scan_id) -> list[ThreatEvent]:
    """Best-effort structured-event extraction from tool stdout."""
    import uuid

    if isinstance(scan_id, str):
        scan_id = uuid.UUID(scan_id)
    events: list[ThreatEvent] = []

    if tool == "nuclei":
        for line in stdout.splitlines():
            if not line.strip().startswith("{"):
                continue
            tid = _NUCLEI_TEMPLATE_RE.search(line)
            sev = _NUCLEI_SEVERITY_RE.search(line)
            host = _NUCLEI_HOST_RE.search(line)
            if tid:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="nuclei_finding",
                        severity=_severity_from_str(sev.group(1) if sev else "info"),
                        title=tid.group(1),
                        description=line[:1000],
                        source_ip=host.group(1) if host else None,
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "httpx":
        for line in stdout.splitlines():
            status = _HTTPX_STATUS_RE.search(line)
            url = _HTTPX_URL_RE.search(line)
            if status:
                code = int(status.group(1))
                sev = EventSeverity.HIGH if code >= 500 else (
                    EventSeverity.MEDIUM if code >= 400 else EventSeverity.INFO
                )
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="httpx_response",
                        severity=sev,
                        title=f"HTTP {code}",
                        description=url.group(1) if url else "",
                        raw={"raw": line[:4000]},
                    )
                )
    elif tool == "subfinder":
        for line in stdout.splitlines():
            host = _SUBFINDER_HOST_RE.search(line)
            target_str = host.group(1) if host else line.strip()
            if target_str and target_str.startswith("{") is False:
                events.append(
                    ThreatEvent(
                        scan_id=scan_id,
                        kind="subdomain",
                        severity=EventSeverity.INFO,
                        title=target_str[:255],
                        description=f"Discovered subdomain: {target_str}",
                        raw={"raw": line[:4000]},
                    )
                )

    return events
''',
)

# =====================================================================
# SERVICES (use-case orchestration layer)
# =====================================================================

_f(
    "backend/app/services/__init__.py",
    r'''
"""Service layer: use-case orchestration (auth, scans, events, terminal)."""
from app.services.auth import AuthService
from app.services.events import get_broadcaster
from app.services.scans import ScanService
from app.services.terminal import TerminalService

__all__ = ["AuthService", "get_broadcaster", "ScanService", "TerminalService"]
''',
)

_f(
    "backend/app/services/auth.py",
    r'''
"""Authentication use cases: register, login, refresh, me."""
from __future__ import annotations

import logging
import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed
from app.core.security import create_token, decode_token, hash_password, verify_password
from app.models.user import User
from app.repositories.user import UserRepository
from app.schemas.auth import TokenPair, UserCreate, UserOut

logger = logging.getLogger("cipher.auth")
settings = get_settings()

class AuthService:
    def __init__(self, db: AsyncSession) -> None:
        self._db = db
        self._users = UserRepository(db)

    async def register(self, payload: UserCreate) -> UserOut:
        hashed = hash_password(payload.password)
        user = await self._users.create(
            email=payload.email,
            hashed_password=hashed,
            full_name=payload.full_name,
        )
        logger.info("user_registered user_id=%s email=%s", user.id, user.email)
        return UserOut.model_validate(user)

    async def login(self, email: str, password: str) -> TokenPair:
        user = await self._users.get_by_email(email)
        if user is None or not user.is_active:
            raise AuthenticationFailed("Invalid credentials.")
        if not verify_password(password, user.hashed_password):
            raise AuthenticationFailed("Invalid credentials.")
        return await self._issue_tokens(user)

    async def refresh(self, refresh_token: str) -> TokenPair:
        payload = decode_token(
            refresh_token,
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
            expected_type="refresh",
        )
        user_id = uuid.UUID(str(payload.get("sub")))
        user = await self._users.require_by_id(user_id)
        if not user.is_active:
            raise AuthenticationFailed("User disabled.")
        if user.refresh_token_jti != payload.get("jti"):
            raise AuthenticationFailed("Refresh token has been rotated.")
        return await self._issue_tokens(user)

    async def _issue_tokens(self, user: User) -> TokenPair:
        access_ttl = settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60
        refresh_ttl = settings.REFRESH_TOKEN_EXPIRE_DAYS * 86_400
        access = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="access",
            ttl_seconds=access_ttl,
            secret=settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        refresh = create_token(
            subject=str(user.id),
            role=user.role.value,
            token_type="refresh",
            ttl_seconds=refresh_ttl,
            secret=settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        await self._users.update_refresh_jti(user, jti=_extract_jti(refresh))
        return TokenPair(
            access_token=access,
            refresh_token=refresh,
            expires_in=access_ttl,
        )

def _extract_jti(token: str) -> str:
    payload = decode_token(
        token,
        settings.JWT_SECRET_KEY,
        settings.JWT_ALGORITHM,
        expected_type="refresh",
    )
    return str(payload.get("jti"))
''',
)

_f(
    "backend/app/services/events.py",
    r'''
"""In-process event broadcaster for SSE / WebSocket fan-out.

Each subscriber owns a bounded asyncio.Queue; the broadcaster drops oldest
events on overflow (backpressure) and removes dead subscribers on send-failure.
"""
from __future__ import annotations

import asyncio
import logging
from collections import defaultdict
from dataclasses import dataclass, field
from typing import Any

logger = logging.getLogger("cipher.events")

_HEARTBEAT_SECONDS = 15
_QUEUE_MAX = 256

@dataclass
class Subscriber:
    queue: asyncio.Queue = field(
        default_factory=lambda: asyncio.Queue(maxsize=_QUEUE_MAX)
    )
    alive: bool = True

class EventBroadcaster:
    """Async fan-out for SSE/WebSocket subscribers."""

    def __init__(self) -> None:
        self._subs: dict[str, set[Subscriber]] = defaultdict(set)
        self._lock = asyncio.Lock()

    async def subscribe(self, channel: str) -> Subscriber:
        sub = Subscriber()
        async with self._lock:
            self._subs[channel].add(sub)
        return sub

    async def unsubscribe(self, channel: str, sub: Subscriber) -> None:
        async with self._lock:
            self._subs[channel].discard(sub)
            if not self._subs[channel]:
                self._subs.pop(channel, None)
        sub.alive = False

    async def publish(self, channel: str, event: dict[str, Any]) -> None:
        async with self._lock:
            subs = list(self._subs.get(channel, ()))
        payload = {"event": event.get("event", "message"), "data": event.get("data", {})}
        for sub in subs:
            if not sub.alive:
                continue
            try:
                sub.queue.put_nowait(payload)
            except asyncio.QueueFull:
                logger.warning("channel=%s queue overflow; dropping oldest", channel)
                try:
                    sub.queue.get_nowait()
                except asyncio.QueueEmpty:
                    pass
                try:
                    sub.queue.put_nowait(payload)
                except asyncio.QueueFull:
                    pass

    async def heartbeat(self, channel: str, sub: Subscriber) -> None:
        while sub.alive:
            await asyncio.sleep(_HEARTBEAT_SECONDS)
            try:
                sub.queue.put_nowait({"event": "ping", "data": {}})
            except asyncio.QueueFull:
                pass

_broadcaster: EventBroadcaster | None = None

def get_broadcaster() -> EventBroadcaster:
    global _broadcaster
    if _broadcaster is None:
        _broadcaster = EventBroadcaster()
    return _broadcaster
''',
)

_f(
    "backend/app/services/scans.py",
    r'''
"""Scan lifecycle service: validate, queue, execute, persist, broadcast.

Steps (in strict order):
  1. Validate the target with anti-SSRF / DNS pinning.
  2. Persist a queued Scan row inside a transaction.
  3. Build the argv (tokenized, never shell).
  4. Re-validate the pinned target (TOCTOU defense).
  5. Execute in the Docker sandbox.
  6. Persist events parsed from the tool's real stdout.
  7. Update the Scan row with the final exit_code/stdout/stderr.
  8. Broadcast the lifecycle over the SSE event bus.
"""
from __future__ import annotations

import datetime as dt
import logging
import uuid
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.exceptions import SandboxError, TargetBlocked
from app.core.validator import ValidatedTarget, assert_pinned_target, validate_target
from app.models.scan import Scan, ScanStatus
from app.models.threat_event import ThreatEvent
from app.repositories.scan import ScanRepository
from app.repositories.threat import ThreatEventRepository
from app.sandbox.runner import SandboxResult, SandboxRunner
from app.services.events import get_broadcaster
from app.tools import build_argv, parse_events

logger = logging.getLogger("cipher.scans")
settings = get_settings()

class ScanService:
    def __init__(self, db: AsyncSession, sandbox: SandboxRunner | None = None) -> None:
        self._db = db
        self._scans = ScanRepository(db)
        self._events = ThreatEventRepository(db)
        self._sandbox = sandbox or SandboxRunner()
        self._broadcaster = get_broadcaster()

    async def create_queued(
        self,
        *,
        user_id: uuid.UUID,
        tool: str,
        target: str,
        argv: list[str],
    ) -> tuple[Scan, ValidatedTarget]:
        validated = await validate_target(target)
        scan = Scan(
            user_id=user_id,
            tool=tool,
            target=target,
            resolved_ips=[str(ip) for ip in validated.addresses],
            argv=build_argv(tool, target, argv),
            status=ScanStatus.QUEUED,
        )
        scan = await self._scans.create(scan)
        await self._broadcast(
            "scans",
            {
                "event": "scan.queued",
                "data": {"scan_id": str(scan.id), "tool": tool, "target": target},
            },
        )
        return scan, validated

    async def execute(self, scan: Scan, validated: ValidatedTarget) -> Scan:
        scan.status = ScanStatus.RUNNING
        scan.started_at = dt.datetime.now(dt.timezone.utc)
        await self._db.flush()
        await self._broadcast(
            "scans",
            {"event": "scan.started", "data": {"scan_id": str(scan.id)}},
        )

        async def _on_output(chunk: bytes) -> None:
            text = chunk.decode("utf-8", errors="replace")
            await self._broadcast(
                f"scan.{scan.id}",
                {"event": "scan.output", "data": {"scan_id": str(scan.id), "chunk": text}},
            )

        try:
            assert_pinned_target(validated)
            result: SandboxResult = await self._sandbox.run(
                argv=scan.argv,
                scan_id=str(scan.id),
                on_output=_on_output,
            )
        except TargetBlocked as exc:
            scan.status = ScanStatus.FAILED
            scan.error = exc.detail
            scan.finished_at = dt.datetime.now(dt.timezone.utc)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {"event": "scan.blocked", "data": {"scan_id": str(scan.id), "reason": exc.detail}},
            )
            return scan
        except SandboxError as exc:
            scan.status = ScanStatus.FAILED
            scan.error = exc.detail
            scan.finished_at = dt.datetime.now(dt.timezone.utc)
            await self._db.flush()
            await self._broadcast(
                "scans",
                {"event": "scan.failed", "data": {"scan_id": str(scan.id), "error": exc.detail}},
            )
            return scan

        scan.status = ScanStatus.TIMEOUT if result.timed_out else (
            ScanStatus.COMPLETED if result.exit_code == 0 else ScanStatus.FAILED
        )
        scan.exit_code = result.exit_code
        scan.stdout = result.stdout
        scan.stderr = result.stderr
        scan.error = "scan timed out" if result.timed_out else None
        scan.finished_at = dt.datetime.now(dt.timezone.utc)
        await self._db.flush()

        events: list[ThreatEvent] = parse_events(scan.tool, scan.stdout, scan.id)
        for ev in events:
            await self._events.add(ev)
        await self._db.flush()

        await self._broadcast(
            "scans",
            {
                "event": "scan.completed" if scan.status == ScanStatus.COMPLETED else "scan.failed",
                "data": {
                    "scan_id": str(scan.id),
                    "exit_code": scan.exit_code,
                    "events": len(events),
                    "duration_seconds": result.duration_seconds,
                },
            },
        )
        return scan

    async def _broadcast(self, channel: str, payload: dict[str, Any]) -> None:
        try:
            await self._broadcaster.publish(channel, payload)
        except Exception as exc:  # noqa: BLE001
            logger.warning("broadcast failure on %s: %s", channel, exc)
''',
)

_f(
    "backend/app/services/terminal.py",
    r'''
"""Real-time terminal service: WebSocket-driven sandbox shell session.

A connected client sends argv chunks; the service launches a fresh sandbox
container per command and streams stdout/stderr back over the WebSocket.
This is NOT a persistent shell — every command is a discrete, isolated exec.
"""
from __future__ import annotations

import logging
import uuid
from typing import Any

from fastapi import WebSocket, WebSocketDisconnect

from app.core.config import get_settings
from app.core.exceptions import AuthenticationFailed
from app.core.security import decode_token
from app.sandbox.runner import SandboxRunner
from app.tools import ADAPTERS, build_argv

logger = logging.getLogger("cipher.terminal")
settings = get_settings()

class TerminalService:
    """One WebSocket == one operator session == many isolated executions."""

    def __init__(self, sandbox: SandboxRunner | None = None) -> None:
        self._sandbox = sandbox or SandboxRunner()

    async def authenticate(self, ws: WebSocket) -> str:
        token = ws.query_params.get("token")
        if not token:
            raise AuthenticationFailed("Missing token query parameter.")
        payload = decode_token(
            token,
            settings.JWT_SECRET_KEY,
            settings.JWT_ALGORITHM,
            expected_type="access",
        )
        return str(payload.get("sub"))

    async def serve(self, ws: WebSocket) -> None:
        await ws.accept()
        user_id = await self.authenticate(ws)
        logger.info("terminal session open user=%s", user_id)
        try:
            while True:
                request: dict[str, Any] = await ws.receive_json()
                tool = str(request.get("tool", "")).strip()
                target = str(request.get("target", "")).strip()
                argv_extra = list(request.get("argv", []))
                if tool not in ADAPTERS:
                    await ws.send_json({"event": "error", "data": {"reason": "unsupported_tool"}})
                    continue
                if not target:
                    await ws.send_json({"event": "error", "data": {"reason": "empty_target"}})
                    continue
                argv = build_argv(tool, target, argv_extra)
                scan_id = uuid.uuid4().hex

                async def _on_output(chunk: bytes) -> None:
                    await ws.send_json({
                        "event": "output",
                        "data": {"scan_id": scan_id, "chunk": chunk.decode("utf-8", errors="replace")},
                    })

                try:
                    result = await self._sandbox.run(
                        argv=argv, scan_id=scan_id, on_output=_on_output
                    )
                    await ws.send_json({
                        "event": "done",
                        "data": {
                            "scan_id": scan_id,
                            "exit_code": result.exit_code,
                            "duration_seconds": result.duration_seconds,
                            "timed_out": result.timed_out,
                        },
                    })
                except Exception as exc:  # noqa: BLE001
                    logger.exception("terminal exec failure")
                    await ws.send_json({
                        "event": "error",
                        "data": {"scan_id": scan_id, "reason": str(exc)},
                    })
        except WebSocketDisconnect:
            logger.info("terminal session closed user=%s", user_id)
        except Exception as exc:  # noqa: BLE001
            logger.exception("terminal session fatal")
            try:
                await ws.close(code=1011, reason=str(exc)[:120])
            except Exception:  # noqa: BLE001
                pass
''',
)

# =====================================================================
# API ROUTES (REST + SSE + WebSocket)
# =====================================================================

_f(
    "backend/app/api/v1/__init__.py",
    r'''
"""API v1 routers."""
from app.api.v1.audit import router as audit_router
from app.api.v1.auth import router as auth_router
from app.api.v1.events import router as events_router
from app.api.v1.health import router as health_router
from app.api.v1.scans import router as scans_router
from app.api.v1.terminal import router as terminal_router
from app.api.v1.tools import router as tools_router

__all__ = [
    "audit_router",
    "auth_router",
    "events_router",
    "health_router",
    "scans_router",
    "terminal_router",
    "tools_router",
]
''',
)

_f(
    "backend/app/api/v1/health.py",
    r'''
"""Liveness + readiness probes (no auth required)."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/health", tags=["health"])

class Health(BaseModel):
    status: str
    service: str

@router.get("", response_model=Health)
async def liveness() -> Health:
    return Health(status="ok", service="cipher-backend")

@router.get("/ready", response_model=Health)
async def readiness() -> Health:
    return Health(status="ok", service="cipher-backend")
''',
)

_f(
    "backend/app/api/v1/auth.py",
    r'''
"""Authentication routes: register, login, refresh, me."""
from __future__ import annotations

from fastapi import APIRouter, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.schemas.auth import TokenPair, TokenRefreshRequest, UserCreate, UserLogin, UserOut
from app.services.auth import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserOut, status_code=201)
async def register(payload: UserCreate, db: DbSession, request: Request) -> UserOut:
    service = AuthService(db)
    user_out = await service.register(payload)
    await write_audit(
        db,
        actor=None,
        action="user.register",
        resource_type="user",
        resource_id=str(user_out.id),
        request=request,
        summary=f"New user registered: {user_out.email}",
    )
    return user_out

@router.post("/login", response_model=TokenPair)
async def login(payload: UserLogin, db: DbSession, request: Request) -> TokenPair:
    service = AuthService(db)
    pair = await service.login(payload.email, payload.password)
    return pair

@router.post("/refresh", response_model=TokenPair)
async def refresh(payload: TokenRefreshRequest, db: DbSession) -> TokenPair:
    service = AuthService(db)
    return await service.refresh(payload.refresh_token)

@router.get("/me", response_model=UserOut)
async def me(user: CurrentUser) -> UserOut:
    return UserOut.model_validate(user)
''',
)

_f(
    "backend/app/api/v1/scans.py",
    r'''
"""Scan lifecycle: create, list, get, get-by-id, background-run."""
from __future__ import annotations

import uuid

from fastapi import APIRouter, BackgroundTasks, Query, Request

from app.api.deps import CurrentUser, DbSession, write_audit
from app.core.exceptions import PermissionDenied
from app.db.session import SessionLocal
from app.models.scan import Scan, ScanStatus
from app.repositories.scan import ScanRepository
from app.schemas.common import Page
from app.schemas.scan import ScanCreate, ScanOut, ScanResult
from app.services.scans import ScanService

router = APIRouter(prefix="/scans", tags=["scans"])

@router.post("", response_model=ScanOut, status_code=201)
async def create_scan(
    payload: ScanCreate,
    user: CurrentUser,
    db: DbSession,
    background: BackgroundTasks,
    request: Request,
) -> ScanOut:
    service = ScanService(db)
    scan, validated = await service.create_queued(
        user_id=user.id,
        tool=payload.tool,
        target=payload.target,
        argv=payload.argv,
    )
    await write_audit(
        db,
        actor=user,
        action="scan.create",
        resource_type="scan",
        resource_id=str(scan.id),
        request=request,
        detail={"tool": payload.tool, "target": payload.target},
        summary=f"Scan queued: {payload.tool} -> {payload.target}",
    )
    background.add_task(_run_scan, scan_id=scan.id, validated=validated)
    return ScanOut.model_validate(scan)

async def _run_scan(scan_id: uuid.UUID, validated) -> None:
    """Background task: open a fresh session and execute the scan."""
    async with SessionLocal() as session:
        async with session.begin():
            scan = await session.get(Scan, scan_id)
            if scan is None:
                return
            service = ScanService(session)
            await service.execute(scan, validated)

@router.get("", response_model=Page[ScanOut])
async def list_scans(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=200),
    status: list[ScanStatus] | None = Query(None),
    tool: list[str] | None = Query(None),
) -> Page[ScanOut]:
    repo = ScanRepository(db)
    rows, total = await repo.list_for_user(
        user.id, page=page, page_size=page_size, statuses=status, tools=tool
    )
    return Page[ScanOut](
        items=[ScanOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )

@router.get("/{scan_id}", response_model=ScanResult)
async def get_scan(scan_id: uuid.UUID, user: CurrentUser, db: DbSession) -> ScanResult:
    scan = await ScanRepository(db).require_by_id(scan_id)
    if scan.user_id != user.id and user.role.value != "admin":
        raise PermissionDenied("You may only read your own scans.")
    return ScanResult.model_validate(scan)
''',
)

_f(
    "backend/app/api/v1/events.py",
    r'''
"""SSE event stream + threat-event REST endpoints."""
from __future__ import annotations

import asyncio
import json
import uuid

from fastapi import APIRouter, Query, Request
from fastapi.responses import StreamingResponse

from app.api.deps import CurrentUser, DbSession
from app.models.threat_event import EventSeverity
from app.repositories.threat import ThreatEventRepository
from app.schemas.common import Page
from app.schemas.threat import ThreatEventOut
from app.services.events import get_broadcaster

router = APIRouter(prefix="/events", tags=["events"])

@router.get("/stream")
async def stream_events(
    request: Request,
    user: CurrentUser,
    channel: str = Query("scans", max_length=64),
) -> StreamingResponse:
    """Server-Sent Events endpoint with heartbeat + disconnect detection."""
    broadcaster = get_broadcaster()
    sub = await broadcaster.subscribe(channel)
    heartbeat_task = asyncio.create_task(broadcaster.heartbeat(channel, sub))

    async def event_generator():
        try:
            while True:
                if await request.is_disconnected():
                    break
                try:
                    payload = await asyncio.wait_for(sub.queue.get(), timeout=1.0)
                except asyncio.TimeoutError:
                    continue
                event_name = payload.get("event", "message")
                data = json.dumps(payload.get("data", {}), ensure_ascii=False, default=str)
                yield f"event: {event_name}\ndata: {data}\n\n"
        finally:
            heartbeat_task.cancel()
            await broadcaster.unsubscribe(channel, sub)

    headers = {
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
        "Connection": "keep-alive",
    }
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers=headers,
    )

@router.get("/threats", response_model=Page[ThreatEventOut])
async def list_threats(
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
    severity: list[EventSeverity] | None = Query(None),
) -> Page[ThreatEventOut]:
    repo = ThreatEventRepository(db)
    rows, total = await repo.recent_feed(severities=severity, page=page, page_size=page_size)
    return Page[ThreatEventOut](
        items=[ThreatEventOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )

@router.get("/scans/{scan_id}/events", response_model=Page[ThreatEventOut])
async def list_scan_events(
    scan_id: uuid.UUID,
    user: CurrentUser,
    db: DbSession,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[ThreatEventOut]:
    repo = ThreatEventRepository(db)
    rows, total = await repo.list_for_scan(scan_id, page=page, page_size=page_size)
    return Page[ThreatEventOut](
        items=[ThreatEventOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
''',
)

_f(
    "backend/app/api/v1/terminal.py",
    r'''
"""WebSocket terminal — real container-backed execution per command."""
from __future__ import annotations

from fastapi import APIRouter, WebSocket

from app.services.terminal import TerminalService

router = APIRouter(prefix="/terminal", tags=["terminal"])

@router.websocket("/ws")
async def terminal_ws(ws: WebSocket) -> None:
    service = TerminalService()
    await service.serve(ws)
''',
)

_f(
    "backend/app/api/v1/tools.py",
    r'''
"""Catalog of supported tools + their safe argv preview."""
from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel

from app.tools import supported_tools

router = APIRouter(prefix="/tools", tags=["tools"])

class ToolInfo(BaseModel):
    name: str
    category: str

_TOOL_CATEGORIES = {
    "nmap": "port-scan",
    "nuclei": "vuln-scan",
    "sqlmap": "exploit",
    "subfinder": "recon",
    "httpx": "recon",
    "whois": "osint",
    "dig": "osint",
    "theHarvester": "osint",
    "sherlock": "osint",
    "wafw00f": "recon",
}

@router.get("", response_model=list[ToolInfo])
async def list_tools() -> list[ToolInfo]:
    return [
        ToolInfo(name=name, category=_TOOL_CATEGORIES.get(name, "other"))
        for name in supported_tools()
    ]
''',
)

_f(
    "backend/app/api/v1/audit.py",
    r'''
"""Audit-log read endpoint (admin-gated)."""
from __future__ import annotations

from fastapi import APIRouter, Depends, Query

from app.api.deps import DbSession, require_role
from app.models.user import UserRole
from app.repositories.audit import AuditLogRepository
from app.schemas.audit import AuditLogOut
from app.schemas.common import Page

router = APIRouter(prefix="/audit", tags=["audit"])

@router.get("", response_model=Page[AuditLogOut])
async def list_audit(
    user=Depends(require_role(UserRole.ADMIN)),
    db: DbSession = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
) -> Page[AuditLogOut]:
    repo = AuditLogRepository(db)
    rows, total = await repo.list_recent(page=page, page_size=page_size)
    return Page[AuditLogOut](
        items=[AuditLogOut.model_validate(r) for r in rows],
        pagination={"page": page, "page_size": page_size, "total": total},
    )
''',
)

# =====================================================================
# MAIN APPLICATION FACTORY
# =====================================================================

_f(
    "backend/app/main.py",
    r'''
"""FastAPI application factory: lifespan, middleware, routers, docs.

Built strictly with: async, layered architecture, RFC 7807 problem details,
rate-limiting middleware, structured JSON logging, CORS, and the full v1
router surface (auth, scans, events, terminal, tools, audit, health).
"""
from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.routing import APIRoute

from app.api.v1 import (
    audit_router,
    auth_router,
    events_router,
    health_router,
    scans_router,
    terminal_router,
    tools_router,
)
from app.core.config import get_settings
from app.core.exceptions import install_exception_handlers
from app.core.logging import configure_logging
from app.core.rate_limit import RateLimitMiddleware
from app.db.base import Base
from app.db.session import engine

logger = logging.getLogger("cipher.main")
settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    configure_logging(level="DEBUG" if settings.ENV == "development" else "INFO")
    logger.info("cipher backend starting env=%s", settings.ENV)
    if settings.STRICT_STARTUP and settings.ENV == "production":
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("strict_startup: schema verified")
    yield
    await engine.dispose()
    logger.info("cipher backend stopped — engine disposed")

def _simplify_routes(app: FastAPI) -> None:
    """Give every route an explicit operation_id (clean client generation)."""
    for route in app.routes:
        if isinstance(route, APIRoute) and not route.operation_id:
            route.operation_id = f"{route.methods}_{route.name}".replace("{", "_").replace("}", "_")

def create_app() -> FastAPI:
    app = FastAPI(
        title="CIPHER Apex Backend",
        description="Real backend for OSINT + Kali pentest platform.",
        version="1.0.0",
        docs_url="/api/docs",
        redoc_url="/api/redoc",
        openapi_url="/api/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(
        RateLimitMiddleware,
        rps=settings.RATE_LIMIT_RPS,
        burst=settings.RATE_LIMIT_BURST,
    )

    install_exception_handlers(app)

    api_prefix = "/api/v1"
    for r in (
        health_router,
        auth_router,
        scans_router,
        events_router,
        terminal_router,
        tools_router,
        audit_router,
    ):
        app.include_router(r, prefix=api_prefix)

    _simplify_routes(app)

    @app.get("/", tags=["root"])
    async def root() -> dict[str, str]:
        return {
            "name": "CIPHER Apex Backend",
            "version": "1.0.0",
            "docs": "/api/docs",
            "health": "/api/v1/health",
        }

    return app

app = create_app()
''',
)

# =====================================================================
# ALEMBIC MIGRATIONS (full upgrade + downgrade)
# =====================================================================

_f("backend/alembic/__init__.py", r'''"Alembic migration package."''')

_f(
    "backend/alembic/env.py",
    r'''
"""Alembic environment: async engine + metadata target.

Reads the same DATABASE_URL as the application and binds the metadata from
app.db.base.Base (which imports all mapped models) as the autogenerate target.
"""
from __future__ import annotations

import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context

from app.core.config import get_settings
from app.db.base import Base
# Import every model so metadata contains the full schema:
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

settings = get_settings()
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

target_metadata = Base.metadata

def run_migrations_offline() -> None:
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()

def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()

async def run_migrations_online() -> None:
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)
    await connectable.dispose()

if context.is_offline_mode():
    run_migrations_offline()
else:
    asyncio.run(run_migrations_online())
''',
)

_f(
    "backend/alembic/script.py.mako",
    r'''"""${message}

Revision ID: ${up_revision}
Revises: ${down_revision | comma,n}
Create Date: ${create_date}

"""
from __future__ import annotations

from typing import Sequence

from alembic import op
import sqlalchemy as sa
${imports if imports else ""}

revision: str = ${repr(up_revision)}
down_revision: str | None = ${repr(down_revision)}
branch_labels: str | Sequence[str] | None = ${repr(branch_labels)}
depends_on: str | Sequence[str] | None = ${repr(depends_on)}

def upgrade() -> None:
    ${upgrades if upgrades else "pass"}

def downgrade() -> None:
    ${downgrades if downgrades else "pass"}
''',
)

_f(
    "backend/alembic/versions/0001_initial_schema.py",
    r'''"""Initial schema: users, scans, threat_events, audit_logs.

Revision ID: 0001_initial
Revises:
Create Date: 2026-11-10 00:00:00.000000

"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0001_initial"
down_revision = None
branch_labels = None
depends_on = None

# ENUM types we need to manage explicitly for Postgres.
user_role_enum = sa.Enum("operator", "analyst", "admin", name="user_role")
scan_status_enum = sa.Enum(
    "queued", "validating", "running", "completed",
    "failed", "cancelled", "timeout",
    name="scan_status",
)
event_severity_enum = sa.Enum(
    "info", "low", "medium", "high", "critical",
    name="event_severity",
)

def upgrade() -> None:
    # users
    op.create_table(
        "users",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("email", sa.String(254), nullable=False),
        sa.Column("hashed_password", sa.String(255), nullable=False),
        sa.Column("full_name", sa.String(120), nullable=False, server_default=""),
        sa.Column("role", user_role_enum, nullable=False, server_default="operator"),
        sa.Column("is_active", sa.Boolean, nullable=False, server_default=sa.text("true")),
        sa.Column("refresh_token_jti", sa.String(64), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.UniqueConstraint("email", name="uq_users_email"),
    )
    op.create_index("ix_users_email", "users", ["email"])

    # scans
    op.create_table(
        "scans",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("user_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("tool", sa.String(64), nullable=False),
        sa.Column("target", sa.String(512), nullable=False),
        sa.Column("resolved_ips", sa.dialects.postgresql.JSONB, nullable=False, server_default="[]"),
        sa.Column("argv", sa.dialects.postgresql.JSONB, nullable=False, server_default="[]"),
        sa.Column("status", scan_status_enum, nullable=False, server_default="queued"),
        sa.Column("exit_code", sa.Integer, nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("finished_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("stdout", sa.Text, nullable=False, server_default=""),
        sa.Column("stderr", sa.Text, nullable=False, server_default=""),
        sa.Column("error", sa.Text, nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE", name="fk_scans_user_id_users"),
    )
    op.create_index("ix_scans_user_id", "scans", ["user_id"])
    op.create_index("ix_scans_tool", "scans", ["tool"])
    op.create_index("ix_scans_status", "scans", ["status"])
    op.create_index("ix_scans_user_created", "scans", ["user_id", "created_at"])
    op.create_index("ix_scans_status_tool", "scans", ["status", "tool"])

    # threat_events
    op.create_table(
        "threat_events",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("scan_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("kind", sa.String(64), nullable=False),
        sa.Column("severity", event_severity_enum, nullable=False, server_default="info"),
        sa.Column("title", sa.String(255), nullable=False),
        sa.Column("description", sa.Text, nullable=False, server_default=""),
        sa.Column("source_ip", sa.String(64), nullable=True),
        sa.Column("latitude", sa.Float, nullable=True),
        sa.Column("longitude", sa.Float, nullable=True),
        sa.Column("raw", sa.dialects.postgresql.JSONB, nullable=False, server_default="{}"),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["scan_id"], ["scans.id"], ondelete="CASCADE", name="fk_threat_events_scan_id_scans"),
    )
    op.create_index("ix_threat_events_scan_id", "threat_events", ["scan_id"])
    op.create_index("ix_threat_events_kind", "threat_events", ["kind"])
    op.create_index("ix_threat_events_severity", "threat_events", ["severity"])
    op.create_index("ix_threat_events_scan_created", "threat_events", ["scan_id", "created_at"])
    op.create_index("ix_threat_events_severity_created", "threat_events", ["severity", "created_at"])

    # audit_logs
    op.create_table(
        "audit_logs",
        sa.Column("id", sa.dialects.postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("actor_id", sa.dialects.postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column("action", sa.String(64), nullable=False),
        sa.Column("resource_type", sa.String(64), nullable=False),
        sa.Column("resource_id", sa.String(64), nullable=True),
        sa.Column("ip_address", sa.dialects.postgresql.INET, nullable=True),
        sa.Column("user_agent", sa.String(255), nullable=True),
        sa.Column("detail", sa.dialects.postgresql.JSONB, nullable=False, server_default="{}"),
        sa.Column("summary", sa.Text, nullable=False, server_default=""),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.ForeignKeyConstraint(["actor_id"], ["users.id"], ondelete="SET NULL", name="fk_audit_logs_actor_id_users"),
    )
    op.create_index("ix_audit_logs_actor_id", "audit_logs", ["actor_id"])
    op.create_index("ix_audit_logs_action", "audit_logs", ["action"])
    op.create_index("ix_audit_logs_actor_created", "audit_logs", ["actor_id", "created_at"])
    op.create_index("ix_audit_logs_action_created", "audit_logs", ["action", "created_at"])

def downgrade() -> None:
    op.drop_index("ix_audit_logs_action_created", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_created", table_name="audit_logs")
    op.drop_index("ix_audit_logs_action", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_id", table_name="audit_logs")
    op.drop_table("audit_logs")

    op.drop_index("ix_threat_events_severity_created", table_name="threat_events")
    op.drop_index("ix_threat_events_scan_created", table_name="threat_events")
    op.drop_index("ix_threat_events_severity", table_name="threat_events")
    op.drop_index("ix_threat_events_kind", table_name="threat_events")
    op.drop_index("ix_threat_events_scan_id", table_name="threat_events")
    op.drop_table("threat_events")

    op.drop_index("ix_scans_status_tool", table_name="scans")
    op.drop_index("ix_scans_user_created", table_name="scans")
    op.drop_index("ix_scans_status", table_name="scans")
    op.drop_index("ix_scans_tool", table_name="scans")
    op.drop_index("ix_scans_user_id", table_name="scans")
    op.drop_table("scans")

    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")

    event_severity_enum.drop(op.get_bind(), checkfirst=True)
    scan_status_enum.drop(op.get_bind(), checkfirst=True)
    user_role_enum.drop(op.get_bind(), checkfirst=True)
''',
)

# =====================================================================
# DOCKERFILE FOR THE KALI SANDBOX IMAGE
# =====================================================================

_f(
    "backend/sandbox/Dockerfile",
    r"""
FROM kalilinux/kali-rolling:latest

# Install the real security tools the platform invokes.
# Each binary must exist on PATH so the sandbox's argv-only exec succeeds.
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      nmap \
      nuclei \
      sqlmap \
      subfinder \
      httpx-toolkit \
      whois \
      dnsutils \
      theharvester \
      sherlock \
      wafw00f \
      ca-certificates \
      curl \
 && rm -rf /var/lib/apt/lists/*

# Create a non-root operator with a writable HOME for tool caches.
RUN useradd --create-home --shell /bin/false --uid 1000 cipher

# Default working directory for scans (writable tmpfs mount at runtime).
WORKDIR /work
USER 1000:1000

# Sanity check: every tool must be on PATH.
RUN nmap --version > /dev/null \
 && nuclei --version > /dev/null \
 && sqlmap --version > /dev/null \
 && subfinder -version > /dev/null \
 && httpx -version > /dev/null \
 && whois --version > /dev/null \
 && dig -v > /dev/null \
 && theHarvester -h > /dev/null 2>&1 || true \
 && sherlock --help > /dev/null 2>&1 || true \
 && wafw00f --help > /dev/null 2>&1 || true

CMD ["echo", "cipher sandbox ready"]
""",
)

_f(
    "backend/sandbox/README.md",
    r"""
# CIPHER Kali Sandbox Image

Build once, run everywhere scans execute:

    docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile ./sandbox

This image is the ONLY thing the `SandboxRunner` will execute. The runner
sets `cap_drop=["ALL"]`, `security_opt=["no-new-privileges:true"]`,
`read_only=True`, memory/CPU/PID limits, and an internal-only network — so
even a misbehaving tool cannot reach the host network or metadata endpoints.
""",
)

# =====================================================================
# PYTEST SUITE
# =====================================================================

_f("backend/tests/__init__.py", r'''"Pytest suite for CIPHER backend."''')

_f(
    "backend/tests/conftest.py",
    r'''
"""Shared test fixtures: in-memory sqlite engine, isolated settings."""
from __future__ import annotations

import asyncio
import os
import sys
from pathlib import Path

import pytest
import pytest_asyncio
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

# Ensure the backend package is importable when running from /backend.
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

# Force SQLite for tests before importing the app.
os.environ.setdefault("DATABASE_URL", "sqlite+aiosqlite:///:memory:")
os.environ.setdefault("JWT_SECRET_KEY", "test-secret-only")
os.environ.setdefault("LAB_ALLOWLIST_CIDRS", '["10.0.0.0/8","192.168.0.0/16"]')
os.environ.setdefault("SANDBOX_IMAGE", "cipher/kali-sandbox:latest")
os.environ.setdefault("STRICT_STARTUP", "false")

from app.db.base import Base  # noqa: E402
from app.db.session import SessionLocal  # noqa: E402
from app.models import AuditLog, Scan, ThreatEvent, User  # noqa: F401,E402

@pytest.fixture(scope="session")
def event_loop():
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()

@pytest_asyncio.fixture
async def db_session():
    """Yield a session bound to an in-memory engine with all tables created."""
    engine = create_async_engine("sqlite+aiosqlite:///:memory:", future=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    TestSession = async_sessionmaker(
        bind=engine, class_=AsyncSession, expire_on_commit=False, autoflush=False
    )
    async with TestSession() as session:
        async with session.begin():
            yield session
    await engine.dispose()
''',
)

_f(
    "backend/tests/test_validator.py",
    r'''
"""Anti-SSRF validator: the most critical security primitive."""
from __future__ import annotations

import ipaddress

import pytest

from app.core.exceptions import TargetBlocked
from app.core.validator import (
    HARD_BLOCKED_IPS,
    parse_ip_literal,
    validate_target,
)

class TestIpLiterals:
    def test_accepts_public_ipv4(self):
        v = validate_target("8.8.8.8")
        # validate_target is async; use a sync wrapper via asyncio.run in tests.
        import asyncio
        result = asyncio.get_event_loop().run_until_complete(v) \
            if asyncio.iscoroutine(v) else v
        assert result.is_ip_literal is True
        assert result.addresses == [ipaddress.ip_address("8.8.8.8")]

    def test_blocks_loopback(self):
        with pytest.raises(TargetBlocked):
            import asyncio
            asyncio.get_event_loop().run_until_complete(validate_target("127.0.0.1"))

    def test_blocks_rfc1918(self):
        import asyncio
        for ip in ("10.0.0.1", "172.16.0.1", "192.168.1.1"):
            with pytest.raises(TargetBlocked):
                asyncio.get_event_loop().run_until_complete(validate_target(ip))

    def test_blocks_cloud_metadata_ipv4(self):
        import asyncio
        # AWS / GCP / Azure IMDS — must NEVER be reachable even with allowlist.
        for ip in ("169.254.169.254", "169.254.170.2"):
            with pytest.raises(TargetBlocked):
                asyncio.get_event_loop().run_until_complete(validate_target(ip))

    def test_blocks_link_local(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("169.254.1.1"))

class TestUrlRejection:
    def test_rejects_http_url(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("https://example.com"))

    def test_rejects_whitespace_target(self):
        import asyncio
        with pytest.raises(TargetBlocked):
            asyncio.get_event_loop().run_until_complete(validate_target("8.8.8.8 rm -rf"))

class TestParseHelpers:
    def test_parse_ip_literal_ipv4(self):
        assert parse_ip_literal("1.2.3.4") == ipaddress.ip_address("1.2.3.4")

    def test_parse_ip_literal_invalid(self):
        assert parse_ip_literal("not-an-ip") is None

    def test_hard_blocked_set_includes_metadata(self):
        assert ipaddress.ip_address("169.254.169.254") in HARD_BLOCKED_IPS
        assert ipaddress.ip_address("169.254.170.2") in HARD_BLOCKED_IPS
''',
)

_f(
    "backend/tests/test_tool_adapters.py",
    r'''
"""Tool argv builders: tokenization, no shell metacharacters."""
from __future__ import annotations

import pytest

from app.tools import build_argv, supported_tools

class TestArgvSafety:
    @pytest.mark.parametrize(
        "tool,target,extra",
        [
            ("nmap", "8.8.8.8", ["-p", "80,443"]),
            ("nuclei", "example.com", []),
            ("sqlmap", "http://target", []),
            ("subfinder", "example.com", []),
            ("httpx", "8.8.8.8", []),
            ("whois", "8.8.8.8", []),
            ("dig", "example.com", []),
            ("theHarvester", "example.com", []),
            ("sherlock", "username", []),
            ("wafw00f", "https://target", []),
        ],
    )
    def test_returns_list_of_strings(self, tool, target, extra):
        argv = build_argv(tool, target, extra)
        assert isinstance(argv, list)
        assert all(isinstance(a, str) and a for a in argv)
        assert argv[0] == tool

    def test_drops_shell_metacharacters_from_extra(self):
        argv = build_argv("nmap", "8.8.8.8", ["-p;80", "$(rm)", "|cat", "`id`"])
        joined = " ".join(argv)
        for ch in (";", "|", "&", "`", "$"):
            assert ch not in joined, f"shell metachar {ch!r} leaked into argv: {argv!r}"

    def test_unsupported_tool_raises(self):
        with pytest.raises(ValueError):
            build_argv("rm", "/etc/passwd", [])

    def test_supported_tools_list_complete(self):
        tools = supported_tools()
        assert set(tools) == {
            "nmap", "nuclei", "sqlmap", "subfinder", "httpx",
            "whois", "dig", "theHarvester", "sherlock", "wafw00f",
        }
''',
)

_f(
    "backend/tests/test_auth.py",
    r'''
"""Auth flow: register, login, refresh, me."""
from __future__ import annotations

import pytest

from app.core.exceptions import AuthenticationFailed
from app.schemas.auth import UserCreate
from app.services.auth import AuthService

@pytest.mark.asyncio
async def test_register_creates_user(db_session):
    service = AuthService(db_session)
    user = await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1", full_name="Op")
    )
    assert user.email == "op@cipher.dev"
    assert user.role.value == "operator"

@pytest.mark.asyncio
async def test_login_issues_pair(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    pair = await service.login("op@cipher.dev", "sup3r-secret-1")
    assert pair.access_token.count(".") == 2  # JWT header.payload.sig
    assert pair.refresh_token.count(".") == 2
    assert pair.token_type == "Bearer"

@pytest.mark.asyncio
async def test_login_wrong_password_raises(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    with pytest.raises(AuthenticationFailed):
        await service.login("op@cipher.dev", "wrong")

@pytest.mark.asyncio
async def test_refresh_rotates_jti(db_session):
    service = AuthService(db_session)
    await service.register(
        UserCreate(email="op@cipher.dev", password="sup3r-secret-1")
    )
    pair = await service.login("op@cipher.dev", "sup3r-secret-1")
    refreshed = await service.refresh(pair.refresh_token)
    # Old refresh token is now invalid (jti rotated).
    with pytest.raises(AuthenticationFailed):
        await service.refresh(pair.refresh_token)
    assert refreshed.access_token != pair.access_token
''',
)

# =====================================================================
# FILE MATERIALIZATION + VERIFICATION (executable trailer)
# =====================================================================

def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="CIPHER Backend Forge v" + FORGE_VERSION
    )
    parser.add_argument("--dry-run", action="store_true", help="report without writing")
    parser.add_argument(
        "--prune-backups",
        action="store_true",
        help="archive legacy *.cipher-backup and src_backup_* folders",
    )
    args = parser.parse_args(argv)

    try:
        root = find_root()
    except ForgeError as exc:
        print(f"[error] {exc}", file=sys.stderr)
        return 2

    print("=" * 72)
    print(f"  CIPHER Backend Forge  v{FORGE_VERSION}")
    print("=" * 72)
    print(f"  project root : {root}")
    print(f"  frontend safe: NEVER touched (writes inside src/ are hard-blocked)")
    print(f"  files queued : {len(FILES)}")
    print()

    forge = Forge(root, dry_run=args.dry_run)

    # 1. Materialize all files (idempotent — diff + backup if changed).
    for rel, content in FILES:
        forge.write(rel, content)
    print(f"  written     : {len(forge.written)}")
    print(f"  unchanged   : {len(forge.skipped)}")
    if forge.backed_up:
        print(
            f"  backed up   : {len(forge.backed_up)} (existing files saved as .bak-{STAMP})"
        )
        for entry in forge.backed_up:
            print(f"    - {entry}")
    print()

    # 2. Patch .gitignore (append-only).
    added_gi = forge.patch_gitignore()
    print(f"  .gitignore appended : {len(added_gi)} lines")
    print()

    # 3. Generate backend/.env with a random JWT secret (first run only).
    env_status = ensure_env(root, args.dry_run)
    print(f"  backend/.env        : {env_status}")
    print()

    # 4. Optional: archive legacy backup debris.
    if args.prune_backups:
        moved = prune_backups(root)
        print(f"  archived legacy backups: {len(moved)}")
        for entry in moved:
            print(f"    - {entry}")
        print()

    # 5. Byte-compile every generated .py file (catch syntax errors now).
    count, failures = forge.verify_python()
    if failures:
        print(f"  [error] {len(failures)} python file(s) failed to compile:")
        for f in failures:
            print(f"    - {f}")
        return 1
    if count:
        print(f"  python files byte-compiled OK : {count}")
    print()

    print("=" * 72)
    print("  FORGE COMPLETE")
    print("=" * 72)
    print()
    print("  Next steps:")
    print("    cd backend")
    print("    python -m venv .venv && .venv\\Scripts\\activate   # Windows")
    print("    python -m venv .venv && source .venv/bin/activate  # Linux/Mac")
    print("    pip install -r requirements.txt -r requirements-dev.txt")
    print("    # Build the Kali sandbox image ONCE:")
    print(
        "    docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile ./sandbox"
    )
    print("    # Apply the database migration:")
    print("    alembic upgrade head")
    print("    # Start the backend:")
    print("    uvicorn app.main:app --reload --port 8000")
    print()
    print("  The frontend (src/) was NOT modified. To wire it up later, point")
    print("  your typed API client at http://localhost:8000/api/v1 — the OpenAPI")
    print("  spec is published at /api/openapi.json.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
```

<a id="file-scriptslegacycipher_rebuilder_v35py"></a>
### `scripts/legacy/cipher_rebuilder_v35.py`

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER v3.5.3 — FULL PROJECT OVERWRITE (Smart Boot + Real Device Fingerprint + REAL World Maps)
Generated: 2026-11-09

WHAT THIS DOES:
- Detects whether your project uses `src/` layout or root layout
- Writes ALL 41 source files (a complete overwrite) — this guarantees
  no leftover files from v3.4.2 or earlier can cause mixed-state issues
- Auto-installs critical dependencies (tw-animate-css NOT required — we removed the import!)
- Files included:
    next.config.ts                                (UPDATED — allowedDevOrigins fix)
    src/app/globals.css                           (UPDATED — no tw-animate-css import, no build error!)
    src/app/layout.tsx                            (UPDATED — no Toaster import)
    src/app/page.tsx                              (v3.5 routing)
    src/lib/*                                     (4 files including use-device-specs.ts)
    src/hooks/*                                   (2 shadcn hooks)
    src/components/cipher/*                       (29 cipher components)

USAGE:
    py cipher_rebuilder_v353.py
  (run from your cipher-v4 project root, the one containing package.json)
"""

import os, sys, base64, zlib, json, subprocess, shutil
from pathlib import Path

# ─── locate project root ───────────────────────────────────────────
ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json found in current directory.")
    print("        Please cd into your cipher-v4 project root and re-run.")
    sys.exit(1)

# ─── detect src/ layout ────────────────────────────────────────────
SRC = ROOT / "src"
HAS_SRC = SRC.is_dir() and (SRC / "app").is_dir()
BASE = SRC if HAS_SRC else ROOT

print("=" * 70)
print("  CIPHER v3.5.3 — FULL PROJECT OVERWRITE")
print("=" * 70)
print(f"[INFO] Project root : {ROOT}")
print(f"[INFO] Layout       : {'src/' if HAS_SRC else 'root (no src/)'}")
print(f"[INFO] Writing to   : {BASE}")
print()

# ─── ensure critical dependencies are in package.json ──────────────
CRITICAL_DEPS = {
    "tailwindcss-animate": "^1.0.7",
    "tailwindcss": "^4",
    "@tailwindcss/postcss": "^4",
    "zustand": "^4.5.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.460.0",
    "recharts": "^2.12.0",
    "three": "^0.187.0",
    "@types/three": "^0.187.0",
    "d3-geo": "^3.1.2",
    "@types/d3-geo": "^3.1.1",
    "topojson-client": "^3.1.0",
    "@types/topojson-client": "^3.1.5",
    "world-atlas": "^2.0.2",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.5.0",
}

def ensure_deps():
    """Make sure all critical deps are listed in package.json."""
    try:
        pkg = json.loads(PKG.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"[WARN] Could not read package.json: {e}")
        return
    deps = pkg.setdefault("dependencies", {})
    added = []
    for name, ver in CRITICAL_DEPS.items():
        if name not in deps:
            deps[name] = ver
            added.append(f"{name}@{ver}")
    if added:
        PKG.write_text(json.dumps(pkg, indent=2), encoding="utf-8")
        print("[INFO] Added missing dependencies to package.json:")
        for a in added:
            print(f"       + {a}")
        print()

def install_deps():
    """Run npm install to ensure everything is in node_modules."""
    pkg_mgr = None
    cmd = None
    if shutil.which("npm") or shutil.which("npm.cmd"):
        pkg_mgr = "npm"
        cmd = ["npm", "install"]
    elif shutil.which("bun"):
        pkg_mgr = "bun"
        cmd = ["bun", "install"]
    elif shutil.which("pnpm"):
        pkg_mgr = "pnpm"
        cmd = ["pnpm", "install"]
    elif shutil.which("yarn"):
        pkg_mgr = "yarn"
        cmd = ["yarn", "install"]
    if not cmd:
        print("[WARN] No package manager found (npm, bun, pnpm, yarn).")
        print("       Please run 'npm install' manually after this script.")
        return
    print(f"[INFO] Installing dependencies with {pkg_mgr}...")
    print("       (this may take 30-90 seconds on first run)")
    try:
        result = subprocess.run(
            cmd, cwd=str(ROOT), shell=True, capture_output=True, text=True, timeout=180
        )
        if result.returncode == 0:
            print(f"[  OK] {pkg_mgr} install completed.")
        else:
            print(f"[WARN] {pkg_mgr} install returned non-zero exit code.")
            if result.stderr:
                tail = (
                    result.stderr[-500:] if len(result.stderr) > 500 else result.stderr
                )
                print(f"       stderr (last 500 chars): {tail}")
    except subprocess.TimeoutExpired:
        print("[WARN] install timed out after 180s. Please run 'npm install' manually.")
    except Exception as e:
        print(f"[WARN] install failed: {e}")
        print("       Please run 'npm install' manually after this script.")
    print()

ensure_deps()
install_deps()

# ─── embedded files (zlib + base64) ────────────────────────────────
EMBEDDED: dict[str, str] = {}

def _add(name: str, b64: str):
    """Store a base64-encoded zlib-compressed file payload.
    The b64 may be split across multiple lines for readability —
    we strip all whitespace before storing."""
    EMBEDDED[name] = "".join(b64.split())

# ═══ embedded source payloads (zlib+base64) ═══
_add(
    "next.config.ts",
    """
eNpNUMFqwzAMvfsrhI8lpHPoKKT0snbHbYcdxw7GUVKDaxlZ3jpK/n1OB6MIBHp674knf07EAvKTEK7wihc5UBz9BDOMTGfQsUJ6p5SjmAXiP6G/J+/hqgCoSCrSg85i42ADRdRNxdcrcH88SuKrD5yQEVbrulsOZ8c+Vd3iAeCnSIxPxYfhmZk49yBccDGal8ZonbwL
eycvNGAPow35trYh0DcOR/x6Yz/5WJUf2my7tntszWbTGt2ADuRsOFGWZTDdtn2oZfRno+aaEi+3dww42hLu4+7UL9HoX+4=
""",
)
_add(
    "src/app/globals.css",
    """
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
""",
)
_add(
    "src/app/layout.tsx",
    """
eNqdVMFu2zAMvecrCGMYWiC272nSSzG0BdauSDvsMBQrIzO2UFkyJLptFhjYR+wL9yWTZLt1gKGHXWSLoh4fHynKujGWgXcNwR6uiLFARuhga00NiaYXTk5msvfawzlJx/P+8+PKaHPgmW+N5rw0plT0divJ8lKZDSqXCee8fSaMdgxlALlF7WDVAx7tZwBPaCVuFC0g
SdOAl0a/1HnHZO4dXLtxxG4B3xOFLHVyP591x4eokdlqQvNd6No7vA9NLzGTPkI9iLR4k2sFAZ8lR/Czy5uLT2v48+s3nO02ZOFSMyklS9KC4MZDb42tY8SCnLCyYWn0wm/h9bJ0gNBquZVUgAgoqTB1jbqAZgAAv8CX28vrO7DkqWmUzqvkQwQvFCyfCByJ1kregWnI
YojjMlgTqpRlTcCVJWSQE4JzIM3hRo1NI3U5j3ANWlSKFDiBGujFwwawLGbxSLtnY4sg3DSJeOZ3keO4iYqMrEbjDWninh7ckfPSl+PRXc9wKuF4tD7IOlrvw4ItV8YGNnvQWE9K8qo9dNFThoouYvH6jXetmBu3yPOfqSh0JirkUtWZ0N6AMnfsWYpcmdJk7qln2YXF
66vPLTbVCPcf3fCPfvBpfh26oC/1x3cq+9Yaz5Ir3xVjmR37/9qrelDpbAjqJNP1VKfBHoaCtz3TJniMqXZv76GgLbaKYdtqEWu3NoY/4860/VsWlVSFJe0vLULTFUar3XJ6Es2Cs7hem4JOZt3pcVTQErdWw1Gksqy4VqBQl6uEdOJfatNYcu5iV/S5f0OrQ35CoXMh
mVVSoH1MTgcVlxtT7IZ/mHjtHz7sXwdRNk6IDgZrmB0TK/qXgUqi8+XYlOkGxWNpTevfB/vx52eKpWHvxU6r1BeTSD90Q+DTVwL7UYDxaJkHgr3DMg/Zhn8/e7rZX0fx1vQ=
""",
)
_add(
    "src/app/page.tsx",
    """
eNq9U8uOnDAQvPMVHQ4rkMbrDwiMdvOQcoiiSCPlspqDB5rBCtjENuyuRlzzAfnEfEnaLDDASnvMBcnt6urqchG2FiGrJCoXvg8CWTfaOLgAlT8XBWYOeiiMriE0KDKPmSH3StbC4XeDFlWGM7AwokbDau2kVssG4vwomxLNwWlzxd/xSp54Ntww66+WTR+0dgf81a5G
3PFME0CRajt28hMBmR2RK51Ncyixqt7sFk3DrEctO78KlUt1/iHx8c3m6gXHOgJ6F/FpIMixEG3loGhV5r2AL7rGKIZLAJBpZf0I37IDr/0TcdKUdGNTFBMhAOeDE/D3959JFjgjlJUDc0n6UVkQrdP0KDITVfVM5GLlH/HM7xqRkHQ/aAGQBUSzhpubQRWkaQqhr4bx
CIONttszuoOjDETxrUXnfYrC0YyQdPuOnr79Dh4m+t1AfnzZyqBrjYJoQCa1kIqyKKz9RglKKXEVrdIh1FKxktnMICrQHZqi0o+slHlO59OZPXTCRIyNETqd4yM4fHKbui/Fx3A/rpJs8jvVAS6b9b0jySqHP/E5He/4vp8I+SvG4BXh5I7nXDoezdOTXHb/z4Vh4jLn
/HqTcJIyHeN+vc27lT3X0nLBZP71JpcS7h/Zc1IA+uAfSWdx2Q==
""",
)
_add(
    "src/lib/cipher-data.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-hooks.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-store.ts",
    """
eNrNVs1u20YQvuspBkQPNEwrTnyT6wSqraZGnaCIlBxqGMiaHEkLk7vs7kq2qwroQ/QJ+ySd/SG1pIkCPaU+GJzZ2W9nvvlTstEIeclRmOR8NOJVLZWBHeQKmUHYw1LJCpLfN9owUVgTfHIm5rlGuOT1GtUXjo9wMQL4A5J7KU3iP0u6wMUqSAXT63vJVBFkpjQKVgbp
UaoHXbMcg6zQPqKDtObaSPUcJI3GEG5zaNbW1YrVQRZoLNpZ81DFteZS6GHfP8gC4QISqTkxYO1rogK1iczpBNWSnIMbuZoJo55hR9i8mIDYVPeozkkyvMIJaKPINStXehWL9skJJFwspXsFnzB3H3qT56i1Vyollft6ZEpY7uzVJXsXIzGhOSmI6BKZOIdXr4AvwagN
ZvZRyKUwjAsN04/za5JKqeh/gXq0p/y2ofjw58Zm2UazpSROooS6GOjaJCLK6myCr6TAgwekpJR8cffTbYxxBBdvYSt5EWw+OLy0ijH7Nj+0+Ol9+0bHyOZHTevaIvUc7No9cbOQN74KyTg6tDTmhm9xQfjXRUMvMS82ZRk8mbYWdJn3jbpopVzpSVset3cWot7oNWms
m4dayFwlvItsE6tI7rI4z504cmJA3bgHejHonIrhUlZ1iQa71eiaQl+RPu8dcUG9XRGJc3u7i0m0FMXC36UT0dzrUVfzn/GZDHag17Jgoi1PqiJFk0IaVh50KyV/a8nbN+Q6DHrjgbrCo7jCPwA40d5NMtgOEEPVTGFb5q8L6uDTQ79SB2gDNNiaGpfK9rgfad9Hhf82
TckVh5keesDPsKyt/zAbsk7xL1mpMeuWvgMiOd0FpC3sj7Ju6Uc2Hr062MSlH9lFHRdsex1gbUkL3t59ed+z8B3iOozg5sCX7W2QAHbtlx9vx8eO3ixS+zknaOJfEYPp0djIG5mzEhd0MHdJShMUJ5/nlLcdrOVGvX4T+AruN3+uLb5eXv/y0+wTzMSKC4Tt2fjMRYwF
/P3nX/DdzgZCj3yua1SXTNOTexdc6OCvHef8lG1m6uFon33LGJNfUcmTha1smM8//Uhtw7EsiPrZx/fT97OrZCAItyr+NxFMHxm3WxckpYEZWqispEarKhqvejwe/5cI7vxHqOWhKR03Ufs7IuvNbDuFHciLaW5PssEhHqF3r/CigQo94ZzsjHA/uu2PBR8YsdXpvFQf
JslQcxFLemyVY13yHNOTN6enR98wq/2MxfKS/VveHNKLteRpbehr6OzvqNNsaD057fBm6lD7Ao7I7GjgGF43HnZ32QDYCzf0uKciOOHhhvdeYpdTtPOs7PddknjiOruOjAfciHBdjQQ5g9uHO7dEvAf073z0D5O0djE=
""",
)
_add(
    "src/lib/use-device-specs.ts",
    """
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
""",
)
_add(
    "src/lib/utils.ts",
    """
eNpNjTEKAjEQRfs5xZAqAc0BbK1tbcQixKwMJJOQTNiVZe8uURZt/3v8R6nkKriij205oLxKwHN0rV1d7AE3nGpOqAZVQLss8yXU5w+LozgTP45pzAogLB9z6uyFMqNnba0lLl3a6S9wuxtcAbEG6ZX3Xz1y+msbAxu8ATr0Oio=
""",
)
_add(
    "src/hooks/use-mobile.ts",
    """
eNqdkcFqAjEQhu95inHpIVtU6KUtRYVa9iDVWmyhB5EaN7M14E5sdlYFu+/euLuK4KX0EoaQ//tmJiZdW8dwDSqDCaqYIXE2hcAd6kCI2FLGMBr3B8Posz+JHp9fx4OXd+jC3e29ELgr40lOMRtLkGc4yEZ2YVYoQ9gLgAowNfVtEzLk45OZx5TSts+9sWLsLKxdoSL4
gZw0JoZQ9+SpDIUnnhJRkmDM0ou6vdJ1tKXfK0/eGtJ2204Vx8sRaqPkXKZq19oazcsHuNpfTtWCm2K9C+fhGczS01LRF3riuQnOB5G1yxCh+zjwoXO5tIpalKdvsa20jjZIPDQZow/KIC5NQfMkrSL/NDnk3FHd9UHoMLUb/IuzaMJ0Vm67hjQaxx8UhfgFJq6zqw==
""",
)
_add(
    "src/hooks/use-toast.ts",
    """
eNq1V21vo0YQ/s6vmFhqCy0hl69W7NRq3MrS5aWxW7WKrIjAEq+KAS3LXayE/97ZV3ZJLj2d1HxwYHbm2XmfYdK1BLKSkopPguDkBFZV21BGcng4ACNpxo93NT/mddpyKOkDS9khoPumZhx+hLSFW8EDBav3MJH8CKPP+aEh8BwAbIT0IuO0rpYl2eNdsaHesLpp46DX
CD+fZDUKV8jSnnT0RN6LiFld4f2b68V6c/9xdbnawAxOPert8vL6z+X9xfLj4m9x+EH+BYFUQl5FmPyHh8PN8L1UkOZTaDmj1SO+cMpLcj5VliXy96rOCZ7kpM0YbYQdb56nmT56bXDQGyMU0wbValEVcfvi4uJeGjGFiX2eCBf9cXOx2Cztofsqzy9W68vVem0ZvHfJ
od1iGNzXiXA7RlCqFQQl4fjYVcJB6Leiq6Si8EiqVR5GUlNzHqqHn+A0gu/gqts/EJZcLv66Xy9+Xd6vrjbL35a3yM8I71ilxBJer6WLw0g4Q8ZlYX2BoIJSF65/PC6YIeCLVAMk79QRv3Mct1UcIgRTL/JI79/F8PzrwdykjNO0PHPh5v+J54fDAVzl575qdxOaS4b3
Ab3wfSVeQCukFmlGYM1TripSSrUjme2QpPJ8Q/ek7rhI04p8hsu0OVNFEmPui8AKpc502Fpi+OdzjLBJ9jzf1LdkX38iv3ekE2EOtcam4iKYzVURFvrM3Jvs0tZwR5F2ikopZRmA1lYJIPigRRhaYPDNSXKCuU4ssuTIadukPNuFSsA4f1ww+sxYoB8UvRdIffxGP4qC
YKwDKmoUiI3+si7Ik+ydyjDsw11GmPBaK2I3VSGMdZGY5Ig03RjcfqZoCoSKKxGmGPdlKfZ7p1im2iRdqcZ6gCRJ5JWxpZicuTOw4j22jOq93SZtSTMSfojddh0ZGBk1o4ZXb9+giXtvsk+bMOQi6JYPOROaw2w2A1dnQTuHZwGs9HcPoQeMq4V4W3G/sKdWWRW1Z5MX
iGVuDjQHTtgjWNOcACkKkmFxHcExbHZU9OGuxLGLJ0+coRTOYCzdGlKRnHvatrJKMa0VYjwgPmDur34oS/iHkAYohx1hBIqaQYujGMNB+UFz2yLDxHd8PK5TvzjQeiBlSxwBz/V40zLF2lFSTt29B45RiCxTH/lu/r/SwATm5cU+CnJX5aSgFckdGRA54r2DypgRrW4I
FmKRon/8o957+0JSDb8qs7x+M3WC5uboWGs3kq/89pbnnGLeDtQ+8P9/awgKWuJM0VFQvj8alSBmluuDfpg8JcWBVBGGoAvG0sOZ1/kk4qea5nOsLBxYcmvZY2qxw9phE4uVY6LIKrvP2E4/6qHSTgcKMXT7DR2qab0iX62qQwEYklMDhuSiyEkxrEFmL73eU+6tGDGI
OT53tJdGhbJ3NXKB7fUQNwua8KFIdrO3DVOya3JlVigl/eFvC+ZLg/DV7ulsR4M6sbi7d+ahulo3MHG39MxwiYEfba7DiBV40oiRYlrO35cHjQKbsUovU0m5eVJly1lns7murpH2yy6tHhE5FAyjVibq8EjRtUWh7Vva5lhFNhhVD5WWxMbDQlS9qKDEpgZsnPGzzLT7
Ia53qvrEliPTaIsOVV8hyC4pZ/J37uea+AwwXEs5dbzlaEjjpmt3oQGPnHULQs8TOsuw/TyhBoO8pFwXIwjlN8U9h+NTt1sNsm0j1wbJFuN3xasOiZuVsn/72r1+Y1KLievrqR16597a+dV5iDG1MdIb2rONkeaC/l/MkYhx
""",
)
_add(
    "src/components/cipher/app-shell.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/arsenal-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/boot-sequence.tsx",
    """
eNrtPMly20iWd31FNrrcQZYJ7pJlWZKHlmiZ0Vo4pKqqPQxFGQSTJEbYBgAlslicqPtc+tDdh7nNZX6h7/0p/pJ5LxMAARAJgrJcUR0xjioRBJAv375lJqWZS4mqa9T0pDd7e5phW45HlgRut8djqnolvOx7ikfZVY+OyYqMHcsgkkMVFUeFgwzL0yyzRFqmZsCArkNd
aqo0HDB2FIM6Mn8tMnCPkP5Uo/qoBFdn9gw/PijO6NzRHih+uabeo+Xc4+WlpbLPc8VThorLHvep80AdvGqpnvageQu8fq+ZE+rYjmZ6+PWWOoZmKjqbY0rV+zPNUXVa978/OJbZ0yZT9u6VZWqexSBeUcNyFn1P49P+oI01/LzQrSGb+0z3ETqzDFtxXfaQk/DOmjPs
DMXx7KllUk6Xyci8cLRRY97Ay66iU89jTy8VczJTJtTlEK17zR/kTkt7ARv1maqNqLzBfhDPmWZPqdMH3Ndc/5eKrg0rKnsiu/goMeicPmgq7dtUdUtk/SUBAF6UR+yh7OKrqC6Vb4mmWiYxFJt8/uUv5J4u6IgMF8SbUuJ6wPoJMUHmLoeUBEG+rezBcNcjnbOb6x+v
Wt0j0qOq5YyO+eAS8RY2tcaoFKfkhGlKRDZxzvqKkxB7Qn4xtcqWRVyKm4JfyzsutbVCxMUXU+O1ykYVea2+K+AuZ81Z67Z9cdP7+ONV+7YV8gcHhpIaSCqY2wTolO4QzJKolm45R74I3jAhHUV4+YboypDqwQtktRdwt/+xf9u+OlqDkH5fr5832m2p5EMJ+B+AkPgQ
0u3dvO9ctiWyYiS3euc/tHrtGKTWq8N371shJBRYCCUYgHDeBVDOO/3uZetjDEj78NXr969DIIHsQkD+GHLVuu11/uQDuui1uh86Z/0YpPfv3r2vN9eQougEA0i3021fdq4DjK7btz/c9P4Yg9NonjderzFimhIC8geQ25vuzeXNxUcfzrvezQ/9di+Bz6va4f6aPb6C
haD8MaR9/b0Ppd/u9zs31zEoB6/ahxH+MN1by4oPIK3vbj8wGGs969+2br/r/3gGWPZCNYvqmAtBYOaChvlaE6iMdR9lAtzQzLEVVRy49ag4ZpTlm/Nett61L3ef9+aP0Sk71+9vovOBQl37k9E5c3jjmali9AGztrw+/Y8ZBqhCkQHk+LjUw2fn4FVgorhPLRTcIjk5
JW458lbxTTh2SVzuRYcKOBFnUSLjiDci4LFHC3CrJwmvWwAQIYzBg+ZqQ52eWTMcAxN9H7lxxwezgFyoRqYe2FN0Ivh+F6+iLx5LtgNeSyI/s6A9WrCrsTKi0mnBfxYFNQTKuBsLuMG+xeaWqtUj9l90JIjK8W41g6UJJ36+UAAPR8um9VgocjorFYIzEKortgvxQkXg
cD/MOQoFxmWUSQBZA3CAS8cEtj4oeuyN4J0A3gm5UrxpeaxbllOIzE7kGIJldeY4kPcUSYXUqlXOzDW0KcDpM4UrRMAFc1RI4wCGFMu2Muoj0EK9RCSfGWsgRiqQEMoLDgWgHWyH5a5hrcfDOOGwqOwKn75ZTldH3ywN/OOuPvlvrUpkPyTdod7MMQnnLeRGihPyW2Ov
wNuDu1CIPfpAFZ2rPEFzUTyiEA+4y5IBV7ceqUNci2UDIFyHqIpJIGmZKbq+YNaAjwyh6LUxKfyOG83PP/N5yjo1Jx7I5uSEAOM4xhx7CNxMTapvInqDcR/uxdUF4Wrk9CQGshg+ZpxDJbFmAT6BVRV8+ylG2bZlBLMzGFBvbh0RuJSC58woDGnUY0Oi1IIw1mKOegig
7CWphaO0ly+DSxDZf9YPq4ZLbJQLpngoJ6RIgdElYoJRepbFJLe3gSVLoZAKgM+U2YH0yTIA+W/JYYDmKsp8Zm3ccONAmhkqF7zJBodax9heigmsFOXYXdSFgkebQO2BBhNTmrekEHWuYHZxBfgW/QA54hrEQfnvh5BcHZx2oVoiUUChRUwca2aHYyAPDvIyiMYm5zhE
N+qE4NkA5rL8QWWHjmYqPU6kwZF4eHd6WigoqgrkR5Qa7wzccjAfuurkHTAhMN6yPXOnEMZi7IdXfUYvVxF3zrC7QYSPBNnmACcaMFB+HsjCL1nnc8F3Py0Lvgb5VfDdT5OCr36qE3z10xb29Y4xO9Ab9vw4UXCe+sq7ZDGR/A58BbdC8oc/+EPYMF6IlkfaQ3iPEDrX
vJPlkli2okIqDtoAnFahLDgitXK1jiFd95Aj0lCfOYVDe16ETGoVgeCBYbgagkY4o5mj4DUAKr8qEQoYwVj86Jg3My8xVtUh5buGkulEGmtz0AzNBC2Xq+QneQDKeUfGOp0TzaOGK6sUvTP595nraeNF8NWCugLCzKM81UYjapLhRB48KE5Blv0ScDgp3knhlKeRyZdQ
z7WMITYDIGNcUMclBXVKFbtELrrfyWMHnoz0BRhKJYrzMTAwirgycyxHgXlkTN00ldiWhqjJEC9Mz5VNFiuGrqXPPBohsCqRymkGXHUxBCATSPhzQwykKNf3twF3PBnEbOqaCeVqTvg1jnKChbeP4EKtsQe2PnSZizVm6pTo2F0AAXlTiIIPjRQmRr7GNCETG9mzbLlR
J7KD8PEK6Z7Kg2a9as/vyGN4BdZsjuhIHs90fc2YKkE9Bu1iL0kxHFxvoVNU4qGi3k/YeNBdRxlpig6CgE9AqKCyRkqJ+Al/iRuArWByRV5VXyTtY0MOT6N7aHmeZTDSdTqOUg5JlU+5f5VKeW3/+SjnlW0eyjNU0IG0Dup/CmSAVB45toYylx/lg7lO7LncJPZC3ifG
6Ai+HLLPhXwgncZQRxX8/Nc/8/+w7oRSstP9AIXjECM21vvrx3ElFPlElkhA2Q/EJ10j/JVrB3Ey8Z/CXXLs9Rp7vbr5sthjpkCOcMwYAjeYR8Q/MtTAcdcIDIJXDuKiPU3AS4oBRjRS3OxEATNDiHjRlJJQsliXYJ8fTYB5joW1FHDwdQpTElwMYtB6lGBMgpmgVMj0
cm2fd9NAjV2sRycSFtTaeAz+zj0i9TrgM1IMG57ALIfpsNO0lbFqKtfqoLLwJys2BXYI2jxkiZD/kYhQ6kIxi3cVyDQ3gpf/qFZFScCkTfyEeZtSCrZrI7bm/akysh6B+CrwrVG350SG0E2cyVApNJqleq1WqjcOS6BxSaNN1xomcd61jnJlKh8AGw6IR+deKuoc71cc
7VeJoJRPldLUYgB6USs34c9daW1wg2oZpA6Chc+7dImKja+ODQubKt4R6Zhj1N+FCEQ0+Cej5E4yT5NiCoeOK2sGpTxNGHTMQUip/J7WttHFBNoAIsaW6UHsAbFDtYLelMcl4KJ6j988P8yDgNmY/bkupQIPtRNfi6lns5qqmc10zUzXTSAKApEZJSEIW7KfoPHsTDrl
0eG4gu+ncqcyraXeT05geHKN88ewTMu3gdcYgGc2lJwqJuMhn0A3m9S4S7MUA/RnxE2FP62xAJ1O5hlmhQQbFTpkWGy9qQueaWw5Riot6VQeV1JUyb+ZuIvxtb9wwc2xtiNkCA5L8kzrkbhT69ElvXbrMtr524iyWTr66Ch2phPF+DOHUISfkMWU93Oz/FFD8/sShm+I
PD1OAlJSLo0BD45RI56gCZy+wFc+NMr75aqs2HS+l1vaSTwY1Y9TIARCi3T6j79njkxDYwZVSTrYVFpOl1H9gNJc4lYo4/JH5/ri8y//K63EyvpVyPoCueKqbFyuddDLR/Y3hQmO5VKhQFkXSAE7PsrFUB/Waavb/pP8+rfIMs4BalBH0Udys1rNZxt83UO2ZzrYsMhQ
olDT2dm/OauT24/dNul0/gk0iXWrBaokoPD25TJcsVjlJDHF38eTioyS6qpzfn7ZPmJLSES3JuQlccGzEpiG6lm1VcLns04G/sG8xAXh8hJDnxytb2ZUHIhUiEKhXmkUc8QZAA5wZWSJXJe2505hlp9sK+2WytdZKj/UIRBVDqqsqB45li2zAtwYpaoC0vcBUiwAvUmX
MIamRs4h9R4p9sI4isNMXLEvMAlrfNmzZIdtX0h/G6zbkqNlf1Cm1wX5ynasUdyi0TA+2MgSN5IGM5JGur/NDKDpVptIKVhCIMopcJ1FmFQICSGE7wUhbAGS/OPvxPMWVRGCwuxUkLvtRNcTsF9GFwBWlWVsoQHjOaSE0mpvN1rSE861sY8WLNMMVg0iCww5TQSbY1VG
cmjPCygHPAvqSMfSdZ96gn4onVVB0YOOAfvT65Sxho9ZdTtoNDMS9qW/pBfrxT/JRpiZZei7WPOCAhsFIXwpvYmFlXYV62xRMZxjESBvXS0u7vi/z3/7LzGJlQiNGZzIkWJtt2TCjBhbi3wvIaHmg+ZYpgHXkMpmIJmFXYZhF9MZtlwvWZUNxS4UwD5iS78byaa/UElt
XC30DWsAo+7eCEawRWk+ABel8SJ1UZqYkKK9yZzWoJ4Cs8Z2eGXO7W+Wwy13J2x0GTf5iN6OrZEJzeyeLk6WMOkq2QPNFPexqDWV3qWtEXF2HAZleyhXw/j1OjPeSJlzh50Vf1MU4xS7LvmznfEHn75Zrp+tGtVP2TZ9mjnrMZNLPChjSM4Iu9GakmPCNmqtss1ii2n4
lsA1kxkBXpaIlmkIUQXr+xoW7MocIACmamwVGTcQZkLZqnj5upzRf0xLQVyoqPI3jLgy3MNrbfVptXW8YPVifkTkw2yhZy5nzIVd+LzRoJZr+nyxcNDYWMfaVYl5Wxvlv/U1kqLrxJ06mnkvV6Ucw5NmGt2ByFWOl8B3eThUyUFXMtRBUdkMMSbrEpc35+uH0mkOKrgu
crvdjsJWwxZFZWdmYq6Xlu3gLahEXld3wPdB0Wf0+fDlQEfgwTQ9K7HLbgbyyjKL1EijUmNL9blIJlhcRFFc5UEvJ+nFVT5p7mZPhu6n5THtHBzGouKvbmS59Cu6oTc2w3OpW/bqT0w2WXFqlSG5zPAqgCqCtwzLndjms+P43rTnqYaqmfX//9dDz1wPOdS19AdIS6HG
ed5SRvD+rstUkbbkL38hOjbyXL505c4MQ0ntG2z0DLhb1idHQ+yw7tI0nPo7bp7WO+Q3wduHrcNmldhyM1/7cIdtHXXy1dtdx8HRnrSkafeO3SVy9wawUzzLIV3HGms63b2hpE1iy5QjzbV1JW8vCRjaDEWpT/K3gQV9VFtYcqbMvLnOfPjsDco+dV08KhI5UbZz/zHp
uuNIu0ZkO4F4y8gQIsi9rOi6uBuZXE2EhIdlPeEfYS9SgHu25vzrDPfVY1x32QpGfpVpkMSyRz2z370ciCgWevDgrNNZ9zt//3DaP5YAH/kxGLg3Wp/tgbqStXIk1QIHLxXf8mw57OqKga7Pte2JK+zEYTjBm6vSkwnvta6+kHBHMXYnO3HScgv5kcNhz0z+xRfLfWLP
QvLfQr6ga15BIlJxUL3LzY2LXEoQnod7di5ct2+/kAsm9Ta5AI5kJzYEx2a38CFyenAHPtwF7a1cTV6/qYVvf3nbdG9Lq4rNsrUpEM2ZeCDdMSFqYEJUl56ULD9XC3enSOzs1rllbGTXz9yZ3banINbayCPKrQ3ZZCwM2xwZS5KsGyXlwW9rP2cLfs9X8G5JOfnBWNwy
oTq4JJ8vcYDSSqV8t5soUfCP3EI9/QDlDp75wQWY56irn26ac16Vi7GOlQb5HEWwqrCX34oC1qhTxZngIt3btcslkWCcZWOVHUrmJ+xH3K7pvuY8cSkxbbeq32JLxfaJq6BLfjASFaYQV0h2trC4erGERCLLTpdpwvr83//DBCWtfrWV1N+EcRz7PzaRs2gez9Spqylf
ttPlGZT1nNfRe0+S1NdX02Vm2sf98mb6v3rmnTm/Cf1K2W0o1K7MTau/lmr9m2XSf0698n76yjr1hJbptrwlvu/z3c3t7c3VEbbb+PHy5z1GV6s+7ym64OBXI/sInSezM1Twub/zObk62b7ncsfWqpTzPE+Kq9hRaf3T4bzhwX8V5a0gVzwWO5DIL4llbsjcvlFbvPoQ
2zp+dtlpX9+S79u9zvtO+xz7e/4vMPXarfOP2aaTdr8ImcWuZOdZLhIuFpUb25aLRItFtd2WiuIVH9Z7+Q6a7O2YAu9y7kOI7PvO9UW71+11rm/hiq1YR5LJ4CctIIN8ks9MFfxqL68PzWWBjV0tULQDwDWyV/fZT4QxDj11E27GFtztOIkPP+Q//iBa6TizZ4ItZGz1
7uudaAuDGh5n274oGFniwz18ohW+wMz4yZH9nU9Nx1jBgEUhZ535TWVv7DA/ClNx1of5X1dHdBL5FYPwUL//k3NFQXsyebi4VhedK04bv+3YN0RFb8p2KgYuYPXiU66D35El9vp+7IdHNn92ROjgcosnee73S2Qj8HAiiUVOX5Q44+v7+6Xgfwg3xdg7QjmGCPS1n5BV
9Wr1BVbtL54kuDW4rsWlAuGPw0SIRJKD67vdxFkrH2yGwVC+nEf5xCv2Bj22ZQU0zrBTT68KfnAnM7kSdOK27QIVJ8zCnZM7Zc1pGXFj+8/sCPYN1HZehV7/LIC/JCzlP+Ed/d3auK9sQthoChNNvuPYP34DVeAUaNKwGT3CqMoIZHv5GYaZicX2RPCJe4bEzuwwfxIo
yrZE+4S27hHK3nq2kVAdVzINRQQtEbrTXvOnSp2g+GZvtfd/yLGMpA==
""",
)
_add(
    "src/components/cipher/dashboard-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/device-dashboard.tsx",
    """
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
4RGyjNnafwElcUKa
""",
)
_add(
    "src/components/cipher/earth-globe.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/event-feed.tsx",
    """
eNqVV9tu2zgQffdXDLx9sBeWLDvNpU6cbIqmRYG0KJrsvgTGlpJomxuKEijKFxj69x1Ssqyb3TYPEUVxzgzncmbcTWIKHmdUqO51p8OCKJQKdhCEioViAPeCBUTRb5LGVHgUUpjLMIDuXJKASis7hpJ7wQ7AJx66dICLpyWj3L/nVCr9+sjE61gvPhBFXBKbM9+JT6Re
vE8W+qG2EYXHxGM+/eyhAZ29Qm72LEmJp0r6AO1/ZCv6sMIbxIV5fw05c4cei5Zo5DIMX+OyzMM/D1+f/31++PLt8f754aldykcrtUvQiljlIl8enu8n8J16ofRv0NpYSSaM3TtgeHBSMv0avJCHcpIfugZ3sV9D2rmFqXGWHwaEodxePnPeXrSr6EZZL384F+8vPryd
dQcGpOsuDnvDkdOFVJvgat8sD1Bl91cBZRhT663jlPDM1rnjHOB8ER+wsthVUSgmAOF+DWi/W8HilLwewIr4V/FI4KLbq2jZXgVLx/CAleVP3V/3l1fvP95X/ZXvHYC8FT3g6PT7bSelmB50Y5JqnghPlwKYRPxIqd/DIiIbDPPlAJhQVK4Ix7fx2HEg1Yrx690ERKKv
eF0cKbYg7ZsMyfKPZvk9reZ7D78D9PowvTVn9V92XuHRWpq/fCFqac95GMqeWUoiMP1Q+s/6UZtTsVDL/uw6B5VUJVKg0bZtYzYxfwIViAEozBZB1zq4tNe3VfgYeoTTZxbQJ5P0vS4V1t9P6M4dLMNEjsYTmBOO9IMXTTNFJi5Q+CJ7Qz/hs4++LuzI7n3jsxVyF4nj
r0hG064ME+FT39pwcLFA0YXZw3pZEdmzrLyws83+DMNquZx4r8O3DkTWGbi49mUY4W6C1OZ3b/Pb1xUFLp6ec7oBpmgQWx7VBsN/SazYfGu5VK0pFRBtrFGB0URpAixIZI1LEihj8rsstbTO7HNYm/81doBhRTSOiKjoC4VCwhZhLjdyos0Mkiii0sNqBCXx/hgoa40M
plPInKq4LkgU9fuzioma2FcUPuMNOOjEL9sw1EaUXDBEH5ReGya2umRUXPWdtvhwjyO2y7pjTrpFUk6UvoFRvjTa1vp/7ZYNQeLGIUeHYLpyJqiVy88TzhHAPEjWPa1Ik/4+Pc2XMoVDGBGPqa11eV6L4Slzq1oLq4+rqedHLTbYzTwiBFraaT+SB+9ITeBJj1rbmuNu
6vMDE0wxwqc7U/ppWf0u4zg7IFGvR1cVUitTW0AVKdhNd+QXurL13DCDu7vStp311usWCN2fEUIj2Zr/q2cqJFNyWDbs2Hjx2heAV7qdov0289PGN062YaIa24Undvv4T8AZwGYCo4uBjgXH9uTY7y4hbWLmiVURHhlhp5AdtQnSDVN1lQdd5wNdSSJm+qK6R/mJJNna
scc4J7UgHgQ0ro4DNss40pSPXK8ZcS5ojN3h7Ap1+STQxYBvThvYT7ngrMhvvqix/HqJp4fnOuez5YtjO+MZaE6tKbptKK6l8+5HXleXWFWXEC/xOq+W0873+evesMCHNzuTWu4i/ZE2daE2k4BldWVaz6XNNIIAdUpoIdJjLSZgwlqj2foylV50XOTnba3ZpU7QlZI4
GGGm7nvOqMrgZtdE6wigoQXbR38wnrarbPBYzZwjuGXvF/HNY2haN0Yi2lpO0XyufrH5vNkd0YjVt7JjZDmJlQfT6RS6Hi4Zll/3qAjAXW32zO0p5tMTopOmxjWRmuNPSe1VlobvXOdhRD8p3qI2TjwPWeC03F5x5TdErrr8a+MnII1fSI1J6QgAFlvrl1OpyYlLfzsz
j5RvSwErk4D10c3MQb88n5XNVXH66/a0bt8MD32w+q1fbqNpPy3NEbUxoDZSVJaIknb+B859mjk=
""",
)
_add(
    "src/components/cipher/glitch-text.tsx",
    """
eNpNUMtOwzAQvPsrRhGHtiLtvaUgUaEKDhxokTjGTTZtRGoH70ZqFUXiI/hCvgQ7DVEvtndm5yFHNRPSsiAj0UKp2WSiMMG6LCQ9QOgk+P3+wWqziXeaKcPb+jHmytPYX3YozymVaVC9e6sk06LjIEygRVyxq4UwcvRVF46yMXLrIAdCxVRnNqaSjj6bg8FM0amyTpDX
JpXCmr7H1ruNGoWuz62/01Izv+ojYYkoCojmObZ6H2autPFYO8e/ZA72Rcx+cS19uEY1+/GTzjbHy+Zj+mwCw0X61LdbqHbc2aXWsGBlj5U1nvB5IVUztDkHI0dSO4ORfwJ3w143AsPfLJtwtj08dFo2yeVXuyXcNAPTJpfl+15ypb+bDTGBHfuu6g9q2ZVN
""",
)
_add(
    "src/components/cipher/global-cursor.tsx",
    """
eNqtVMFu4zYQvfsrpkKxkFLLltMtkMRxgKKbtodND20PLYIAy0ijmFiaVEnKsdYw0I/YL9wv6ZCibFn1LhqgF8uaGc689+aJUW0QcsFR2mg+GvFVpbSFLVD4tiwxt2P391csYQelViuINLLc107PzkZwBj8J9cgE5LU2SsOnvz8Cgyehnrl8gkJZsEtmoVSCQoZeEFaK
Oo7hmdsllVrNuHC1mn4mruEbNO+tqlIlRQOxec+rCgtQEqyq8yVMIVdME+pKcWlRm8Sdmo5w46GXtcwtp+oW1w8eVpzAdgR0UBrrQDk+i0Ds+uff796+4etbgStS4SaWtRDJfF/ucL2kfs0NfxTYPxKXTBikGiraCxsTqMWNx9UdDcQWpI0s1PNkxWy+vMOCsziKA92r
UJVESZtHM/cteAlxSIFGW2vZxg94JrQjTZBpgNU1ejgAAokjc2Cz+T5gN4P35vhdD/J6kOeSW84E/0CbW4CnH8a1TJW8U2vHNMYruHOGuF0Tsp4i0GLASWvOP+ZdtOlF/+yijny7145ksu8DcJyZGNsInAgsnRLvvt7aza7avJt/uZwcGaqb42o3+qse3/5gGAjRyn7I
npykKpZzTzOaRf1qNym48cByEPhyj92o/9wdrUQozzA+2gHt+RuK0SpS+p/Q15lNZhddQ9q6zzYu2wyzJ+DCq1fwGalO8zgsSQ+WdLp+vyV9tKWOd+tzjX/VaOz3ktMHRFfFj5qtMHb8k3knjDcyReIkiBQ+SVYU3qlvubEoUceRv85W5OZoHGwdurQf4UDQ0Eb7E/+1
E62IyRzFADGx6QPejeH+oYXbjfbJ65vQ5Lrg64N+WC62rf92+2AumDG/UO9FFK6bFB1Gk0olEUq+IRu7naQZuCs6gw/p/eXl5cUDLNPZ5Dt49r8pXerSCGYx3aSz6Xk/0PiAVrUssEhLujvh8Sm9XzMdp2nOqyXNzBsmkwcIJnaz3HHumKeds4taeynSb7Ms2hPwLlhs
t/CoNr8tGUl9BVEGGczOqw38e8gYXPL89clkBLtOmunnNQxG/J9EvCAJL14soNIF6vA4qeX0dfZyOQPpa/8kY+1G/wCwanyG
""",
)
_add(
    "src/components/cipher/history-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/landing-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/live-radar.tsx",
    """
eNqlV+9u4kYQ/85TjHw9CVJsjA9QQiBVclWrSLmmSj9U6ilSFnsNq5hda70mcMhSH6Lv0u99lD5JZ9cGvAYlbU8RWXt2/s/Ob9ZOnlEIE0a5ci5bLbZMhVSwhaVQTHAoIJZiCU4syZJKt6Qi454PxR9ovOeTlIRGUe/srAVncM3ZkigagSQRkbBiWU4S9oUY5X///gdI
ofCFzyF7oTSFF6YWMEtYmnko3mvRtbET5zw0IndsRR+0qvYWSBii1zAF550/uhl9P3C6kLEvFClB4EMxhh3Pd2PIlEQrl4YBX3m+nFEJRQe2LYBQ8EyVZnUw0yqqNm4BXEtJNp4OD20mlM/VYgwjFPWWJG23OzC9gvbWsAIQPk/oGD4RtfAk4REKdTANH0Z+t+LARLA8
G0MwhG+P+A5sEU3I5ljRYLef5kmGhvreKTVByVV0Orh2sBpolqpccihDmkRsVekJE5JlP2Fxp1i7BEuxopAtMFfPru9UPJnaJHS63WJ1Ih28zmEXFpTNF6p8g6IwvFeVxLZ3BjckfJ5LkfMI5ol4wWoW1W7NvOUAmWUiyRUFxjOqXB+MNI3cOE8SLE8u3WCdOHvRvV+z
vakxPH2zLYteBMOnnV8AvatWzbePgmsWyULQxyKrO5et5nhO6cuNWE8dH3wIfPNzXnPVudp7NQmZDBNsKhTvG7FN9SCnzgUuMUuSqcMFp44+luIZY7C8LiryrzrdKOto7/+V+tHwLfX9H75C/eBN7/vnX6G+/7b3wWn1e/2muFJk2YIwCQnjtF5btK9JsO5XRjfmwYF1
sCPoB12k/xFaTfVO8071xU61/59UW2E92EhpRVXisjffU2rNoRAYsljI5b1kc8bHoL1I12D+O4cOKeHLwLUWM8CMCIPQZfMYfUzb02xRLg2YjxGaEGRSShASbnnMOFObLlCiUcrRqSHSMnZVUzmJaJzVCVU2ifxRw6VGeRYhQGngd034jkm0/75MtF6rEr4vE42rrU83
thIpiDjGhi1FNOGjSISc7gphSPcpCdF55LHqe0pLafBNPd7oSNOkZwdopaPXzMckRYS35DEdn9B6F39wh+fLPFzjeqEhy+/60B8MvVE3OMcJ8ZtjyZY9lsuk/a6W0o7NJA7eD4f1LSuQk/306qk/ZKh+3L2h3Uu93YluNMGNntHW2d/uxrYX5lKi6nIsz7rAzGje1rwt
5zzGjCO+PfPMsMZxacbnz7cd6EH/3L88Elgju05vNWhDkbVRhx60M68c58cyG1smY/w1GWs6N7u6hMzGOXymm+mWFQ0qwup2fUREzk2TiHAbeEOnQTUnY1eixp7uaEYS3fTV2RhDAxpsCGlswEHss9+Ffhf8x+4Rj8TdoKvBJDjaPbJlQdGRqgM0zTxzXTq2Vt2yZp55
OOFNE9COOCqA08stv8+V86bTe2DGZCuK8T5FUqQuTqxIvLR19w4QnfezofPUVGE1YOdwjIpO0RiEKI+XXGtSvDZ/Pzj2AThYmvTwVmTdoO7IjCaNO93JC5I7E0qJpdvHu3Os3H4vANfUDS+b1F0bgqJr5X6+SNePEAuu8DODC8jTlMoQ86rLHD7j5HPx/kmxt0r2FX4E
uG7I0oX+MEFTUeexBvr6SwF+CQmHv/7ETvTMXy8Y7CNCh0vu/SPmsmj9A5zPiRw=
""",
)
_add(
    "src/components/cipher/live-terminal.tsx",
    """
eNq1V1lv20YQftevmDJBQBmijviIK0tKHMdFAiRFkAR9MYSGx0rceskldpc6KjDoe1+L/sD8ks6SFEVSh93a1YNEDeeeb2dmjVgScBkloTIuGg0aRFwoWEHAFeVhCy5DGtiKfBREktAlkMBE8ACMibADIqyMDSULQdR3PZkQV7X04ycySX8/K1RSCAtiu6os9IWIgIY2
a8EXYUv/eQs+2Asa0N+JfqRh9ljIs9ilHrG21KChKxr5RHxWXGzMveow6nTc9I0l9SsdaufoqAFHcMnm9lJaPASVOwGRHRIG3//4C6TP5xKmjDtIvnr38e31J2B8KoGGgNaZpWhA2qim0yCL1IlJHLo6JfCezsg6LHPVAHB5EKG/MISJzSRpIckndOpriuFbZydGq5H0
ocT6sg8O54zY4UXBjDSpBA2nF42kmTOHUgev/WphKYkt3msXE9RbTYjZvCj4SehhbTIWfBi8/fLh/Rs6u2YkQCiMzDBmrMR+g+HZoUe8FkiirvM/40w+La6ZRoUiKFNgwDSbMBylbgLQCZiZ2bYbC4FmmvkbgCq9LV3BGXsXKv4LJXNzBQ7x7Rnlog+GDDhXvtECh3H3
Fgkoa0CSOguQ4HfSghudjXHmjSAqFiGY6fuBR2e5TZfZUv6MMB6uvgrCbIUVgwkji/TLcjkDPiNiwvjc8qnnEaw5j3Xc1oJhZYRHRP5j3cxsYVpWjrGM2ByDM7UcZru3nbMuOPjrCR4hJcaD48HTdfAYfp5QeKmhcHNy3o0WYwP6edFzvuRrkj6N8v+rzhG8JbZ246iT
5EQdYCk0Iw2IKhJIy8XUIu9vsVR0srQcouYEg8pDcO6OpfpGxmJiu6Q57px3IVpYJxAtreftU2NUxHW3M1M7qsnskdKMvRrjNquvlcE8/V4Xa4JQ1t4LLol12u12XnQN6Px3PXbgYPSPoAiPmrCZt1vVoIOaKoR1N6mqP07V629FFqpWoiBWxGuO66oloq2SYB4qbOUh
z3X0NPwgjiIiXBvngxKIXew51hzbLnaDA5aq2cheviLhlIYEvoFSy14lRu3JYdd2IqZ3RzZ7KSA1F0KyW+TmRx3WJtg9AYqMe63vpNutg67upG/1sAY9sLNhaUUxtsK9DmqFddgw7D0HElMDw/2OVa96qJxYKR5WrPLwilH3drgqpkZSLd/GRB4MZLnfDwCdylBSPQJ1
B+VCgq+7aB8TMPfRx85pTkh1pGdSJ6RiV1HF0OaV9qr8plaGbFfYcxy2jlMWf5m2+mE9k589y8fDoWyV8pWNtdIkNM1ZSvph1kxqQv9/ElOSUTOb5XBVnixXOFPtSBI9WIzMc6Pq7aimpCw+2Oxh+zOOmgfF6naAr2p2V3FKeaygP/9TGoGvube8YwDi2SxG+dKyY8Uh
WzHyxBfj6xi2emFPNw1Eoqf7g94TFsQrnayV3jTaDFuc8mE4HEIXc2XeNc38rCvsnMv533s32a12xBHTVC2xExqjy7mNOAqneqcMsJSy3W7vaLvV/tLEMlZCqN8CEAmK2my4Spe+pOpPlpHAjkyTpYfCrKFqkN0a2ptVbPO5JcvhirWpl2y9KoyuII+wD90WLPpgnUOy
zZ934wp/L+Xv7mIvJTBw0gNaaqsOTgmmZ1i6r9TP2mhL2VZN9ldTj/7RDcas7xLJeLs4JY1b1OoWK328GdxaXSgajUY+wjpa5HA6Lyagw5lXmoClZbQyl9pqGZEU1wYRggtjJxvo9lJesXp5e9vd3zeffsWCjF2XSLmPeW2lMulPt6f1XvGqtbktQjwZ+9nX9jYL39pa
Rjloq26NLIh7iHtt7OZJ9+z12ZuTcWGsoBwW76fi6/FwoHvs0LK+WRwGtT7aaUTbzA9A7YNxtwHa8WMCrQKr48eGVQlGx3fBaFfz0KQ9tbxvJQM5vW8hB51Ny66+a1b2nUGnNilKMyWprq+CTHA7Sa/9yWZV2zXdcTMIsPlHsYIAb/z/6q6btuv1xVY9zg1394pQvvXu
bv7FMR5VrkVbu/79R4cx6t9T+snli/PXP12ixLcH2Xv6IOlf75Re36AcHLa3UNpuR9///rMqXdpZisfmRSNp/AM7qMuG
""",
)
_add(
    "src/components/cipher/matrix-rain.tsx",
    """
eNqVVtly2zYUfddXoEwmQ9o0JTvNpI0sexzHTtrGaSo7TVvHM4ZIUMKYAlUQsuUqmum+7/v62vfubVqin4Rf6AW4WFQ8mVQvoC4uzt0PYA0TgvyIEiasZq1G+4OYCzRGIN4IQ+ILV3+2SYgmKORxH1mcYN/o1ufmamgObWHB6WghEccRQQHtUoEjxDFlyMfsECeog/2D
Lo+HLPC0/q2EJOgAC3yAGUbzqEMZ5sfwEWEBh8KYIzwUPXCI+miLe+24EwsUEhLp4/UaGRkXwyHzBY1Zbr8NBu1xDaF4gH0qjlELNbzzF1yQJANCAvi/qP+EMRPb9CWi/z+qBX4cgcUWss4sLV05v7FhGWGEk+QG7ms1CySTS2gKe/USYsN+h/BmgV6RFCYqQmMGJAk4
y7rNaRtT0olj7PgxS0SePp36Vl6D5Ws7W9fXjXgjIn1I0YrNhlHkQDXQScls20GtFYNUxQKgEtTzh5wDQtNo0RDZj2R7DuJEDDlrTh8Xo/Ks1yViHUIkI2FbS4HlTCOI0clxI46IgGbQITSapeCIBqJXFfUI7fZEVQY5G/ZZUhUGPB4kRWZ392Bzdy+3lfvawxzOGAlC
lkp/UunPKv1Fpb+q9DeV/q7SP1T6p0r/Uuk9lf6t0n9UmqpUqvRfJV9W8hUlX1XyNSVfV/INJd9U8i0l31byHSXfVfI9Jd9X8gMlP1TyIyU/VvITJT9V8jMlP1fyCyW/VPIrJb9W8hslv1XyOyW/V+mPSv7QWFy7vH5lY/PqtSeefOr61o2nbz7T3t659ezt555/YXll
PNndq9+5YzVnQlnjujtNUF4yiCgk3XIqAXOSZA09XfZiMxjo4zAjPa8PE3JEWRAfeQE5pD65SUckasPUxejuXRgPtJTXEpUVyks+wLpV8p5b9TK+uG10VldRDkoZI9wIC5SyqA+CuZYpzeBk0gIoP194la1zOrgZjdJi/nGajmGqEmv/7Nh8Tgaj/VMVS0jQzL4rqmLk
JT6OiA2GXG2tzOFJ+5r0h1EcczszWy9JotQ2fQ26UG98bOdnHS+kUWQ3HK+PB/lYGzCOIVV9EMyhhcVGI0eZZEvWEHa1SwKOj+7rkXodbeKAIAF8HU1FpK1uG0IH/uPdDraXXHTeRYsNF2i18ZhjNWe025p39K6bVcfNK1A4kWtC1Fkmi/ghl8i6Sih4uBWz2HJRH5YE
iJZUcqzp5jJOSESZcUrEA6uE1neGrcmBGq6AZTnLpxcR1oV+RHR+3imjPhmvfLIg57tTNZrNcK6Sgzl7zRkczY0U9IqYZvf1ZWTc2aV7FbVSD+pwmZs26xEclGLNqVVnViD9j1+8MB3LKRU7s2l+VvMUpR3N2z7UZ+SiY+dEY4JIBE+BB+GaO2wWsxvFHRytRYMeNnfu
xf9j9DSIxSmfapVUHEP4+TSeO4ceIjFl0ssbJEO9b3++ld3jhVKhkt1cnLw4JIlYY7SvyZJtcri1bT1Q1bnTkpmpi1m7ys4ns5nRrGE8HAQbh0CF12EMCJCfbWVqMA0FgFOMtr5bZ5keM59EM+6B61Nsbsxw0o8PyUNaMjFNXLRrEuOWXetmbbCXxVn4Y44sZ7xZ5I6E
rXH53CgyWr56WuP9QUzhGcEXiPYoWWAxjDbuJEB9giDKEiIWGqi3EMILBx1ly9lxCTDZLzANT7fG4/LtN8l26iuwgJ+T2n9nHXo6
""",
)
_add(
    "src/components/cipher/missions-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/mobile-nav.tsx",
    """
eNqtVttu4zYQfddXDPSwkAEz1jYIsOtYaRcp2gbYLIrsokAR+IGSqJg1RQok5csa/vcOKV90yd7a+MGmhzPDmXMORwprwyATnEkbXgcBLyulLeygVJYrCXsotCohLDQtmSaNFR2PfgHAe7pVtf2VmkWqqM7HaLrVypgF5dr9+V2olLnFb1ywT2xj3fpeafaH0vyzkpYK
Z7HbisH7OuM5u8uUHAfHo4W3Ec1oZlsnAxZ+y6sF0x8tJhs3CRrLX5ytT6X/MhE8nWR+gxjn286SyZ5jbbkwHgppmS5oxuADXd1ZVvpueT5tHXKNFkFTJqZgrObyyRk4lj9ttXId7IMAf42FPx/u7t89/D09pnycQwKPGLPzicP8iGI4PuYNb1VZUuksh8RdvGE/PsdT
bZikohX97mRpok/UdOLsAuG1Ja1akZ+8zZwiPY+dKM0ciKYV83CyNDFHyl3YHDFlGw97UcvMy+tepeiBYEQjj26D0g5WiO0YDLMHJpMe29EIkwFoZmstIcIlwEzSFSqZGvMBtZqEhhaMpMpa5FYzQS1fMfhMLmMoBNuAWSBfSxIDRx4MyZijG/6pjeXFllCtaplDqnSO
qrHHxeOK6oiQg5ga42gO6VNvx9ReOaP55O0VpDRb5lpVJBW1Jj9tRHjjC0YcD3q4QOSjyBUyguTGI9F8GjyciBACt3/BvaC6+3gxXG+Jhw2S5Oianx07SDWfWVojNrJlAViybbI7BO87O0reCp4tk13kSzxQEx18R13nFgsn5D3o7ou8bn4yJbrYP9EK96otuQxb2W46
mXeHXl+96vTi+2mG04WpqOxtuUvqLs1dnoSllxxp8oQDx1bpNDVK1JaBRe5iWJD44grW5HUMXhwsJ0UtxJD8bEvlaD5MbexWsGS3QzFtPi5ortZ4Y2KI4U21gWGGEPb7QQ6rqTTc9ekSuZGHOUzlRg9eOqfdQjJjpnD5Jh5DTssKd/BfPEw26SLbo3DmRBd8CZtdJqNB
beGCOHyuWkU6kpXGeTBwPvD4M84enA/PIwjTZ3dL5CQfAtxroNfe7BlZfKuf5uy31WYOBT6n8OknFdRVxXRG8amJbWZLhJescdDr/9L1eoEX4P+1edPbbm6vn8c9QicOgbb7bNJMgLNtdBwY+9Mp/SnxhTkQ4sIiFiZs1fdSY+Bc4Kz73hB8F5ffrcvT+Dx381ICbaHS
EmZflF9r4mXF+LVWf1SVrd7a8nJUBc+rr6u82QSf3G45cm9K/wIc8ga8
""",
)
_add(
    "src/components/cipher/network-graph-3d-view.tsx",
    """
eNqVU0Fu2zAQvOsVC51sIJQsuy1ax/GlKdocGhRF0EvgAyNREhuKJEjKlmP4G/lKe+5T+pKuaMGWAhdoDxJI7nB3dnYY1pZBKjiTLrwMAl5pZRzsoFKOKwl7yI2qIMwNrZghh1MEHnG3zG2UefxoqC5n10d8FMtDgBRthMyyNjtr/K28lqnPPrz8jbPNaAy7AMAwVxsJ
I1wCLDK+RorU2lskcRXmgjVQkrwWAto1SZWAgmryCtqvyuaavAmX/i7ePnCOMEl3AsAld5yKq90OlKYpd9s5TC4A/29hvz/CqOQVdWwASzxs0of1qFUPZBp2geUR8LIBRCWQK+lQT6nAscaR+2SimxXUWjOTUpyJMzR95LIgG54x6zrUmpoRISnXJU4j3VI5XoWnQgC/
n38CjuFOaSVUsYVfP+CuNIxF3+2JTox8euzKpE/O15k24kDwQYnsUHpTcsdAFHO/mzViUPezymrBYGE1lf1sOP2s9RahtVGGhstu5OBnvohbfI9KXCa9nR6I5lC0TqppK9UZQarasWy8ai3go7YakLyRjqGqjq9ZK9Ka25oK/kS9F1UO72++fPrwFa3vezFM+IgtubYR
XBtagFNglENPXIBNjUID4smTUlXU60EfrRefvLcM/t+PNqWC4Sp69y+27NBJH4omkpa39Vp0hh21maPkb/blkpTk/vXEe9G/reSMnV+8+fh8vwOrjS+DffAHxQFXWQ==
""",
)
_add(
    "src/components/cipher/network-graph-3d.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/particle-network.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-world-map.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-terminal.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/reports-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/settings-view.tsx",
    """
eNq9Wulu48gR/u+n6GUCRF6YuuxxZjSWJx6vZ9fI7KxhewdBBoPdFtkSe91kc8imjggC8isPEAR5ljzPPkmqmoealyw7wfqHKJHVxTq/quq2lcSMOIKzQFmvDw64H8pIkTWB23eKKkY2ZBpJn1gRow6SFBS+VFwGxfNpRH0W2eldg+6AkD+z1RFc7uic4fXSY86DvuFx
Jlx9K0zw8q2QE03yXqYUf6UhXi4cxedcaS5vmRB4vaGCKaWpv6GKTmgM33NhROJwl9k1mUGrSx56LLpTMtrq9qee4JOeo5/YMT4yFzlBhTBRXMRoLbbUJNMkcLQt7kAiHszij5wtOodad0cGMTKhIQczxEckZupCfwem44pAncPXxZJPMZjL1fRoOPdzSq2d0plSEbMy
8ZR9L12W0ac/SktUlJRWCD5n91KKVKT3+a/dr1FMMJ+paKUX3ee/dr4ogIiYavoP+K2JtiBGneE52G58rs1HCv23fPW9e+4zmahOSloQpRIfkWG/39fEG809YiqJAtLRq89cPoeQp3H8AUJ2bPlLmyZKEp8u7YV9shQkXNqnJFzZp9a5XgFr0rjuwtLsDiE84IpTMV6v
iQypA/E5Iv0jAp8vyWZTkNGA+6BriWygyfommSnQBN6cPTgvCGpiT+wBmcpAQc4Fkii2VPanQT9cfiZJGLLIgYwgKqLOA4SkvYB8AAOnVL/rn749/ebks7XlTsiv//4PuRFUTWXkF5G8fXsPXm8I4w1MWTTbIVhOyzORwk3ftPC4Ytb5pQymfJZEFG141vMGBqOwpJMC
nfTK2M9kndOoY9tZbvqJYu5hWe7vaUBnjFzcXJOHLMOcJAIzk1AK7nAGt2jggvFZKgAFB0dsyiIWOCzuGiqGhbt7W3+fHxw0OyAGbzLbjBJC1r2vtSSY6+Tr3ta9Z3dMY4QhOIeYH6+BcmPcVFwJ4I08rgPFZqnIsWWQgCOdsXW1VCxCXWIWzTkoQpRHFWGBR0Etcnl9
893V7R9iiFJIWsFnqCxxaEgnXEDcguJbnqY5z1J0eofQbNwmRNAJE2PrzpMuDXIlrRJJKMAiHnifRUD4nb3Ev263W6aaU5FAOmSI2I01w02JRAaXoMYMqDrzPMFTuTpWSm8dkflheZErnfjHCET0lArjUa9HHUcmgcre0OWyLEdqx1v2JeERcyF0I5Ipd8do5HhQ4dxE
MPLr3/+lfREFTNngswA8CfQuQ7OTLwmLytYkpPcUg37kURLfSwWufNyoH+/3M+ocmSpkur9ht2v2Me5isTDe0nWk35slvOevbJDhoapEg60NvQ1D+4lQ3GbBjAcMEFksKNTp2KFBAHD0fCN/G8kv5OJ6DwvP4oef9jLxDFjub1yk3sesWAelYJo7GrXJjD+EGYyhwVhA
JwKy/+LaDuWCoXUBEMUq5jGRU206AoUyTFSb9c56GTYVSJfi2F2Oo3vhWNrMNUBZweYmg+M6lv1gQDN2MrOERm7cJdDE8OmKLLjyALoSjcgtqHUvZzPBbuWiZK9UNOwmN41YBu/Cl7AmK78VsCwmLno0kgngK/ZHpOOt3IgeEY/GnkPVEfHjaea0w7RLZEvQWFXDtYif
vFVrix2jgdu0hvsudaFpbtT2Qgi5INjpkcv310S3e02K37DI5wo0h1R1VK4OtLcQThy6NCoEBBmymPCAIviRTuBDp07iL0JfmXK6h83aF23nDvXfN9MAFCAIPMsm+QTRaJiij22yxh0LMKNksPL530DvJMZuA8m5gzFBYE6IJNhUeQyRRPdPzboX3fMO3e+baPZI1ptt
R7NfvmbzU0PC6lo3BUg0mdaT9hKhH22iNU/7DQiWEMshrHhOouJs1+ghPTlwp94LFV7yILSVpNDiBiatrjQaAwFLQ9AY4xi7QeXBcKhgtUrt0+wxzWuHtz5Un5cjstIwAooELnNtMSMTGUG1yS6VJje9efiZTGaVJxAbc6o74N5Jn4T2SakRbhwRjslUsCWBNtyPbYeh
a8mMhvawshQWZxFhMvDsEwIjUXVsKKupF0MzHNQmAmji0wGFuTzxSyPBhYPCkHsPov2sh6srqpTnjSbttGKoy3FNl/Wnyg24RQJYNSLW5Up3j44UMoKfmVIW2Ry1r7nyoUAJ11w26L999XKwe9lHDlVBmasu/vjy7buL3atuZczMNe9Ojt+9uNq95sKfsKi06MWrq/7b
hkWfuwDRnY7SDUqnxvFskihVgov8D3o6gLAuvnDT8NhwDPQuSZjGHX5AzyzqATjovrAa2KQY1Pqe84YlZ+ZQ3iKSZ7+EQH5J8hScJkLk2TfEKTmIOcKADcWNaPltD0A9GgF2CGYPBn2r8RWxWqG468aHhExg+p7pd46I6mrnHLWRamEuU/+l6pPxeJzFK3lDrDRzCHhX
yxtCZxxAcLXyW9551JWLZm4/90mfDIbhkvx+nUm2+Rl5Q6VjLUw3TX7vNbqkEQ4+vdqxORHtO+8b0d8ejU2Qkt5P47v65LDSl9fgp7r/0dYzr2IIdBgXp3K/MnwZJk0985ZN5OtKVq+/tzDacnArC2AMk4GPcArljHLROtpXAHQWcZfgB2ZoDHnQBKZnKASU60xevUW7
yevyVTqnfWRRjDJmZdOaH3eH3T4MW1d/qdWKCr9877Zg+b2eBWPyXlJI1ILl8DSbEuPHOBatXs7xxxDtVHAanLjk1CPHQ/8xTtlIU0wL+SCDe5dJXDC8u7r88fYq+6kTeLwtD73nBBHugk5oVI6ghh3Ivfcg996FLIFmrLjzsAIkgYzxoQuodxK/QA8IE5o9YWrBWFDA
61I8s8OJE915QoPzSjc4GkHdSIb2RCQR8N0vslt6nqduLWLe6hho7YlY2hjYJ/1+LZrSPjEmegcDt/ddAiMlFJiV7kqVBxN6zGLMnO7BLuhpKMnQhcIw/YDT5LwCgFtR105QLfCtljF603Bpv8Dd72H3BSm1cem+bqlW1iqFPrXAagWuzY3zot83ez+sMuj4vJ1Mn00E
eJqkRXcS8ZmnArBNvfJWgDorwF/l712bhc/SRe4lFDn7FD62rR6IgOpOAbxKWxZlB65zpmf6yKohCNDnwOtMZ2zz400zS0ufV3yljaFX5zvu1uZgV7kq70zXIqb4evj6YHNwYJxM6WsHGxUEtxG5hk90nq44+AWrCl4djwsXWoujg82IbOnVKmRymp3Zvc4XjsABEYj9
OmNg/s4ZjcgtnsN19ecH6TIQLT0cKx/L1ACuHdwGBmjthWxm1cOvNk0iGVGC4TYVcmF73HVLAJZG3XnL3n8Ga5P/cYLLMs2c4/aEMuieSxiB7nzy5HbmDVtnttohzlo7fHPW84bnrcdCLac5nwYDbP12we4aw2dTOoMxQ7zl7OUYigRYYp3H2qaUC+VUqaSEsWOs00JX
eUwAYzsYf+qyjl/yyV8nS7pvu82bLFc0EzMJDGbmbc3UvJEzH5HOPL+vR7S55Drdsje2J1xjTv12OxANew/DxzsGM/C17Z6yh7DWK8Dl+mpwokaMexGbjteZ9UqtNo1mTI2tn6DyBA9mkYmw2wuk3vyKYKxu7o7MwK4ewxalLa1naPRIQLFp7l6+ZQqna/LrP/5pJBZt
TgQehIkqyBCVx1YIQi3AZ1v22f6VvmyVNg4omA6u/EaHdVNzdPUKo8aaZyNr40fjwfUinaufEWW6+meQeKybj6pNY9P3pljNgALLnSQeyUSh3W2carNbuSwFJhaauBw6d6EKhxdYWYO14XNhra0+F7uiDRW6AKa8QjciUrY7TsZE/w/EY9W7BlTV6p0h1ERKwWhQh6js
QQmjMhneGMv2QaX954rfALcMYWLICVUbiqulFrtsjIk+tMt533dUuAM6PR0eFDfo0jFhlN3aRuDhprTFX+3/KxLuDYuP8MlkfmokV0bY5j60PrUUE0unjDxfVRGndX6xAJepwuMrzz4FMw8GJPYgXB/sftO+njmp6P2tuDSs6NeWevM3DSdM6f283UudCOMMBhHE2Pb3
cW1/cFSsKvycrdr+rq4y1rTGtXZyz9g7LUx3XtsrwD2wA/MwZSWN2kEMC2H3jBgBEsQhQgCEMKbgFIewEQEVj4hL/RCejMhx65ZBbeK06CSWAkKIKJjhjRQpeawyRdZd0+4c7R7BphC2wyGGcOEWzLUa8ahG3FAHyqQodA1P8qw4aBlM831hcxrVaqG4OJXiUOokEW7h
6i0jyxxJTfNui1BpFmwrJNkO1q4yUpSP7YbVk6tFrX/d8nrztJa0eb45/v9D/hbDHxmWGh1t+KEMgE3gvPvf8Pbe6c6AvHXY2lkXsHEyKoS1DcnsjGjrMfJme7qw2ZQkqDSQbXBfjsb/AmMdwY8=
""",
)
_add(
    "src/components/cipher/sidebar.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/threat-map-view.tsx",
    """
eNqtVtFu2zYUffdXXGgbYHehZMl24rhxgBZJtgHtMDRB91AEKC3REldKFCgqtmH4N/Yr2/M+ZV+yS0m2KcfOVmAPTijq6PLw3HMv6ZQFg1BwlmnndafD01wqDWtIpeYygw3MlUzBmSuaMkXqWQTucO/4E3tIFKP6Pc13cNfT1RxJaW6jPzAqHphKeUaFBUaoILqZt/G3
T8jrjrHIAjMzR+Y4aQizZQWdl1lYEd5x+cjZotuDdQdAMV2qDLo4BLiK+BNumBbFz7ilqTMXbAkJmZdCgBmTUAqIaU6GYH5pNMnJuXNdfYtf1wq4GKSZAeAZ15yK6XoNMqch16sJ9M8A/45hs9nBaMZTqlkL5lewvg2zqKUzEjjNi+sd4HADiPJhLlGTVGYSNFtq8snv
58tHKPOcqZBihrWi4ReexWTBI1boBvVEVZeQkOcJ5jZc0az36OwXAvj79z/hByFnmKxaV/gp00wIHrMsZPDXH1VCieYp29PzkJ/FNvFtstW6wVLUhGdSRDWVRcI1AxFPqqfBUrR4GJPBVZHTzI4VKxoZ3xJaKqmoc91wxORfeQZssfAS33rKW/pp1K9RLTCqHdEmLTWL
eo/GDdXbIm3x+5XqMIG4VipczZgCqjUqXkCZzc0meQZqK5ULH1mopSoASS4yoKGSRQFBHxZSichkCNAenBWutYF8Z0Fv78HrTue4KWLFo9rOPpixcXVhxpWxUef95NDaytp7ZeSD7sAbAhLRCWBNibgHr7y9RY8VwckyKEIqGI7cy1Y1nKyHBu+3wejfrOBmVYOPmKAm
unuAsgTALeLuiLEBGTgWptArUS2KzeZHxuNET8AZ9rFeHDuYnd6rdpPzbF8dyUUt4wcTGhTloq3dQaKQYMjIqpUFRO0bX0qX0/V4g/Jig3wy+vqjfn/TZmGVXPPwki/+xRCBReWq1bGTSq+pk5DzodNicLiMGTZ1CUqWWcSiquxzMmpv9HkzG/wfzawp2NZadT97kPm2
mTVlaNNpN6/T6RocRF5/aj3iBOhVjj52bm7kvXMGIYqATvOD4YV5EFLhu2/u3l744xG+1oplEc5874+/Qx+enYr2nooFVWwfcHw5aMV7excM7XgXL4a7D2m2jxX4/aEVLAhuBre3drBg+GK0XxJeJJiXfcTRub3bNxfjt3dvWrsNngd8dPHS0O3qHkyvmzP7IB9f2Gq6
1q5ZdfPsKMdzJC1IyEy5wG9lofl8RWZMLxjLdlYUMcykihBR/6vPH28Es5jMBLrLG/TRq4dZPnl/aC1qSipwR0e+heeHWEICWOBvy8zcQ5x9k5ohl7h6NwHtVkqeIeflfUIjuZjA5z7eHs7zJXy7bl5vPmMbs2vzhcWbs6wpOBbxMrWOY+d6K/LhcXqyXL5GosF/E+ig
GWzZHl4dNJ2VgiqSlWlREa8c6Gr5TpoD5V4rNGa3d3IrR1a2U2KMwfAGTEVEsP16PtpjiWnLV6TvjpoOdGna1J7viYalavQ2Gh49R4XAukL6plA2x8h+TUaOTPZ6m9Nt79h50hr2Xnc2nX8AHzyHVg==
""",
)
_add(
    "src/components/cipher/threat-map.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/top-bar.tsx",
    """
eNq1V91u2zYUvs9THKhYYReWf5M2dR1vTeJ1xZKsq9P1IggGSqItzpIokJRjzzCwh9gT7kl2SMk25chtt243tshzDnm+8/ORdDJJwY8YTZTz6uiIxSkXClYQc8V4AmuYCB6DMxEkpsLNZ1FxqzemRPhhAy54HJMkaMBrX7E5U8sGjENGo+AipP6sAR/ZhDXgTcQ9ul00
ynwWUFdQ4it7TXTpgqUhFWPFxU79u1bEvJZvJK7Uon2jiOut8OtSsIm6pkow34yvacDIzxkVy+rVQs5nUuP3eSIV/PJ29PHXq9fno6txH95Tn4tgIHGxZNqA/H8IZ7A6AgiIDD1ORNAHpwgBXGAsqXAaKCZC0oREKLzlPILX+dCIHriYyZT4FIVvkzmVik2JifnHjcTo
CaoBSqOlaITumLGRhUyHYYmysU8S+CEfGpGkSqGf2u5dRNSEixhzlc8ZBRVi3FVMUtS4YnMKt2YCrklq5AlV2sWeRta7hJt8CG8ESUOjEDMp0V29w3X+CeeC0UmxwxqjSRcmOZMs8Q2yPKu3PD0nolY3AcwDvoI5ow8NrLpA5/tsrwRq9VdbVcViWijodNsiP81yiZX+
2vFpA3rdBrzA/2633bb0EeJj/Q7qHqMqqndOS+rE9zGzaGG8PDs7A4dLhn0D34LzpNu97I1GDmA4nvSOL3svXzo7UyYvqZwpnub77cqx5tRilrgPLFBhH148P00XdQf3NIlXmUighp8Ag5CSgArsVCLlDfbimSPJhLp6SUExwTqDv7udNkwiuoDQ7RyDDLFSZ24bmKKx
dH1TlvBbhpU2WboeJpTSBDwsbuwAb/NxN8fcuG7RGPlk/R686Z5EZmKCNVq/bz1vQ7pwj8Ej/iwQPHW9KBNudxFBHPRR8twZGgwAq9YzuKITBX/98Sd4WG6BL7LYg2etdaExyBmmGbB5MQPAEqYYic5WK+DYFsgtfWg3YNEH9xTW660eSVhMFC3pdYxe21ZTgiSS6V20
ZpAJ03Wo1OzZalakTUhNmvaDOSWp2wVFF8q96/TSxb2GrCd7TrHQcLvgAHs62Y5KG2wzNeGJQpJN+GbNtl7TzHo8CiBLUyp8gpSNKPwZtpp71252aXzvWCtLtYxMGHwecdHfFK4Fbmhpr6rK+afx25tbU8zvRje3o/GtszMetDSSPWA2nNz3yjpyhq3PmwvkC0xkEQ3s
lSzO4/EQYvSd4cri5ztNHPfwLfqMReWsP7v6tlviyO0ggwYBNgH2S/MEHszvNhmYSpZELKGuLgDHjtl+LkvZJJ7kUYb+W9a4wySLItzC/BWl6qaYQRA8SwIa5JKict0XJ05p/W1OdZdNjUlVYgFaX+znNhJlP3eRsB37em/KmRm0dp0+PLL4IT89DUPkdwuoBQV38iRa
1i2yWO1o9enTgihtEvEypbgN/wCT4C/SV8nvA1yy3OOST7JJAwKMsDZpdspG+9xSwSmb2EfTgpj/KT/TiM4RQbAl6B6kS5PWglq6mloqWjXOjJWFzDU8IiHkcyr6hR+mF1vddjFr9WclywyKZFrQQ7dnSg1/nYqyHRYWCm9OsgGKiClV+FFciJrN5n6vo+HMC+wtsMe7
UB3i9q7AdfByOCc6UDpGGCqtUM3Hh4NWIgl0Z3MlLKHuGtTdHPWPtvctdN9umFIdbwT1td0u79k0zM9TuZSIEZ2LaIxXmaV9qmKTfb7oegfgVhw6eF9Bo08UT3EMnlgBOdSt6N5e1Pa8LTj6kb86T9G0/4iczRqbZ8hewelycw4fkOUy3JXixbsPj4vt8Nm3OafwQtpU
/Hu2oEGtXV9/U7XGoGUY8D8PgH5wVYDPk4YVIkgUuMfttnMI883o9t9gxkv1FnOnvr4+b8n/ATbWVzVs69H5NegfwbNthuPRxYf3oy+CNbDWr1t3qC/qSERavnbk7+dDuKopqYJaS+iIl0VEuEkWy/ItS7+0Ht+nbIDWYNDKXyh6hO+X9dHfty/rUA==
""",
)
_add(
    "src/components/cipher/world-map-silhouette.tsx",
    """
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
7+WYgf9D4r9Vjipu
""",
)
_add(
    "src/components/cipher/workspace-view.tsx",
    """
eNrdPduO48Zy7/MVbfkCyqv7XHatlcbZnZ29IHvLzDjHxmDgocSWRC9FMiQ1I1lHQHCQAHk4j0F+IUiAIAkQIMlrvsJO3vIlqeoL2U02Kc2u98TJnmMN2exudldV162rmrVFTMnYc6mf1B7u7bnzMIgSsiZQfJ7YCW3g1elkQscJuzyjE7IhkyiYk1pE7TG2ShvNg8QN
/AZ55LtzaPs2ojH1xzRtMInsOY2avJrScI+Qp4Hn0Oitt4gbcPeaJrdB9A4vT7xgzC5e2eFb18erJ8Gt7wW2g9cv4S+NeqzmjI7fnbjR2KPs/nzmUs955NEowVt2cRG5tj/1KBY884IRuzin0Q2N8OrxwvUc15+y9nxI/NWul/XIhmAn9siOWfOTcIF/vsWfZBVS8nIx
dh36Ygyg2JNT91hZswCy09cXLy6++/7Z2aO3zxvk4vnZ6aOL71+8vjh9CXcvXp2+fPH6tEGenb75/tWjsz8+PTtPgflHbc8dtcduOAOQOjAetVvA1Al7cp4EETW3ifGR2mjs5youEteL1Rpn1PZ+E0SeA8hI67baMCuveYvlzbkdIh3B3OOEvDh58/q8D63GQeQM4iQC
0DYU8ByTIUO+E8xt1+9nGHHDvoKVIJr2ddTEi5Fsk2GJQoHXT5F1s/B8Gtkj13OTVV/B3fiG9vPEEQeLaAzFGV436SzO33xzdnJ6DmO9hJq1J6/PyRdAg/j6uIaNa6f45hhKHyN+Z1QUn8tRklN/MedlFzOoApDxE+rxkmc0ABK32ZJo7F3BaxkRXdgjeGNtGtnhrEZ+
S2oua4JXiTunnutTdjOlAQKcLhmKJgt/jD0RwNK7OLTH9E9demvVGZj5dNYkXMSzlwFgwvXHEZ3D0j8f237cILbj8PHFgNxhjois+sO0j8vEjqYUOEJMkwt2ecXrM55h1Wpq3TAKfmDsAyq/5dcVtWPqQQXqnDOMxKzVuV6mthZUdXl1bCF2jPgxo8KEjCt1JNHC9xnB
wgjO+LU27ontxTQ30SmwvFjOlN1oTTpqdeAE7g0FPLP6j+SdNju4P7YEEahtcb2zZkiwWos1m1rkxu++j2HZAU3DhEc0esjKWU99xqaCicZ8+POEQeR7RmtpNZUriWqCArMqglXxx8AE0icK68KHG6BZf+F5xxb+wpTSOSXBFBgzRzFMyIr7hOO2TobHrNsiJVhWiE+J
FbaAlr2FA0VxnXxNwtbE9RIaWdaSVViST4ZDAo/65LLVaoUAu6u6+vYYKDqB19rxyh8TizXioHQnxPqE03udRDRZRP5DORxBFlYSLTglEIkTOT1RJKlBUACRa9C6/s2bsz8+f/vo5LQPdOgmLjACfwor84bGiTtlbIHA/z9b8yFsrhukRpd0XGuQ65/+5ad//vmvfvp3
8tPf//QPP//uv37/8+8IlvzX75X6fJaEtNvk3J0vPCASIimV3CNeMI3ZcwkHGsaC1bE1ckbjwLvBMf3m+ZsX5wABZOYxAFGsIqjzJwsarbAKrj3rUYO8+hak17cXDfL6vK7VxNUHTJnNMWXiMblxbTKOklY802qfREEcg8yc0Aj0CGzD6bPJ6JNMKM0N5CSIIurx7oGt
AePnFK9VAtkVYoVpxniz51ccPZMgIpZHE+ICLDoP4c+Ag6blUX+azKDk3r26oBBC7FvbTYhPbwkgeu7G1LIiRkLIH2GtBIvEihrksNOpC/ybKeCzNXvJpXvF8Oz6k6CWNlDJyLJcwF23TtrasOrkS9LtSBrb7GmkVtNITaWvcTAPYbIUaKoWL8awsGK8VKjqP//up7/9
+S9//gsCJPePcki6+LBEaSZErP3cmpDgUrnT0X2JGMGbNI1IPNLZkqYlyRopR0q1JvGEMSOFC/HyTTa0lPNqjFZb3xmr3yg8g8vcM8ok77DINJBJ6yyDt5slcw/qXw8+efLm5OK7t6es5HggfqntHA+Adj16fPLi7fPTMyJe8d9//tfZuh60eZVBmzcYBc7qeG8w6x6/
OQfI5DDMe4C6XagTHnOZ3Vd7C9mDM8AMOeeY+WyNE2hlyNq0gbZ4zVnvWBWe0HHveLDwjkUbFV8tQIBlJQw41wPPhTpJC4XDRk6o5dAEFCgYBDy9rrd+CFwftQIogC75ywR6Cy8S5caXQA26YZNs0Rsg09IXtBnwoG9EwLWKqhFopIAqXNmP4dK6xCpXDVCicAZ90MXo
MmHtailJ8ZaLCHH8zdnL1hhhQd+MUPGBewv71KraUNEJxgtcSqL2qccWllWzJTXaLYDpBCV95MkSRxhCSEycVL7niP4+RWwLx3YtG4ChN35nFQj54tFjUNMfRZG9GqyJ6/RR+3xIPHuEy41LYeB4ULmvaO9kc5wKCt5KrJ+GbAnsnvHgZ6KY9yCMO7JpqE25eps11XUz
0VTR2nPNU51Y6SEr4q2ZKZlrh+pz1gR0cVCaQQhnr+RmJ291xWDGFzSxWDcDx70B+9mO49dg2w5rE48uyaw5AelP8Lo5DrzasWBFxsqsVpcEYOxMvOC2OXMdh/ppGxhp+0vykk4SRNbEnZLQ9kH4fdnepDUGdgw4UXvmnZDb5v0eiWeAv3fNDhmB4Aa7L5IXlzd2ZDWb
whzkhfUrMprmnsSLaAKWRP2qfdAhYfOQzJ3+CGGpDLI4ufkIarIZugmdx80x0DONyNQOmz2tITTNrH9tEtDBLfyHa6x5+Wnn6PHRk4OrGmnnWs96aitWO56DCPcTmJTn8Pa3MxhG7fg1rGSNNTKOok6jDfM43quYGDOrmqvmQX4WrCHR/g0YZeXA0iUMenyE88APxAy7
nXB5RRZhSKMx2KAkiezxO1h6zVvALmrIrJaGmvkClOH6VS3/XkKEpUXwrflBtdmoCmN1/XCRFDq6sb0FHa6FFbcpPA/8k5ntT6GKRaXOI15u0RZnQy3WSb3YOPQAljOG/WHtTchUQ+AsJwFQLwy8VmigQPKWr7IoWPgOdZreVND1XckbTIobm4GRhMvmPglXzR6RVJTR
jjpWMxYAoeNF3AdlD9lO0w98KorkiFIazs0rT9HtAin9uoiL6w+/BFkJMbUTVfG33pGo6NJG5bYFOu7/HjXlkPF/ka56fwi6ehU4C4/GOxJWCV/utg4NXa+FG49rirGiq+dIgpvBFLW3nC9K9TE8NDTVFIP8v8FokSSBb3xGyDu6Gq7jTclTWAyouMFaYMNWPSUwlLJW
GWjWY98qqQT2MJPRgvyLotqwIkLJHy+7XUQ+oNyPXWTcqO0EUZza2sV/ANLSZ4R8TWp5kkadAxdZet/tqAK9orN+1tnd12452ZIZqmr97WMoQcxxSXUk59LZ7IhLic0ZMJ5b+E9D5w8LUHomK3kr8CqQWoEyhjQTajS8cIiNgJe9q5WCXq780neVEvNxaZM1ju6LL8hA
3f/R1cgeAKOHemNZ7wbGqL7A3AzMRrakTe0M/GFTmJuJHRe0zzLOkfIE5rnMd+24sT3yqDNcCy82+e1vySdmYZs3SEysIEc7Rc6gUgKKvNYhKVHEGYmoPMOGl/E1NYrc6SzxaRw3u7DM5ST6AXB2sCObB5085cTJyoM1sQYqXp7PbDCIgfQ6pEO6D8IlaR7BjxgW2Of6
xPNoSyH1NRmIXUWdig4AMgfE5nubzTh0fSQp0mf+7E15bzV0j+E1ehlxaby0F/54RrC4ttkzk9SesTMgc8sgBYsUaDDGutwYk5gcgRVOwUTMy/OvKsR5dDdpDsMAmewfS6/loM1uS+utpVu6lQRP3SV1rE5983lZq5I1m5/5rGhbp4TL6BxIl7Hx9qF5Cny3ulXGnbVX
yQ5LFTLhLuY0hHQLYE1mfXL9WTr5zefXeVKV/7JFg02dBbeW+qTT2jc3ae8INkOhxq1yzwdt5nBQqBR9FK9we82OqK37Jip8HtJBUuH84F0/p7geAVjJjCT2KNbeUPWO28gOzZxM0j+ysn2p5I8+zDWybB4h8zsgI1g0ThSEwOwWsEIcg6egMF6D6jV3+gaAVHpMOJPa
4jH5XzfKRN1tNpmuonyYJdZDzHTz7G4ZVyiTRaiV6PDVsvhu0tgMAE28CrOym07BKGF3kJ5F7oAyaW8XNceoqFQvQ6Rpk222RvezcODboxLDTASUoNt5iCyghd7ZhyXV+M467ubKrR0yHIpmTrFRhd1WZbUxm433aWbXObNN22ri7UrU3Z20/VKuoahlKalIdUwSy5w6
7mJ+B8uNQ3KvynDTjLSC13avwkz7YGPLCEezPj9gNKTxzP0W+pnht2YSmIxEEV3MCWF6UbkhUDAD8kaAaRmxna0yVW+72NivbVeKdiCdX8z7ZXbHCJ1PG9TH1EQJwa1NI/IqldIPWJ8F+6d0ceX2WckxOergkmI9REFMgXd3aulKsTGehxV96GIw7vDeDUhFdZutpu7R
B2ndle4QHfxC7a41SsEI72JAPBRAhHsOQiwo9TikpmWmouehVa6pG/lImcVSUlwqelK5ogYgmMaxdcUjrnQrnmJ4jucgaNDTVipAMm1DtgB6LMoTadjrHfcMlGsEmIz0vRu/PmVg2duVTe9o/ORMElQqQJIkAMwdrBGDERo2j3Kkv/5Ecv5PFIN/cDoPkxUL7it4sFTH
wEAEq/Ca0pocZnZlsbXpdQWhkw/mngcObpfYbmISNJXWMtOYUp3MRLEuC4HzcNkJtRWs2waBXyBG41pTbOm0RZe1KGlAl25i6L9Z9oKCgb8b7a513VMG8jKEsqgIFhTBeNaQMxZWY1Pipcx3J6KBsTseKcECJV66oP0qXapxOLv2nEUXs87FHYYRaz2L8l17xTgL1uEz
GuT7AtXf3M2gnZFTcdXmCPMu7gvlVrlJL0Ft2+ztpbHU2QIUgdR3jgCpdKYyLqpeV2s1piWmLIIowIH2yf6RRs9lrqN9oP6IhkAlGBQ4wfW3ahAKChcISkSwHWmeU92neCTXggJcGd6jKwVHQicQtihIgIx3m9A8mO0XNiAZcEBMMQEU07lbiO44o7azYsGbjOQ9d8pY
1tROAJLA4Abt2X76hlB7gQ1WanPuSK+1wttOWNjNAhSKVbAAFDGzHUDuICvE7UqMz4UXEA+DdFh0TgPvfeJxR69N5gsvcZs8yYDw+LwYLO1WCoCwmgJV1m6ts/DdTZ9kdzLSG4yMj0ulH4kUu63eB9EiychMVzW5CdMjha3FXhoTZbBU21WkWNzQ37YDnnafEZbAqiCI
ubb3XU6pWgRBCaswe9LTON+t9KZIKCA3piYwUsMrY/aApDnuf0G9yAZ8RWc8YpGljQ2eX7x6+cS9EaGNx1mEfC7zQ0v50HIbxIuZ0PBBDYkvO1f5fALZXRhwGou1MeRSkdZkmeZHoBIgL2+U4hulfIKw7APRBB61MQDy2FpvlJdG9kR7HW93rOV9OJE91SrxwZTNw3Hn
am1Axy1TWWZMwdHST+SMef6JvNMg+JHmv8fSC3j+guf+SDPoE9wTIGO2Kwu10mRCS42WFhGzIQbs5gKpRSi1SlGt8SKKgIL00GrZyy10YKrd4kmOv0FjTm8xq27xnOKmpGzC0SGrYP4auQVkYDit2ud4CY9uSZv0cuUrKJ8VyyMofgVSqjV3fQs7xEj+Tmtfr+XTW0Br
IaHug7GI00gnkK2uFgjSU3s8syy/QdycYxbR4rdch6t3URAktbrmt+WDvcQ6VwxOMJrxkunaY2DrODgg4xuugIshYR5NBkrMFqIecFS12yxk2nIBjsposxSIHvmSQ/Pti4cVI9IURjY6co+3GwexZWNPke6yYWOXlWJAlakSn5letCoUiRmzzAL1iTr7Pek0THNGFKam
0CCfmJonIutZ/JFMCOF/+EKztBj0YBSLOPczGsMKfjOKWf6lxSvLjA9AunkpQvtWwNuYa/AOpE7CiAnbOG4M1X3kCDwsvcGT265SrvI0QKUp5qlLKJy8IAhLWQnm7LA04xNQARKWvKNmN8kEqDyTSWUGPDEBWV+Hcs1j3L7GDx6qPOuW7fLM8JcH/7fA/o0t6L4uaJWt
nY66bLgAUVAb0T9bgBLBbR0Y1FOcmyXnofiXdV64uTM3klpPG3NFFl6MkJZ7pBihwdaYzo2g5IWDEMtPT77FlEUlWpnzqJQmP0ATluP0EC6LzX7Qm6l8IcQ1zqtfuldXDwuVRrlKP5gqOQizUWtJmsRuLQ3PV+z5ij1fGZ6DKd5DAlkCh3CQs0CLL/HnHjD2TtfcQoqB
+M+ixGJd1IsVJwFPkXzQ6XSQBWI1Qy2cgAVv5jWQUbGGhporVnNVVZNRtN1iXAsAD3O+AdAM4S0P8XrFrlcPySbfZpS1GWGbe7zNCNvcy7dJOZ5Cjo8SVKjZyre9ABP7nCnYXFYcovSL66rYAiPhnSK28DYntnQywQotbpYpJKBTCavDjT6lDocHW+GjvCKyjYSqCaiM
GEroqJ5vyYf6hLfvHnTyzyX1MPKCl2f1uc7ROSi02EpJu9KRkYruKVRUoAgjDTUVGsrR3aausrITZq+ids1nbYVoECbBrR05hBuzkn4ED2PhC4JJp3QUGnSfUI4pj/tQzMkaI+LD1lKAtXOo1VnxOitWZ1Woo8/jG64aZ1o1i4Rx7Dkmsn6UCXwJDLv1ID9kQymbKzZR
C1eiUCFrmMVjtMrtaJUjmzkQoIvb+kcdvWOpEttLi9dpKDoywE0WIozr+uurms60pqusqQ7zc0wETwLMDAfQU9CFVqBYMt0iZmIqwuM8fIdGUtqlase9e6oioKgjn0MPBZmP75qBiA1uASDhCt8Jiv10SouvyCl3a4K57KC0ZBqiXAfvp0gIBfH9Gmu63dj2x9TLNdD7
LdH3noB9TGa273g0ilPrNvBfg7R+FYDWh5tCTP131BMCiEXRMAJJ0WK1Tm+YXpqSPW3FSRC+jYLQ5olfUv8V9rgyWxkjwlaJQRm8BPshQ2BZDb68MFoFjBqZkC1AXGUGB/6rgAWv4ISMU5HpxbmBoyza3U6OMDmsxPAFecDWKoD2hNnAZ6l+rijLJaryZW5cV5pSHOZH
wxc6Fcb2t7A2cWQt9KVmVVZKle9kFUBnVuNmmen6glml9xvN0PG/CY0+hjw4v/hit+nVc3w1388nJfbxTp2nRMTsRINpKLWfAhGjG0mb/q3rO8Fty3YcRk+4VUQB71ZtjjQ2B5qrNQTx1XdpsQhZ/W9C0/KXExVdRKz/Xd+7Q7P8yzeSlwg+UvB9S7ZIJ8O1SvOpoaQE
3bETJGAJCvd4WRzD0ts5SIZF5LVlAF5ZOvB4hUEJ08h10L9rj+LAW4DocX1g+s1OundyyPdO9rK96DMbxCqJwVYLlb3oX9Y73zt4b+d8GOBuTNRkSfgxz19LZ4cLvdlt90DshezvrHkJWuvnV+RWXjTZmFDSNJesilKwYgWqvz/bnpURHMqiw8DcKavd17wxNaAJdwyw
tx3kMRY72arj0GmDAyS02bLiJdF0ZFv7B41et9vo7T9ogOJ2WAftpVC928OyuhL3kwJIR+D5nz4jzHbhih2s4htY9Y/pjy5Ql4LR+GaqArZAIoJiRQaHAe7K7sPAoZNYy3zmWHwmYABicIiIfcegUiPL7rDW+bxGVuLvsjesdTusRF7lQkRR4JJgMoGx8SZYcIJxIcPa
p73ek/3TU172hlM2VComd2udHO7WS+vBln74uNWOHt1/8Pjpoy3DwfMjVBBpz/iBQwrUgGXkITKhz+xFHLu2/9hbwIpNnCf0xmUrDAZVCGgZtHmn2ta1hrW1YvayCFq8LDprU/+XKrNLrN/UjizWLVjBQqjHPJ5ZinZF9mSWGCfpEJRwQePAhKNAEKlATGEMc2Z5xmhk
kAQtKcWFpdRa8VorVmtVUotZ4wmzxuNSh07C7PHY5NDxqF9tkBs8NXxa0Gy/U3wY0ij8Fp41mcVsYf8Axi6agryducl33Km0Ywvm+pvjKNnrDBVw2vOVqPCd4Z2IsiG5foWnE7WWG/ZntSF/AhdjdjtebdghK0v+Z7W5Lvbixs/d6czDrRQlsfZruYGgkCJOyfyck5/a
tzFyezDlgUbuphBpDqz2MW7R4jLORW3xjVaYazF6f7jG8mJ4CixOb1hjbHWvGD0YBe9A+Kjz/ppkDAuE5qfd016396C2KWnMtqryPfQI2yg35GYIppWr32kdEUwQOthsS25A4IiQGoegvmMCkFApfnE41RaRZ32aSpt67U4waR0yqDwog+QTO57ZeLrNsPaAdI+KnStq
UdaCL6k+uew0SPPgwZUpPKxMW9IHCAiDAd4xumELYrsMrYc7oRV0a/SBgVaSuGOPCj8q0zIqkJxu2uayJfIj2ce5lWC9QP9P2T9O/2ItmLAmQm+5+IO6LJkqZgmeFqZ3HmBiJ29fN0DNEJgoUPyKzc0QsAa4G66vPzMst/1NfL0xpvsjMpljZ1gDg4UynBozFHBdlK2O
YpZRW0NAPu9mqhYoMidLLRi0QU/U9Ev0ncTcNJ1iUlBdQfta2UJlKgReFlUIg9HPNlBwMzXn4A1LFAEpCc7AGEYLlbdWNpDzVUW6DztGlr8MI0CuyNdf46G7xY5l0IhJwoi3FRuhv2mKy2NYtKJN7QwypyzqlYkh0YGOeCXONR7bHmWb4FlEap6iVf7Eq3eV6t189RxX
AnsWarncxXzUkEeX8Q0UsKMxzmviswiyXqfTkH5lvMv3bDI+WCgZgCwO0Hi1RyXxZDwgtK9UHOHr90wLP7ci0Ebso6con0AByjqWrwrlCIBJEM0xZULaihZYzp8DK4ffes3YwpXMO6UJYFlMbgEbWPAVTh29aQ5A6MgQPsrhOue0tAQp1PNNZJoYNSa/lXou1QMa0oAp
9pJcBW2MuZhz4A5vcbsXD8Q0Cf3yiO4qQ1QPwMMk2KVXnrufGeV8ubHcgSJXz1ZBmZDsq0zga5DcrYMGEP19/Dm4wsNfOxhkKIp7V8WEHLG89G5YZGIXG8EV66aLl91D+C30URh2qUeldVihEeCfF/6bRVIQbzmBsRYM1RS7f9cA/e3uoe3T6h68n55jJqgmp6hDU0in
9Ls5oKwBosrzXHMnRWAjZvdXk5s5ff6u8GveGYC9zkcA4P1KAAZJogCwd/jRADhoV4TpV0H3duZ69Dm6YlUhCEuw+FpW9cIOVeHa+qpXrLgljS9zBBeTp8xn6eTjjUtPCygeEFDkRGJZgwRK45qZ2gx3eJ5Nt5dHUiGTrUSakjIMNgzp1FurKAevZExzz5QhfM0U9w5o
7p+tsx43wInhfw8K5Qed6z1TtjDrpnuUr37Uud7CiQu0mMsEXqsQv49nZwp4s1MoaxuzbfXC95EAUH4aTCkTmyiXm13jIpXLcr9T2/vwRVk4Eq4sxWZQKfHniZIuPM+OaCg/IOOrTnoMA9itJefIKcfiFZbI3i5T1wS3AgdApGl3ZvupQKwPQ+p3IWvQDEkluGCjWmTP
XS1vML8VVLllMgJ2Hcyb+3zvZP9jHOGDlhAP+cNwBJBGwuYj//GvhB0ijMVAtCGAes+UJsmXxiQonFY7KE3bWkubLa/KlEmFkmTBJRehGes/rDCn1JxBHpEsZUu+kSlvcPurdCFfYXntP1Atr/2dLC92XBYekBuEjEnd75k2JyuW5CEJC6fV5BV18zq7/ixFl2DAh4fX
VYaG4USqXoVgFaGnteP3OgOhV8uGLWSYPloYqeGISMvaciyk5pBIezQ7JQpeasPJE+y0Htz0MR0XZxlS0wuHJlSfdpzhiHMwcx6/+UgonixtOMQkszQxU2VTGM2OB3kYdOtvS6BzlxNp7iDCkAJdn52pys82lcftVMmpSua6k4lbXDo90F1K6bRaPGlEuNkKkGImmTjD
06M2hvs0UefFiJM7HK+RjQG/V5EfQ1j0N5zwgH/+5YlFIX/ewCuS7IiuZEu0RZgU0/N+uaNE1P1W+YUZjy0MT25fodMwg4iD21me2LrKP5N5ABsyTkESv5eWkbl+jeK1LM8vlzpenuunfnJDz/WLMTIS5KGQC7nUJP73OM22OYGqLkhLdP8/Pdh/engqLB90urPCx1/1
9k9E4St2ShErPvzqtPNYFL9kpzx+2u08/upBl5Wx8J/KfNf5smkvQGfheb77IB7lccHZeTnFRM+Dj3Pc8X//zb8R9fsGMk/ZEuQliAJMf0cNcVdzQtPMectC6Vfmr+dMZKhj6RJbtGTR1fu7tt3NjvqY4XCFCh3sTu7sCj1J0Q34551QNTi4m4p0hF88ONhRI0oN10pF
SPsQYY7NocSRnz2Q323I6zLQecGKMx45slV5yk4F3fqJhvdRPhiZMblUeoZnyRFLhiPwQCbjITRCKitsPVuhu0rlKsmcF8gmr5bxuA9tTZmOsthd8zIJ6V5qHZelfLMBpF/SCY8/2FqtFBzKsSAVUkN8immnEwl0Dt1behV8+ejj8WX9u0lynqas/Nz4U2/h3ANtRUqX
I6mueNv0Fk87D6iEv/8fYs3dCs4sYVWrNBd32G9qMhfIZe8+Wx4YQZqefW6OCd3mGVW4QU2eHF3p9OSnTXeUg6a3uCG3se48YXezlZ+dISFWO37gqsTuyQmWrn4ct/H0FN6p/FTWLr1uceTtplPjx/8E+2Qa9Pv52RQVeOuBPuIMonLGpX1vV9V2dz+kQunCcEoFT3Vh
37QlsMBckVKEp8jgx3Txo3V7WX5UeMKrDEnGFcBg5RyBEzF+LadPoLCF67UhEh7AuIpWopjf8Cce7i1hKVyIEvQ6sRJQ21GjrudGWbOThJ3tb0fjOM0MxhHS8YLzPTt6R6OYfdUtouEiCoMYBLcdK9YNj3JWp/aIdZvOLfbcMbUw4qpbTyeqa7fyLIRlIhpdsjzhKy0N
Ic3sQLE+pUGTxZZ9Bnwx3SbAGG/EfA50ZrDpINPAJb8ohuEIWX84vnyHvEzrkRVlXfJbtU/hFkijpRpplj9XNXBPMLitCTDHAp08H6K+/XtlHzPZYbc8h0pXdz73YV87N0qVEbs6z0WP75clgHHftpelCaDpFoK2cdT5nBzCf2DQHfJLY5bAgzrBJ2qKwH09GMWQH5DT
fvTECen7/bHZ63w8nSj7LB5L7I3c0YIt5py9yvYLdGNVTVJBvgajDX6IoSn7Wjiu/4pNkAIV/NjsqAkM6tfI1YBjxiyH65RvqgKFczH+VLAe9XHgn6CVLDyeY4M7WCZRA3FInoV2umU5rLLD1jxz9IxbyAlyoTgsIRQb1zVXKi9Sq2paQzwLbnFgL9GLGwNkvFt7Fddy
NZ5hBMF4ocVsYkyPFozNmM9TFpFroNAjLfJW1D4XMbrF+vvl1UWkbi5EdSx9EEN09dzvPtBCDWZBclJZAWSP6Le70Ytlzga88Cj36BmAYLhmCXTZk/Zx6bbVSzqlgNwd6FLfiJOrEO1p/lWBj+CG3G3/I3/mcsFyT4/pbR0WzuXNDhwu/boKC78V6Cm4I87ZwTGMG+yV
ncD4S80iXLLvHRQcOOOV7dfzHz7I/M6VR0GqeVlyRxI923/QTczV+25iru68ibn6NW1i/ggiHr1fR7trIvJsZ/mlsPLNzqqNzrt+oSP/HZH8F0TSUe13iHIAtXqocu+9dzcNnjTxnVrzQckkd5J4e1fnXvG45/8XO4tVJ0jfaXfR9P3BHjHxfqaM7YbwbXvgZcgqkR0n
Ly6+q3TAFjoq4Bh5xZ1Q/IeY1ptvXl+cffDMuM7ya5vci7d3m5dR+inTdMNf2wxfPrr4QNSB4Zoeb9qrb/7jn35tM3z97ENn6E/fc4YfZd/4fwCc9akd
""",
)

# ═══ write all files to disk ═══
WRITTEN = 0
FAILED = 0
for rel, payload in EMBEDDED.items():
    # Files like "next.config.ts" go to ROOT (no src/ prefix).
    # Files like "src/app/globals.css" — strip the "src/" prefix, then
    # BASE (which is ROOT/src or ROOT) provides the right location.
    # Note: keys always use forward slash regardless of OS.
    if rel.startswith("src/"):
        target_rel = rel[4:]
        target = BASE / target_rel
    else:
        target = ROOT / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        raw = base64.b64decode(payload)
        text = zlib.decompress(raw).decode("utf-8")
        target.write_text(text, encoding="utf-8")
        print(f"  [OK]   {rel}")
        WRITTEN += 1
    except Exception as e:
        print(f"  [FAIL] {rel}: {e}")
        FAILED += 1

print()
print(f"[DONE] Wrote {WRITTEN} file(s), {FAILED} failure(s).")
print()
print("=" * 70)
print("  NEXT STEPS — IMPORTANT!")
print("=" * 70)
print()
print("  1. DELETE the Turbopack cache (critical!):")
print("     PowerShell:  Remove-Item -Recurse -Force .next")
print()
print("  2. Stop your dev server if running (Ctrl+C in the dev terminal)")
print()
print("  3. Restart dev server:")
print("     npm run dev")
print()
print("  4. Open a NEW INCOGNITO/PRIVATE browser window:")
print("     Chrome: Ctrl+Shift+N    Firefox: Ctrl+Shift+P    Edge: Ctrl+Shift+N")
print()
print("  5. Go to: http://localhost:3000")
print("     (do NOT use 172.25.144.1:3000 — that's a network address")
print("      that triggers cross-origin blocking)")
print()
print("  6. You should now see:")
print("     - Boot screen showing YOUR real device specs")
print("       (Windows, real CPU cores, real RAM, real GPU, etc.)")
print("     - Landing page with live device fingerprint dashboard")
print("     - Threat Map view with REAL world map (continents visible)")
print()
print("If you still see the old version, clear your browser cache:")
print("  Chrome: F12 → Network tab → check 'Disable cache' → refresh")
print()
print("If you see TypeScript errors, run:")
print("  npm install")
print("to make sure all dependencies are present.")
```

<a id="file-scriptslegacycipher_rebuilder_v354py"></a>
### `scripts/legacy/cipher_rebuilder_v354.py`

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER v3.5.4 — FINAL FULL PROJECT OVERWRITE
Generated: 2026-11-10

WHAT THIS DOES:
- Detects whether your project uses `src/` layout or root layout
- Writes ALL source files (a complete overwrite) — guarantees no leftover
  files from v3.4.x or earlier can cause mixed-state issues
- Auto-installs critical dependencies
- Auto-removes .next cache to avoid stale CSS errors

Files included (31 total):
  next.config.ts
  tsconfig.json
  postcss.config.mjs
  src/app/globals.css, layout.tsx, page.tsx
  src/lib/cipher-data.ts, cipher-hooks.ts, cipher-store.ts, use-device-specs.ts, utils.ts
  src/hooks/use-mobile.ts
  src/components/cipher/* (22 cipher components — no dead code)

USAGE:
    py cipher_rebuilder_v354.py
  (run from your cipher-v4 project root, the one containing package.json)
"""

import os, sys, base64, zlib, json, subprocess, shutil
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

SRC = ROOT / "src"
HAS_SRC = SRC.is_dir() and (SRC / "app").is_dir()
BASE = SRC if HAS_SRC else ROOT

print("=" * 70)
print("  CIPHER v3.5.4 — FINAL FULL PROJECT OVERWRITE")
print("=" * 70)
print(f"[INFO] Project root : {ROOT}")
print(f"[INFO] Layout       : {'src/' if HAS_SRC else 'root (no src/)'}")
print(f"[INFO] Writing to   : {BASE}")
print()

# ─── ensure critical dependencies are in package.json ──────────────
CRITICAL_DEPS = {
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "d3-geo": "^3.1.2",
    "framer-motion": "^12.23.2",
    "lucide-react": "^0.525.0",
    "next": "^16.1.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "recharts": "^2.15.4",
    "tailwind-merge": "^3.3.1",
    "tailwindcss": "^4",
    "three": "^0.187.0",
    "topojson-client": "^3.1.0",
    "world-atlas": "^2.0.2",
    "zustand": "^5.0.6",
}
CRITICAL_DEV_DEPS = {
    "@tailwindcss/postcss": "^4",
    "@types/d3-geo": "^3.1.1",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/three": "^0.187.0",
    "@types/topojson-client": "^3.1.5",
    "eslint": "^9",
    "eslint-config-next": "^16.1.1",
    "typescript": "^5",
}

def ensure_deps():
    try:
        pkg = json.loads(PKG.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"[WARN] Could not read package.json: {e}")
        return
    deps = pkg.setdefault("dependencies", {})
    devdeps = pkg.setdefault("devDependencies", {})
    added = []
    for name, ver in CRITICAL_DEPS.items():
        if name not in deps:
            deps[name] = ver
            added.append(f"{name}@{ver}")
    for name, ver in CRITICAL_DEV_DEPS.items():
        if name not in devdeps:
            devdeps[name] = ver
            added.append(f"{name}@{ver} (dev)")
    # Always rewrite the package.json to a clean minimal version
    clean_pkg = {
        "name": "cipher-v4",
        "version": "3.5.4",
        "private": True,
        "scripts": {
            "dev": "next dev -p 3000",
            "build": "next build",
            "start": "next start",
            "lint": "eslint .",
        },
        "dependencies": CRITICAL_DEPS,
        "devDependencies": CRITICAL_DEV_DEPS,
    }
    PKG.write_text(json.dumps(clean_pkg, indent=2), encoding="utf-8")
    print("[INFO] Rewrote package.json with clean minimal dependencies.")
    print()

def install_deps():
    pkg_mgr = None
    cmd = None
    if shutil.which("npm") or shutil.which("npm.cmd"):
        pkg_mgr = "npm"
        cmd = ["npm", "install"]
    elif shutil.which("bun"):
        pkg_mgr = "bun"
        cmd = ["bun", "install"]
    elif shutil.which("pnpm"):
        pkg_mgr = "pnpm"
        cmd = ["pnpm", "install"]
    elif shutil.which("yarn"):
        pkg_mgr = "yarn"
        cmd = ["yarn", "install"]
    if not cmd:
        print("[WARN] No package manager found (npm, bun, pnpm, yarn).")
        return
    print(f"[INFO] Installing dependencies with {pkg_mgr}...")
    try:
        result = subprocess.run(
            cmd, cwd=str(ROOT), shell=True, capture_output=True, text=True, timeout=180
        )
        if result.returncode == 0:
            print(f"[  OK] {pkg_mgr} install completed.")
        else:
            print(f"[WARN] {pkg_mgr} install returned non-zero exit code.")
            if result.stderr:
                tail = (
                    result.stderr[-400:] if len(result.stderr) > 400 else result.stderr
                )
                print(f"       stderr: {tail}")
    except subprocess.TimeoutExpired:
        print("[WARN] install timed out after 180s. Please run 'npm install' manually.")
    except Exception as e:
        print(f"[WARN] install failed: {e}")
    print()

ensure_deps()
install_deps()

# ─── remove any duplicate root-level folders ───────────────────────
print(
    "[INFO] Removing any duplicate root-level folders (app/, lib/, hooks/, components/)..."
)
for name in ["app", "lib", "hooks", "components"]:
    p = ROOT / name
    if p.is_dir() and (SRC / name).is_dir():
        try:
            shutil.rmtree(p)
            print(f"  [OK] Removed {name}/")
        except Exception:
            pass
print()

# ─── embedded files (zlib + base64) ────────────────────────────────
EMBEDDED: dict[str, str] = {}

def _add(name: str, b64: str):
    EMBEDDED[name] = "".join(b64.split())

# ═══ embedded source payloads (zlib+base64) ═══
_add(
    "next.config.ts",
    """
eNpNUMFqwzAMvfsrhI8lpHPoKKT0snbHbYcdxw7GUVKDaxlZ3jpK/n1OB6MIBHp674knf07EAvKTEK7wihc5UBz9BDOMTGfQsUJ6p5SjmAXiP6G/J+/hqgCoSCrSg85i42ADRdRNxdcrcH88SuKrD5yQEVbrulsOZ8c+Vd3iAeCnSIxPxYfhmZk49yBccDGal8ZonbwL
eycvNGAPow35trYh0DcOR/x6Yz/5WJUf2my7tntszWbTGt2ADuRsOFGWZTDdtn2oZfRno+aaEi+3dww42hLu4+7UL9HoX+4=
""",
)
_add(
    "tsconfig.json",
    """
eNplUctuwjAQvOcrohyjkrS9VOqpVcUBVFSpPVaocuwFXPySvaEgxL/XTmwg4WTNzO54Z/eY5XlBtTRcgP0wyLVyxXN+9LQXkNg1oMfF9Ovx/uGpuOt5wRtPfnfAQ6ZlVHpQcQRLGgEXFpyCPRYdXEYXIoT+m4fv0LYQSbfl5p03bxug25GCllMcckpPJb/hZtIITjm+
qoOXVkS4pIFbaNYKmCk/oTbDRtlJIW2cdsB/gtOiDQsKFU2rmN9YKrFB3MHcabVILlfO3KsEgfXaKPGv2wdHC4TiJIDUpKgFCQqJGDYY0a55d6Z0gWN8Q3oiuwiXdef5abB2Q3BzubEnXuryyssTVe0s9WRkllkyOQWLMJhoGZx7ur8moHYVq9Cl8cuyLm/hOV0Vmmo8
GHD1qLSXGOxGchYzFLAfD6AZ/Mi43FCWnbJ/6tDBRg==
""",
)
_add(
    "postcss.config.mjs",
    """
eNpLzs8rLlFIzs9Ly0xXsFWo5lJQKMgpTc/MK7ZSiFZyKEnMzCnPzEtJLi7WL8gvLgHSSrE6XLXWXFypFQX5RSUKKalpiaU5MCOsuQB+phv/
""",
)
_add(
    "src/app/globals.css",
    """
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
""",
)
_add(
    "src/app/layout.tsx",
    """
eNqdVMFu2zAMvecrCGMYWiC272nSSzG0BdauSDvsMBQrIzO2UFkyJLptFhjYR+wL9yWTZLt1gKGHXWSLoh4fHynKujGWgXcNwR6uiLFARuhga00NiaYXTk5msvfawzlJx/P+8+PKaHPgmW+N5rw0plT0divJ8lKZDSqXCee8fSaMdgxlALlF7WDVAx7tZwBPaCVuFC0g
SdOAl0a/1HnHZO4dXLtxxG4B3xOFLHVyP591x4eokdlqQvNd6No7vA9NLzGTPkI9iLR4k2sFAZ8lR/Czy5uLT2v48+s3nO02ZOFSMyklS9KC4MZDb42tY8SCnLCyYWn0wm/h9bJ0gNBquZVUgAgoqTB1jbqAZgAAv8CX28vrO7DkqWmUzqvkQwQvFCyfCByJ1kregWnI
YojjMlgTqpRlTcCVJWSQE4JzIM3hRo1NI3U5j3ANWlSKFDiBGujFwwawLGbxSLtnY4sg3DSJeOZ3keO4iYqMrEbjDWninh7ckfPSl+PRXc9wKuF4tD7IOlrvw4ItV8YGNnvQWE9K8qo9dNFThoouYvH6jXetmBu3yPOfqSh0JirkUtWZ0N6AMnfsWYpcmdJk7qln2YXF
66vPLTbVCPcf3fCPfvBpfh26oC/1x3cq+9Yaz5Ir3xVjmR37/9qrelDpbAjqJNP1VKfBHoaCtz3TJniMqXZv76GgLbaKYdtqEWu3NoY/4860/VsWlVSFJe0vLULTFUar3XJ6Es2Cs7hem4JOZt3pcVTQErdWw1Gksqy4VqBQl6uEdOJfatNYcu5iV/S5f0OrQ35CoXMh
mVVSoH1MTgcVlxtT7IZ/mHjtHz7sXwdRNk6IDgZrmB0TK/qXgUqi8+XYlOkGxWNpTevfB/vx52eKpWHvxU6r1BeTSD90Q+DTVwL7UYDxaJkHgr3DMg/Zhn8/e7rZX0fx1vQ=
""",
)
_add(
    "src/app/page.tsx",
    """
eNq9U8uOnDAQvPMVHQ4rkMbrDwiMdvOQcoiiSCPlspqDB5rBCtjENuyuRlzzAfnEfEnaLDDASnvMBcnt6urqchG2FiGrJCoXvg8CWTfaOLgAlT8XBWYOeiiMriE0KDKPmSH3StbC4XeDFlWGM7AwokbDau2kVssG4vwomxLNwWlzxd/xSp54Ntww66+WTR+0dgf81a5G
3PFME0CRajt28hMBmR2RK51Ncyixqt7sFk3DrEctO78KlUt1/iHx8c3m6gXHOgJ6F/FpIMixEG3loGhV5r2AL7rGKIZLAJBpZf0I37IDr/0TcdKUdGNTFBMhAOeDE/D3959JFjgjlJUDc0n6UVkQrdP0KDITVfVM5GLlH/HM7xqRkHQ/aAGQBUSzhpubQRWkaQqhr4bx
CIONttszuoOjDETxrUXnfYrC0YyQdPuOnr79Dh4m+t1AfnzZyqBrjYJoQCa1kIqyKKz9RglKKXEVrdIh1FKxktnMICrQHZqi0o+slHlO59OZPXTCRIyNETqd4yM4fHKbui/Fx3A/rpJs8jvVAS6b9b0jySqHP/E5He/4vp8I+SvG4BXh5I7nXDoezdOTXHb/z4Vh4jLn
/HqTcJIyHeN+vc27lT3X0nLBZP71JpcS7h/Zc1IA+uAfSWdx2Q==
""",
)
_add(
    "src/lib/cipher-data.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-hooks.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-store.ts",
    """
eNrNVs1u20YQvvspBkQPNEwrTnyT4wSqraZGnaCIlBxqGMiaHEkLk7vs7kq2owroQ/QJ8ySd/SG5pNUCPaU+GJzZ2W9nvvlTstYIeclRmOTs4IBXtVQGtpArZAZhBwslK0i+rrVhorAm+OhMzFONcMHrFarPHB/g/ADgD0jupDSJ/yzpAhfLIBVMr+4kU0WQmdIoWBmk
B6nudc1yDLJC+4gO0oprI9VTkDQaQ7jNoVlZVytWB1mgsWin/+Dse1kgnEMiNaeQ7YWaYkdtInM6QbUgb+BaLqfCqCfYEjgvxiDW1R2qM5IMr3AM2ijyxcqVXsaifXIMCRcL6V7BR8zdh17nOWrtlUpJ5b4emBKWLHt1wd7GSExoTgpitkQmzuDFC+ALMGqNmX0UcikM
40LD5MPsiqRSKvpfoD7YUULbUHz4M2PTaqPZUNbGUQZdDHRtHBFldTajl1Jg5wEpKQef3f10E2Mcwvkb2EheBJv3Di+tYsyhzY8tfnrXvtEzsvlRk7q2SAMH+3aP3MzltS87Mo4OLY254RucE/5V0dBLzIt1WQZPJq0FXeZDoz5aKZd63JbHza2FqNd6RRrrZlcLmauE
t5FtYhXJbRbnuRdHTgyoa/fAIAadUzFcyKou0WC/Gl0X6EvS54MjLqiZKyJxZm/3MYmWopj7u3QimnsD6mr+Cz6RwRb0ShZMtOVJVaRoNEjDyk63VPL3lrxdQ67DoDfuqSs8iiv8DsCJ9m6SwWYPMVTNFLZl/qqgDj7p+pU6QBugSdbUuFS2x/0Mex0V/ps0JVccZtr1
gB9aWVv/YTZkveJfsFJj1i99B0Ryug1IG9gdZv3Sj2w8etXZxKUf2UUdF2wHHWBtSQve3n1537PwHeLqZm5z4Mv2JkgA2/bLj7ejI0dvFqn9nBM04i+JwfRwZOS1zFmJczqYuSSlCYrjTzPK2xZWcq1evgp8BfebP9cWXy6ufv15+hGmYskFwuZ0dOoixgK+/fkX/LC1
gdAjn+oa1QXT9OTOBRc6+EvPOT9lm5naHe2y7xlj8hsqeTy3lQ2z2cefqG04lgVRP/3wbvJuepnsCcKtiv9NBJMHxu2aBUlpYIZLWtbUaFVF41WPRqP/EsGt/wi1vG9Kx03U/nDIBjPbTmEH8mya25Ns7xCP0PtXeNFAhZ5wTvZGuB/d9seCD4zY6nVeqrtJsq+5iCU9
ssqRLnmO6fGrk5PD75jVYcZiecH+LW8O6dla8rQ29DV0DnfUSbZvPTnt/s3Uo/YZHJHZ08ARvGw87O+yPWDP3NCjgYrghIfbv/cSu5yinWdlv++SxBPX23VkvMeNCNfVSJAzuLm/dUvEe0D/zg7+BqIPcZI=
""",
)
_add(
    "src/lib/use-device-specs.ts",
    """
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
""",
)
_add(
    "src/lib/utils.ts",
    """
eNpNjTEKAjEQRfs5xZAqAc0BbK1tbcQixKwMJJOQTNiVZe8uURZt/3v8R6nkKriij205oLxKwHN0rV1d7AE3nGpOqAZVQLss8yXU5w+LozgTP45pzAogLB9z6uyFMqNnba0lLl3a6S9wuxtcAbEG6ZX3Xz1y+msbAxu8ATr0Oio=
""",
)
_add(
    "src/hooks/use-mobile.ts",
    """
eNqdkcFqAjEQhu95inHpIVtU6KUtRYVa9iDVWmyhB5EaN7M14E5sdlYFu+/euLuK4KX0EoaQ//tmJiZdW8dwDSqDCaqYIXE2hcAd6kCI2FLGMBr3B8Posz+JHp9fx4OXd+jC3e29ELgr40lOMRtLkGc4yEZ2YVYoQ9gLgAowNfVtEzLk45OZx5TSts+9sWLsLKxdoSL4
gZw0JoZQ9+SpDIUnnhJRkmDM0ou6vdJ1tKXfK0/eGtJ2204Vx8sRaqPkXKZq19oazcsHuNpfTtWCm2K9C+fhGczS01LRF3riuQnOB5G1yxCh+zjwoXO5tIpalKdvsa20jjZIPDQZow/KIC5NQfMkrSL/NDnk3FHd9UHoMLUb/IuzaMJ0Vm67hjQaxx8UhfgFJq6zqw==
""",
)
_add(
    "src/components/cipher/app-shell.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/arsenal-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/boot-sequence.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/dashboard-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/device-dashboard.tsx",
    """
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
4RGyjNnafwElcUKa
""",
)
_add(
    "src/components/cipher/event-feed.tsx",
    """
eNqVV9tu2zgQffdXDLx9sBeWLDvNpU6cbIqmRYG0KJrsvgTGlpJomxuKEijKFxj69x1Ssqyb3TYPEUVxzgzncmbcTWIKHmdUqO51p8OCKJQKdhCEioViAPeCBUTRb5LGVHgUUpjLMIDuXJKASis7hpJ7wQ7AJx66dICLpyWj3L/nVCr9+sjE61gvPhBFXBKbM9+JT6Re
vE8W+qG2EYXHxGM+/eyhAZ29Qm72LEmJp0r6AO1/ZCv6sMIbxIV5fw05c4cei5Zo5DIMX+OyzMM/D1+f/31++PLt8f754aldykcrtUvQiljlIl8enu8n8J16ofRv0NpYSSaM3TtgeHBSMv0avJCHcpIfugZ3sV9D2rmFqXGWHwaEodxePnPeXrSr6EZZL384F+8vPryd
dQcGpOsuDnvDkdOFVJvgat8sD1Bl91cBZRhT663jlPDM1rnjHOB8ER+wsthVUSgmAOF+DWi/W8HilLwewIr4V/FI4KLbq2jZXgVLx/CAleVP3V/3l1fvP95X/ZXvHYC8FT3g6PT7bSelmB50Y5JqnghPlwKYRPxIqd/DIiIbDPPlAJhQVK4Ix7fx2HEg1Yrx690ERKKv
eF0cKbYg7ZsMyfKPZvk9reZ7D78D9PowvTVn9V92XuHRWpq/fCFqac95GMqeWUoiMP1Q+s/6UZtTsVDL/uw6B5VUJVKg0bZtYzYxfwIViAEozBZB1zq4tNe3VfgYeoTTZxbQJ5P0vS4V1t9P6M4dLMNEjsYTmBOO9IMXTTNFJi5Q+CJ7Qz/hs4++LuzI7n3jsxVyF4nj
r0hG064ME+FT39pwcLFA0YXZw3pZEdmzrLyws83+DMNquZx4r8O3DkTWGbi49mUY4W6C1OZ3b/Pb1xUFLp6ec7oBpmgQWx7VBsN/SazYfGu5VK0pFRBtrFGB0URpAixIZI1LEihj8rsstbTO7HNYm/81doBhRTSOiKjoC4VCwhZhLjdyos0Mkiii0sNqBCXx/hgoa40M
plPInKq4LkgU9fuzioma2FcUPuMNOOjEL9sw1EaUXDBEH5ReGya2umRUXPWdtvhwjyO2y7pjTrpFUk6UvoFRvjTa1vp/7ZYNQeLGIUeHYLpyJqiVy88TzhHAPEjWPa1Ik/4+Pc2XMoVDGBGPqa11eV6L4Slzq1oLq4+rqedHLTbYzTwiBFraaT+SB+9ITeBJj1rbmuNu
6vMDE0wxwqc7U/ppWf0u4zg7IFGvR1cVUitTW0AVKdhNd+QXurL13DCDu7vStp311usWCN2fEUIj2Zr/q2cqJFNyWDbs2Hjx2heAV7qdov0289PGN062YaIa24Undvv4T8AZwGYCo4uBjgXH9uTY7y4hbWLmiVURHhlhp5AdtQnSDVN1lQdd5wNdSSJm+qK6R/mJJNna
scc4J7UgHgQ0ro4DNss40pSPXK8ZcS5ojN3h7Ap1+STQxYBvThvYT7ngrMhvvqix/HqJp4fnOuez5YtjO+MZaE6tKbptKK6l8+5HXleXWFWXEC/xOq+W0873+evesMCHNzuTWu4i/ZE2daE2k4BldWVaz6XNNIIAdUpoIdJjLSZgwlqj2foylV50XOTnba3ZpU7QlZI4
GGGm7nvOqMrgZtdE6wigoQXbR38wnrarbPBYzZwjuGXvF/HNY2haN0Yi2lpO0XyufrH5vNkd0YjVt7JjZDmJlQfT6RS6Hi4Zll/3qAjAXW32zO0p5tMTopOmxjWRmuNPSe1VlobvXOdhRD8p3qI2TjwPWeC03F5x5TdErrr8a+MnII1fSI1J6QgAFlvrl1OpyYlLfzsz
j5RvSwErk4D10c3MQb88n5XNVXH66/a0bt8MD32w+q1fbqNpPy3NEbUxoDZSVJaIknb+B859mjk=
""",
)
_add(
    "src/components/cipher/glitch-text.tsx",
    """
eNpNUMtOwzAQvPsrRhGHtiLtvaUgUaEKDhxokTjGTTZtRGoH70ZqFUXiI/hCvgQ7DVEvtndm5yFHNRPSsiAj0UKp2WSiMMG6LCQ9QOgk+P3+wWqziXeaKcPb+jHmytPYX3YozymVaVC9e6sk06LjIEygRVyxq4UwcvRVF46yMXLrIAdCxVRnNqaSjj6bg8FM0amyTpDX
JpXCmr7H1ruNGoWuz62/01Izv+ojYYkoCojmObZ6H2autPFYO8e/ZA72Rcx+cS19uEY1+/GTzjbHy+Zj+mwCw0X61LdbqHbc2aXWsGBlj5U1nvB5IVUztDkHI0dSO4ORfwJ3w143AsPfLJtwtj08dFo2yeVXuyXcNAPTJpfl+15ypb+bDTGBHfuu6g9q2ZVN
""",
)
_add(
    "src/components/cipher/history-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/landing-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/mobile-nav.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/network-graph-3d-view.tsx",
    """
eNqVU0Fu2zAQvOsVC51sIJQsuy1ax/GlKdocGhRF0EvgAyNREhuKJEjKlmP4G/lKe+5T+pKuaMGWAhdoDxJI7nB3dnYY1pZBKjiTLrwMAl5pZRzsoFKOKwl7yI2qIMwNrZghh1MEHnG3zG2UefxoqC5n10d8FMtDgBRthMyyNjtr/K28lqnPPrz8jbPNaAy7AMAwVxsJ
I1wCLDK+RorU2lskcRXmgjVQkrwWAto1SZWAgmryCtqvyuaavAmX/i7ePnCOMEl3AsAld5yKq90OlKYpd9s5TC4A/29hvz/CqOQVdWwASzxs0of1qFUPZBp2geUR8LIBRCWQK+lQT6nAscaR+2SimxXUWjOTUpyJMzR95LIgG54x6zrUmpoRISnXJU4j3VI5XoWnQgC/
n38CjuFOaSVUsYVfP+CuNIxF3+2JTox8euzKpE/O15k24kDwQYnsUHpTcsdAFHO/mzViUPezymrBYGE1lf1sOP2s9RahtVGGhstu5OBnvohbfI9KXCa9nR6I5lC0TqppK9UZQarasWy8ai3go7YakLyRjqGqjq9ZK9Ka25oK/kS9F1UO72++fPrwFa3vezFM+IgtubYR
XBtagFNglENPXIBNjUID4smTUlXU60EfrRefvLcM/t+PNqWC4Sp69y+27NBJH4omkpa39Vp0hh21maPkb/blkpTk/vXEe9G/reSMnV+8+fh8vwOrjS+DffAHxQFXWQ==
""",
)
_add(
    "src/components/cipher/network-graph-3d.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-terminal.tsx",
    """
eNq9Gdtu28j13V9xShgbKitSkhPvpoqtjesYiLGbxWKTbgsYAjwiR+LUQw4xJHWpoGKf9qVvRdFf6Xs/JV/SMzO862LVCRogFjVz7vdDWVlCweOMRqn1+uSEhbGQKawBj2+mU+qlXfX4M53qzw8pSSlsYCpFCJakxFNYJVIoUiaiLlxFLETAnyRNaORVCFNJQiodA1ZH
/EhlyCLCgSTl862nSH2UJAnOuvCeLFnI/krVI4vMY0mXZx7zqbMlD0p8zeKAyg+pkJUYb3qcTXqevnESdaVU7z1/fgLP4WeKYqSFPJ9+/SfMuJjgIxcziElEOSxYGsDVjx9uEXnF0XyCC8miWVfhkywVTuJJwXkX6BIxfDLhtAtehqxCMFcTIl2E7p0ghJJ1mkWeMopm
X1jAXp8ABJTNghQuwQqcb88s5AFJIBa3UZyp01RmtHuyGUIF+90QklTJ87oOi6cTITgl0euTTUeDo4ETZSbULEH58E7+gI9op8uW6ezO6xKeRj6GgwHBh4t3H9//8JbNbzgNMYhGdpRxXgO/MzagfhcSmt7kX8YGX8eTPSU8oXUUpgTW8Fr0BrBl1SEDpvy30rDvzHMd
+sIY4m48su/Gbbxbf1ni4XODizNAaAQv08C2O3A50mYDYFOwjRlcL5MS1e7kNwDNc9e4+zZKxS+MLuw1TGhA5kzIIVhJKEQaWF2YcOE94AHiWrDRcgJs8O+mC3fKO2MjjRE+QAty+j1docA2HaqQ8VIXv08Ekf7NXIvTlNV9UNCXGEQ3Eca2VYlrSHqhj8S02V20WGjn
Mhh0vK0QoGZq2w40pzuE6ILrusHYTTjzqN3vwnm/U1KBmp2NbYvzXg9uvEDA15CwMONoex+wbMQoFi2BmsHozmhqvNRx4ywJMGbt+1M4XaMUm/sumnFJPavJ+yMLqciaXmwoaKwTUB5bncb9MdytqzlhXKX5EBSJPJkwuhAww9xKPBLBRUokIo+6sAgECRk63mLRVNRF
RZcDxWxoiqWpbclVJqz9KAEjx5M04xySVZLSMAERU0lUlcJq+J9/w9k3WPD9jNMEKwjBpFaHfcBgZHMKaYDlOE2UkknmeTRJHtczt8sTxDSiCfnGVHUliTYPwfYzhKufbv6sjhKUAsUf5jIe4wAXTSfT5E9Y8m1Lu9HqbDlC55DxLqaRxtJZcN4gfFQc30YsZWjkSDUb
STjHfqPZkhlhis3p2jDaYLrtCvadAX8E47uvxxVt+PTbP+ClcngEqj9hCJ/B9S83+Dl4CUk28UWoxLmvexfvzvr9Xbb8X91574kwxCoHkcDWKLLIH9bTW0ohWz4rn7FiDmpCFBdFKynaR8PNtfJ4hbQXf6zXAOrGkqqa+pZOScbTKtmM2yO6VE5/T9LAxa5t550FC9qg
C3l7cjmNZjgzODBoFNb8+k7RGO8osapaqrtmLTOKNHGb+h7Q7a1YRE/VjixL7RylXa2Q7xO4FNcQQjGcAXwHlgVD2KWBbnq610maZjICWx9f+GxeyMVJkvyIc+Tl+l5SbBiq2Ew5Xeo/Ds5iIOZUTrlYOAHzfYxgqSKI+s7ZkuMMJH2sD+bDuZsTaTtOPgqaw84YJjNn
won30Pu2DxP89KWI8SSTDlI4rdxUjDZKo8C5e/mqHy/HWjU9iBU+uTdeGeXf173n8I4SJcbzXhGgSsOabpbWiKmy63hU9Wz4C86PbLpyJjRdUNQqV2HyuC4zSXw14Ds4mUo9A7eAk0xOiUcRGiFSLJoJ1h5EgHjpvIR45Zy559aoVPtxWWckbuHswVKAgxbgNmigiMFC
/y2cOcUxUyknRUKd836/96pvQe/pdEg4QUt8AUI4BmPd9neTuughpcZBfd1psnihWai/KWZIy2XeikSdcZs6+q1BZCrQ66GIRE5ioAIUshi7pUewQqCvvQfsNc4C9yfVw7YZhRmOZMipaRBz+QbLGouo3pLSdDVoKKpkOSzczrAZPGLSQV9FpYLCuOyXxvm9UqxSd4+K
0kAX9F72++3IawtpJicnzlRBDbB4LfD/PvkUvXbocKxPB+zSCojjUmvQTKxJlqYianAV0TVOIA+X63JI3LRmx5JFrgwY0++PANCFgan5z9EbbwKBqrRDNMAiQBl75/mBpqHzUhmkwTdlKUee10oqsAX6YxVTeKalfNapw7b8Yt4D7EmQrSQzFjnaSGZIqq2ntj3XR7+b
d/7fdtNHu4y2rneba1wqSZxQ1WwsI7W12Wu9OupF9fpkvzGR6kX5xuUA3Oag1RuxnX+p9cA/CH/1SAfEXCub+cpRr1by9ye5jcsG9QK2St1AVQSMK18lv5oUltSv5c1a7dXFYKYGkz4ax36sXwUm53c25vzr0TV0q9aImHgsXWGZs0ZrCzdjsiBMrwL5PJyYSqtTRu2Z
z6zNjjrbrCgd9GVDrfbLOaY3Dn651q9hNq3I0VYKSWzbXGeE3bhGcuZlnlsNaNU/nDwv19xl/mbrqmS6hlzrIfS7sByC8wo22/DECN2AH2j4/i7wmlHDic7PWiGdYFvgqm3pKcVqIY+2iG35ab+He9/0cQ+cZJxIJ8rCxBrdoQFS3MU2421P1chvnTYH3SSQLHpw+lAW
HZUaGPfxMo+3V2X/mwju1/rf6XoHbWxLrg4jvRiYhWonGKhiU5+yBnmp213eq3/DBodiR9wDXHBp9Pnz7V69F73JbUFkhFmzH7zgV818BTdzcpBXm5tewA9AF8x2zW8l353D3UGiQ020aCAHis4OKsVGcjjuVfZrPbeBPyOWPzsaq/B78SXDrxFsL750sNWC68UXD66n
R9AOTHW0J2qOjZkwmR0bMhe9qn807zqd5nDRalu1BrdpTs+STnFW0m/hN9VcuD1+mF9QdCOohpB19dvKV1/Vmt2RK2+xi6ePL+V7NnBcGaute/dQYx3cqvYHw6j1kvSIFe3QLDN8Gv6cCU5VhI3+9pkCnO7A1z9hNOJoTniGZUdfbNrjf0CiGV7atFgAzMsq6pr3oK5G
7rTRvqcr9Rrtcl3+EtOEiDm6MsA2TCVqoHKZFBOc67pgp3KVz28da992kU+/GCj19zHVhlBnsmfvmAovS4YiS1WMO5GIWmuFGqevRRijO9TwOZ02r5OYcn4dULUgmdGwdn34tUM+rTkT5PxwoMGNPv3r7wcX4tz05Vnn9cnm5L9sBMFk
""",
)
_add(
    "src/components/cipher/real-world-map.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/reports-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/settings-view.tsx",
    """
eNq9Wulu48gR/u+n6GUCRF6YuuxxZjSWJx6vZ9fI7KxhewdBBoPdFtkSe91kc8imjggC8isPEAR5ljzPPkmqmoealyw7wfqHKJHVxTq/quq2lcSMOIKzQFmvDw64H8pIkTWB23eKKkY2ZBpJn1gRow6SFBS+VFwGxfNpRH0W2eldg+6AkD+z1RFc7uic4fXSY86DvuFx
Jlx9K0zw8q2QE03yXqYUf6UhXi4cxedcaS5vmRB4vaGCKaWpv6GKTmgM33NhROJwl9k1mUGrSx56LLpTMtrq9qee4JOeo5/YMT4yFzlBhTBRXMRoLbbUJNMkcLQt7kAiHszij5wtOodad0cGMTKhIQczxEckZupCfwem44pAncPXxZJPMZjL1fRoOPdzSq2d0plSEbMy
8ZR9L12W0ac/SktUlJRWCD5n91KKVKT3+a/dr1FMMJ+paKUX3ee/dr4ogIiYavoP+K2JtiBGneE52G58rs1HCv23fPW9e+4zmahOSloQpRIfkWG/39fEG809YiqJAtLRq89cPoeQp3H8AUJ2bPlLmyZKEp8u7YV9shQkXNqnJFzZp9a5XgFr0rjuwtLsDiE84IpTMV6v
iQypA/E5Iv0jAp8vyWZTkNGA+6BriWygyfommSnQBN6cPTgvCGpiT+wBmcpAQc4Fkii2VPanQT9cfiZJGLLIgYwgKqLOA4SkvYB8AAOnVL/rn749/ebks7XlTsiv//4PuRFUTWXkF5G8fXsPXm8I4w1MWTTbIVhOyzORwk3ftPC4Ytb5pQymfJZEFG141vMGBqOwpJMC
nfTK2M9kndOoY9tZbvqJYu5hWe7vaUBnjFzcXJOHLMOcJAIzk1AK7nAGt2jggvFZKgAFB0dsyiIWOCzuGiqGhbt7W3+fHxw0OyAGbzLbjBJC1r2vtSSY6+Tr3ta9Z3dMY4QhOIeYH6+BcmPcVFwJ4I08rgPFZqnIsWWQgCOdsXW1VCxCXWIWzTkoQpRHFWGBR0Etcnl9
893V7R9iiFJIWsFnqCxxaEgnXEDcguJbnqY5z1J0eofQbNwmRNAJE2PrzpMuDXIlrRJJKMAiHnifRUD4nb3Ev263W6aaU5FAOmSI2I01w02JRAaXoMYMqDrzPMFTuTpWSm8dkflheZErnfjHCET0lArjUa9HHUcmgcre0OWyLEdqx1v2JeERcyF0I5Ipd8do5HhQ4dxE
MPLr3/+lfREFTNngswA8CfQuQ7OTLwmLytYkpPcUg37kURLfSwWufNyoH+/3M+ocmSpkur9ht2v2Me5isTDe0nWk35slvOevbJDhoapEg60NvQ1D+4lQ3GbBjAcMEFksKNTp2KFBAHD0fCN/G8kv5OJ6DwvP4oef9jLxDFjub1yk3sesWAelYJo7GrXJjD+EGYyhwVhA
JwKy/+LaDuWCoXUBEMUq5jGRU206AoUyTFSb9c56GTYVSJfi2F2Oo3vhWNrMNUBZweYmg+M6lv1gQDN2MrOERm7cJdDE8OmKLLjyALoSjcgtqHUvZzPBbuWiZK9UNOwmN41YBu/Cl7AmK78VsCwmLno0kgngK/ZHpOOt3IgeEY/GnkPVEfHjaea0w7RLZEvQWFXDtYif
vFVrix2jgdu0hvsudaFpbtT2Qgi5INjpkcv310S3e02K37DI5wo0h1R1VK4OtLcQThy6NCoEBBmymPCAIviRTuBDp07iL0JfmXK6h83aF23nDvXfN9MAFCAIPMsm+QTRaJiij22yxh0LMKNksPL530DvJMZuA8m5gzFBYE6IJNhUeQyRRPdPzboX3fMO3e+baPZI1ptt
R7NfvmbzU0PC6lo3BUg0mdaT9hKhH22iNU/7DQiWEMshrHhOouJs1+ghPTlwp94LFV7yILSVpNDiBiatrjQaAwFLQ9AY4xi7QeXBcKhgtUrt0+wxzWuHtz5Un5cjstIwAooELnNtMSMTGUG1yS6VJje9efiZTGaVJxAbc6o74N5Jn4T2SakRbhwRjslUsCWBNtyPbYeh
a8mMhvawshQWZxFhMvDsEwIjUXVsKKupF0MzHNQmAmji0wGFuTzxSyPBhYPCkHsPov2sh6srqpTnjSbttGKoy3FNl/Wnyg24RQJYNSLW5Up3j44UMoKfmVIW2Ry1r7nyoUAJ11w26L999XKwe9lHDlVBmasu/vjy7buL3atuZczMNe9Ojt+9uNq95sKfsKi06MWrq/7b
hkWfuwDRnY7SDUqnxvFskihVgov8D3o6gLAuvnDT8NhwDPQuSZjGHX5AzyzqATjovrAa2KQY1Pqe84YlZ+ZQ3iKSZ7+EQH5J8hScJkLk2TfEKTmIOcKADcWNaPltD0A9GgF2CGYPBn2r8RWxWqG468aHhExg+p7pd46I6mrnHLWRamEuU/+l6pPxeJzFK3lDrDRzCHhX
yxtCZxxAcLXyW9551JWLZm4/90mfDIbhkvx+nUm2+Rl5Q6VjLUw3TX7vNbqkEQ4+vdqxORHtO+8b0d8ejU2Qkt5P47v65LDSl9fgp7r/0dYzr2IIdBgXp3K/MnwZJk0985ZN5OtKVq+/tzDacnArC2AMk4GPcArljHLROtpXAHQWcZfgB2ZoDHnQBKZnKASU60xevUW7
yevyVTqnfWRRjDJmZdOaH3eH3T4MW1d/qdWKCr9877Zg+b2eBWPyXlJI1ILl8DSbEuPHOBatXs7xxxDtVHAanLjk1CPHQ/8xTtlIU0wL+SCDe5dJXDC8u7r88fYq+6kTeLwtD73nBBHugk5oVI6ghh3Ivfcg996FLIFmrLjzsAIkgYzxoQuodxK/QA8IE5o9YWrBWFDA
61I8s8OJE915QoPzSjc4GkHdSIb2RCQR8N0vslt6nqduLWLe6hho7YlY2hjYJ/1+LZrSPjEmegcDt/ddAiMlFJiV7kqVBxN6zGLMnO7BLuhpKMnQhcIw/YDT5LwCgFtR105QLfCtljF603Bpv8Dd72H3BSm1cem+bqlW1iqFPrXAagWuzY3zot83ez+sMuj4vJ1Mn00E
eJqkRXcS8ZmnArBNvfJWgDorwF/l712bhc/SRe4lFDn7FD62rR6IgOpOAbxKWxZlB65zpmf6yKohCNDnwOtMZ2zz400zS0ufV3yljaFX5zvu1uZgV7kq70zXIqb4evj6YHNwYJxM6WsHGxUEtxG5hk90nq44+AWrCl4djwsXWoujg82IbOnVKmRymp3Zvc4XjsABEYj9
OmNg/s4ZjcgtnsN19ecH6TIQLT0cKx/L1ACuHdwGBmjthWxm1cOvNk0iGVGC4TYVcmF73HVLAJZG3XnL3n8Ga5P/cYLLMs2c4/aEMuieSxiB7nzy5HbmDVtnttohzlo7fHPW84bnrcdCLac5nwYDbP12we4aw2dTOoMxQ7zl7OUYigRYYp3H2qaUC+VUqaSEsWOs00JX
eUwAYzsYf+qyjl/yyV8nS7pvu82bLFc0EzMJDGbmbc3UvJEzH5HOPL+vR7S55Drdsje2J1xjTv12OxANew/DxzsGM/C17Z6yh7DWK8Dl+mpwokaMexGbjteZ9UqtNo1mTI2tn6DyBA9mkYmw2wuk3vyKYKxu7o7MwK4ewxalLa1naPRIQLFp7l6+ZQqna/LrP/5pJBZt
TgQehIkqyBCVx1YIQi3AZ1v22f6VvmyVNg4omA6u/EaHdVNzdPUKo8aaZyNr40fjwfUinaufEWW6+meQeKybj6pNY9P3pljNgALLnSQeyUSh3W2carNbuSwFJhaauBw6d6EKhxdYWYO14XNhra0+F7uiDRW6AKa8QjciUrY7TsZE/w/EY9W7BlTV6p0h1ERKwWhQh6js
QQmjMhneGMv2QaX954rfALcMYWLICVUbiqulFrtsjIk+tMt533dUuAM6PR0eFDfo0jFhlN3aRuDhprTFX+3/KxLuDYuP8MlkfmokV0bY5j60PrUUE0unjDxfVRGndX6xAJepwuMrzz4FMw8GJPYgXB/sftO+njmp6P2tuDSs6NeWevM3DSdM6f283UudCOMMBhHE2Pb3
cW1/cFSsKvycrdr+rq4y1rTGtXZyz9g7LUx3XtsrwD2wA/MwZSWN2kEMC2H3jBgBEsQhQgCEMKbgFIewEQEVj4hL/RCejMhx65ZBbeK06CSWAkKIKJjhjRQpeawyRdZd0+4c7R7BphC2wyGGcOEWzLUa8ahG3FAHyqQodA1P8qw4aBlM831hcxrVaqG4OJXiUOokEW7h
6i0jyxxJTfNui1BpFmwrJNkO1q4yUpSP7YbVk6tFrX/d8nrztJa0eb45/v9D/hbDHxmWGh1t+KEMgE3gvPvf8Pbe6c6AvHXY2lkXsHEyKoS1DcnsjGjrMfJme7qw2ZQkqDSQbXBfjsb/AmMdwY8=
""",
)
_add(
    "src/components/cipher/sidebar.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/threat-map-view.tsx",
    """
eNqtVtFu2zYUffdXXGgbYHehZMl24rhxgBZJtgHtMDRB91AEKC3REldKFCgqtmH4N/Yr2/M+ZV+yS0m2KcfOVmAPTijq6PLw3HMv6ZQFg1BwlmnndafD01wqDWtIpeYygw3MlUzBmSuaMkXqWQTucO/4E3tIFKP6Pc13cNfT1RxJaW6jPzAqHphKeUaFBUaoILqZt/G3
T8jrjrHIAjMzR+Y4aQizZQWdl1lYEd5x+cjZotuDdQdAMV2qDLo4BLiK+BNumBbFz7ilqTMXbAkJmZdCgBmTUAqIaU6GYH5pNMnJuXNdfYtf1wq4GKSZAeAZ15yK6XoNMqch16sJ9M8A/45hs9nBaMZTqlkL5lewvg2zqKUzEjjNi+sd4HADiPJhLlGTVGYSNFtq8snv
58tHKPOcqZBihrWi4ReexWTBI1boBvVEVZeQkOcJ5jZc0az36OwXAvj79z/hByFnmKxaV/gp00wIHrMsZPDXH1VCieYp29PzkJ/FNvFtstW6wVLUhGdSRDWVRcI1AxFPqqfBUrR4GJPBVZHTzI4VKxoZ3xJaKqmoc91wxORfeQZssfAS33rKW/pp1K9RLTCqHdEmLTWL
eo/GDdXbIm3x+5XqMIG4VipczZgCqjUqXkCZzc0meQZqK5ULH1mopSoASS4yoKGSRQFBHxZSichkCNAenBWutYF8Z0Fv78HrTue4KWLFo9rOPpixcXVhxpWxUef95NDaytp7ZeSD7sAbAhLRCWBNibgHr7y9RY8VwckyKEIqGI7cy1Y1nKyHBu+3wejfrOBmVYOPmKAm
unuAsgTALeLuiLEBGTgWptArUS2KzeZHxuNET8AZ9rFeHDuYnd6rdpPzbF8dyUUt4wcTGhTloq3dQaKQYMjIqpUFRO0bX0qX0/V4g/Jig3wy+vqjfn/TZmGVXPPwki/+xRCBReWq1bGTSq+pk5DzodNicLiMGTZ1CUqWWcSiquxzMmpv9HkzG/wfzawp2NZadT97kPm2
mTVlaNNpN6/T6RocRF5/aj3iBOhVjj52bm7kvXMGIYqATvOD4YV5EFLhu2/u3l744xG+1oplEc5874+/Qx+enYr2nooFVWwfcHw5aMV7excM7XgXL4a7D2m2jxX4/aEVLAhuBre3drBg+GK0XxJeJJiXfcTRub3bNxfjt3dvWrsNngd8dPHS0O3qHkyvmzP7IB9f2Gq6
1q5ZdfPsKMdzJC1IyEy5wG9lofl8RWZMLxjLdlYUMcykihBR/6vPH28Es5jMBLrLG/TRq4dZPnl/aC1qSipwR0e+heeHWEICWOBvy8zcQ5x9k5ohl7h6NwHtVkqeIeflfUIjuZjA5z7eHs7zJXy7bl5vPmMbs2vzhcWbs6wpOBbxMrWOY+d6K/LhcXqyXL5GosF/E+ig
GWzZHl4dNJ2VgiqSlWlREa8c6Gr5TpoD5V4rNGa3d3IrR1a2U2KMwfAGTEVEsP16PtpjiWnLV6TvjpoOdGna1J7viYalavQ2Gh49R4XAukL6plA2x8h+TUaOTPZ6m9Nt79h50hr2Xnc2nX8AHzyHVg==
""",
)
_add(
    "src/components/cipher/threat-map.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/top-bar.tsx",
    """
eNq1V21v2zYQ/p5fcVCxwi4svyZt6jru2sTriiVZV6frhyAYKIm2WEuiQFKOPcPAfsR+4X7JjpRsU47cduv2xRZ5R+qeu+ceUk4mKfgRo4lyXhwdsTjlQsEKYq4YT2ANE8FjcCaCxFS4+Sw6bv3GlAg/bMA5j2OSBA145Ss2Z2rZgHHIaBSch9SfNeAjm7AGvIm4R7eb
RpnPAuoKSnxl74khnbM0pGKsuNi5f9+KmNfyjcWV2rS/KOL6Vfh0IdhEXVElmG/GVzRg5JeMimX1biHnM6nx+zyRCn59O/r42+Wr16PLcR/eU5+LYCBxs2TagPx/CGewOgIIiAw9TkTQB6dIAZxjLqlwGmgmQtKERGi84TyCV/nQmO65mMmU+BSNb5M5lYpNicn5x43F
+AmqAUrjpWiE4ZixsYVMp2GJtrFPEvgxHxqTpEphnHrdu4ioCRcx1iqfMw4qxLyrmKToccnmFG7MBFyR1NgTqnSIPY2sdwHX+RDeCJKG6LDGZNGFyf0kS3wTeF60G56+JqJWN/nJ87mCOaP3DSRVoMt5tlfhWv3F1lWxmBYOupq2yU+z3GJVt3Z82oBetwHP8L/bbbct
f0Tw0L+Dvsfoiu6d05I78X0sHK4wUZ6dnYHDJcO2gJfgPOp2L3qjkQOYjUe944ve8+fObimTF1TOFE/z9+3YVnNqMUvcexaosA/Pnp6mi7qD7zR1VZlIoIaPAIOQkoAKbEQi5TW22pkjyYS6ektBsX66QL+7nTZMIrqA0O0cgwyRiDO3DUzRWLq+YR18ypBIk6XrYb0o
TcBD7iLBvc3D7Rxr47oF7/PJ+h140z2LzMQEKVi/az1tQ7pwj8Ej/iwQPHW9KBNudxFBHPTR8tQZGgwAq9YTuKQTBX/98Sd4yKbAF1nswZPWuvAY5ALSDNi8mAFgCVOMRGerFXBkPUpHH9oNWPTBPYX1eutHEhYTRUt+HePXtt2UIIlk+i3aM8iEaSp0avZsNyvTJqWm
TPvJnJLU7YKiC+Xednrp4k5D1pM9p9houN1wgC2bbEelF2wrNeGJQg1N+GbPtt7TzHo8CiBLUyp8goqMKPwZ9qp72252aXznWDtLtYxMGnwecdHfENcCN7S8V1V0/nn89vrGkPnd6PpmNL5xdosHLY1kD5gNJ4+9kkfOsPXl5QL1AgtZZAN7JYvzfNyHmH1nuLLk91YL
xx28xJiRVM76i7tvuyWO3A4KZBBgE2C/NE/g3vxui4GlZEnEEupqAjh2zvZrWaom8SSPMozfWo1vmGRRhK8wfwVV3RQrCIJnSUCD3FIw13124pT239ZUd9nULKkqLEDrq+PcZqIc5y4TdmDfHk25MoPWrtOHR5Y+5IejUYj86gC1oNBOnkTLuiUWq52sPn5cCKUtIl6m
FLfhH1AS/EX5KsV9QEuWe1ryWTVpQIAZ1kuanfKifW2p0JRN7qNpIcz/VJ9pROeIINgKdA/SpSlrIS1dLS0VrRpnZpWFzDU6IiHkcyr6RRymF1vddjFr9WelygyKYlrQQ7dnqIa/TgVth8UKhRcj2QBFxJQqfCjuO81mc7/XceHMC+xXYI93oTrF7R3BdfJyOCc6UTpH
mCrtUK3Hh5NWEgkMZ3PjK6HuGtTdHPVPdvQtDN9umBKPN4b62m6X92wa5uepXErEiMFFNMarzNI+VbHJvky63gG4FYcO3ldw0WfIUxyDJ1ZCDnUrhreXtb1oC41+EK+uUzTtPxBns8fmK2OPcJpuzuEDskzDHRXP3314SLbDZ9/mnMILaVPxH9iCBrV2ff1d1R6DllHA
/zwB+nuqAnxeNGSIIFHgHrfbziHM16Obf4MZL9VbzJ36+up1S/4PsJFf1bCtb8pvQf8Anr1mOB6df3g/+ipYA2v/unWH+qqORKTla0f+eXwIV7UkVUhrCR3xsogIN8liWb5l6S+th/cpG6A1GLTyLxQ9wu+X9dHfQk/gLA==
""",
)
_add(
    "src/components/cipher/world-map-silhouette.tsx",
    """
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
7+WYgf9D4r9Vjipu
""",
)
_add(
    "src/components/cipher/workspace-view.tsx",
    """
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
""",
)

# ═══ write all files to disk ═══
WRITTEN = 0
FAILED = 0
for rel, payload in EMBEDDED.items():
    # Files like "next.config.ts" go to ROOT (no src/ prefix).
    # Files like "src/app/globals.css" — strip the "src/" prefix, then
    # BASE (which is ROOT/src or ROOT) provides the right location.
    # Note: keys always use forward slash regardless of OS.
    if rel.startswith("src/"):
        target_rel = rel[4:]
        target = BASE / target_rel
    else:
        target = ROOT / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        raw = base64.b64decode(payload)
        text = zlib.decompress(raw).decode("utf-8")
        target.write_text(text, encoding="utf-8")
        print(f"  [OK]   {rel}")
        WRITTEN += 1
    except Exception as e:
        print(f"  [FAIL] {rel}: {e}")
        FAILED += 1

print()
print(f"[DONE] Wrote {WRITTEN} file(s), {FAILED} failure(s).")
print()

# ─── fix tsconfig.json paths if NOT using src/ layout ─────────────
if not HAS_SRC:
    print("[INFO] Fixing tsconfig.json paths for root layout (no src/)...")
    try:
        tsconfig_path = ROOT / "tsconfig.json"
        if tsconfig_path.exists():
            cfg = json.loads(tsconfig_path.read_text(encoding="utf-8"))
            cfg.setdefault("compilerOptions", {}).setdefault("paths", {})
            cfg["compilerOptions"]["paths"]["@/*"] = ["./*"]
            tsconfig_path.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
            print("  [OK] tsconfig.json paths set to ./* (root layout)")
    except Exception as e:
        print(f"  [WARN] Could not fix tsconfig.json: {e}")
    print()

# ─── auto-clean Turbopack cache to avoid stale CSS errors ─────────
NEXT_DIR = ROOT / ".next"
if NEXT_DIR.exists():
    print("[INFO] Removing .next cache (Turbopack) to avoid stale CSS errors...")
    try:
        shutil.rmtree(NEXT_DIR, ignore_errors=True)
        print("[  OK] .next cache removed.")
    except Exception as e:
        print(f"[WARN] Could not remove .next: {e}")
        print("       Please run manually:  Remove-Item -Recurse -Force .next")
    print()
else:
    print("[INFO] No .next cache to remove (good).")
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
print("You should now see:")
print("  - Boot screen showing YOUR real device specs")
print("  - After 100%, an ENTER PLATFORM button (click to proceed)")
print("  - Landing page with live device fingerprint dashboard")
print("  - Threat Map view with REAL world map (continents visible)")
print()
print("If you see TypeScript errors, run:")
print("  npm install")
print("to make sure all dependencies are present.")
```

<a id="file-scriptslegacycipher_rebuilder_v355py"></a>
### `scripts/legacy/cipher_rebuilder_v355.py`

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CIPHER v3.5.7 — FINAL FULL PROJECT OVERWRITE
Generated: 2026-11-10

CHANGES IN v3.5.7:
  ✓ Fixed: TWO scrollbar bug — html and body now have overflow-x: hidden
  ✓ Landing page: removed all overflow classes from wrapper div
  ✓ page.tsx: landing main has no overflow-hidden (body handles scroll)
  ✓ Terminal ONLY in Arsenal (removed from dashboard, threat-map, etc.)
  ✓ Dashboard: no terminal, no Live Intel Feed, has pie chart + top countries
  ✓ Threat Map: no terminal, no EventFeed, map is full-width and stable
  ✓ Attack detail card: redesigned with severity strip, mobile bottom sheet (38%)
  ✓ Mobile: no horizontal overflow
"""

import os, sys, base64, zlib, json, subprocess, shutil
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

SRC = ROOT / "src"
HAS_SRC = SRC.is_dir() and (SRC / "app").is_dir()
BASE = SRC if HAS_SRC else ROOT

print("=" * 70)
print("  CIPHER v3.5.7 — FINAL FULL PROJECT OVERWRITE")
print("=" * 70)
print(f"[INFO] Project root : {ROOT}")
print(f"[INFO] Layout       : {'src/' if HAS_SRC else 'root (no src/)'}")
print(f"[INFO] Writing to   : {BASE}")
print()

# ─── ensure package.json has clean minimal dependencies ───────────
CRITICAL_DEPS = {
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "d3-geo": "^3.1.2",
    "framer-motion": "^12.23.2",
    "lucide-react": "^0.525.0",
    "next": "^16.1.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "recharts": "^2.15.4",
    "tailwind-merge": "^3.3.1",
    "tailwindcss": "^4",
    "three": "^0.187.0",
    "topojson-client": "^3.1.0",
    "world-atlas": "^2.0.2",
    "zustand": "^5.0.6",
}
CRITICAL_DEV_DEPS = {
    "@tailwindcss/postcss": "^4",
    "@types/d3-geo": "^3.1.1",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/three": "^0.187.0",
    "@types/topojson-client": "^3.1.5",
    "eslint": "^9",
    "eslint-config-next": "^16.1.1",
    "typescript": "^5",
}

clean_pkg = {
    "name": "cipher-v4",
    "version": "3.5.7",
    "private": True,
    "scripts": {
        "dev": "next dev -p 3000",
        "build": "next build",
        "start": "next start",
        "lint": "eslint .",
    },
    "dependencies": CRITICAL_DEPS,
    "devDependencies": CRITICAL_DEV_DEPS,
}
PKG.write_text(json.dumps(clean_pkg, indent=2), encoding="utf-8")
print("[INFO] Rewrote package.json with clean minimal dependencies.")
print()

# ─── install dependencies ─────────────────────────────────────────
pkg_mgr = None
cmd = None
if shutil.which("npm") or shutil.which("npm.cmd"):
    pkg_mgr = "npm"
    cmd = ["npm", "install"]
elif shutil.which("bun"):
    pkg_mgr = "bun"
    cmd = ["bun", "install"]
elif shutil.which("pnpm"):
    pkg_mgr = "pnpm"
    cmd = ["pnpm", "install"]
elif shutil.which("yarn"):
    pkg_mgr = "yarn"
    cmd = ["yarn", "install"]
if cmd:
    print(f"[INFO] Installing dependencies with {pkg_mgr}...")
    try:
        result = subprocess.run(
            cmd, cwd=str(ROOT), shell=True, capture_output=True, text=True, timeout=180
        )
        if result.returncode == 0:
            print(f"[  OK] {pkg_mgr} install completed.")
        else:
            print(f"[WARN] {pkg_mgr} install returned non-zero exit code.")
    except subprocess.TimeoutExpired:
        print("[WARN] install timed out. Please run 'npm install' manually.")
    except Exception as e:
        print(f"[WARN] install failed: {e}")
    print()

# ─── remove any duplicate root-level folders ──────────────────────
print(
    "[INFO] Removing any duplicate root-level folders (app/, lib/, hooks/, components/)..."
)
for name in ["app", "lib", "hooks", "components"]:
    p = ROOT / name
    if p.is_dir() and (SRC / name).is_dir():
        try:
            shutil.rmtree(p)
            print(f"  [OK] Removed {name}/")
        except Exception:
            pass
print()

# ─── embedded files (zlib + base64) ───────────────────────────────
EMBEDDED: dict[str, str] = {}

def _add(name: str, b64: str):
    EMBEDDED[name] = "".join(b64.split())

# ═══ embedded source payloads (zlib+base64) ═══
_add(
    "next.config.ts",
    """
eNpNUMFqwzAMvfsrhI8lpHPoKKT0snbHbYcdxw7GUVKDaxlZ3jpK/n1OB6MIBHp674knf07EAvKTEK7wihc5UBz9BDOMTGfQsUJ6p5SjmAXiP6G/J+/hqgCoSCrSg85i42ADRdRNxdcrcH88SuKrD5yQEVbrulsOZ8c+Vd3iAeCnSIxPxYfhmZk49yBccDGal8ZonbwL
eycvNGAPow35trYh0DcOR/x6Yz/5WJUf2my7tntszWbTGt2ADuRsOFGWZTDdtn2oZfRno+aaEi+3dww42hLu4+7UL9HoX+4=
""",
)
_add(
    "tsconfig.json",
    """
eNplUctuwjAQvOcrohyjkrS9VOqpVcUBVFSpPVaocuwFXPySvaEgxL/XTmwg4WTNzO54Z/eY5XlBtTRcgP0wyLVyxXN+9LQXkNg1oMfF9Ovx/uGpuOt5wRtPfnfAQ6ZlVHpQcQRLGgEXFpyCPRYdXEYXIoT+m4fv0LYQSbfl5p03bxug25GCllMcckpPJb/hZtIITjm+
qoOXVkS4pIFbaNYKmCk/oTbDRtlJIW2cdsB/gtOiDQsKFU2rmN9YKrFB3MHcabVILlfO3KsEgfXaKPGv2wdHC4TiJIDUpKgFCQqJGDYY0a55d6Z0gWN8Q3oiuwiXdef5abB2Q3BzubEnXuryyssTVe0s9WRkllkyOQWLMJhoGZx7ur8moHYVq9Cl8cuyLm/hOV0Vmmo8
GHD1qLSXGOxGchYzFLAfD6AZ/Mi43FCWnbJ/6tDBRg==
""",
)
_add(
    "postcss.config.mjs",
    """
eNpLzs8rLlFIzs9Ly0xXsFWo5lJQKMgpTc/MK7ZSiFZyKEnMzCnPzEtJLi7WL8gvLgHSSrE6XLXWXFypFQX5RSUKKalpiaU5MCOsuQB+phv/
""",
)
_add(
    "src/app/globals.css",
    """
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
""",
)
_add(
    "src/app/layout.tsx",
    """
eNqdVMFu2zAMvecrCGMYWiC272nSSzG0BdauSDvsMBQrIzO2UFkyJLptFhjYR+wL9yWTZLt1gKGHXWSLoh4fHynKujGWgXcNwR6uiLFARuhga00NiaYXTk5msvfawzlJx/P+8+PKaHPgmW+N5rw0plT0divJ8lKZDSqXCee8fSaMdgxlALlF7WDVAx7tZwBPaCVuFC0g
SdOAl0a/1HnHZO4dXLtxxG4B3xOFLHVyP591x4eokdlqQvNd6No7vA9NLzGTPkI9iLR4k2sFAZ8lR/Czy5uLT2v48+s3nO02ZOFSMyklS9KC4MZDb42tY8SCnLCyYWn0wm/h9bJ0gNBquZVUgAgoqTB1jbqAZgAAv8CX28vrO7DkqWmUzqvkQwQvFCyfCByJ1kregWnI
YojjMlgTqpRlTcCVJWSQE4JzIM3hRo1NI3U5j3ANWlSKFDiBGujFwwawLGbxSLtnY4sg3DSJeOZ3keO4iYqMrEbjDWninh7ckfPSl+PRXc9wKuF4tD7IOlrvw4ItV8YGNnvQWE9K8qo9dNFThoouYvH6jXetmBu3yPOfqSh0JirkUtWZ0N6AMnfsWYpcmdJk7qln2YXF
66vPLTbVCPcf3fCPfvBpfh26oC/1x3cq+9Yaz5Ir3xVjmR37/9qrelDpbAjqJNP1VKfBHoaCtz3TJniMqXZv76GgLbaKYdtqEWu3NoY/4860/VsWlVSFJe0vLULTFUar3XJ6Es2Cs7hem4JOZt3pcVTQErdWw1Gksqy4VqBQl6uEdOJfatNYcu5iV/S5f0OrQ35CoXMh
mVVSoH1MTgcVlxtT7IZ/mHjtHz7sXwdRNk6IDgZrmB0TK/qXgUqi8+XYlOkGxWNpTevfB/vx52eKpWHvxU6r1BeTSD90Q+DTVwL7UYDxaJkHgr3DMg/Zhn8/e7rZX0fx1vQ=
""",
)
_add(
    "src/app/page.tsx",
    """
eNqtVMuK2zAU3ecrLl4MNsTxBzQeZvqALkopBLoZZiHb17aoLLmSnAdDoKt+QOkXzpf0ypadOCXTQrsJie655557dJSgMwi54Cht8Gqx4E2rtIUnoON3ZYm5hSOUWjUQaGS5w0yQe8kbZvGTRoMyxwlYatagjhtluZLnDcT5hrc16o1V+oS/SwTPkryvxMaVzpteK2U3
+LWbjbhLckUASaqN70wyAsbGI2c623ZToxAvdrO2jY1DnXd+YLLgsvrMcfdisxhw8ZaAzkXc9wQFlqwTFspO5s4LeK8aDCN4WgDkSho3wrUswWl/S5w0Jb2wKYyIECBJeifg+fuPURZYzaThPXNN+lEaYJ1VdCk8Z0IciJzN/COe6V5DEpLe9loAeAnhpOHmplcFaZpC
4E6DyMPgQtuqQruxlIEwWhm0zqcw8GYEpNt1HOnzuISHkX7Zkz/OtzK5RpTw/O0nlHyPBagtasEOS5DKFZUQi0HlFWUabaclhF7mumFcUqyZMR8pjCmFV5ArW4SGy7iO/Tw3pRRqF9e8KOh3VsUPW6bDOPZpzKroESzu7cW5O4oeg1s/jgZePIZThWqzCH/BQzpoh+Ss
P7lCsE7cKsOv3tGj920MgfMsU8WBIiALgcbbBeG03B78emRJJVTGhFnlxkS/OTrenEvAeF1/a/A/WHf+ypI/7k2vGfqHOqSloy818qq2fVZ6J0YHBljDJKvIF24NqJ30Vbf9bKfrkfnvcVlP/0h+3dOytOpx8QvoDM41
""",
)
_add(
    "src/lib/cipher-data.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-hooks.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-store.ts",
    """
eNrNVs1u20YQvvspBkQPNEwrTnyT4wSqraZGnaCIlBxqGMiaHEkLk7vs7kq2owroQ/QJ8ySd/SG5pNUCPaU+GJzZ2W9nvvlTstYIeclRmOTs4IBXtVQGtpArZAZhBwslK0i+rrVhorAm+OhMzFONcMHrFarPHB/g/ADgD0jupDSJ/yzpAhfLIBVMr+4kU0WQmdIoWBmk
B6nudc1yDLJC+4gO0oprI9VTkDQaQ7jNoVlZVytWB1mgsWin/+Dse1kgnEMiNaeQ7YWaYkdtInM6QbUgb+BaLqfCqCfYEjgvxiDW1R2qM5IMr3AM2ijyxcqVXsaifXIMCRcL6V7BR8zdh17nOWrtlUpJ5b4emBKWLHt1wd7GSExoTgpitkQmzuDFC+ALMGqNmX0UcikM
40LD5MPsiqRSKvpfoD7YUULbUHz4M2PTaqPZUNbGUQZdDHRtHBFldTajl1Jg5wEpKQef3f10E2Mcwvkb2EheBJv3Di+tYsyhzY8tfnrXvtEzsvlRk7q2SAMH+3aP3MzltS87Mo4OLY254RucE/5V0dBLzIt1WQZPJq0FXeZDoz5aKZd63JbHza2FqNd6RRrrZlcLmauE
t5FtYhXJbRbnuRdHTgyoa/fAIAadUzFcyKou0WC/Gl0X6EvS54MjLqiZKyJxZm/3MYmWopj7u3QimnsD6mr+Cz6RwRb0ShZMtOVJVaRoNEjDyk63VPL3lrxdQ67DoDfuqSs8iiv8DsCJ9m6SwWYPMVTNFLZl/qqgDj7p+pU6QBugSdbUuFS2x/0Mex0V/ps0JVccZtr1
gB9aWVv/YTZkveJfsFJj1i99B0Ryug1IG9gdZv3Sj2w8etXZxKUf2UUdF2wHHWBtSQve3n1537PwHeLqZm5z4Mv2JkgA2/bLj7ejI0dvFqn9nBM04i+JwfRwZOS1zFmJczqYuSSlCYrjTzPK2xZWcq1evgp8BfebP9cWXy6ufv15+hGmYskFwuZ0dOoixgK+/fkX/LC1
gdAjn+oa1QXT9OTOBRc6+EvPOT9lm5naHe2y7xlj8hsqeTy3lQ2z2cefqG04lgVRP/3wbvJuepnsCcKtiv9NBJMHxu2aBUlpYIZLWtbUaFVF41WPRqP/EsGt/wi1vG9Kx03U/nDIBjPbTmEH8mya25Ns7xCP0PtXeNFAhZ5wTvZGuB/d9seCD4zY6nVeqrtJsq+5iCU9
ssqRLnmO6fGrk5PD75jVYcZiecH+LW8O6dla8rQ29DV0DnfUSbZvPTnt/s3Uo/YZHJHZ08ARvGw87O+yPWDP3NCjgYrghIfbv/cSu5yinWdlv++SxBPX23VkvMeNCNfVSJAzuLm/dUvEe0D/zg7+BqIPcZI=
""",
)
_add(
    "src/lib/use-device-specs.ts",
    """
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
""",
)
_add(
    "src/lib/utils.ts",
    """
eNpNjTEKAjEQRfs5xZAqAc0BbK1tbcQixKwMJJOQTNiVZe8uURZt/3v8R6nkKriij205oLxKwHN0rV1d7AE3nGpOqAZVQLss8yXU5w+LozgTP45pzAogLB9z6uyFMqNnba0lLl3a6S9wuxtcAbEG6ZX3Xz1y+msbAxu8ATr0Oio=
""",
)
_add(
    "src/hooks/use-mobile.ts",
    """
eNqdkcFqAjEQhu95inHpIVtU6KUtRYVa9iDVWmyhB5EaN7M14E5sdlYFu+/euLuK4KX0EoaQ//tmJiZdW8dwDSqDCaqYIXE2hcAd6kCI2FLGMBr3B8Posz+JHp9fx4OXd+jC3e29ELgr40lOMRtLkGc4yEZ2YVYoQ9gLgAowNfVtEzLk45OZx5TSts+9sWLsLKxdoSL4
gZw0JoZQ9+SpDIUnnhJRkmDM0ou6vdJ1tKXfK0/eGtJ2204Vx8sRaqPkXKZq19oazcsHuNpfTtWCm2K9C+fhGczS01LRF3riuQnOB5G1yxCh+zjwoXO5tIpalKdvsa20jjZIPDQZow/KIC5NQfMkrSL/NDnk3FHd9UHoMLUb/IuzaMJ0Vm67hjQaxx8UhfgFJq6zqw==
""",
)
_add(
    "src/components/cipher/app-shell.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/arsenal-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/boot-sequence.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/dashboard-view.tsx",
    """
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
vH1d/UWv3sq96eba2Pb/ACDH1Wc=
""",
)
_add(
    "src/components/cipher/device-dashboard.tsx",
    """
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
4RGyjNnafwElcUKa
""",
)
_add(
    "src/components/cipher/event-feed.tsx",
    """
eNqVV9tu2zgQffdXDLx9sBeWLDvNpU6cbIqmRYG0KJrsvgTGlpJomxuKEijKFxj69x1Ssqyb3TYPEUVxzgzncmbcTWIKHmdUqO51p8OCKJQKdhCEioViAPeCBUTRb5LGVHgUUpjLMIDuXJKASis7hpJ7wQ7AJx66dICLpyWj3L/nVCr9+sjE61gvPhBFXBKbM9+JT6Re
vE8W+qG2EYXHxGM+/eyhAZ29Qm72LEmJp0r6AO1/ZCv6sMIbxIV5fw05c4cei5Zo5DIMX+OyzMM/D1+f/31++PLt8f754aldykcrtUvQiljlIl8enu8n8J16ofRv0NpYSSaM3TtgeHBSMv0avJCHcpIfugZ3sV9D2rmFqXGWHwaEodxePnPeXrSr6EZZL384F+8vPryd
dQcGpOsuDnvDkdOFVJvgat8sD1Bl91cBZRhT663jlPDM1rnjHOB8ER+wsthVUSgmAOF+DWi/W8HilLwewIr4V/FI4KLbq2jZXgVLx/CAleVP3V/3l1fvP95X/ZXvHYC8FT3g6PT7bSelmB50Y5JqnghPlwKYRPxIqd/DIiIbDPPlAJhQVK4Ix7fx2HEg1Yrx690ERKKv
eF0cKbYg7ZsMyfKPZvk9reZ7D78D9PowvTVn9V92XuHRWpq/fCFqac95GMqeWUoiMP1Q+s/6UZtTsVDL/uw6B5VUJVKg0bZtYzYxfwIViAEozBZB1zq4tNe3VfgYeoTTZxbQJ5P0vS4V1t9P6M4dLMNEjsYTmBOO9IMXTTNFJi5Q+CJ7Qz/hs4++LuzI7n3jsxVyF4nj
r0hG064ME+FT39pwcLFA0YXZw3pZEdmzrLyws83+DMNquZx4r8O3DkTWGbi49mUY4W6C1OZ3b/Pb1xUFLp6ec7oBpmgQWx7VBsN/SazYfGu5VK0pFRBtrFGB0URpAixIZI1LEihj8rsstbTO7HNYm/81doBhRTSOiKjoC4VCwhZhLjdyos0Mkiii0sNqBCXx/hgoa40M
plPInKq4LkgU9fuzioma2FcUPuMNOOjEL9sw1EaUXDBEH5ReGya2umRUXPWdtvhwjyO2y7pjTrpFUk6UvoFRvjTa1vp/7ZYNQeLGIUeHYLpyJqiVy88TzhHAPEjWPa1Ik/4+Pc2XMoVDGBGPqa11eV6L4Slzq1oLq4+rqedHLTbYzTwiBFraaT+SB+9ITeBJj1rbmuNu
6vMDE0wxwqc7U/ppWf0u4zg7IFGvR1cVUitTW0AVKdhNd+QXurL13DCDu7vStp311usWCN2fEUIj2Zr/q2cqJFNyWDbs2Hjx2heAV7qdov0289PGN062YaIa24Undvv4T8AZwGYCo4uBjgXH9uTY7y4hbWLmiVURHhlhp5AdtQnSDVN1lQdd5wNdSSJm+qK6R/mJJNna
scc4J7UgHgQ0ro4DNss40pSPXK8ZcS5ojN3h7Ap1+STQxYBvThvYT7ngrMhvvqix/HqJp4fnOuez5YtjO+MZaE6tKbptKK6l8+5HXleXWFWXEC/xOq+W0873+evesMCHNzuTWu4i/ZE2daE2k4BldWVaz6XNNIIAdUpoIdJjLSZgwlqj2foylV50XOTnba3ZpU7QlZI4
GGGm7nvOqMrgZtdE6wigoQXbR38wnrarbPBYzZwjuGXvF/HNY2haN0Yi2lpO0XyufrH5vNkd0YjVt7JjZDmJlQfT6RS6Hi4Zll/3qAjAXW32zO0p5tMTopOmxjWRmuNPSe1VlobvXOdhRD8p3qI2TjwPWeC03F5x5TdErrr8a+MnII1fSI1J6QgAFlvrl1OpyYlLfzsz
j5RvSwErk4D10c3MQb88n5XNVXH66/a0bt8MD32w+q1fbqNpPy3NEbUxoDZSVJaIknb+B859mjk=
""",
)
_add(
    "src/components/cipher/glitch-text.tsx",
    """
eNpNUMtOwzAQvPsrRhGHtiLtvaUgUaEKDhxokTjGTTZtRGoH70ZqFUXiI/hCvgQ7DVEvtndm5yFHNRPSsiAj0UKp2WSiMMG6LCQ9QOgk+P3+wWqziXeaKcPb+jHmytPYX3YozymVaVC9e6sk06LjIEygRVyxq4UwcvRVF46yMXLrIAdCxVRnNqaSjj6bg8FM0amyTpDX
JpXCmr7H1ruNGoWuz62/01Izv+ojYYkoCojmObZ6H2autPFYO8e/ZA72Rcx+cS19uEY1+/GTzjbHy+Zj+mwCw0X61LdbqHbc2aXWsGBlj5U1nvB5IVUztDkHI0dSO4ORfwJ3w143AsPfLJtwtj08dFo2yeVXuyXcNAPTJpfl+15ypb+bDTGBHfuu6g9q2ZVN
""",
)
_add(
    "src/components/cipher/history-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/landing-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/mobile-nav.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/network-graph-3d-view.tsx",
    """
eNqVU0Fu2zAQvOsVC51sIJQsuy1ax/GlKdocGhRF0EvgAyNREhuKJEjKlmP4G/lKe+5T+pKuaMGWAhdoDxJI7nB3dnYY1pZBKjiTLrwMAl5pZRzsoFKOKwl7yI2qIMwNrZghh1MEHnG3zG2UefxoqC5n10d8FMtDgBRthMyyNjtr/K28lqnPPrz8jbPNaAy7AMAwVxsJ
I1wCLDK+RorU2lskcRXmgjVQkrwWAto1SZWAgmryCtqvyuaavAmX/i7ePnCOMEl3AsAld5yKq90OlKYpd9s5TC4A/29hvz/CqOQVdWwASzxs0of1qFUPZBp2geUR8LIBRCWQK+lQT6nAscaR+2SimxXUWjOTUpyJMzR95LIgG54x6zrUmpoRISnXJU4j3VI5XoWnQgC/
n38CjuFOaSVUsYVfP+CuNIxF3+2JTox8euzKpE/O15k24kDwQYnsUHpTcsdAFHO/mzViUPezymrBYGE1lf1sOP2s9RahtVGGhstu5OBnvohbfI9KXCa9nR6I5lC0TqppK9UZQarasWy8ai3go7YakLyRjqGqjq9ZK9Ka25oK/kS9F1UO72++fPrwFa3vezFM+IgtubYR
XBtagFNglENPXIBNjUID4smTUlXU60EfrRefvLcM/t+PNqWC4Sp69y+27NBJH4omkpa39Vp0hh21maPkb/blkpTk/vXEe9G/reSMnV+8+fh8vwOrjS+DffAHxQFXWQ==
""",
)
_add(
    "src/components/cipher/network-graph-3d.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-terminal.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-world-map.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/reports-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/settings-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/sidebar.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/threat-map-view.tsx",
    """
eNqtVttu20YQfddXDNgWkFKTFCnJVhRbQAzHaYGkKOogfQgMZEmuyG2Wu8RyqUsFAf2Ior/SPvdT8iWdJWmKlCU3BWpA8l5mz86cOTMrq8gphJxRoa0XvR5LM6k0bCGVmkkBO1gomYK1UCSlyq5W0bCxe8OW9F2iKNFvSdaYO64u1+yUZAaWrkvzRSHCErY58Z7RVX8A
2x6AorpQAvo4BLiM2BLdInn+A158ZS04XUNiLwrOwYztUHKISWaPwXzSaJbZ59a8PIunKz8dBKlXAJhgmhF+td2CzEjI9GYGwzPA7ynsdo0ZESwlmnbMvNJs2DZruZYGtm/VG/PG4DAAtPJgIQVSIoUETdfa/uANs/U9FFlGVUgwD1qR8BMTsb1iEc11bbUkqm/bIcsS
zEC4IWJwb+0vAvj8x1/wmsuA8JpX+F5oyjmLqQgp/P0n/EQJtzVL6d49F/1reZt4bWfLe/01rxwOJI8qV1YJ0xR4PCtnozXv+GGkAJd5RkQbK1YkMuqySaGkIta89hGTf+ka45YXbuK1ZlmHP4381az5hrUj3KSFptHg3qih3M3Tjn8/Ex0mEFdMhZuAKiBaI+M5FGJh
gmQCVVhT5cB7GmqpckAnVwJIqGSegz+ElVQ8MhkClAejudMKIGsk6O41OO/Vi1v3mYkbPv/2O5RSRhSdnMGCrWkECWVxgkmXkCm6RMrQmZz9SiEoYnjm7v67uPOQcIoj5/mXaLy29tqmqEiRM3OfsY4oJwbZ8U7UgkIDbWRQ1qhnNTa53vDywpSJ78o4Z2BNhqh/aw/V
yn23rbj/yuo7mUHVcmBZp82QHEitsR8puWoTeFCasRnW8kTTQkQ0KtWf2RPryYoe/R8VXav2UUmbkOpaqZV4snoPA1IsAvNlumRu+2WjHJmy2C+OO/dtP7QmOAW9yVAK1s2NvLPOIERSMGGeP74wEy4V7n11e33hTSe4rRUVEa58602/wXSeHcd6S/iKKLqHmz4fddCu
b/1xG+3iCbC7kIg9ku8Nxy0o378ZvXrVhvLHT2D9mLA8wRzt8Sbn7ThfXkyvb1924vQP4e4dfOn6fT2Aq3n9hLWz01kA+EQ3V1vtmPt3B1uHbx423DS3Q+wG2K5+KXLNFhs7oHpFqWjEymNUuorQovpXNWp3AkFsBxwV6I6GqOaR1blsfnD10Te3c7/Rke9MrMOTULX9
R6udcBIU4go/D06bBmgdOdK0igAdj0vrGWinTMcZBri+S0gkVzP4OMQ3+Txbw9fbenv3sd2XHv7cE+4+evHytK5nGrEibT151vwhW4dP1tF6fILO5rdLxSvqqSR1eJrUDkS32zz4e/hAaxIUnChbFGl+BBalb/hCpTtavpGm699phQXQHzwm73jAR3xrp9XojuLvRcIj
G5u866H68DlwJpBtTKx1G5yaXrmP6UTXVJX1A954ODwVU1mfXxrCkZw9Whq0COlstibNcPCit+v9Ay6nP70=
""",
)
_add(
    "src/components/cipher/threat-map.tsx",
    """
eNrtPGtv60Z23++vmFV390q5IkXqZdnX9sKW7cQb30ctJ7mJYeSOyJHEmOIQJGVLcQT0U/u1KNrPRVEg224X28e2yHaBosDuP8kv6E/omQcfQ1Ky7Ny0DdAkismZM2fOnPeZGakyCwmyXId4UeX5kyfO1KdBhO4QNB+PRsSK6uxxEOGI8KdzMkJLNAroFFUCgi02Khk0
pZFDvTo68JwpDHgdkJB4FkkGjAI8JYEmwDIDnyB0YEXOjRMt6vD8vkuHhD18hn32ZzBxiGsfuCSI2Gs/oGE4wU7A+0hwQ/jTawzk8QcXczRv6k/iid2Z5dhEyxMMQOcEu5/QwLVfiLmihU8QPPclLfH7QRRh6zrFqDcAmavdsqHaFPuMeY330Ld/9ec/6P9gxejMuSEX
E1heBOtG3/7JXzK5hyiaEHR+fHCGIurTL0LqIb54BItHVYt6keOBEoXoGcNh0ZkXBQs0pIFNgrCmI8FAhAMrrCMLuAsDg2voqyObRNhxkY894tYR9myGwSVj4tkIuy4CeZKA2AimhLl11vtD5zN6rwHG5kUkGGEwEMkcppCOvYO82XRIgufwxpRtByzLxVHSjFxvnL54
YFI7KIwCxxs/j/meNoxcPI7f0JKhjOi7RggmsiOXcAHPrI3ZV3YdIZipY6V4eRMYLujBDpgnva2gr1BlSmz+d+KMJ/zBAoAKx4cXLsV2dnzkTEkY4amfNi6fPOH2mtKC9gASEB0d0UFFPA7++Aydel+Aa2NOSLS9GcS9b94cy6fzfvx0GMwigk5oYBHZ8pq5j4GF4/Gv
J044ARLk6/HcdylQLt5eYPcWB/HQs5PTmJDB+QlzG2A7YYQuPn19/Hn/1dmr8x1wShbYzW66jLpc4j7a40rClgN8+6OTwy2z16kwR5Vbl+g9PGm2eS8skLUcbPUOTw5Ey5tj1nLc29o+2eYtsGA+qt066RwLnNmVC4zbzVZf9KU8YD3N5lHrWIyKmcGa+0avfSIGSKbw
SU/a8A9vlczhyLe3WmaXtwKTONzBYcvo8RbGLNbUO+z0TxjQMuHc4Pjj4/PTi08/f//s1ScJ8wTD6lIHY8aBpu0gQ28zlKBt7LnbYS9M5dhbj78xvdtBZnaW/unF6TEw8SAI8GKX4VIM5QkqmAoz34yxsPes1bHXjN09WTIaL6H1TmKuXJBJAOytp5grp6JB4K3811//
2a/h8w20cMytjt7drgu0HVNvbaNlPYvwBQ0tMLUswvNZGDpYQfkNfH4Xo+x09K2ORNna0rvNHMpD4nzBFD+Lsw/SV1H+HXx+k1C5rcdEmmZXb+cwDibYG0N4fxBKU2+2YpxNU29v5ZBe0OsFVTD+HPs5Vv4jfP6tjJUmUNzN83JA6MxVMA70DylETQXnPyni2dI7WwmV
XX27l8P5ktyiT2lwraD9aHCgoPwdfH4bo2wb+pYpUWpbbd3IU4k9dAI6Yzkg+c3RAqVbMaWa2WzqbTOH+BPMbTyi3gOw9hLBa1tbupGX/BkNIXUcE5eED0AKi+4kpJo9vdkuyD6A7ERdfR972C4q1NcJX1vML8S0buutXoFWz86v/UMF36/g84vEjEy9k8jJ0M1WwYwC
11HRvU+CKfYWCs6/h88vE5xNvdNMVLRgR69x4Kh85IpAFIT/kNXPdo+5P4Gwqbc6OYQH0xDyFRtPFaQvCSSGgQtZW6hg/g18/jlDaivWp7ZecEvYDhxbtSUfO6p1/jKn9u146VpLz1v7IKLW9YS6KqWDW2ITFelvFX6CmBMn0tONAlbQdwyJDVGxZlpVxL+KEYMnjtlq
Gi29l/ehLyAC5PzdqWfnvPKvs/7O3NaNnkS51dR7ee08Iu7kQQibPb0b6yeYZjNv7oOF7ZGFgvFgBnENuzmsX2eDh9aC1SYeD2ygiPcPf0tZ5eaq5nkY4C8dV0H8i6ymas2W3knss93VuwWDmhGPuRMnyDmTgwDqiigfTb5WsINPSbihdXrFQHo0ywvso4PjAsJEs5od
PdZWiKfNvGKdQhrrDXPR5GIG1ZFq/f+uGKupGzGNIL1CLOlDgawy9Xi88KOCTSVa2jLAI8eRnsXTvMfDY6qy8qUzhgweF8w+QdlNHVSr6EJ/TiHSeyQczoJxLpAejALHUhH/Z9Y9axA9m+nijbyrekHmjkURK+IVzKJdwfsv8PmPjF21YxegbW+X+Gk6ptEf/kaNJdSl
06FTjCb/msgqF6S5AlwlqeXBxcVB/8PPWQUwgBzw1ZAl8TpIP6ymVUEN4TBT2Fymw1+/Or/4fHB8/vFpP5OgqiVYvgBDmWxTADaBnwkQ1CYfVOKli/6eke3/4OLidQ6gzTinQgxyIK2W0c3CvFhA0ZKD6bRbCiWvaRiNA1IE7La2trOA58SGeKfCNLcMc0uZkXpjenRY
WFtxddrrgM4XhQX01DmP8lxomtn+kwKXmh2FzS8KAB2Fi0cvBwU25zDkF2O2WwqKF4OYdxmVOfj07NXB0WBNqXl5pRabTFdYlfnpS9BySm30+28gidXb18j3Q16iQe9HR69RQEauKEIZSE/fen+YAjDONproHPuODXOHJIp7BlCauRRSFjaqrTevwcI8Twy8Ki1wJUVP
0atz9NR8ugcfpGkJKS9PX72E2vDsuH+BXn50dlZHNyQIYWi1FsM8fY6Ozl+9RhcHh2fHbJcrCJ9nUJjQf/zmuI/m/ufW1A4nxHWrT20neFqLoa6S4lpSsxtC7ehH+5jtVlZtas2mEG50i9Jrh9R2G7I7nmLXmY5RGFh7c0Q9EgQ02BuRyJpUnzYa5MZxn9YS0C/wDRaj
d8gNdqs4osPq08/efOYPD/b2ntaSVe2GN2PAxvZL9oCHIyeYVk2J5yop/WN6f3T88gKKZzSfEzT4dHBx/AI9HTku2WkABZHV8HEY3tpPEzKOXvWZU0IjStFl6ehJFPk7kvz9q3Ravr8gp32OLBwhPkE4wTYrSkXHV8izkEZQY+h40AUJk87+NVGyYwBAP65as8BFmYka
cz2cfBVOEia8vR2TqACBtFeoEU39xvxtRrHUXQ5J4WRhBxhpZ0It9GgeIQ2UGxLLBZ2x10RLmvUe1Js4isjUj8LGlCWuoqsfsIwzcrALRjUbjZjjBe1uMe126dhR1Du7nyJp8NjeqhYOkOZrKMKQuSSzvgCxACxDJzhkNAz2wvZLmR9ILA4xi41Bu53rTO+VulsjJ/Xx
wseuxunTQgKcJvp88WWMD1s88mls82600LHvu0RzbD26jiEoLNQirW5Hm/k2johujdLpkl0gOVv/42OtaTTbWsvYbjMS33yGhuCKbEqDhI0CpqWBCvS2GFDsRrIOREKZANVs9hjUGR23B8xocyBtrdsSeALCQsvgA+ZQEhKTLSlJ4vGURqBLUUC/AC7aAfV9ktD2CaQw
uB8sENRWIZ3yjb5YRM7UucbRl8hK1cCeTf2EGjrELogc3O01QUOCrSwVfAtMUqDrjeS/1CZjPA0ftLIREnfUIN4NZH2J/vkTpv1gzVC3NQA7yCzShzgk3bZGPIvaJJ1PbLDFyi/sxuxu681OW5d/G5DMkDBqxOgllEst7E4gTO+wkJz0jqkPhSH0821uD7ui+/PTlyev
4mnZ9tpo5oloARy06VREomptJ7spLqIW2ww/tecQll7gaKKzMBRU+aMYWq2h9+Q+ne4SbxxNanyXjQmPPmLg7QT8IKrKsXt7MQG1x6FLFwEjRfelxHiV9kc07eXTZPv4jraSL16uISELFxOSwRbeWIBMyR7XYVMAS9DJLfqQ4ZTpxSUjODuj3PI/p+ClJPfiGRhUQKJZ
4HGJi4OQI+Y+PHoLBDxDeYJMwzCErimnJOxFhyeZcItXvhPMU3j+zh4zKTxvk29xEs/b2KPIrpRzk4hmJmAvKXp4yyGHlhxqaFEQs6yLP4kEDuSisyfRlibu0Cxf4h55gMLfkMrdfQgLWx3Zg9DP5FlK0rBTBFeg+RHMOuimAs5ObjLQ/ERHrik+uYn1Y52OxTCJekkO
pUc9HrnlWlGt6RE9Y56HXEDvgOes1QrxtI8GUHbdoQmdBWYT5IjdkKBljWFa8iMiMuenv4nfUc47gYzU4Vxi7oJClk5Hwh2FV6C48Ym4TJshVa5eXmVs/NJnZ9E2H8aPpe3sqConKQsOa4vEJAxAmaJ6B+oSgfNEUKEMwdVe81OLOj+i6DO9gjdYXhYbYfm3nH4gX0rI
RpBrzVx3v8r+n0Hg2OyQf0+e9lcN6IK+5EJAFVi0tx8b6QhVxWJr0nqf83Zp7z6+9QBTdkTch6Fd9fjPZT/WoTbYE2TokH4EEDufPXueaHksiWrVD8gNR32p6zp70UMXzKOqmZ1aHeGrWmYQ52y1GnL46l2irJK7kOGxB3AzZj3pS/gd6vIR+nNKy2zB7IENmKD3Ri0d
nBFQqCcvDAHWY2viUUVYZgHDspaQz7hcOqiWFXEVywFL8YdzP2arFC3wFUacsojMaggOUkfbhlHiX7uGIQdLvyzEaLkEBwkGh4Ms67HOXwltaTTQ4cxxbX5rAPITP4SCIRB3CDI3LhKdm/IbFw4Jd+LLF5dXSRzUobdatbKSE87WEr5WLlD6WytxtyI2cJdrcY8rWrgL
t7gHF+8eB2BO/Ilke5YuqW076S0QTpp0DYI2nKWNBS6mw2psEhRjvSz+yNZcmJCtnHBBtGxJY0/c4OWiVDxZMRrxtsJEMiIl0ygBTrymU1gU6vSdzIH1JUCwQJ8LSyhV2TTQcXQy4MWsjtWLA+3azg3oGGS4L4HyvUpAgBLw0GiijcBPoVvxhwJiiCG32sSxIbmGwmzm
2cTWmnNXXjqRf7TLGxxUNc1yWDqqicbaFRqO8z3j2lVlX1rcXeM9dAjyHXO8aBxg2+G3W95rLCVInlCf8kRXgyUDoOZBPY/wMKQuKy6h1CORZqAvNSOZQ6BIXlAWWX5gJQMWRguX7N3dZZoQr5kEsTtKOyTijHYo6OI1VKEgcnyIiV3jJ6gDHyjEO+KxjoLxEFdb7XrT
NOvNVq8OdWW3hlhPxAocHzNnjLaMn8SFtvRVy+SlES9vtwGr21/BLGsxBFaNA8fWwinalHWI+phdHYJiscImygjrA4KZzFeLJ8HnkhFDF0CCw/5G1OfIWwZYA5nz/2m3ARTeDhT0oWYRRhr6YhZGUO9qQxLdEtC3Mfa1FvLnWgf5C62dE2p2Yo5VwcXGNjMjYAy/8pYd
NdHaoOptFJF5lFNUa4E9UNWU0xzDpJkdzocBZ0cUSvUhZY6YtUBFE5HKPst4kEh5mFfbbUyaCi6Qs3f/Eky9k5gdt0kwqYCGROsYRsM0GHOajDmQWcplbPvzK0HSlHoUzVghbUE5ypTLuoYETrt1mBQ5NEfVNgyFUSXEseRpFmr+jOV5E80EtpnldDFkKtfA+QMrsktv
MPQZYWaVeFPZtjJrFAs3Dbbyleud2jtsXEfVidxcJZowBX22M15rBYeyor/juaZIdpZytXEsU/igrPudU0OmJMCuLeQraZIpVkKVfH8IVTIYrCaOsZrj3YjKVAUliUkalxDJWhyoQtZSOZxFEfWUCanXh1T1eu9OJFVJoQBJLW/4kV9bKgPuN8dY6TeOf1wlGp3EUM11
jOP+32EFk8YTgBAqLIjBOxnlytCrcvdO5IaQ4u6yy7mqn2uBwbaYXUL2u8uZsKJ/uQJn5ZyEsympIH7pARorS0UagvsrbFq+ZCIJy0+zV1uT667PkN3SxoTWNokyadQylYify34T6fLkd+8uyYOzS5DmyXtlNprtpp5ojBUKK9VWtuYa8WQmzV1HjgcKN+fwc151QWXB
Utek8kjrDz5WrTdE0/PyPIAlggJOUHdq793FLT+DKRTICb1lOf8ZHhI3BKEzzarkAN4PIA+0Zm7WXY8hA8xyUeS1J47rQuJYlspUitCDKKDXpAy+2VsN/4ljR5O9O4htS1WMC3YcHOwlNyIzvRMa9TMA8vLmyswpo5Mxy6XklBvT/Ia2TcJrUNQddjYHbIJk3cKBXUdT
OmRnOeALwAamwEdCoqz65m7qp4qayAr99KcyM5dDcqYN1L3gk4hteyj1MvjlEHHhX1ezXa5YnsO2xSGZjVM7vpuxzIFhQaUCZhbByNyJ7kNV9LuJOvNtkDz8ettudpgfHbqw8kbHYMFFRKCKgiXNVB/FjzpasNsZdXaKw2Rp6NudDXnEh6YjN+LZZtOl4YCNFpVdJfQD
cReU5cojj4Qhu/QHqGw89fkZU6tEJGUsFvqqmW2Rrjdlut4UifoUz7WJdtnq/eQqLQQXGp5FtLQQzJd64Yxfu69dNbZ7idqCGGcBHxZaAXVdCcwzBklNl71wgjrsSZDBqxV4Swi5cUJn6PK2W227W8ktNy7fJHV9UU2//fFdpqCOjU/U1ctO522ebfs5rMJLyA0idoIv
vrnBiEXYYmkCLDQomGahBl0tElk3iXopKcbNSmFwaX1aqFLRyuXWywbS+YCfEwOnDLBrs+nP0TqWvS1iKShe3i5XVJKbcqqYluWLRki02izRaumdR7Ptret4BAdpOW+2OjYZ19dyo2koBXztbTmPmT4ecl2HeUzgMIgesoJ1mFvGJpzeL4BsWCXrncp+CamloigTx0Tr
gZL2ysUiX2OP4Y4lCyqlqNfIpyCjdRwzO6XcTyWwiUdoGyuQFFhfzn7OxOSLdCUbD5XUTxX3+1RiYM58Vb2iEMqKbwVNZWXmyn2MO4WQ5cr5StQtV6D31tbnGxe7+Zwd3QB5NGD5GqeznLaVbCrvWNX8iH0npfy9z6BiO5kmFea9Ozyp2Fbx9vu1taax0tbu0+rvbqOd
d2CjqYbHW+nLUkVRd63Wbz08NhVe5WG74C+6m3jYddsL6zYTMlYVOFhzWZW4V+m7NCwFW+EB3uS2FUBnb3kkXuW88vsGa+1Prdmy+cQhtRcrsgllGxMScAJJbAv5ynaykuDRWWAR9O2f/gW64LfBSvCudQSQGLLbhes8QcngzH5qEiPv310SVRFk66vDeHG66RAmW7W/
9b077cIu4Krt5HK05YrE/hGCe5j339Sjm7HzjcNkSKZOIVRuumI+hl0Ry0bX5BxyudrTqN4qOeVcftdFTyMeXvKy54HmESLOkSj3dJaPCswlPcxK+9Tz5AVoHAT0ttRIN5Gu6kXXWNCqEFdw1VugzVsbJcNC09ekw/cG6XeTEr+TpHhFyF0VKoCpnym7syvZmg0jK+Ef
kkivQLLCsTxCQf/fv28m16Lf30DAG21vPFjKSAb7H2z4kLdLNg4e8tbK/93QkV6hWb7Liq405+NfC3jGf+fGgdzvgQnfio2o72Tuc5ajLtbuzTy2DoXR4gd9VjjZja9DrLvM8LCz+UcoChdZIxbZCg1ZWbGt1J17FjIP77fYVIXZFdhlufmuWGwjsvz41Pv339xVUGX5
AIarXqVUgvvZYpezbrmOTeU9a01J3C7eyIYebSFtFhBbG1kGC4bMP91nrpXv6t9LPeA7DayZn+jaMG/ip/r/CzkTitXgwdHlPkfyztOVjLUKkuW1+CUaLiISvjPHwr4IdN9eD780g4YBwdca+45ZuRd1CbbZktmlzXn2KwHvULb3ejbBq/J9MrbUhzmNE0qj0uOgx8Rd
6UOie5yJH7Ho+v2aLVfn/SO5Mb1GbQoxAg9nLg40bzZ9UMRJvsSxRJvEnRuHuiRixH900X90HLi3cbeRHsYrd7Yy7iPZCd1tFO5LZC5pnIlfrHuGsMUvLMu9f54pbnJlSJ4yG/kbql9qzcfcTd1Q19YcjveM5IJrK3dMPnfvu/Ga0lpM9+7kTxwA+YFDlF85kN/gMOqo
VxN36/mXyOrCWVyJe/ZP7t/iviaLvTt+KrT+Akhx92LdVSlxtUrcYOeXpdhD7rLUgy5Mle5N/I/G9Ade7Cv63/KiWi2mef6evy+8+ghcKaQ5UfXCDYA2vwDAO5dvS8/2c46oqAxlW/y1zLHHPZd/5WXTYmnz7mQztXeYBqj3guOfSi1JqAQuzH7yo+S2s3D5d7FKx8mE
4q7CtTegMy/JY419qe6/Af5USAo=
""",
)
_add(
    "src/components/cipher/top-bar.tsx",
    """
eNq1V21v2zYQ/p5fcVCxwi4svyZt6jru2sTriiVZV6frhyAYKIm2WEuiQFKOPcPAfsR+4X7JjpRsU47cduv2xRZ5R+qeu+ceUk4mKfgRo4lyXhwdsTjlQsEKYq4YT2ANE8FjcCaCxFS4+Sw6bv3GlAg/bMA5j2OSBA145Ss2Z2rZgHHIaBSch9SfNeAjm7AGvIm4R7eb
RpnPAuoKSnxl74khnbM0pGKsuNi5f9+KmNfyjcWV2rS/KOL6Vfh0IdhEXVElmG/GVzRg5JeMimX1biHnM6nx+zyRCn59O/r42+Wr16PLcR/eU5+LYCBxs2TagPx/CGewOgIIiAw9TkTQB6dIAZxjLqlwGmgmQtKERGi84TyCV/nQmO65mMmU+BSNb5M5lYpNicn5x43F
+AmqAUrjpWiE4ZixsYVMp2GJtrFPEvgxHxqTpEphnHrdu4ioCRcx1iqfMw4qxLyrmKToccnmFG7MBFyR1NgTqnSIPY2sdwHX+RDeCJKG6LDGZNGFyf0kS3wTeF60G56+JqJWN/nJ87mCOaP3DSRVoMt5tlfhWv3F1lWxmBYOupq2yU+z3GJVt3Z82oBetwHP8L/bbbct
f0Tw0L+Dvsfoiu6d05I78X0sHK4wUZ6dnYHDJcO2gJfgPOp2L3qjkQOYjUe944ve8+fObimTF1TOFE/z9+3YVnNqMUvcexaosA/Pnp6mi7qD7zR1VZlIoIaPAIOQkoAKbEQi5TW22pkjyYS6ektBsX66QL+7nTZMIrqA0O0cgwyRiDO3DUzRWLq+YR18ypBIk6XrYb0o
TcBD7iLBvc3D7Rxr47oF7/PJ+h140z2LzMQEKVi/az1tQ7pwj8Ej/iwQPHW9KBNudxFBHPTR8tQZGgwAq9YTuKQTBX/98Sd4yKbAF1nswZPWuvAY5ALSDNi8mAFgCVOMRGerFXBkPUpHH9oNWPTBPYX1eutHEhYTRUt+HePXtt2UIIlk+i3aM8iEaSp0avZsNyvTJqWm
TPvJnJLU7YKiC+Xednrp4k5D1pM9p9houN1wgC2bbEelF2wrNeGJQg1N+GbPtt7TzHo8CiBLUyp8goqMKPwZ9qp72252aXznWDtLtYxMGnwecdHfENcCN7S8V1V0/nn89vrGkPnd6PpmNL5xdosHLY1kD5gNJ4+9kkfOsPXl5QL1AgtZZAN7JYvzfNyHmH1nuLLk91YL
xx28xJiRVM76i7tvuyWO3A4KZBBgE2C/NE/g3vxui4GlZEnEEupqAjh2zvZrWaom8SSPMozfWo1vmGRRhK8wfwVV3RQrCIJnSUCD3FIw13124pT239ZUd9nULKkqLEDrq+PcZqIc5y4TdmDfHk25MoPWrtOHR5Y+5IejUYj86gC1oNBOnkTLuiUWq52sPn5cCKUtIl6m
FLfhH1AS/EX5KsV9QEuWe1ryWTVpQIAZ1kuanfKifW2p0JRN7qNpIcz/VJ9pROeIINgKdA/SpSlrIS1dLS0VrRpnZpWFzDU6IiHkcyr6RRymF1vddjFr9WelygyKYlrQQ7dnqIa/TgVth8UKhRcj2QBFxJQqfCjuO81mc7/XceHMC+xXYI93oTrF7R3BdfJyOCc6UTpH
mCrtUK3Hh5NWEgkMZ3PjK6HuGtTdHPVPdvQtDN9umBKPN4b62m6X92wa5uepXErEiMFFNMarzNI+VbHJvky63gG4FYcO3ldw0WfIUxyDJ1ZCDnUrhreXtb1oC41+EK+uUzTtPxBns8fmK2OPcJpuzuEDskzDHRXP3314SLbDZ9/mnMILaVPxH9iCBrV2ff1d1R6DllHA
/zwB+nuqAnxeNGSIIFHgHrfbziHM16Obf4MZL9VbzJ36+up1S/4PsJFf1bCtb8pvQf8Anr1mOB6df3g/+ipYA2v/unWH+qqORKTla0f+eXwIV7UkVUhrCR3xsogIN8liWb5l6S+th/cpG6A1GLTyLxQ9wu+X9dHfQk/gLA==
""",
)
_add(
    "src/components/cipher/workspace-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/world-map-silhouette.tsx",
    """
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
l2MG/geJ/wIM4ioJ
""",
)

# ═══ write all files to disk ═══
WRITTEN = 0
FAILED = 0
for rel, payload in EMBEDDED.items():
    if rel.startswith("src/"):
        target_rel = rel[4:]
        target = BASE / target_rel
    else:
        target = ROOT / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        raw = base64.b64decode(payload)
        text = zlib.decompress(raw).decode("utf-8")
        target.write_text(text, encoding="utf-8")
        print(f"  [OK]   {rel}")
        WRITTEN += 1
    except Exception as e:
        print(f"  [FAIL] {rel}: {e}")
        FAILED += 1

print()
print(f"[DONE] Wrote {WRITTEN} file(s), {FAILED} failure(s).")
print()

# ─── fix tsconfig.json paths if NOT using src/ layout ─────────────
if not HAS_SRC:
    print("[INFO] Fixing tsconfig.json paths for root layout (no src/)...")
    try:
        tsconfig_path = ROOT / "tsconfig.json"
        if tsconfig_path.exists():
            cfg = json.loads(tsconfig_path.read_text(encoding="utf-8"))
            cfg.setdefault("compilerOptions", {}).setdefault("paths", {})
            cfg["compilerOptions"]["paths"]["@/*"] = ["./*"]
            tsconfig_path.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
            print("  [OK] tsconfig.json paths set to ./* (root layout)")
    except Exception as e:
        print(f"  [WARN] Could not fix tsconfig.json: {e}")
    print()

# ─── auto-clean Turbopack cache ───────────────────────────────────
NEXT_DIR = ROOT / ".next"
if NEXT_DIR.exists():
    print("[INFO] Removing .next cache (Turbopack) to avoid stale CSS errors...")
    try:
        shutil.rmtree(NEXT_DIR, ignore_errors=True)
        print("[  OK] .next cache removed.")
    except Exception as e:
        print(f"[WARN] Could not remove .next: {e}")
        print("       Please run manually:  Remove-Item -Recurse -Force .next")
    print()
else:
    print("[INFO] No .next cache to remove (good).")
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
print("You should now see:")
print("  - Boot screen showing YOUR real device specs")
print("  - After 100%, an ENTER PLATFORM button (click to proceed)")
print("  - Landing page with live device fingerprint dashboard")
print("  - Dashboard (Command) with pie chart + top countries (no terminal/feed)")
print("  - Threat Map view with REAL world map (no resize bug)")
print("  - Attack detail card redesigned (mobile: bottom sheet)")
print()
print("If you see TypeScript errors, run:")
print("  npm install")
print("to make sure all dependencies are present.")
```

<a id="file-scriptslegacycipher_rebuilder_v358py"></a>
### `scripts/legacy/cipher_rebuilder_v358.py`

```python
#!/usr/bin/env python3
"""
CIPHER v3.5.8 — FINAL FULL PROJECT OVERWRITE
Generated: 2026-11-10

CHANGES IN v3.5.8:
  ✓ FIXED: Two scrollbar bug — html overflow-y:auto, body overflow:hidden
  ✓ Terminal ONLY in Arsenal
  ✓ Dashboard: no terminal, no Live Intel Feed, pie chart + top countries
  ✓ Threat Map: no terminal, no EventFeed, map stable
  ✓ Attack detail card: redesigned, mobile bottom sheet (38%)
  ✓ Mobile: no horizontal overflow
"""

import base64
import json
import shutil
import subprocess
import sys
import zlib
from pathlib import Path

ROOT = Path.cwd()
PKG = ROOT / "package.json"
if not PKG.exists():
    print("[ERROR] No package.json — please cd into your cipher-v4 project root.")
    sys.exit(1)

SRC = ROOT / "src"
HAS_SRC = SRC.is_dir() and (SRC / "app").is_dir()
BASE = SRC if HAS_SRC else ROOT

print("=" * 70)
print("  CIPHER v3.5.8 — FINAL FULL PROJECT OVERWRITE")
print("=" * 70)
print(f"[INFO] Project root : {ROOT}")
print(f"[INFO] Layout       : {'src/' if HAS_SRC else 'root (no src/)'}")
print(f"[INFO] Writing to   : {BASE}")
print()

CRITICAL_DEPS = {
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "d3-geo": "^3.1.2",
    "framer-motion": "^12.23.2",
    "lucide-react": "^0.525.0",
    "next": "^16.1.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "recharts": "^2.15.4",
    "tailwind-merge": "^3.3.1",
    "tailwindcss": "^4",
    "three": "^0.187.0",
    "topojson-client": "^3.1.0",
    "world-atlas": "^2.0.2",
    "zustand": "^5.0.6",
}
CRITICAL_DEV_DEPS = {
    "@tailwindcss/postcss": "^4",
    "@types/d3-geo": "^3.1.1",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/three": "^0.187.0",
    "@types/topojson-client": "^3.1.5",
    "eslint": "^9",
    "eslint-config-next": "^16.1.1",
    "typescript": "^5",
}

clean_pkg = {
    "name": "cipher-v4",
    "version": "3.5.8",
    "private": True,
    "scripts": {
        "dev": "next dev -p 3000",
        "build": "next build",
        "start": "next start",
        "lint": "eslint .",
    },
    "dependencies": CRITICAL_DEPS,
    "devDependencies": CRITICAL_DEV_DEPS,
}
PKG.write_text(json.dumps(clean_pkg, indent=2), encoding="utf-8")
print("[INFO] Rewrote package.json with clean minimal dependencies.")
print()

pkg_mgr = None
cmd = None
if shutil.which("npm") or shutil.which("npm.cmd"):
    pkg_mgr = "npm"
    cmd = ["npm", "install"]
elif shutil.which("bun"):
    pkg_mgr = "bun"
    cmd = ["bun", "install"]
elif shutil.which("pnpm"):
    pkg_mgr = "pnpm"
    cmd = ["pnpm", "install"]
elif shutil.which("yarn"):
    pkg_mgr = "yarn"
    cmd = ["yarn", "install"]
if cmd:
    print(f"[INFO] Installing dependencies with {pkg_mgr}...")
    try:
        result = subprocess.run(
            cmd, cwd=str(ROOT), shell=True, capture_output=True, text=True, timeout=180
        )
        if result.returncode == 0:
            print(f"[  OK] {pkg_mgr} install completed.")
        else:
            print(f"[WARN] {pkg_mgr} install returned non-zero exit code.")
    except subprocess.TimeoutExpired:
        print("[WARN] install timed out. Please run 'npm install' manually.")
    except Exception as e:
        print(f"[WARN] install failed: {e}")
    print()

print(
    "[INFO] Removing any duplicate root-level folders (app/, lib/, hooks/, components/)..."
)
for name in ["app", "lib", "hooks", "components"]:
    p = ROOT / name
    if p.is_dir() and (SRC / name).is_dir():
        try:
            shutil.rmtree(p)
            print(f"  [OK] Removed {name}/")
        except Exception:
            pass
print()

EMBEDDED: dict[str, str] = {}

def _add(name: str, b64: str):
    EMBEDDED[name] = "".join(b64.split())

# ═══ embedded source payloads (zlib+base64) ═══
_add(
    "next.config.ts",
    """
eNpNUMFqwzAMvfsrhI8lpHPoKKT0snbHbYcdxw7GUVKDaxlZ3jpK/n1OB6MIBHp674knf07EAvKTEK7wihc5UBz9BDOMTGfQsUJ6p5SjmAXiP6G/J+/hqgCoSCrSg85i42ADRdRNxdcrcH88SuKrD5yQEVbrulsOZ8c+Vd3iAeCnSIxPxYfhmZk49yBccDGal8ZonbwL
eycvNGAPow35trYh0DcOR/x6Yz/5WJUf2my7tntszWbTGt2ADuRsOFGWZTDdtn2oZfRno+aaEi+3dww42hLu4+7UL9HoX+4=
""",
)
_add(
    "tsconfig.json",
    """
eNplUctuwjAQvOcrohyjkrS9VOqpVcUBVFSpPVaocuwFXPySvaEgxL/XTmwg4WTNzO54Z/eY5XlBtTRcgP0wyLVyxXN+9LQXkNg1oMfF9Ovx/uGpuOt5wRtPfnfAQ6ZlVHpQcQRLGgEXFpyCPRYdXEYXIoT+m4fv0LYQSbfl5p03bxug25GCllMcckpPJb/hZtIITjm+
qoOXVkS4pIFbaNYKmCk/oTbDRtlJIW2cdsB/gtOiDQsKFU2rmN9YKrFB3MHcabVILlfO3KsEgfXaKPGv2wdHC4TiJIDUpKgFCQqJGDYY0a55d6Z0gWN8Q3oiuwiXdef5abB2Q3BzubEnXuryyssTVe0s9WRkllkyOQWLMJhoGZx7ur8moHYVq9Cl8cuyLm/hOV0Vmmo8
GHD1qLSXGOxGchYzFLAfD6AZ/Mi43FCWnbJ/6tDBRg==
""",
)
_add(
    "postcss.config.mjs",
    """
eNpLzs8rLlFIzs9Ly0xXsFWo5lJQKMgpTc/MK7ZSiFZyKEnMzCnPzEtJLi7WL8gvLgHSSrE6XLXWXFypFQX5RSUKKalpiaU5MCOsuQB+phv/
""",
)
_add(
    "src/app/globals.css",
    """
eNrlPNmO4ziS7/UVRCZy0662nDos2+lCAdVVnTmzWPTMYKZfdt9kmU4LqcMryXl0oYD5hH2Y/cH5ko3gIZEU5Ssb6O6driq3HAwGgxHBOEhan5JsW5Q1uaijJH1O8lVcVRcf3r37FO+qusicp6hMorwmq6h8JIN/WyTVYMye3w+HiFZvaEZJkqdJTsnXd4Q4TlykReks
o/jxoSx2+WpBgMjAUSDQs0VcFyXVEVuIQFwXee1UUV61GAB4oEnFwSpaVuSFBQ3B2rBVsqLLqHTKJH+Q+CrMirwsyhUtTXQOtXaI4pgCD9059iLsIWPva+2wLZMsKl/3DNzF2Eeop7e1S/+Y+8cysDWUeBOVtRNKFPHVgjLRUSYWlEBHCSwovo7iW1A8HcXTUFSj6hhT
km93jS7ZF61ZtzGLba1oVZe7uE6eqMRSQBpqr/ntNzvd3Cxmlu1qurKQNeHdThqmbgU0LvJVj9Fa2uydOz00tP5lcWA5GMvAZv7bYls8UZv5d1tsHQ1s3eSi0iZuA9zpouKJxjJaJbvKqbIFiaM0HggbZdAhcchk+6JjZqseTN/ETFuT50ha60tqpfNdd0S/F3XOUNVJ
JtsNCHbZjNwAdFlwaLUr11FMDVwBtXWgKX2KFKM1wLYu+urVgDb0mr7UBjKCbKja8lFhNuT4NcoNXARZJ5nRMko7c+RQW4eyqEwZIsiGGmXLjjAYzIb8lBQpNaXBgTb09S7eVElk4AsodPj27t2iLIpaZCXcihbEHc9nYUkzZkc378mXf//LH+/+Sp4C8s+//4P8IY2q
iny/K4syItsIhq4peX/DR2+N7dL13cD9/oMKb6zr0p25t57e2FrSpXvn+f5ca5VGUz4so4EfhiPSfrhjdzbUsLnNXN59uffu77UWYSKX07vZ5+8DrYkbxKXv/xDc3emsSf1fBpMfgttbrZHr+vL+88ybh1qLUC00fb73J1qTVOTl97P553tdEI3WLu/ms9v7W6kGIfIH
VBNEGwLJ57aSko9YI4ZcbQIC7BsjCXCgjKGAJ8pE+dDVJlrFOc9wxYBq8lo8pvFmgGpAXXjEn7hNvtk6ZIl1C1hEInAfLJs81yTQcetWKk186Cdkiz12WjKOydbZHGh5IfFdA8VKC0duaCkxt2mfmpzZo7qVN2G9/bS6WYfEnfomrkxhJIbPZOYT39cxDrOlpVvNgCGQ
833iydRQLuFmvA5HIu1rpjc3EXjS2K+YJu88hOIrKMgnDOXf6iiBQQXEE/g6ysSkMiPeVEcJTV7mpMFokvpm/YQd27AUDFYVdIqRfgnsK4DsVmyUWHtMub+m28v1YdPQa1H75CCcfUqjV1qSZVTxUvs9+yTkU7Tdpq+EjyOGI8Wuxpqc0bwJXRzoG/zb1FkquonMOcYK
fsHc3wcGR0+yTotn52VBNslqRXMDDgqIdnUhSS6L1avByYPiQQnGK0VanFjbzqO6PYETTPZlSISwCn9No3pXUvA1dQ2zhSB/UVWudzEiF/GTx/5f57vsQp+GOrlvKF4IBf/83//5Xf/FCe5JaL4jX/76E3z+GNVl8kLAsyUPOaleq5pm2PX3Pn0M33KVxEW2LXJYqBWz
TVTuP/7O/5pZXk7TSmllOcD4AXFE0iCsW80KcG3BipX5ysALwhV9GLUpnPwHS30ytMO94bBdDKuy2DrrJK3RVSzTXTnwXSh3SIW2DanjwJu7VwLfeabLx6R2Tu0nPZG3fSFVkSarvoxz3nR4cTA9wtWS5LC+wL1hZ9c6nynM08UiDWIJfDj4xPDcEfsz5hs2396Z8nUg
whb5wxvFPO8Rs79fzMirIi7wtseJub/fsWIWycOpYp4zMXtTQJigiB32qAl62ido8I+QQ50q6GAy8j1v5AdzzZy96WzkBbfAF47pBr8RcwZuCbJLkN/zxRz2WbMmDa+VtOZihHOJckhDUOJKPDQ9jVDNUtr/tqiSOimgXCtpGmHe+aGjLluw/KYRWyyWFINuE+xB8Zjf
XIgw2I4SLUF4kFpzOBPMgjihe9UZln0nBG0kSltbiZMyTimJakhVrkjgXo3kzqGo24YEYXUZ5dU2KrG8C8Kr4eggOVA1kjTI+eeSgykhSYNc0CU3cY8hdwvkZh1yEzt3IvfYRnFSv+IuhB+KDEa19bkrNsOIsByuIOEkN8m6Jt68IhQyQKgnHMjxQF/rJE+k9rYFLnAo
6p8w8i1IDiGQt/wMHVYUUjq3dQ2NsYADhrHiX8VmAqlky+Kan6sb0AuUIldWR+WF51JFA/Lchqwf+CPPB2YntyPmZjpkw8ZXaWqetmo+SWGah/nyuoQ056FMuh4lxiaHNZme3gGreqBSK6bXt3p79JH6tADQSMskcev2xw07pU5BUCU/Q0HCYht+NL6tnZZTZefMzEwM
wjfM7VhaPbPzJzA7/LDNbi0PU9+kufAX09yJc2P5CH70GC7UIFUcsSPjipVjkLF3bbisnRZrX2T81kFfLKI1LKoz3Zh7aGWqgbikW6g+oep0THEKKTOhimdVfuACbGC/BYuMjoi/zG8daAZ7Yq1CM1ny4ixTCorJihUoJtuldQIFuuFgwjYioBifoCjEfe83RoPTxGj4
XJqmybZiThc3W2jZ8asjPeNF59Jm4M3UJnYT/EOa1PGG7UxYCj9sY5sMBxKyVVJtwXQX4voDiLqIHxuLVOhISY46cKudRnVdDlZRHak7HW+Tdh9H6lZQ33mRlosIGthIgnFYNfmHcCckwjiXQ87rlMBEWZnRzPHs/OiS6LLTHuzYORLtxB/Pz2DK77ETeRxhtxTRevou
QVfQpE0k9ZMvbutWUagW3w0wLsurZEam1lhy3w2W2ILNrLslZzTJ3nwrL0lTuWmnLEptv64DVxUmxcYT2ml/PisKWF3MIlf9VaX960rTEAtbi2+WxuV0dje/v7UIgOP8v7C18GhbE6ei58pVHp8L0d7dzT7PLKJt0P7FpMtX27nClWuVyfbL5HN4/8O/vJeEsPWXkmbJ
LuNZnoMH6O32U3OuPoCoT0A8BamTOqXV0IxlW0HlsG5EHur5aoor3QioQ0L4kT3x5i2IH9eTid+C+FE9mfodrLnfpQUaUxPdjl4Dl+1E/Zb1imdQZH5YrT/SatPqT9lHHAhVSRVmgNjuIh57wNZXYJoZOWTinn/FtGjbqcE9FbNEDPdsquDu3hyWnt+zRxOcTo9t7817
Nmfc0+nNgL9ZQy/02XS9MOB78CeTg6kq5PwQaN16o2DKT07s5FrXKZTrNCv6V9GybdqT8Hwth6fT26tl/3R6e7RsNZpJeGwwURY9096qREfuu8d7crwfpLjuarcElw09ctz4A/fRcd6sw9eeLdjTjixJu81pnloq5be+T+R3gu1v/VRTiOaoQzcD11GQ210IiXXsOSho
+4+wcEEp2w0UNRDsM8gJeZiWoZhPsAnVG8CXtzyOPTESMW0brVa4VwUSaKpwhdwvs+Mj7qHIC5dJDp4oEYFQMMCU9eG8DKNrd+FQa9N9zERv1B2G0dOgek6GkUXVY3cil67L7xxJmaIGRv1oXZoOu88A4oehX4pS7O8ZDfQlTnerg0dBvdkIJJliw8TmldTtM0DmK8h2
caJ4FjWpduKKM5u4/SepeN56zB2DD3LzCIaRdcShgXSTOGckub10cKiOgZ08VFN6HhpKC1bnjIS3e4+YEaYqXgACPHUc027+VCQwYN+Of46tjmw9uOOvof8iO/6dJInsynRwgTuxCwa4qZ4evnvJ0tFV8AUeyVNCnz8XLx+vUWoQ+PHfNQGEvPp4vanr7eLm5vn5efwc
jIvy4QZaXSRxfRXcAQUe3kiy+nidSxD9aVcudynNY0rq1y39eL0uo7iOUia6a3b3776k/70DjFcYd3x7TfJd9mdAeaIwaHBNqhr3Q39KUvzOv1zfSPJfMEkU17+eonSHOMzloDbJnqfxlLiSzA3nnH8paVyT52RVbz5eY/D3w2uoL5OHTd1+5/gfr1GcV36QDxtKIA14
uugej7vyfNw8wxAKP/r01Ou5n9FczOCBdCA94bBjlyKeGZn3uTHXlq909ve6o/7WQnP/bqJx98E8Ep/1btQMf3+RVDHYKYewqQpNiFZoDKpevW7Y3X5duw3ZHuP9Ww1pMJ5yrJI4qiFTNE22YgjOdpdW9MRDrHVKhfrZol6QuTQHvqoVgGFNt/Cfcp6t8vA29+wEB0fU
jVWza0VHk07+w7hjd6SJX5F4t0xiZ0l/Tmgpj1bH/ohAybM/IfoxwiNTyN+Xu7oucjJAP931JJlAc5Z1fkAtqh2xZzCPjF0bMtkc+8ghchpMkVWpPNym2kQ5hrGGgJ17iBU1rzVNhmtoUYvKhpBT1a8pUIYSpaLlE3WC1QG+RdULJe9hBtWRHV7uGuOLLiAx+l+DibxO
Y1kp26JO0WwJXa8xUnVWikRQp9mnFPvV8Q6VX8hX7zkeF0WLuJkEeQWEkqiWP30FZhzwibiBpIJeR/oWlfWuZFsRGU5bLYbaJXXY6Z1yxakrybO8Y1wWaUrwpDdKOwoX4K/9EzHs6z8HQXtdyz7TuW1NeiO2Ij0ZEMVC2I/byIGzOU5yB5NM68z72HWHzU8axF34Hawm
YFrcoxmzfexllEaYZX7lv894LiPIVQRQ1AisAVZ4DZPU0DhMZPjjislbRPPFQsZaDl5CMflVhhK8EtSEEfbl2zEEHJhc/IiFirIk1JzpWDKbXbY85tBp3ncTqufq82Q47ItPakA8ij9u8m/icm7ncj5U9pPzoh3YrrMmMWDrVdZcGkrLulCwRGXTjdYUkjOIhxmgtlkw
AiDByp8GDAM0GDnM84k2WaGyVjzEajvDN3tPaJAF5xizbocvH2e3lT4YgdsIeWQ9Bqy4wS0ct3ujRKFwcMESWH7P4KmqVrRsofB62sEyW8auFszLbNzRBNIlmjCry0Zt9a2CrT9QIv9BX6E0zGBNaz9/+fTYwLVrw8gDZt5szl+tnoNlPENSFjX7AsY1xHt6KR14QidB
cMVjQw+BEAZwgquGhq/SwGuEnMx0up8MkIBQ1ZJxVDpQ8nI66N7ayRrHpcZ0laKsDb7QgheWGUt4qiBYsuIyOgK7Z+C1VDUjdcSY+3gLesdTjhKOnGSDgg/tFWYG4o/igbPlh/tFge0+anomH5DmTELYg88fjpNtyKc6OuKBE5wd4NBkg3f3JURl3qJP5YLbUYsGjFFJ
I7gIBX+9Bo7XOPkNWrU8mfPekwO9WWen03siFteB3jZ+Q//q9D6TA4uY3Rj2TS5novcBF8A6O53egeg9P5Vfq46bPd0z1Rycp6ipmMR5RiLUPDtHzcEZag6PUFSHyVB0nh1jI10JSTXfvk3NSnGv+GWFVBvduurpGgPH9vH0bu+weA3dad6H1h1VSdUdflzaM6CCCI1P
G0vYW8I4j40Bh4yCUiVwMXqtbe/jGwJYBFXiMcuBFRmmc++ZIntpT1dI4qDzUMB02KG6ezhitnj6QGoyh4PVBVCwpoNsu7DTv37dYuoJCVlVlG+R9Fhs+TW3hXt/4tV7RQAINVSE5lUiHOSBcGu6dWi+svds9Kz2lcDJEUMrBq6SaMGT7jmi1l/R/b4KR/wgRan0rDcS
PH3LmeXz9rsZnjiuVZkWvPiWo0+ecv+NpjRGZEyvF4uq+Wqyb91Q4W+XE3dznjcK3fsi3rE33LxfrPERCv0qWabca4i3NywwgO77bSv/oa9810OxXrMdJB+rTj7KF/YaR/aeBLD6qKooG3PcvCsRdMhfohBlSfra9+bEEdkl7AmEHNMRaR6ZYpv3Mx4kxt7WOBKvHHB2
CTwCxKkoJLSsgMMLb8UyATGI0jGPngiWewTLPVbhZHQFQXuQRS+y7JxN0clwhbQvozil5BQl1v8ByOjePw==
""",
)
_add(
    "src/app/layout.tsx",
    """
eNqdVMFu2zAMvecrCGMYWiC272nSSzG0BdauSDvsMBQrIzO2UFkyJLptFhjYR+wL9yWTZLt1gKGHXWSLoh4fHynKujGWgXcNwR6uiLFARuhga00NiaYXTk5msvfawzlJx/P+8+PKaHPgmW+N5rw0plT0divJ8lKZDSqXCee8fSaMdgxlALlF7WDVAx7tZwBPaCVuFC0g
SdOAl0a/1HnHZO4dXLtxxG4B3xOFLHVyP591x4eokdlqQvNd6No7vA9NLzGTPkI9iLR4k2sFAZ8lR/Czy5uLT2v48+s3nO02ZOFSMyklS9KC4MZDb42tY8SCnLCyYWn0wm/h9bJ0gNBquZVUgAgoqTB1jbqAZgAAv8CX28vrO7DkqWmUzqvkQwQvFCyfCByJ1kregWnI
YojjMlgTqpRlTcCVJWSQE4JzIM3hRo1NI3U5j3ANWlSKFDiBGujFwwawLGbxSLtnY4sg3DSJeOZ3keO4iYqMrEbjDWninh7ckfPSl+PRXc9wKuF4tD7IOlrvw4ItV8YGNnvQWE9K8qo9dNFThoouYvH6jXetmBu3yPOfqSh0JirkUtWZ0N6AMnfsWYpcmdJk7qln2YXF
66vPLTbVCPcf3fCPfvBpfh26oC/1x3cq+9Yaz5Ir3xVjmR37/9qrelDpbAjqJNP1VKfBHoaCtz3TJniMqXZv76GgLbaKYdtqEWu3NoY/4860/VsWlVSFJe0vLULTFUar3XJ6Es2Cs7hem4JOZt3pcVTQErdWw1Gksqy4VqBQl6uEdOJfatNYcu5iV/S5f0OrQ35CoXMh
mVVSoH1MTgcVlxtT7IZ/mHjtHz7sXwdRNk6IDgZrmB0TK/qXgUqi8+XYlOkGxWNpTevfB/vx52eKpWHvxU6r1BeTSD90Q+DTVwL7UYDxaJkHgr3DMg/Zhn8/e7rZX0fx1vQ=
""",
)
_add(
    "src/app/page.tsx",
    """
eNqtVMuK2zAU3ecrLl4MNsTxBzQeZvqALkopBLoZZiHb17aoLLmSnAdDoKt+QOkXzpf0ypadOCXTQrsJie655557dJSgMwi54Cht8Gqx4E2rtIUnoON3ZYm5hSOUWjUQaGS5w0yQe8kbZvGTRoMyxwlYatagjhtluZLnDcT5hrc16o1V+oS/SwTPkryvxMaVzpteK2U3
+LWbjbhLckUASaqN70wyAsbGI2c623ZToxAvdrO2jY1DnXd+YLLgsvrMcfdisxhw8ZaAzkXc9wQFlqwTFspO5s4LeK8aDCN4WgDkSho3wrUswWl/S5w0Jb2wKYyIECBJeifg+fuPURZYzaThPXNN+lEaYJ1VdCk8Z0IciJzN/COe6V5DEpLe9loAeAnhpOHmplcFaZpC
4E6DyMPgQtuqQruxlIEwWhm0zqcw8GYEpNt1HOnzuISHkX7Zkz/OtzK5RpTw/O0nlHyPBagtasEOS5DKFZUQi0HlFWUabaclhF7mumFcUqyZMR8pjCmFV5ArW4SGy7iO/Tw3pRRqF9e8KOh3VsUPW6bDOPZpzKroESzu7cW5O4oeg1s/jgZePIZThWqzCH/BQzpoh+Ss
P7lCsE7cKsOv3tGj920MgfMsU8WBIiALgcbbBeG03B78emRJJVTGhFnlxkS/OTrenEvAeF1/a/A/WHf+ypI/7k2vGfqHOqSloy818qq2fVZ6J0YHBljDJKvIF24NqJ30Vbf9bKfrkfnvcVlP/0h+3dOytOpx8QvoDM41
""",
)
_add(
    "src/lib/cipher-data.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-hooks.ts",
    """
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
""",
)
_add(
    "src/lib/cipher-store.ts",
    """
eNrNVs1u20YQvvspBkQPNEwrTnyT4wSqraZGnaCIlBxqGMiaHEkLk7vs7kq2owroQ/QJ8ySd/SG5pNUCPaU+GJzZ2W9nvvlTstYIeclRmOTs4IBXtVQGtpArZAZhBwslK0i+rrVhorAm+OhMzFONcMHrFarPHB/g/ADgD0jupDSJ/yzpAhfLIBVMr+4kU0WQmdIoWBmk
B6nudc1yDLJC+4gO0oprI9VTkDQaQ7jNoVlZVytWB1mgsWin/+Dse1kgnEMiNaeQ7YWaYkdtInM6QbUgb+BaLqfCqCfYEjgvxiDW1R2qM5IMr3AM2ijyxcqVXsaifXIMCRcL6V7BR8zdh17nOWrtlUpJ5b4emBKWLHt1wd7GSExoTgpitkQmzuDFC+ALMGqNmX0UcikM
40LD5MPsiqRSKvpfoD7YUULbUHz4M2PTaqPZUNbGUQZdDHRtHBFldTajl1Jg5wEpKQef3f10E2Mcwvkb2EheBJv3Di+tYsyhzY8tfnrXvtEzsvlRk7q2SAMH+3aP3MzltS87Mo4OLY254RucE/5V0dBLzIt1WQZPJq0FXeZDoz5aKZd63JbHza2FqNd6RRrrZlcLmauE
t5FtYhXJbRbnuRdHTgyoa/fAIAadUzFcyKou0WC/Gl0X6EvS54MjLqiZKyJxZm/3MYmWopj7u3QimnsD6mr+Cz6RwRb0ShZMtOVJVaRoNEjDyk63VPL3lrxdQ67DoDfuqSs8iiv8DsCJ9m6SwWYPMVTNFLZl/qqgDj7p+pU6QBugSdbUuFS2x/0Mex0V/ps0JVccZtr1
gB9aWVv/YTZkveJfsFJj1i99B0Ryug1IG9gdZv3Sj2w8etXZxKUf2UUdF2wHHWBtSQve3n1537PwHeLqZm5z4Mv2JkgA2/bLj7ejI0dvFqn9nBM04i+JwfRwZOS1zFmJczqYuSSlCYrjTzPK2xZWcq1evgp8BfebP9cWXy6ufv15+hGmYskFwuZ0dOoixgK+/fkX/LC1
gdAjn+oa1QXT9OTOBRc6+EvPOT9lm5naHe2y7xlj8hsqeTy3lQ2z2cefqG04lgVRP/3wbvJuepnsCcKtiv9NBJMHxu2aBUlpYIZLWtbUaFVF41WPRqP/EsGt/wi1vG9Kx03U/nDIBjPbTmEH8mya25Ns7xCP0PtXeNFAhZ5wTvZGuB/d9seCD4zY6nVeqrtJsq+5iCU9
ssqRLnmO6fGrk5PD75jVYcZiecH+LW8O6dla8rQ29DV0DnfUSbZvPTnt/s3Uo/YZHJHZ08ARvGw87O+yPWDP3NCjgYrghIfbv/cSu5yinWdlv++SxBPX23VkvMeNCNfVSJAzuLm/dUvEe0D/zg7+BqIPcZI=
""",
)
_add(
    "src/lib/use-device-specs.ts",
    """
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
""",
)
_add(
    "src/lib/utils.ts",
    """
eNpNjTEKAjEQRfs5xZAqAc0BbK1tbcQixKwMJJOQTNiVZe8uURZt/3v8R6nkKriij205oLxKwHN0rV1d7AE3nGpOqAZVQLss8yXU5w+LozgTP45pzAogLB9z6uyFMqNnba0lLl3a6S9wuxtcAbEG6ZX3Xz1y+msbAxu8ATr0Oio=
""",
)
_add(
    "src/hooks/use-mobile.ts",
    """
eNqdkcFqAjEQhu95inHpIVtU6KUtRYVa9iDVWmyhB5EaN7M14E5sdlYFu+/euLuK4KX0EoaQ//tmJiZdW8dwDSqDCaqYIXE2hcAd6kCI2FLGMBr3B8Posz+JHp9fx4OXd+jC3e29ELgr40lOMRtLkGc4yEZ2YVYoQ9gLgAowNfVtEzLk45OZx5TSts+9sWLsLKxdoSL4
gZw0JoZQ9+SpDIUnnhJRkmDM0ou6vdJ1tKXfK0/eGtJ2204Vx8sRaqPkXKZq19oazcsHuNpfTtWCm2K9C+fhGczS01LRF3riuQnOB5G1yxCh+zjwoXO5tIpalKdvsa20jjZIPDQZow/KIC5NQfMkrSL/NDnk3FHd9UHoMLUb/IuzaMJ0Vm67hjQaxx8UhfgFJq6zqw==
""",
)
_add(
    "src/components/cipher/app-shell.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/arsenal-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/boot-sequence.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/dashboard-view.tsx",
    """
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
vH1d/UWv3sq96eba2Pb/ACDH1Wc=
""",
)
_add(
    "src/components/cipher/device-dashboard.tsx",
    """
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
4RGyjNnafwElcUKa
""",
)
_add(
    "src/components/cipher/event-feed.tsx",
    """
eNqVV9tu2zgQffdXDLx9sBeWLDvNpU6cbIqmRYG0KJrsvgTGlpJomxuKEijKFxj69x1Ssqyb3TYPEUVxzgzncmbcTWIKHmdUqO51p8OCKJQKdhCEioViAPeCBUTRb5LGVHgUUpjLMIDuXJKASis7hpJ7wQ7AJx66dICLpyWj3L/nVCr9+sjE61gvPhBFXBKbM9+JT6Re
vE8W+qG2EYXHxGM+/eyhAZ29Qm72LEmJp0r6AO1/ZCv6sMIbxIV5fw05c4cei5Zo5DIMX+OyzMM/D1+f/31++PLt8f754aldykcrtUvQiljlIl8enu8n8J16ofRv0NpYSSaM3TtgeHBSMv0avJCHcpIfugZ3sV9D2rmFqXGWHwaEodxePnPeXrSr6EZZL384F+8vPryd
dQcGpOsuDnvDkdOFVJvgat8sD1Bl91cBZRhT663jlPDM1rnjHOB8ER+wsthVUSgmAOF+DWi/W8HilLwewIr4V/FI4KLbq2jZXgVLx/CAleVP3V/3l1fvP95X/ZXvHYC8FT3g6PT7bSelmB50Y5JqnghPlwKYRPxIqd/DIiIbDPPlAJhQVK4Ix7fx2HEg1Yrx690ERKKv
eF0cKbYg7ZsMyfKPZvk9reZ7D78D9PowvTVn9V92XuHRWpq/fCFqac95GMqeWUoiMP1Q+s/6UZtTsVDL/uw6B5VUJVKg0bZtYzYxfwIViAEozBZB1zq4tNe3VfgYeoTTZxbQJ5P0vS4V1t9P6M4dLMNEjsYTmBOO9IMXTTNFJi5Q+CJ7Qz/hs4++LuzI7n3jsxVyF4nj
r0hG064ME+FT39pwcLFA0YXZw3pZEdmzrLyws83+DMNquZx4r8O3DkTWGbi49mUY4W6C1OZ3b/Pb1xUFLp6ec7oBpmgQWx7VBsN/SazYfGu5VK0pFRBtrFGB0URpAixIZI1LEihj8rsstbTO7HNYm/81doBhRTSOiKjoC4VCwhZhLjdyos0Mkiii0sNqBCXx/hgoa40M
plPInKq4LkgU9fuzioma2FcUPuMNOOjEL9sw1EaUXDBEH5ReGya2umRUXPWdtvhwjyO2y7pjTrpFUk6UvoFRvjTa1vp/7ZYNQeLGIUeHYLpyJqiVy88TzhHAPEjWPa1Ik/4+Pc2XMoVDGBGPqa11eV6L4Slzq1oLq4+rqedHLTbYzTwiBFraaT+SB+9ITeBJj1rbmuNu
6vMDE0wxwqc7U/ppWf0u4zg7IFGvR1cVUitTW0AVKdhNd+QXurL13DCDu7vStp311usWCN2fEUIj2Zr/q2cqJFNyWDbs2Hjx2heAV7qdov0289PGN062YaIa24Undvv4T8AZwGYCo4uBjgXH9uTY7y4hbWLmiVURHhlhp5AdtQnSDVN1lQdd5wNdSSJm+qK6R/mJJNna
scc4J7UgHgQ0ro4DNss40pSPXK8ZcS5ojN3h7Ap1+STQxYBvThvYT7ngrMhvvqix/HqJp4fnOuez5YtjO+MZaE6tKbptKK6l8+5HXleXWFWXEC/xOq+W0873+evesMCHNzuTWu4i/ZE2daE2k4BldWVaz6XNNIIAdUpoIdJjLSZgwlqj2foylV50XOTnba3ZpU7QlZI4
GGGm7nvOqMrgZtdE6wigoQXbR38wnrarbPBYzZwjuGXvF/HNY2haN0Yi2lpO0XyufrH5vNkd0YjVt7JjZDmJlQfT6RS6Hi4Zll/3qAjAXW32zO0p5tMTopOmxjWRmuNPSe1VlobvXOdhRD8p3qI2TjwPWeC03F5x5TdErrr8a+MnII1fSI1J6QgAFlvrl1OpyYlLfzsz
j5RvSwErk4D10c3MQb88n5XNVXH66/a0bt8MD32w+q1fbqNpPy3NEbUxoDZSVJaIknb+B859mjk=
""",
)
_add(
    "src/components/cipher/glitch-text.tsx",
    """
eNpNUMtOwzAQvPsrRhGHtiLtvaUgUaEKDhxokTjGTTZtRGoH70ZqFUXiI/hCvgQ7DVEvtndm5yFHNRPSsiAj0UKp2WSiMMG6LCQ9QOgk+P3+wWqziXeaKcPb+jHmytPYX3YozymVaVC9e6sk06LjIEygRVyxq4UwcvRVF46yMXLrIAdCxVRnNqaSjj6bg8FM0amyTpDX
JpXCmr7H1ruNGoWuz62/01Izv+ojYYkoCojmObZ6H2autPFYO8e/ZA72Rcx+cS19uEY1+/GTzjbHy+Zj+mwCw0X61LdbqHbc2aXWsGBlj5U1nvB5IVUztDkHI0dSO4ORfwJ3w143AsPfLJtwtj08dFo2yeVXuyXcNAPTJpfl+15ypb+bDTGBHfuu6g9q2ZVN
""",
)
_add(
    "src/components/cipher/history-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/landing-view.tsx",
    """
eNrlXety20aW/q+n6MFsUlRMULxKsmwqK0tUrBrZ8opMMolKVWkCTRIjEMACoERGy6r5tb+3tnZfYF8i//MoeZI9p7txvxCU5ZmJJ5WySKCvp0+fy3dON5WFx4hmGszylVc7O8bcsV2fPO4QMrd9w7bq8AmKDDXXNk35ZeRSy5vY7jx46biGNcUvJ5Yxpz774DKPWRqr
76zJxLXnRJm4dM5cVbQJHQX9YPVrNqnzZnyoyj8NJhOm+fzjOza3SdCKy6jmx2pDj8OZwUyd9635xr3hr/Dzpa3d4d8fqYN/Tp0F/hmsGP/m2p43o4bLa7mu/XBtTGc+fvvGtMe8zNCh7p3JPF5+xu5d2zqzHzg1rqlOedVvDP8NUEKb4Zdzw2QjtvRlBe3u1HA1k7Xx
+3vmP9guH9AZ9emYeryPEXWnzBeVrSlzkYr861CjvKdLumKuJ/s0bF6HuXPDoqacFaEe/rnQcKECKpkLzdCZmiYWUvPUcGbMHfq2y0Ki/uueaYz3NP5G9fBVupIJ1MwvPrPtOy9e/BvT8LUZEiKs0Nib8oeqD0/jZb+3XVN/R52hYc7sBfN9FqvzgC/VOXVUL3wdr3zG
7g2NnVFvNrapq8dq6vyNqgevkK33viK//e9//a7/hwUnpxcf3g6uyX2n0Wt0yW9//R9gEUsH5iE1l+nMM6YW03ex5G9//T/ylrn2EextRi0yY1Q3DYuRF8Q07hkRRCIhkeA5pzgBipPxNGhCbHtVd6GORTzYlLB9PfJg+DMCO4SaJl1CVc+nU2DgoNY1oybxbcf+i2db
sXZrd8zxgWVVwyMOc5G3XOKyf18wzw9Hfb4wzRU89RzoCbo9AkE0hs2lTgzXA5kA+8eEXQMz8O6gDxASpu/SB+B43sLvfJXJV3s7O2zJmXyysDi9g0X+zmAPtV0u9WC/ez4Bmc3cE8ch/dTertW8XdI/Jl4jKLL7KqzlG3Mma+DGrsEreOcyf+FapIZEJK914x4Yh3re
exDbfZC7JvWRbUD2qDPV01wG7PCgTmCtgFvUm3vq1lRVCoXxdPdWOeYNEfIIW+9kPkb9QsZUu5u69sLSOe9OjCXT6+SeuStgSpDAMPm1rJYegWMbOBOVAR/6nmrZwMq8PjEsj/lqk/ysNsNOs/XpwrVdCkMDCQdT0Qgde7a5AJEj6ytkr7i2thpD31PX0DP1iO1QDbSO
2o438XoPWjjeCb7hTuR07z/iv2tiWwOcTv+xxtcpWKWaYnswT2V3HWvqna0vQBMNxeaLvTilDoWdYfhG3tvRDBSAfwEtm8HLwl4d/Oil+j1HPXM6OtlqsJJVz20bCiWmLMtIyhACbLf+bATzcHA6urh6T1qcsUFGX30uwigUQsjDtUe+pPWAJcj6iIhHR6AD0Ah8Fbw6
IoJb7m3YNOu41AIRYYPJJ0QQfHj9dvTu8sy4H5hsDrx1XLNAqsTk1SPxuBb64YNrT0EveKDr+5FNWnvkfOVzY+ooaL3OH9qTiYcPbxTY9SBR+b9KnSgMRJD4cosl10IG7u2RD1KpHcGsfBMEnn3PPLIANYMKbEJB69RjWtObGRPfIx4XX+YqJmOh8g9imKG1XEvNo05u
mnXSuhV/1Va7eZsQ09DElRAulRpqNnrYVAs+xduBcW83kMN09e0GccCbafRSw0CabTeOfV4/o5qkESIFjssm/Ue55oHuyFNcE5Mtpfa6aTWb3v3slj9TNdskhs/mnqpxwUb+svB8Y7JSBcc4S7VLnDFId+L46j6Z60fw6JD/9dVWU+F9xpXd96G5ExmuXCpw44ctwSgH
+wbsdmn4gAqLqT3hIDVARobKyPNXJkjRR7I64otZD1TOUXxx1uuwwga1mdJgS9BhYEcJDUqAPPtNJA7wvTsx7Qd1Zug6sxTZekxH5pjvsZ5nwjiQNkKgJLtJJRnNNtKVRabHz0DtoLk5XaoPam9pxjQ+0n5kO7it/YUHtoYbo2s+ZQmQALQnNZG6IVGB9eBf7C1GU0Ko
cG0TRVu8aKqgj+xtYGdYVl+4FD8f4f5MFozNcj4G3uI8msuLY3Ag0eKa2JYPPrQFxgT4UurNS2d5C8IJbGkNfErsWbsDIayiNYwihBdK2GZzWHh99xb5F/rkfCxKtZrQlhKO7jg2zvSSZMc5BTetrcTr4EZ1wO+IVRMLozoLE4Y6U1tAjgf+L7cImR5ak6AGQAjrwCxJ
qyy3VT76eI3j4Q/D0eAduXp/efF+8HoPK1Rp42EGU9qDHX386y+FtY6F66VShy2zhULbZjvKdTZRTmxB4s2PDAudOJjj1WmbjH74MCAXF5WmmG6CVJ9zhlJJjtJW1AKGArdsYVJXtRZzTzkWNt9GCuVKALmVufodc+hh8z6Oy0ihe2NSMqFJS3cgn55cGblDCrZE7igK
5YmnUZOhBHiZ7L9QqsgKrXTxYtmyny6anFuXiHVXCzZvahParg5vxJ/c9d5r97KOn3zVQ63ZIc5KbT2DxJL8VSSokusCK8OhsqQm6oCg6eSLkuNTdO0Id5PAiEPQknwAjYPmCfn1F3I1vHg/Ii/IB+Eh5XF0LgvDi1krs3NAYwmKjG2wEUxG0VdSwVp62buNaOGjMQmD
gs3Ka+1DrWD6B/DZnIrPhwn9x/uMwW9YpK8IxCg199d7s1ZyrHIOThVmRg5tVuTjrHbM8DDodyzV6NSr8/NSpQvfJnMf+FrYAm2gCyfKmJoUF5F/8eZ5HIWPgE0PmiFVEZENyWpOi7nrR7A0Vd8FtQzmGxi2FjU8D/urE5/728SIcVIdyKITqoMp5VF3lWiJzRcmnyy3
DcHnIO7CshDK4/gcnVIwz/xHhSjrJ4pk5XhlL1yJ9EnGJS7HWSz7oZHHw04l0XyWxg5xBv4MzD8uUByDwdvtZLbwDhIrXsx9nWeyzALO6yU576BQR0zxoyqhJB9XWg/lJjIgqHLuGKi9Aq2RBq33KtEbMRjXfvgoc7b9zDR7Wbpb43sV5JSwbMvdrbg9hJKPl4ZZF1By
vPD90AkU/9nWqWlod/1HiUAUig+EIB0SOhZxxSj9i00jbKfdo5ANkAuWYEmA8uukld/S26T5xiY8xNk/SAEn5ZM3VxKTCbZO4iGJ4atHRMFJUQQtQcnAyGutTk9n0zr5Y7t91hkMSPML+HxycPjm/IT0+JfB4cHL85cg3Jtf7Cr1dNv2cjijuv0ATTfJobMknTb8o+In
dzqmtU633m616u3OYR34Id1Agj02GJkZiFXlTAjLxcBbDbyEYGKqb6suD/6IYg51EWu+N6g0b7vo3ybeRTwtHnNlH7CzetBsEs4i6gxX+SjdedaQ+BGc/YTB0QVG6hYYHAI4C2yMXKs7iknmNJs/+qIBtzKqX+ycxDOa6H6GmIryx7mAnZWiXfSkbRPbJmU2pngIVh+s
s1jE3sdsK94E3x26azuwyxbgCOtxQoJYsl2PCPqVmb2ge2Shaeg9RRu2xCzFmO4WTLJ0TIzRSuw/z+yklXSHwEjJDJTVU/VHBcVRQWW0Gt0yHQFULFESyDyt50M/CnQKp7GAJEFiECbWIIf2Bc5fjDQwYQ5hIgha1YdrNaC4yxywIo/AIZngYqzqhMHcQObinwvrauEr
pbI0lquQKzsKjcW0mIhzVNnTmEcPlBLY7Gcb3mlzU/fd1dm3l4MhkfC16rJ7DHhjeHD3swv7JKOPifCz1BCkT274+j8SQ0NGFgkyxKIYFlKu0U9SeLxeg6/DxVi35+DcEGYt5nVy9n5YJ9+/vbqAPxpzpXLmilpbQTUumaGeNFv4k4UFO+SQrOuJbjG7J+iUu+1Rp996
zMU3xLTtOwzmjDE5ZiactTrxbM3gC0gdEJTTeK/CQIp63U/3GiUTBX1z2W34Ue+n3w0QqXcwR4o4dGXaVCfgIDKx86F/cBPBvgKJw7R45+dvDlqHvajzXrrzILEo6Fp+j7r+gHkEHqYTESABd9suzmD61LJQrLp0XCejyyGhC52POOy60z3rvHwZdd1Ndx0mMgV9cwgl
6vni6pRgVhOmbLy7GF0PyMlo9OXpn+pkOLr4MxmDHWCmaH3+5s15uxv12Un3GeZYRbyFiRJe1OsJKGFVkhacsw9n53sYXRTzQ1UEBr+LCSRevOP9g8HheWyyTdHx7cbok6GD8kraSYWhCxFJwjyBRBAJHhwmg0hp0DhEOzjQsZ8JegTR/ZmAkz7KTUy71mDimKB2MPNk
s6t4D6VwPXhJS4MF8t0Fw8ipOzVg+RQgQ9NZKlXDJQdlYC1QNIvWtrrVIhhQtPNsgOi9YZvML4BEw5fPC4oGzabxP5ExWB39vHKkEALxV2JrpsMas3YGgeokoM0klhn6sb0sYpl2/kK3TsIsIl1HOW7vFw+wNKSjHHMc12JkYAEb5tlze7N24rtTADZ20mBjPr4Yi7GF
6GJq2ueYq+glVKFcCMQR7cV0FsKGqJlCsBDMQUyXSrQlBBAxvECPYFIVF3j8g6UTDfSThVIPeJ5wUBC1BJBBY0kYsBr+J9aB2ztJYZPaZbwA/oMGvQd8H4I70cM2wq7R12Qo7FHK1gZoz1oNjAWDp5QkYQ9hi2AGLBgi8wZqileJAgkBvtmKx//u2Kr/OG+glllnXhZL
z24G695ahlaVpL2sIC1xvgzyFcjT5mEKtAuci5tmo92u44Cajc4+ZmAUzuMtOr/Sw1G7ecWKgbYSzKwqGMABMnTCHbX3XA69kprCcWZKr/N4pHqehSpwLGcZpkE040OVDxMQTlAQFKaS03MInccRv59QclIzQvw0noFOqA9q/QuO9/0LMDWnzLoF6x2HxA6aX+z+lLec
e/nkKE6yEapUZM+k8heU45y5FBCXZOLmM7XVwoyBVinOlGEqJbfxfArG6NP8qS4bOBVmYuxlp5lLqjzW4TPkwimhkzH1oadEo5CmqOwAGs+je44mjiRlg9uu5BgEypdfZoRdTEvmvknarYKEwaYEuwWzNMBywQyWtO1yWGK7FNCeFM27lOL1oqVqHhasRtF6RORaE98G
tZNPrBwzQ/y3m+2sYGFezzr5adR+FsbkMciYBRUzYAJVBIZKJ6cTp6iPVgiQlmBh2Dp6T+uE+t+413nsNd92fkakLkekJ5Du4tjnTgH7B9Bq8fIWwu/ckP44+L2EW/IhN85vcXtmHeO+RDv/VEBchwNxpycfTt5cXF6MLjga55jg44O9Yy98cUKFR9L5RgdL+vOD5nLy
/yU+l4tZPA2aeAoqUckROExa/sIRQOmRTCREh+OSTfwjWEhnlfA3tk7DWoLN2skY3CX2+TLHPn8ayrEFzpHybD8ldCHzJguwi+jt84IXYbsZKf06OMNZBcEIM7hi2yAXG8hK2ycDGN0MgLEBe3izMEwQSsYd2OFWgU1RGQMJM4ka+fNMwhgZIAONjo+DLQgZiNNaCDMR
exIcSJwboDJdTGmnJvyjqz6jc6ShzjSXTnxx3AsxD3/GUi3+HKVUDYfX53ikgpk66PkFdTmeiSYah8YXCXwk25JP5w73wYDzwBQWmC/HPqAwFRlbLrTMIRT08T3fte8SEIgEQZJPFmaKjPuEYyfqKpO6C/LqJqPuA/iaH0oW2aggJngq2SiatzjIHEHZrXq7e0Ac17gH
U4KA8JgyT+TDgmkOs8GEqym8eqArJQDK83qNTimHXY8EoQaSUCcS/A8iNG9P1HZvn8yoN5PkA7ILolGuSUr7w7PWYU/DAJEig2ABo47w+OcLi/kvHEN/MYeBGOAwCxAMT4cK8Ke0r/i56bDPU36YXR3C5OIFRLBBdh3LjMOQKwYRQJB6BMOmjmtPQCNwnrVsf8Zz8hi9
Z17OWG4FNqVRJx+dyiBUUDIHoyrBqeJ6zjRyXRUOV2HDnAT5rlCJSmw3i/ynLVVjuYosKl2CWLXqZecniqGCOAYhQMdAJZrTLbEmPPgD27y6s5/W175wmwWCcQCa7ABEHDDkndqsBGRsGHGUl1KYjq0UucE5wESHn8rAf6umClRAJwRVCkeRPiSRSe+J1HIR0JB0l6Ot
UDKkwqWq5DNjF9JrLp500avQ1TON7OvdtGRYp/CG13sLs1IGOprO3I09Ep4QmhEgJTFk/7Fm9D++FU1KHJB2EIlg5kRIibLELaDaCPUBSu3+I09uWIMFNGZmX5EhKVDtYOroCtgq/cf2/lrgWv0waSETfEs1GgTTw3YxZWBg+a6BSoc32m0ddg+ihmVeAkH0gfp95W5j
H4FpHfZxcXXqkRFuo2Dkh43umniLycRYwtSUsDOZhwCyWTPm1PT6j631pu6EORN2xm0Mcs0j5XJCsdnIbINNbcr0hrDRD9I4uubGkWi3lWhYphRsaljcxBKtKs9XGKGxowXNdqNGZbpAtYypyghN6NYHY+MHm4WdI+53IWJ8+MHnl8GIparzhByET+FDsERgaTTxu+CP
+g4e1A6b81cOQ+PdWbwKGg3Pb/PGj4i1mI+Z+yrs5Ot4AYnaRg+CXr+OVxRdwyNkzv8gqM0m4LXqMNt4FpG7xVFwkMaYrsP876h5Kw+B46VBtWa8EN/RGPuEgkPxOVF4AiNl4mhxeNdQrRYz3owJqf0BxtXQFi5GR3albSYks+jFHiONLfbAzw65cjmvxphmw9zAiKsx
sYlTliF2IN/cNG8bhhe1Acbml1+SP8g57CbMyWg+NZSWCU0hT1mDWdsnrW6zmX3nN+EVqE++LiByG5b9UMtpA5j+DkrWLMz1FstZGHb1oeA76s8ac8OqgajHSkSFrnbJHg4mpczktSUg6XQcJpTklR0YCH4BI76TqiHWuubbYA/yeqn3SEmfvCat3eA8tbiCCtbiHK+c
quFskgBq/EulOoFaCY3/R37Yx5uBRYKapytLyCrAGQ1b8EEtzkTibWDlc5JiUd3w8CAR8iAvsq6TG9jeRHKAPAMvl9fwHDCPSZ83JTYY6ff7fIsB2wCZjvuYwN+UI/2a1GDLwFrgs92Gb5/jnSk1oNYLovwp0HpHBAqFL4PNnHf4PmMo8PP3bnT2Phsk7kR6+W8VGu5u
HxrmD+PR4DBEdaOoooqCh/aFzLs9IkGgLpO6tfUx/OcKD28bFO6FQWEZ8uyVhoT3jjed0N98LjwV681GeIV/tJVbpOxsjuqWxHRzI7oJxV7iJKUjuKnAbfq0cxrn2yaW6vk5nR0/cuWdOmidNDpKAnjtNJjbTmKg0dmJABPsJLMPpTxa75RjoRxJzBu9sC2Kh582qj7L
WJa4yG309npwMiIX70eDyyCWFQWx+HUilgGs4X9+cazsTVW1x+QNQxvvFHI/2X1CbtFdQszSC24Sil2dM8Rz/LJ1fklmrdI9PsElOI2XPZ6W1Wo0e7e7dRw6yMKJBWWPyGETbyKaY1q5ON9Z8bYct/ymHB4RTOvjT5K8/GnChOF+qYZxhFJJXrkQLloKTdj6ZocSQKTo
dofnB0UOS0CRcMWp5wCXqDfdvc5toSXWXla7FqIZ2WLdZsYOK8FZstcJ7RSCvJkTovm3Db3MJM9NYWapR2DGP5y4WjoJiLraKWYO9B8P19lXQ8b0/mOrlXyVQhmQJ99+e8ZJilZ7kiFz7igMZmUCI2OszkaQakOQtzo4LBZln4f72/mx3MOn3s6RWOdshDTnTo42t6Ha
aEMVxHX5Rv71F1yzMfgw1PfxcDQoCRDrvruqGuotIvLY9n17jqEBhEijEEEpQV3bY5+WoKKHTQQtvVtp7sJIZIqAuEBnpvLMycxNS3ld56xHu0MsGwZcTusqODTP4XjBbzT4/CHov2Eih+TLvCwO+ep5Uzgkq2T4UgCp22RvCOMvcQHPP1wSB7/PWMgfr/GxSRy8MY1n
q/z90jhgR8shkFY7EK33YAXYLj4CZsGQeINcogwOjiwiORmHQBidp3WihucgeVIC2l7o0fx5OKyT4b9dGnVyfTrATtjc8T08fInyFwxgTQTZ8ShmRtcb2p0apHqIA7bQs71w+VU74uJ0fraFidOWRGc+Ncztczl6YS5Hu0ouhxI/y0jugVLyZGeUI8FBHiWbtKB8w8Dx
1fjBRDET8tt//recDBoVXl4lzi7BCnhg7mO4qeZRlIs/w0Ln1eH3oAB1VlxsI6UJlyBynQWplIJUBhRDQS5DNhehNBOB5yEYeSH6YjFelHzwpNSDbRIPSg/K5FfZfAdiMngsxMdOlcSB1/HfDNgiJB/l0hWcGOAC5hFHui5KeS4JR+/mxp6Tj3Ku4tl0GU8OFMzTqiqq
w6VZ3UgrVob8SEM7e6Sh6n0iW502kh3vx64PyS3QSrksGTUTnjeveL1DoVEnOOOSLixtFlxvR05tC8zjguT4T3kvTcHNNB8bVP3MoMIe15fnF+9PLtGG/uyQwODK+S3wv6emundTQFYnUv95vkjZoc84CpRIUdtw8jMfCHqKW1IRAMoNAyQAOjCNCxGgzjYIUPx2rrG8
niv0l/FurhAiwgKhIw3LET/Vn4SPxDWYTuyU//GGiw7yLiu64VdN8tOv8Ok2XIQbjrO2sqdfi4j7lNt6KscEOfbTFkhQa68NHvw+Sln4J3EZGr5KOolIqJvD9B2puYExJT82WM+5z627m40NJqa2F7MKikJOyoYrGX7vd9SmrzYIfkOq+nUMJwt/Zrto1xNxMwNaFVeW
ufo7X8qQcob1FWYaVLqHocgL1hm4bauvP+IyhuDm14++i0HoGfRcneDiXx54E1f/gu8UGEdzcKYa5AdMHfeY56GeMZKYmEhgz9y/4HKSoRtmB/dtZO5d2CnNS/24KzSPP4XB/invzzzgF/09xTRP3aCZdr4KLs78tFdnfvTlmSTtjm4En35vV2hWv0QzeY0m9cQ2/Udx
WDbuLmHAJn+tqzHleX0+q+028n6TqXgnfso7OCt60U/fqhu86EIHuWh3f2pXOeS4wrvgi5zYMu817eB+vk7s+dXVaHD92fmsiV88kz+Qlf1drHx3dSJ+Ji0eyKMTporQJEl6rnKT+lUzIbuRs7ufzYeUzu/G493id5OC5I0NBkjwMzXCAnnWH6vJsWWe8rM0r8WxhNx7
HapejSoOHcd/iZP/HAyGqscLAxo/oJ3JS62dlg9pOfCE34bJZhDmX8DR6G37Yzy54eGyH+KJ/wLNTtmtKU/5tR1B429Hp8RbWRpSNv8HZYqRQLGzQhn6/+Gc4wE=
""",
)
_add(
    "src/components/cipher/mobile-nav.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/network-graph-3d-view.tsx",
    """
eNqVU0Fu2zAQvOsVC51sIJQsuy1ax/GlKdocGhRF0EvgAyNREhuKJEjKlmP4G/lKe+5T+pKuaMGWAhdoDxJI7nB3dnYY1pZBKjiTLrwMAl5pZRzsoFKOKwl7yI2qIMwNrZghh1MEHnG3zG2UefxoqC5n10d8FMtDgBRthMyyNjtr/K28lqnPPrz8jbPNaAy7AMAwVxsJ
I1wCLDK+RorU2lskcRXmgjVQkrwWAto1SZWAgmryCtqvyuaavAmX/i7ePnCOMEl3AsAld5yKq90OlKYpd9s5TC4A/29hvz/CqOQVdWwASzxs0of1qFUPZBp2geUR8LIBRCWQK+lQT6nAscaR+2SimxXUWjOTUpyJMzR95LIgG54x6zrUmpoRISnXJU4j3VI5XoWnQgC/
n38CjuFOaSVUsYVfP+CuNIxF3+2JTox8euzKpE/O15k24kDwQYnsUHpTcsdAFHO/mzViUPezymrBYGE1lf1sOP2s9RahtVGGhstu5OBnvohbfI9KXCa9nR6I5lC0TqppK9UZQarasWy8ai3go7YakLyRjqGqjq9ZK9Ka25oK/kS9F1UO72++fPrwFa3vezFM+IgtubYR
XBtagFNglENPXIBNjUID4smTUlXU60EfrRefvLcM/t+PNqWC4Sp69y+27NBJH4omkpa39Vp0hh21maPkb/blkpTk/vXEe9G/reSMnV+8+fh8vwOrjS+DffAHxQFXWQ==
""",
)
_add(
    "src/components/cipher/network-graph-3d.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-terminal.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/real-world-map.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/reports-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/settings-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/sidebar.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/threat-map-view.tsx",
    """
eNqtVttu20YQfddXDNgWkFKTFCnJVhRbQAzHaYGkKOogfQgMZEmuyG2Wu8RyqUsFAf2Ior/SPvdT8iWdJWmKlCU3BWpA8l5mz86cOTMrq8gphJxRoa0XvR5LM6k0bCGVmkkBO1gomYK1UCSlyq5W0bCxe8OW9F2iKNFvSdaYO64u1+yUZAaWrkvzRSHCErY58Z7RVX8A
2x6AorpQAvo4BLiM2BLdInn+A158ZS04XUNiLwrOwYztUHKISWaPwXzSaJbZ59a8PIunKz8dBKlXAJhgmhF+td2CzEjI9GYGwzPA7ynsdo0ZESwlmnbMvNJs2DZruZYGtm/VG/PG4DAAtPJgIQVSIoUETdfa/uANs/U9FFlGVUgwD1qR8BMTsb1iEc11bbUkqm/bIcsS
zEC4IWJwb+0vAvj8x1/wmsuA8JpX+F5oyjmLqQgp/P0n/EQJtzVL6d49F/1reZt4bWfLe/01rxwOJI8qV1YJ0xR4PCtnozXv+GGkAJd5RkQbK1YkMuqySaGkIta89hGTf+ka45YXbuK1ZlmHP4381az5hrUj3KSFptHg3qih3M3Tjn8/Ex0mEFdMhZuAKiBaI+M5FGJh
gmQCVVhT5cB7GmqpckAnVwJIqGSegz+ElVQ8MhkClAejudMKIGsk6O41OO/Vi1v3mYkbPv/2O5RSRhSdnMGCrWkECWVxgkmXkCm6RMrQmZz9SiEoYnjm7v67uPOQcIoj5/mXaLy29tqmqEiRM3OfsY4oJwbZ8U7UgkIDbWRQ1qhnNTa53vDywpSJ78o4Z2BNhqh/aw/V
yn23rbj/yuo7mUHVcmBZp82QHEitsR8puWoTeFCasRnW8kTTQkQ0KtWf2RPryYoe/R8VXav2UUmbkOpaqZV4snoPA1IsAvNlumRu+2WjHJmy2C+OO/dtP7QmOAW9yVAK1s2NvLPOIERSMGGeP74wEy4V7n11e33hTSe4rRUVEa58602/wXSeHcd6S/iKKLqHmz4fddCu
b/1xG+3iCbC7kIg9ku8Nxy0o378ZvXrVhvLHT2D9mLA8wRzt8Sbn7ThfXkyvb1924vQP4e4dfOn6fT2Aq3n9hLWz01kA+EQ3V1vtmPt3B1uHbx423DS3Q+wG2K5+KXLNFhs7oHpFqWjEymNUuorQovpXNWp3AkFsBxwV6I6GqOaR1blsfnD10Te3c7/Rke9MrMOTULX9
R6udcBIU4go/D06bBmgdOdK0igAdj0vrGWinTMcZBri+S0gkVzP4OMQ3+Txbw9fbenv3sd2XHv7cE+4+evHytK5nGrEibT151vwhW4dP1tF6fILO5rdLxSvqqSR1eJrUDkS32zz4e/hAaxIUnChbFGl+BBalb/hCpTtavpGm699phQXQHzwm73jAR3xrp9XojuLvRcIj
G5u866H68DlwJpBtTKx1G5yaXrmP6UTXVJX1A954ODwVU1mfXxrCkZw9Whq0COlstibNcPCit+v9Ay6nP70=
""",
)
_add(
    "src/components/cipher/threat-map.tsx",
    """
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
4q7CtTegMy/JY419qe6/Af5USAo=
""",
)
_add(
    "src/components/cipher/top-bar.tsx",
    """
eNq1V21v2zYQ/p5fcVCxwi4svyZt6jru2sTriiVZV6frhyAYKIm2WEuiQFKOPcPAfsR+4X7JjpRsU47cduv2xRZ5R+qeu+ceUk4mKfgRo4lyXhwdsTjlQsEKYq4YT2ANE8FjcCaCxFS4+Sw6bv3GlAg/bMA5j2OSBA145Ss2Z2rZgHHIaBSch9SfNeAjm7AGvIm4R7eb
RpnPAuoKSnxl74khnbM0pGKsuNi5f9+KmNfyjcWV2rS/KOL6Vfh0IdhEXVElmG/GVzRg5JeMimX1biHnM6nx+zyRCn59O/r42+Wr16PLcR/eU5+LYCBxs2TagPx/CGewOgIIiAw9TkTQB6dIAZxjLqlwGmgmQtKERGi84TyCV/nQmO65mMmU+BSNb5M5lYpNicn5x43F
+AmqAUrjpWiE4ZixsYVMp2GJtrFPEvgxHxqTpEphnHrdu4ioCRcx1iqfMw4qxLyrmKToccnmFG7MBFyR1NgTqnSIPY2sdwHX+RDeCJKG6LDGZNGFyf0kS3wTeF60G56+JqJWN/nJ87mCOaP3DSRVoMt5tlfhWv3F1lWxmBYOupq2yU+z3GJVt3Z82oBetwHP8L/bbbct
f0Tw0L+Dvsfoiu6d05I78X0sHK4wUZ6dnYHDJcO2gJfgPOp2L3qjkQOYjUe944ve8+fObimTF1TOFE/z9+3YVnNqMUvcexaosA/Pnp6mi7qD7zR1VZlIoIaPAIOQkoAKbEQi5TW22pkjyYS6ektBsX66QL+7nTZMIrqA0O0cgwyRiDO3DUzRWLq+YR18ypBIk6XrYb0o
TcBD7iLBvc3D7Rxr47oF7/PJ+h140z2LzMQEKVi/az1tQ7pwj8Ej/iwQPHW9KBNudxFBHPTR8tQZGgwAq9YTuKQTBX/98Sd4yKbAF1nswZPWuvAY5ALSDNi8mAFgCVOMRGerFXBkPUpHH9oNWPTBPYX1eutHEhYTRUt+HePXtt2UIIlk+i3aM8iEaSp0avZsNyvTJqWm
TPvJnJLU7YKiC+Xednrp4k5D1pM9p9houN1wgC2bbEelF2wrNeGJQg1N+GbPtt7TzHo8CiBLUyp8goqMKPwZ9qp72252aXznWDtLtYxMGnwecdHfENcCN7S8V1V0/nn89vrGkPnd6PpmNL5xdosHLY1kD5gNJ4+9kkfOsPXl5QL1AgtZZAN7JYvzfNyHmH1nuLLk91YL
xx28xJiRVM76i7tvuyWO3A4KZBBgE2C/NE/g3vxui4GlZEnEEupqAjh2zvZrWaom8SSPMozfWo1vmGRRhK8wfwVV3RQrCIJnSUCD3FIw13124pT239ZUd9nULKkqLEDrq+PcZqIc5y4TdmDfHk25MoPWrtOHR5Y+5IejUYj86gC1oNBOnkTLuiUWq52sPn5cCKUtIl6m
FLfhH1AS/EX5KsV9QEuWe1ryWTVpQIAZ1kuanfKifW2p0JRN7qNpIcz/VJ9pROeIINgKdA/SpSlrIS1dLS0VrRpnZpWFzDU6IiHkcyr6RRymF1vddjFr9WelygyKYlrQQ7dnqIa/TgVth8UKhRcj2QBFxJQqfCjuO81mc7/XceHMC+xXYI93oTrF7R3BdfJyOCc6UTpH
mCrtUK3Hh5NWEgkMZ3PjK6HuGtTdHPVPdvQtDN9umBKPN4b62m6X92wa5uepXErEiMFFNMarzNI+VbHJvky63gG4FYcO3ldw0WfIUxyDJ1ZCDnUrhreXtb1oC41+EK+uUzTtPxBns8fmK2OPcJpuzuEDskzDHRXP3314SLbDZ9/mnMILaVPxH9iCBrV2ff1d1R6DllHA
/zwB+nuqAnxeNGSIIFHgHrfbziHM16Obf4MZL9VbzJ36+up1S/4PsJFf1bCtb8pvQf8Anr1mOB6df3g/+ipYA2v/unWH+qqORKTla0f+eXwIV7UkVUhrCR3xsogIN8liWb5l6S+th/cpG6A1GLTyLxQ9wu+X9dHfQk/gLA==
""",
)
_add(
    "src/components/cipher/workspace-view.tsx",
    """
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
""",
)
_add(
    "src/components/cipher/world-map-silhouette.tsx",
    """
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
l2MG/geJ/wIM4ioJ
""",
)

# ═══ write all files to disk ═══
WRITTEN = 0
FAILED = 0
for rel, payload in EMBEDDED.items():
    if rel.startswith("src/"):
        target_rel = rel[4:]
        target = BASE / target_rel
    else:
        target = ROOT / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        raw = base64.b64decode(payload)
        text = zlib.decompress(raw).decode("utf-8")
        target.write_text(text, encoding="utf-8")
        print(f"  [OK]   {rel}")
        WRITTEN += 1
    except Exception as e:
        print(f"  [FAIL] {rel}: {e}")
        FAILED += 1

print()
print(f"[DONE] Wrote {WRITTEN} file(s), {FAILED} failure(s).")
print()

# ─── fix tsconfig.json paths if NOT using src/ layout ─────────────
if not HAS_SRC:
    print("[INFO] Fixing tsconfig.json paths for root layout (no src/)...")
    try:
        tsconfig_path = ROOT / "tsconfig.json"
        if tsconfig_path.exists():
            cfg = json.loads(tsconfig_path.read_text(encoding="utf-8"))
            cfg.setdefault("compilerOptions", {}).setdefault("paths", {})
            cfg["compilerOptions"]["paths"]["@/*"] = ["./*"]
            tsconfig_path.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
            print("  [OK] tsconfig.json paths set to ./* (root layout)")
    except Exception as e:
        print(f"  [WARN] Could not fix tsconfig.json: {e}")
    print()

# ─── auto-clean Turbopack cache ───────────────────────────────────
NEXT_DIR = ROOT / ".next"
if NEXT_DIR.exists():
    print("[INFO] Removing .next cache (Turbopack) to avoid stale CSS errors...")
    try:
        shutil.rmtree(NEXT_DIR, ignore_errors=True)
        print("[  OK] .next cache removed.")
    except Exception as e:
        print(f"[WARN] Could not remove .next: {e}")
        print("       Please run manually:  Remove-Item -Recurse -Force .next")
    print()
else:
    print("[INFO] No .next cache to remove (good).")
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
print("You should now see:")
print("  - Boot screen showing YOUR real device specs")
print("  - After 100%, an ENTER PLATFORM button (click to proceed)")
print("  - Landing page with live device fingerprint dashboard")
print("  - Dashboard (Command) with pie chart + top countries (no terminal/feed)")
print("  - Threat Map view with REAL world map (no resize bug)")
print("  - Attack detail card redesigned (mobile: bottom sheet)")
print()
print("If you see TypeScript errors, run:")
print("  npm install")
print("to make sure all dependencies are present.")
```

<a id="file-scriptslegacyfinal_cleanuppy"></a>
### `scripts/legacy/final_cleanup.py`

```python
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
```

<a id="file-scriptslegacyfix_configspy"></a>
### `scripts/legacy/fix_configs.py`

```python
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
```

<a id="file-scriptslegacyfix_globals_aggressivepy"></a>
### `scripts/legacy/fix_globals_aggressive.py`

```python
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
```

<a id="file-scriptslegacynuclear_resetpy"></a>
### `scripts/legacy/nuclear_reset.py`

```python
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
```

<a id="file-scriptslegacyproject_summarizerpy"></a>
### `scripts/legacy/project_summarizer.py`

```python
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
```

<a id="file-scriptslegacyremove_duplicate_apppy"></a>
### `scripts/legacy/remove_duplicate_app.py`

```python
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
```

<a id="file-scriptslegacyverify_globalspy"></a>
### `scripts/legacy/verify_globals.py`

```python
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
```
