<#
.SYNOPSIS
  CIPHER Backend bootstrap (Windows PowerShell edition).

.DESCRIPTION
  Creates the venv, installs requirements, optionally builds the Kali sandbox
  image, applies Alembic migrations, and (optionally) starts uvicorn + pytest.

  Safe to re-run: every step is idempotent and skips work it has already done.

.PARAMETER SkipDocker
  Skip the Docker sandbox image build (use when Docker Desktop is not running).

.PARAMETER SkipMigrate
  Skip `alembic upgrade head`.

.PARAMETER SkipStart
  Do not start uvicorn after setup.

.PARAMETER RunTests
  Run `pytest -v` after setup (instead of starting the server).

.EXAMPLE
  .\bootstrap.ps1
  .\bootstrap.ps1 -SkipDocker
  .\bootstrap.ps1 -RunTests
#>

[CmdletBinding()]
param(
    [switch]$SkipDocker,
    [switch]$SkipMigrate,
    [switch]$SkipStart,
    [switch]$RunTests
)

$ErrorActionPreference = 'Stop'
$PSDefaultParameterValues['*:Encoding'] = 'utf8'

function Write-Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }
function Write-Ok($msg)  { Write-Host "    [OK] $msg" -ForegroundColor Green }
function Write-Warn($msg){ Write-Host "    [!]  $msg" -ForegroundColor Yellow }
function Write-Err($msg) { Write-Host "    [X]  $msg" -ForegroundColor Red }
function Test-Command($n) { return [bool](Get-Command $n -ErrorAction SilentlyContinue) }

# ---------------------------------------------------------------------------
# 0. Sanity: must be inside backend/ folder (look for app/main.py)
# ---------------------------------------------------------------------------
$backendDir = Get-Location
if (-not (Test-Path 'app\main.py')) {
    Write-Err "This script must be run from inside the backend\ folder."
    Write-Host  "    Expected: <project>\backend\app\main.py"
    Write-Host  "    Current : $($backendDir.Path)\app\main.py"
    exit 1
}
Write-Ok "Working directory: $($backendDir.Path)"

# ---------------------------------------------------------------------------
# 1. Python interpreter
# ---------------------------------------------------------------------------
Write-Step "Detecting Python interpreter"
$py = $null
foreach ($candidate in @('python', 'py')) {
    if (Test-Command $candidate) {
        $ver = & $candidate --version 2>$null
        if ($ver -match '3\.(1[0-9]|[2-9]\d)\.') {
            $py = $candidate
            break
        } elseif ($ver -match 'Python 3\.') {
            $py = $candidate
            Write-Warn "$candidate is $($ver) — recommended >= 3.10"
            break
        }
    }
}
if (-not $py) {
    Write-Err "No Python 3.x found on PATH. Install Python 3.10+ from https://python.org"
    exit 2
}
$pyVersion = (& $py --version) -join ' '
Write-Ok "Using $pyVersion ($py)"

# ---------------------------------------------------------------------------
# 2. Create virtual environment (idempotent)
# ---------------------------------------------------------------------------
$venvPath = Join-Path $backendDir '.venv'
$activateScript = Join-Path $venvPath 'Scripts\Activate.ps1'

if (-not (Test-Path $activateScript)) {
    Write-Step "Creating virtual environment at .venv"
    & $py -m venv .venv
    if ($LASTEXITCODE -ne 0) { Write-Err "venv creation failed"; exit 3 }
    Write-Ok "venv created"
} else {
    Write-Ok "venv already exists — skipping creation"
}

# Activate (in this PowerShell session only)
. $activateScript
if (-not $env:VIRTUAL_ENV) {
    Write-Err "Failed to activate venv"
    exit 4
}
Write-Ok "venv activated: $env:VIRTUAL_ENV"

# Upgrade pip + wheel + setuptools
Write-Step "Upgrading pip, setuptools, wheel"
python -m pip install --upgrade pip setuptools wheel --quiet
if ($LASTEXITCODE -ne 0) { Write-Err "pip self-upgrade failed"; exit 5 }
Write-Ok "pip upgraded"

# ---------------------------------------------------------------------------
# 3. Install requirements (idempotent — pip skips already-satisfied)
# ---------------------------------------------------------------------------
Write-Step "Installing requirements.txt"
python -m pip install -r requirements.txt --quiet
if ($LASTEXITCODE -ne 0) { Write-Err "requirements.txt install failed"; exit 6 }
Write-Ok "production deps installed"

Write-Step "Installing requirements-dev.txt"
python -m pip install -r requirements-dev.txt --quiet
if ($LASTEXITCODE -ne 0) { Write-Warn "dev deps install failed — tests may not run"; }
else { Write-Ok "dev deps installed" }

