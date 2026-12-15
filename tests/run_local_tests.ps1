param(
  [int]$Port = 18923
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$passed = 0
$failed = 0
$results = New-Object System.Collections.Generic.List[object]

function Add-TestResult {
  param([string]$Suite, [string]$Name, [bool]$Ok, [string]$Detail)
  if ($Ok) { $script:passed++ } else { $script:failed++ }
  $script:results.Add([PSCustomObject]@{
    Suite  = $Suite
    Test   = $Name
    Status = if ($Ok) { 'PASS' } else { 'FAIL' }
    Detail = $Detail
  })
}

# ==========================================================
# SUITE 1: Struktur Ruang Kerja & Berkas Prototype
# ==========================================================
$expectedFiles = @(
  'index.html',
  'README.md',
  'docs\prd_dashboard_admin_ud_pulung_d58adc.md',
  'docs\ud_pulung_admin_design_system.md',
  'docs\PROTOTYPE_FLOW.md',
  'prototype\index.html',
  'prototype\assets\css\prototype.css',
  'prototype\assets\js\tailwind-config.js',
  'prototype\assets\js\prototype-flow.js',
  'prototype\pages\auth\login.html',
  'prototype\pages\dashboard\overview.html',
  'prototype\pages\percakapan\index.html',
  'prototype\pages\knowledge-base\index.html',
  'prototype\pages\knowledge-base\form.html',
  'prototype\pages\layanan\index.html',
  'prototype\pages\layanan\form.html',
  'prototype\pages\produk\index.html',
  'prototype\pages\produk\form.html',
  'prototype\pages\pesanan\index.html',
  'prototype\pages\pesanan\detail.html',
  'prototype\pages\faq\index.html',
  'prototype\pages\analitik\index.html',
  'prototype\pages\pengguna\index.html',
  'prototype\pages\pengaturan\index.html',
  'prototype\pages\aktivitas\index.html',
  'prototype\pages\aktivitas\detail.html',
  'prototype\pages\chatbot\index.html',
  'prototype\pages\pembayaran\index.html',
  'prototype\pages\pembayaran\form.html',
  'prototype\pages\pengaturan\whatsapp.html',
  'prototype\pages\pesanan\form.html',
  'prototype\pages\profil\index.html',
  'prototype\pages\percakapan\status.html',
  'prototype\pages\faq\form.html',
  'prototype\pages\pengguna\form.html',
  'prototype\pages\empty-state\index.html',
  'config\env.php',
  'api\health.php',
  'api\chat.php',
  '.env.example',
  '.gitignore'
)

foreach ($rel in $expectedFiles) {
  $full = Join-Path $root $rel
  $exists = Test-Path -LiteralPath $full
  Add-TestResult -Suite '1.FileStructure' -Name $rel -Ok $exists -Detail $(if ($exists) { 'Berkas ditemukan' } else { 'Berkas tidak ditemukan' })
}

$stitchCount = (Get-ChildItem -Path (Join-Path $root 'stitch_exports') -Filter 'code.html' -Recurse).Count
Add-TestResult -Suite '1.FileStructure' -Name 'stitch_exports (17 layar arsip)' -Ok ($stitchCount -eq 17) -Detail "Ditemukan $stitchCount berkas code.html"

# ==========================================================
# SUITE 2: Integritas Tautan Relatif, Aset, & Konfigurasi
# ==========================================================
$htmlFiles = @(Join-Path $root 'index.html'; Join-Path $root 'prototype\index.html') +
  (Get-ChildItem -Path (Join-Path $root 'prototype\pages') -Filter '*.html' -Recurse | Sort-Object FullName | ForEach-Object { $_.FullName })

foreach ($file in $htmlFiles) {
  $relFile = $file.Substring($root.Length + 1)
  $raw = Get-Content -LiteralPath $file -Raw -Encoding UTF8

  # Check no leftover raw Stitch hash routes
  $hashMatches = [regex]::Matches($raw, 'href="#(overview|percakapan|knowledge-base|layanan|produk|pesanan|faq|analitik|pengguna|pengaturan|activity-log)"')
  Add-TestResult -Suite '2.LinkIntegrity' -Name "$relFile (no raw #hash)" -Ok ($hashMatches.Count -eq 0) -Detail "Hash tersisa: $($hashMatches.Count)"

  # Verify all relative href and src targets exist on disk
  $dir = Split-Path $file -Parent
  $refs = [regex]::Matches($raw, '(?:href|src)="([^"]+)"') | ForEach-Object { $_.Groups[1].Value } | Where-Object {
    $_ -notmatch '^https?://' -and $_ -notmatch '^#' -and $_ -notmatch '^mailto:' -and $_ -notmatch '^data:'
  }
  $broken = @()
  foreach ($r in $refs) {
    $cleanRef = ($r -split '\?')[0] -split '#' | Select-Object -First 1
    if ($cleanRef) {
      $resolved = [System.IO.Path]::GetFullPath((Join-Path $dir $cleanRef))
      if (-not (Test-Path -LiteralPath $resolved)) {
        $broken += $r
      }
    }
  }
  Add-TestResult -Suite '2.LinkIntegrity' -Name "$relFile (relative paths)" -Ok ($broken.Count -eq 0) -Detail $(if ($broken.Count -eq 0) { "$($refs.Count) referensi valid" } else { "Rusak: $($broken -join ', ')" })

  if ($relFile -like 'prototype\pages\*') {
    $isPublicWidget = $relFile -eq 'prototype\pages\chatbot\index.html'
    $hasFlowJs = $isPublicWidget -or ($raw -match 'prototype-flow\.js')
    $hasTwCfg = $raw -match 'tailwind-config\.js'
    $hasCss = $raw -match 'prototype\.css'
    Add-TestResult -Suite '2.LinkIntegrity' -Name "$relFile (shared assets)" -Ok ($hasFlowJs -and $hasTwCfg -and $hasCss) -Detail "flow=$hasFlowJs, tw=$hasTwCfg, css=$hasCss"
  }
  $hasLeakedKey = $raw -match 'AQ\.Ab8'
  Add-TestResult -Suite '2.LinkIntegrity' -Name "$relFile (no client secret leak)" -Ok (-not $hasLeakedKey) -Detail $(if (-not $hasLeakedKey) { 'Aman, tidak ada secret di client' } else { 'API key bocor di file client!' })
}

# ==========================================================
# SUITE 3: Verifikasi Skenario PRD §12 & DOM Hooks
# ==========================================================
$scenarioJson = Get-Content -LiteralPath (Join-Path $root 'tests\test_scenarios.json') -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($sc in $scenarioJson.scenarios) {
  $targetFile = Join-Path $root $sc.page
  $exists = Test-Path -LiteralPath $targetFile
  $missingIds = @()
  if ($exists) {
    $pageHtml = Get-Content -LiteralPath $targetFile -Raw -Encoding UTF8
    foreach ($id in $sc.required_ids) {
      if ($pageHtml -notmatch ("id=`"" + [regex]::Escape($id) + "`"")) {
        $missingIds += $id
      }
    }
  } else {
    $missingIds = $sc.required_ids
  }
  Add-TestResult -Suite '3.PRDScenarios' -Name "$($sc.id): $($sc.name)" -Ok ($exists -and $missingIds.Count -eq 0) -Detail $(if ($missingIds.Count -eq 0) { "$($sc.prd_ref) siap" } else { "ID hilang: $($missingIds -join ', ')" })
}

# ==========================================================
# SUITE 4: Pengujian HTTP Lokal Terstruktur (In-Process TcpListener)
# ==========================================================
$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Port)

$httpRoutes = @(
  'index.html',
  'prototype/index.html',
  'prototype/assets/css/prototype.css',
  'prototype/assets/js/tailwind-config.js',
  'prototype/assets/js/prototype-flow.js',
  'prototype/pages/auth/login.html',
  'prototype/pages/dashboard/overview.html',
  'prototype/pages/percakapan/index.html',
  'prototype/pages/knowledge-base/index.html',
  'prototype/pages/knowledge-base/form.html',
  'prototype/pages/layanan/index.html',
  'prototype/pages/layanan/form.html',
  'prototype/pages/produk/index.html',
  'prototype/pages/produk/form.html',
  'prototype/pages/pesanan/index.html',
  'prototype/pages/pesanan/detail.html',
  'prototype/pages/faq/index.html',
  'prototype/pages/analitik/index.html',
  'prototype/pages/pengguna/index.html',
  'prototype/pages/pengaturan/index.html',
  'prototype/pages/aktivitas/index.html',
  'prototype/pages/aktivitas/detail.html',
  'prototype/pages/chatbot/index.html',
  'prototype/pages/pembayaran/index.html',
  'prototype/pages/pembayaran/form.html',
  'prototype/pages/pengaturan/whatsapp.html',
  'prototype/pages/pesanan/form.html',
  'prototype/pages/profil/index.html',
  'prototype/pages/percakapan/status.html',
  'prototype/pages/faq/form.html',
  'prototype/pages/pengguna/form.html',
  'prototype/pages/empty-state/index.html'
)

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
}

$serverJob = $null
try {
  $listener.Start()
  $serverJob = [PowerShell]::Create()
  $null = $serverJob.AddScript({
    param($l, $docRoot, $mimes)
    while ($true) {
      try {
        $client = $l.AcceptTcpClient()
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
        $requestLine = $reader.ReadLine()
        while ($true) {
          $hdr = $reader.ReadLine()
          if ([string]::IsNullOrEmpty($hdr)) { break }
        }
        $reqPath = 'index.html'
        if ($requestLine -match '^(?:GET|HEAD)\s+/([^\s\?]*)') {
          if (-not [string]::IsNullOrEmpty($matches[1])) { $reqPath = $matches[1] }
        }
        $fullPath = Join-Path $docRoot ($reqPath -replace '/', '\')
        if (Test-Path -LiteralPath $fullPath -PathType Leaf) {
          $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
          $ctype = $(if ($mimes.ContainsKey($ext)) { $mimes[$ext] } else { 'application/octet-stream' })
          $body = [System.IO.File]::ReadAllBytes($fullPath)
          $headerStr = "HTTP/1.1 200 OK`r`nContent-Type: $ctype`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerStr)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          $stream.Write($body, 0, $body.Length)
        } else {
          $notFound = [System.Text.Encoding]::ASCII.GetBytes("HTTP/1.1 404 Not Found`r`nContent-Length: 9`r`nConnection: close`r`n`r`nNot Found")
          $stream.Write($notFound, 0, $notFound.Length)
        }
        $stream.Flush()
        $client.Close()
      } catch {
        break
      }
    }
  }).AddArgument($listener).AddArgument($root).AddArgument($mimeTypes)
  $asyncHandle = $serverJob.BeginInvoke()

  foreach ($route in $httpRoutes) {
    $url = "http://127.0.0.1:${Port}/$route"
    try {
      $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 5
      $ok = ($resp.StatusCode -eq 200) -and ($resp.Content.Length -gt 50)
      Add-TestResult -Suite '4.LocalHTTP' -Name "GET /$route" -Ok $ok -Detail "HTTP $($resp.StatusCode), $($resp.Content.Length) bytes"
    } catch {
      Add-TestResult -Suite '4.LocalHTTP' -Name "GET /$route" -Ok $false -Detail $_.Exception.Message
    }
  }
} finally {
  $listener.Stop()
  if ($serverJob) { $serverJob.Dispose() }
}

$results | Format-Table -AutoSize
Write-Host ""
Write-Host "RINGKASAN PENGUJIAN LOKAL: TOTAL=$($passed + $failed) | PASS=$passed | FAIL=$failed"
if ($failed -gt 0) {
  exit 1
}
exit 0
