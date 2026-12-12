# Render documents/src/<name>.html to frontend/public/downloads/<name>.pdf with headless Edge
param([Parameter(Mandatory=$true)][string[]]$Names)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$outDir = Join-Path $root "..\frontend\public\downloads"
New-Item -ItemType Directory -Force $outDir | Out-Null
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
foreach ($n in $Names) {
  $src = (Resolve-Path (Join-Path $root "src\$n.html")).Path
  $out = Join-Path (Resolve-Path $outDir).Path "$n.pdf"
  $ud = Join-Path $env:TEMP ("ank-edge-" + [guid]::NewGuid().ToString("N"))
  $a = @("--headless=new","--disable-gpu","--no-first-run","--no-pdf-header-footer","--user-data-dir=`"$ud`"","--virtual-time-budget=15000","--allow-file-access-from-files","--print-to-pdf=`"$out`"","`"file:///$($src -replace '\\','/')`"")
  $p = Start-Process -FilePath $edge -ArgumentList $a -PassThru -WindowStyle Hidden
  if (-not $p.WaitForExit(120000)) { Stop-Process -Id $p.Id -Force; "$n  TIMEOUT"; continue }
  Remove-Item $ud -Recurse -Force -ErrorAction SilentlyContinue
  "{0}  {1:N1} MB" -f $n, ((Get-Item $out).Length / 1MB)
}