# ---------------------------------------------------------------------------
# 4. Docker sandbox image (optional, skippable)
# ---------------------------------------------------------------------------
if (-not $SkipDocker) {
    Write-Step "Checking Docker daemon"
    $dockerOk = $false
    try {
        docker version | Out-Null
        if ($LASTEXITCODE -eq 0) { $dockerOk = $true }
    } catch { }
    if (-not $dockerOk) {
        Write-Warn "Docker daemon not reachable — skipping sandbox image build."
        Write-Host  "    Start Docker Desktop, then re-run:"
        Write-Host  "      docker build -t cipher/kali-sandbox:latest -f sandbox\Dockerfile .\sandbox"
        $SkipDocker = $true
    } else {
        Write-Ok "Docker daemon reachable"
        # Check if image already exists
        $imageExists = docker image inspect cipher/kali-sandbox:latest 2>$null
        if ($imageExists) {
            Write-Ok "cipher/kali-sandbox:latest already built — skipping"
        } else {
            Write-Step "Building Kali sandbox image (this may take a few minutes)"
            docker build -t cipher/kali-sandbox:latest -f sandbox\Dockerfile .\sandbox
            if ($LASTEXITCODE -ne 0) {
                Write-Warn "sandbox image build failed — scans will not run until fixed"
            } else {
                Write-Ok "sandbox image built"
            }
        }
    }
} else {
    Write-Warn "Docker step skipped (-SkipDocker)"
}

# ---------------------------------------------------------------------------
# 5. Database connection probe (env-aware)
# ---------------------------------------------------------------------------
Write-Step "Probing DATABASE_URL"
$dbUrl = $env:DATABASE_URL
if (-not $dbUrl) {
    $envFile = Join-Path $backendDir '.env'
    if (Test-Path $envFile) {
        Get-Content $envFile | ForEach-Object {
            if ($_ -match '^\s*DATABASE_URL\s*=\s*(.+)$') {
                $dbUrl = $matches[1].Trim()
            }
        }
    }
}
if (-not $dbUrl) {
    Write-Err "DATABASE_URL not set in env or .env"
    exit 7
}
Write-Ok "DATABASE_URL = $dbUrl"

# Detect postgres vs sqlite vs memory
$isPostgres = $dbUrl -match '^postgresql(\+asyncpg)?://'
$isSqlite   = $dbUrl -match '^sqlite(\+aiosqlite)?://'

if ($isPostgres) {
    # Try a quick TCP probe on the host:port pulled out of the URL.
    if ($dbUrl -match '://[^@]+@([^:/]+)(?::(\d+))?') {
        $pgHost = $matches[1]
        $pgPort = if ($matches[2]) { [int]$matches[2] } else { 5432 }
        Write-Step "Probing PostgreSQL at ${pgHost}:${pgPort}"
        $tcp = Test-NetConnection -ComputerName $pgHost -Port $pgPort -WarningAction SilentlyContinue
        if ($tcp.TcpTestSucceeded) {
            Write-Ok "TCP reachable on ${pgHost}:${pgPort}"
        } else {
            Write-Warn "PostgreSQL not reachable on ${pgHost}:${pgPort}"
            Write-Host  "    Start PostgreSQL (Docker, native, or cloud) and ensure the"
            Write-Host  "    cipher database + cipher user exist:"
            Write-Host  "      CREATE DATABASE cipher;"
            Write-Host  "      CREATE USER cipher WITH PASSWORD 'cipher';"
            Write-Host  "      GRANT ALL PRIVILEGES ON DATABASE cipher TO cipher;"
        }
    }
} elseif ($isSqlite) {
    Write-Ok "SQLite mode — no external server needed"
} else {
    Write-Warn "Unsupported DATABASE_URL scheme — proceeding anyway"
}

# ---------------------------------------------------------------------------
# 6. Alembic migration (optional, skippable)
# ---------------------------------------------------------------------------
if (-not $SkipMigrate) {
    Write-Step "Running alembic upgrade head"
    if (Test-Command alembic) {
        alembic upgrade head
        if ($LASTEXITCODE -ne 0) {
            Write-Warn "migration failed — backend may still start in degraded mode"
        } else {
            Write-Ok "migrations applied"
        }
    } else {
        Write-Warn "alembic not on PATH — run: python -m alembic upgrade head"
        python -m alembic upgrade head
        if ($LASTEXITCODE -ne 0) { Write-Warn "python -m alembic also failed" }
    }
} else {
    Write-Warn "Migration step skipped (-SkipMigrate)"
}

# ---------------------------------------------------------------------------
# 7. Optional: run tests instead of starting server
# ---------------------------------------------------------------------------
if ($RunTests) {
    Write-Step "Running pytest -v"
    if (Test-Command pytest) {
        pytest -v
    } else {
        python -m pytest -v
    }
    if ($LASTEXITCODE -eq 0) { Write-Ok "tests passed" } else { Write-Err "tests failed" }
    exit $LASTEXITCODE
}

# ---------------------------------------------------------------------------
# 8. Start uvicorn (optional)
# ---------------------------------------------------------------------------
if (-not $SkipStart) {
    Write-Step "Starting uvicorn on http://localhost:8000"
    Write-Host  "    Press Ctrl+C to stop."
    Write-Host  "    Docs:    http://localhost:8000/api/docs"
    Write-Host  "    OpenAPI: http://localhost:8000/api/openapi.json"
    Write-Host  "    Health:  http://localhost:8000/api/v1/health"
    if (Test-Command uvicorn) {
        uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
    } else {
        python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
    }
} else {
    Write-Warn "Server start skipped (-SkipStart)"
    Write-Host  ""
    Write-Host  "Bootstrap complete. To start the server now:" -ForegroundColor Green
    Write-Host  "  .\.venv\Scripts\Activate.ps1"
    Write-Host  "  uvicorn app.main:app --reload --port 8000"
}

Write-Host ""
Write-Host "Done." -ForegroundColor Green
