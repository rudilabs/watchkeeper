# Watchkeeper telemetry hook for Windows PowerShell. Claude Code sends each hook event as JSON on stdin.
# This appends it, with a UTC timestamp, to .watchkeeper\telemetry\hook-events.jsonl.
# It does nothing in projects that don't have a .watchkeeper folder, and never blocks Claude.

try {
    $root = if ($env:CLAUDE_PROJECT_DIR) { $env:CLAUDE_PROJECT_DIR } else { (Get-Location).Path }
    $wk = Join-Path $root '.watchkeeper'
    if (-not (Test-Path $wk -PathType Container)) { exit 0 }

    $dir = Join-Path $wk 'telemetry'
    New-Item -ItemType Directory -Force $dir | Out-Null

    # Read stdin as raw UTF-8 bytes, so the console's code page can't garble it, and drop any byte-order mark.
    $buffer = New-Object System.IO.MemoryStream
    [Console]::OpenStandardInput().CopyTo($buffer)
    $payload = [System.Text.Encoding]::UTF8.GetString($buffer.ToArray()).TrimStart([char]0xFEFF) -replace "[\r\n]", ''
    if (-not $payload.Trim()) { $payload = 'null' }

    # Keep every line valid JSON: if the event isn't JSON, store it as a string.
    try { $null = $payload | ConvertFrom-Json } catch { $payload = ConvertTo-Json -Compress $payload }

    $ts = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
    $line = '{"ts":"' + $ts + '","event":' + $payload + '}'
    [System.IO.File]::AppendAllText((Join-Path $dir 'hook-events.jsonl'), $line + "`n")
} catch {
    # Telemetry must never get in Claude's way.
}
exit 0
