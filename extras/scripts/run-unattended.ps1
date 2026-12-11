# Lets an approved Watchkeeper plan keep running while you're away. Windows PowerShell version.
# Run it from your project folder:
#
#   powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.claude\watchkeeper\scripts\run-unattended.ps1" [-Budget 5] [-NightOrders "stop after milestone 1"]
#
# Night orders are optional limits for this run only.
#
# It stops on its own when it needs you, when the work is done, or when the budget runs out.
# Then read .watchkeeper\STATUS.md.

param([double]$Budget = 5, [string]$NightOrders = "")

$prompt = "/watchkeeper continue unattended"
if ($NightOrders) { $prompt = "$prompt, $NightOrders" }

$plan = '.watchkeeper\PLAN.md'
if (-not (Test-Path $plan)) {
    [Console]::Error.WriteLine("No $plan in this folder. Run /watchkeeper in Claude Code first and approve a plan.")
    exit 1
}
if (-not (Select-String -Path $plan -Pattern '^Status: approved' -Quiet)) {
    [Console]::Error.WriteLine("The plan in $plan isn't approved yet. Approve it in Claude Code first.")
    exit 1
}

New-Item -ItemType Directory -Force '.watchkeeper\runs' | Out-Null
$stamp = (Get-Date).ToUniversalTime().ToString('yyyyMMddTHHmmssZ')
$out = ".watchkeeper\runs\$stamp.json"

Write-Host "Running unattended with a budget cap of US`$$Budget."
if ($NightOrders) { Write-Host "Night orders: $NightOrders" }
Write-Host "Raw result will be saved to $out"

# Read Claude Code's output as UTF-8 and save it without a byte-order mark, so any tool can read it.
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$result = claude -p $prompt `
  --permission-mode acceptEdits `
  --permission-prompts none `
  --max-budget-usd $Budget `
  --output-format json | Out-String
$code = $LASTEXITCODE
[System.IO.File]::WriteAllText((Join-Path (Get-Location) $out), $result, (New-Object System.Text.UTF8Encoding $false))

Write-Host ""
Write-Host "Finished with exit code $code. Read .watchkeeper\STATUS.md to see where it got to."
exit $code
