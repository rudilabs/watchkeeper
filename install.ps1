# Installs Watchkeeper for Claude Code on Windows.
#
#   powershell -ExecutionPolicy Bypass -File .\install.ps1
#       install for your user, works in every project
#   powershell -ExecutionPolicy Bypass -File .\install.ps1 -Project C:\path\to\project
#       install into one project only
#
# Run it again to upgrade. It replaces Watchkeeper's own files and nothing else.

param([string]$Project)

$ErrorActionPreference = 'Stop'
$here = $PSScriptRoot
$target = Join-Path $HOME '.claude'

if ($Project) {
    if (-not (Test-Path $Project -PathType Container)) {
        Write-Error "Project folder not found: $Project"
    }
    $target = Join-Path (Resolve-Path $Project).Path '.claude'
}

foreach ($dir in @('skills', 'agents', 'watchkeeper\hooks', 'watchkeeper\scripts')) {
    New-Item -ItemType Directory -Force (Join-Path $target $dir) | Out-Null
}

$skillTarget = Join-Path $target 'skills\watchkeeper'
if (Test-Path $skillTarget) { Remove-Item -Recurse -Force $skillTarget }
Copy-Item -Recurse (Join-Path $here '.claude\skills\watchkeeper') (Join-Path $target 'skills')
Copy-Item (Join-Path $here '.claude\agents\watchkeeper-*.md') (Join-Path $target 'agents')
Copy-Item (Join-Path $here 'extras\hooks\log-event.*') (Join-Path $target 'watchkeeper\hooks')
Copy-Item (Join-Path $here 'extras\scripts\run-unattended.*') (Join-Path $target 'watchkeeper\scripts')

Write-Host "Installed Watchkeeper into $target"
Write-Host "  skill:   $target\skills\watchkeeper"
Write-Host "  agents:  $target\agents\watchkeeper-*.md"
Write-Host "  extras:  $target\watchkeeper\"
Write-Host ""
Write-Host "Next: restart Claude Code, type / and look for 'watchkeeper'."
