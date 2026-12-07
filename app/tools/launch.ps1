$ErrorActionPreference = 'Stop'
$port = 5280
if ($env:CASECADE_PORT) { $port = [int]$env:CASECADE_PORT }
$node = (Get-Command node -ErrorAction SilentlyContinue).Source
if (-not $node) {
  Add-Type -AssemblyName PresentationFramework
  [System.Windows.MessageBox]::Show('Node.js is needed to run Casecade. Install it from nodejs.org, then try again.', 'Casecade') | Out-Null
  exit 1
}
$busy = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $busy) {
  Start-Process -FilePath $node -ArgumentList "`"$PSScriptRoot\serve.js`" $port" -WindowStyle Hidden
  Start-Sleep -Milliseconds 700
}
Start-Process "http://localhost:$port"
