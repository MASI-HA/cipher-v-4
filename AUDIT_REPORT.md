# Project Technical Audit & Remediation Report

- **Generated At:** 2026-12-16 15:45:59 Iran Standard Time
- **Target Root:** `C:\Users\MASIHA\Desktop\cipher-v4`
- **Mode:** APPLY
- **Total Findings:** 29

| Code | Severity | File | Issue | Status |
| :--- | :--- | :--- | :--- | :--- |
| `DB-TX-001` | **CRITICAL** | `backend/app/api/v1/scans.py` | Missing commit() before scheduling BackgroundTasks | FIXED |
| `NET-SANDBOX-003` | **MEDIUM** | `backend/app/sandbox/runner.py` | Docker sandbox network uses hardcoded internal=True | FIXED |
| `DB-PORT-005` | **MEDIUM** | `audit_and_fix_project.py` | PostgreSQL-specific INET column reduces SQLite test portability | OPEN / REVIEW |
| `DB-PORT-005` | **MEDIUM** | `backend/alembic/versions/0001_initial_schema.py` | PostgreSQL-specific INET column reduces SQLite test portability | FIXED |
| `DB-PORT-005` | **MEDIUM** | `backend/app/models/audit_log.py` | PostgreSQL-specific INET column reduces SQLite test portability | FIXED |
| `DB-PORT-005` | **MEDIUM** | `scripts/legacy/bootstrap.py` | PostgreSQL-specific INET column reduces SQLite test portability | FIXED |
| `DB-PORT-005` | **MEDIUM** | `scripts/legacy/cipher_backend_forge_v1.py` | PostgreSQL-specific INET column reduces SQLite test portability | FIXED |
| `CFG-EAGER-006` | **LOW** | `backend/alembic/env.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `CFG-EAGER-006` | **LOW** | `backend/app/api/deps.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `CFG-EAGER-006` | **LOW** | `backend/app/main.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `CFG-EAGER-006` | **LOW** | `backend/app/services/auth.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `CFG-EAGER-006` | **LOW** | `backend/app/services/scans.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `CFG-EAGER-006` | **LOW** | `backend/app/services/terminal.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `CFG-EAGER-006` | **LOW** | `scripts/legacy/cipher_backend_forge_v1.py` | Eager module-level get_settings() instantiation | OPEN / REVIEW |
| `TEST-ASYNC-007` | **MEDIUM** | `backend/tests/test_validator.py` | Deprecated asyncio.get_event_loop().run_until_complete() in tests | FIXED |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/bootstrap.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher-backup.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_backend_forge_v1.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v35.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v354.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v355.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v358.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/final_cleanup.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/fix_configs.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/fix_globals_aggressive.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/nuclear_reset.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/project_summarizer.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/remove_duplicate_app.py` | Legacy script present in repository | OPEN / REVIEW |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/verify_globals.py` | Legacy script present in repository | OPEN / REVIEW |

## Detailed Findings

### 1. [CRITICAL] Missing commit() before scheduling BackgroundTasks (`DB-TX-001`)
- **File:** `backend/app/api/v1/scans.py`
- **Details:** create_queued / write_audit runs on the request DB session without an explicit commit before background.add_task(...). A background task opening a new SessionLocal() may miss uncommitted rows.
- **Action:** Inserted `db.commit()` before `add_task(...)`.

### 2. [MEDIUM] Docker sandbox network uses hardcoded internal=True (`NET-SANDBOX-003`)
- **File:** `backend/app/sandbox/runner.py`
- **Details:** Creating the Docker network with `internal=True` blocks external network access for OSINT/recon tools and external targets.
- **Action:** Replaced hardcoded `internal=True` with `getattr(self, 'internal_network', False)`.

### 3. [MEDIUM] PostgreSQL-specific INET column reduces SQLite test portability (`DB-PORT-005`)
- **File:** `audit_and_fix_project.py`
- **Details:** Direct `INET` column usage can fail on SQLite test engines unless a SQLite type variant (such as `String(45)`) is provided.

### 4. [MEDIUM] PostgreSQL-specific INET column reduces SQLite test portability (`DB-PORT-005`)
- **File:** `backend/alembic/versions/0001_initial_schema.py`
- **Details:** Direct `INET` column usage can fail on SQLite test engines unless a SQLite type variant (such as `String(45)`) is provided.
- **Action:** Added `.with_variant(String(45), 'sqlite')` to `INET` column.

### 5. [MEDIUM] PostgreSQL-specific INET column reduces SQLite test portability (`DB-PORT-005`)
- **File:** `backend/app/models/audit_log.py`
- **Details:** Direct `INET` column usage can fail on SQLite test engines unless a SQLite type variant (such as `String(45)`) is provided.
- **Action:** Added `.with_variant(String(45), 'sqlite')` to `INET` column.

### 6. [MEDIUM] PostgreSQL-specific INET column reduces SQLite test portability (`DB-PORT-005`)
- **File:** `scripts/legacy/bootstrap.py`
- **Details:** Direct `INET` column usage can fail on SQLite test engines unless a SQLite type variant (such as `String(45)`) is provided.
- **Action:** Added `.with_variant(String(45), 'sqlite')` to `INET` column.

### 7. [MEDIUM] PostgreSQL-specific INET column reduces SQLite test portability (`DB-PORT-005`)
- **File:** `scripts/legacy/cipher_backend_forge_v1.py`
- **Details:** Direct `INET` column usage can fail on SQLite test engines unless a SQLite type variant (such as `String(45)`) is provided.
- **Action:** Added `.with_variant(String(45), 'sqlite')` to `INET` column.

### 8. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `backend/alembic/env.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 9. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `backend/app/api/deps.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 10. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `backend/app/main.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 11. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `backend/app/services/auth.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 12. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `backend/app/services/scans.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 13. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `backend/app/services/terminal.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 14. [LOW] Eager module-level get_settings() instantiation (`CFG-EAGER-006`)
- **File:** `scripts/legacy/cipher_backend_forge_v1.py`
- **Details:** `settings = get_settings()` executes at import time and can cache stale configuration during tests.
- **Action:** Review and use lazy `get_settings()` or FastAPI dependency injection.

### 15. [MEDIUM] Deprecated asyncio.get_event_loop().run_until_complete() in tests (`TEST-ASYNC-007`)
- **File:** `backend/tests/test_validator.py`
- **Details:** Using `asyncio.get_event_loop().run_until_complete(...)` can fail on modern Python / pytest-asyncio setups when no event loop is set.
- **Action:** Replaced `asyncio.get_event_loop().run_until_complete(` with `asyncio.run(`.

### 16. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/bootstrap.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 17. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/cipher-backup.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 18. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/cipher_backend_forge_v1.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 19. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/cipher_rebuilder_v35.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 20. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/cipher_rebuilder_v354.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 21. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/cipher_rebuilder_v355.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 22. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/cipher_rebuilder_v358.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 23. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/final_cleanup.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 24. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/fix_configs.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 25. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/fix_globals_aggressive.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 26. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/nuclear_reset.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 27. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/project_summarizer.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 28. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/remove_duplicate_app.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.

### 29. [INFO] Legacy script present in repository (`REPO-LEGACY-008`)
- **File:** `scripts/legacy/verify_globals.py`
- **Details:** Legacy maintenance script found; keep out of production runtime paths.
- **Action:** Kept untouched for manual review.
