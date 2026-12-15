# One-click validate, cache-bust, commit, and publish derisiswara.github.io
# Usage: .\publish.ps1 "Add new working paper on IRIO"

param(
  [string]$Message = "Update portfolio content"
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "1/4 Validating JavaScript syntax..." -ForegroundColor Cyan
node --check "docs\js\illustrations.js"
node --check "docs\js\data.js"
node --check "docs\js\app.js"

Write-Host "2/4 Auto-bumping asset cache-buster in docs/index.html..." -ForegroundColor Cyan
$indexPath = Join-Path $PSScriptRoot "docs\index.html"
$html = Get-Content $indexPath -Raw -Encoding UTF8
$match = [regex]::Match($html, '\?v=(\d+)')
if ($match.Success) {
  $oldVer = [int]$match.Groups[1].Value
  $newVer = $oldVer + 1
  $html = $html.Replace("?v=$oldVer", "?v=$newVer")
  Set-Content $indexPath $html -Encoding UTF8 -NoNewline
  Write-Host "    Bumped ?v=$oldVer -> ?v=$newVer" -ForegroundColor DarkGray
}

Write-Host "3/4 Staging & committing changes..." -ForegroundColor Cyan
git add docs/index.html docs/css/ docs/js/ README.md MAINTAINING.md preview.ps1 publish.ps1 preview.cmd publish.cmd
$status = git status --porcelain
if (-not $status) {
  Write-Host "No changes to publish." -ForegroundColor Yellow
  exit 0
}
git commit -m $Message

Write-Host "4/4 Pushing to GitHub Pages (main)..." -ForegroundColor Cyan
git push origin main
Write-Host "Done! Live in ~60 seconds at https://derisiswara.github.io/" -ForegroundColor Green
