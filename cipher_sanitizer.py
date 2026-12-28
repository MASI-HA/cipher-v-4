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
            npx_bin = shutil.which("npx.cmd") or shutil.which("npx") or "npx"

            result = subprocess.run([npx_bin, "tsc", "--noEmit"], cwd=self.root, capture_output=True, text=True, shell=False)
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
