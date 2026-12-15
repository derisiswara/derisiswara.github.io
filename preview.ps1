# Quick local preview server for derisiswara.github.io (deri.econ)
# Usage: .\preview.ps1

param([int]$Port = 8123)

$docsDir = Join-Path $PSScriptRoot "docs"
Write-Host "Starting local preview at http://127.0.0.1:$Port (Ctrl+C to stop)..." -ForegroundColor Green
Start-Process "http://127.0.0.1:$Port"
python -m http.server $Port --bind 127.0.0.1 --directory $docsDir
