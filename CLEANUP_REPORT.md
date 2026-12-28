# Comprehensive Repository Cleanup & Remediation Report

- **Generated At:** 2026-12-16 15:51:00 Iran Standard Time
- **Repository Root:** `C:\Users\MASIHA\Desktop\cipher-v4`
- **Mode:** APPLY
- **Total Findings:** 21
- **Resolved / Archived:** 7
- **Backup Directory:** `C:\Users\MASIHA\Desktop\cipher-v4\.cleanup_backups\20261216_155058`

## Summary Table

| Rule ID | Severity | File | Summary | Status |
| :--- | :--- | :--- | :--- | :--- |
| `ASYNC-NET-002` | **HIGH** | `backend/app/sandbox/runner.py` | Concurrent log streaming + configurable Docker internal network | `FIXED` |
| `CFG-LAZY-005` | **MEDIUM** | `backend/alembic/env.py` | Replace eager module-level get_settings() with lazy helper | `FIXED` |
| `CFG-LAZY-005` | **MEDIUM** | `backend/app/api/deps.py` | Replace eager module-level get_settings() with lazy helper | `FIXED` |
| `CFG-LAZY-005` | **MEDIUM** | `backend/app/main.py` | Replace eager module-level get_settings() with lazy helper | `FIXED` |
| `CFG-LAZY-005` | **MEDIUM** | `backend/app/services/auth.py` | Replace eager module-level get_settings() with lazy helper | `FIXED` |
| `CFG-LAZY-005` | **MEDIUM** | `backend/app/services/scans.py` | Replace eager module-level get_settings() with lazy helper | `FIXED` |
| `CFG-LAZY-005` | **MEDIUM** | `backend/app/services/terminal.py` | Replace eager module-level get_settings() with lazy helper | `FIXED` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/bootstrap.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher-backup.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_backend_forge_v1.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v35.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v354.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v355.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/cipher_rebuilder_v358.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/final_cleanup.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/fix_configs.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/fix_globals_aggressive.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/nuclear_reset.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/project_summarizer.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/remove_duplicate_app.py` | Legacy repository script isolation | `REVIEW_ONLY` |
| `REPO-LEGACY-008` | **INFO** | `scripts/legacy/verify_globals.py` | Legacy repository script isolation | `REVIEW_ONLY` |

## Detailed Findings

### 1. `ASYNC-NET-002` — `backend/app/sandbox/runner.py`
- **Severity:** HIGH
- **Status:** FIXED
- **Detail:** Converted sequential log streaming + timeout wait into concurrent asyncio task.

### 2. `CFG-LAZY-005` — `backend/alembic/env.py`
- **Severity:** MEDIUM
- **Status:** FIXED
- **Detail:** Converted eager module-level `settings = get_settings()` to lazy helper in `backend/alembic/env.py`.

### 3. `CFG-LAZY-005` — `backend/app/api/deps.py`
- **Severity:** MEDIUM
- **Status:** FIXED
- **Detail:** Converted eager module-level `settings = get_settings()` to lazy helper in `backend/app/api/deps.py`.

### 4. `CFG-LAZY-005` — `backend/app/main.py`
- **Severity:** MEDIUM
- **Status:** FIXED
- **Detail:** Converted eager module-level `settings = get_settings()` to lazy helper in `backend/app/main.py`.

### 5. `CFG-LAZY-005` — `backend/app/services/auth.py`
- **Severity:** MEDIUM
- **Status:** FIXED
- **Detail:** Converted eager module-level `settings = get_settings()` to lazy helper in `backend/app/services/auth.py`.

### 6. `CFG-LAZY-005` — `backend/app/services/scans.py`
- **Severity:** MEDIUM
- **Status:** FIXED
- **Detail:** Converted eager module-level `settings = get_settings()` to lazy helper in `backend/app/services/scans.py`.

### 7. `CFG-LAZY-005` — `backend/app/services/terminal.py`
- **Severity:** MEDIUM
- **Status:** FIXED
- **Detail:** Converted eager module-level `settings = get_settings()` to lazy helper in `backend/app/services/terminal.py`.

### 8. `REPO-LEGACY-008` — `scripts/legacy/bootstrap.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 9. `REPO-LEGACY-008` — `scripts/legacy/cipher-backup.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 10. `REPO-LEGACY-008` — `scripts/legacy/cipher_backend_forge_v1.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 11. `REPO-LEGACY-008` — `scripts/legacy/cipher_rebuilder_v35.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 12. `REPO-LEGACY-008` — `scripts/legacy/cipher_rebuilder_v354.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 13. `REPO-LEGACY-008` — `scripts/legacy/cipher_rebuilder_v355.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 14. `REPO-LEGACY-008` — `scripts/legacy/cipher_rebuilder_v358.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 15. `REPO-LEGACY-008` — `scripts/legacy/final_cleanup.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 16. `REPO-LEGACY-008` — `scripts/legacy/fix_configs.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 17. `REPO-LEGACY-008` — `scripts/legacy/fix_globals_aggressive.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 18. `REPO-LEGACY-008` — `scripts/legacy/nuclear_reset.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 19. `REPO-LEGACY-008` — `scripts/legacy/project_summarizer.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 20. `REPO-LEGACY-008` — `scripts/legacy/remove_duplicate_app.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.

### 21. `REPO-LEGACY-008` — `scripts/legacy/verify_globals.py`
- **Severity:** INFO
- **Status:** REVIEW_ONLY
- **Detail:** Legacy maintenance script detected under scripts/legacy/.
