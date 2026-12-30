$ErrorActionPreference = "Stop"
Get-ChildItem -Path "src" -Recurse -Filter "*.bak" -File | Remove-Item -Force
if (Test-Path ".gitignore") {
  $gi = Get-Content -Path ".gitignore" -Raw
  if ($gi -notmatch '(?m)^\*\.bak\s*$') {
    Add-Content -Path ".gitignore" -Value "`r`n*.bak" -Encoding UTF8
  }
}
npm exec tsc -- --noEmit
git add -A
git commit -m "chore(cipher-v4): finalize UI polish, telemetry bar, intro, and clean backups"
git log -1 --stat
