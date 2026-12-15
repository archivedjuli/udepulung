param(
  [int]$Port = 8080
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Read-DotEnv {
  param([string]$Path)
  $map = @{}
  if (Test-Path -LiteralPath $Path) {
    foreach ($line in (Get-Content -LiteralPath $Path -Encoding UTF8)) {
      $t = $line.Trim()
      if ([string]::IsNullOrEmpty($t) -or $t.StartsWith('#')) { continue }
      $idx = $t.IndexOf('=')
      if ($idx -gt 0) {
        $k = $t.Substring(0, $idx).Trim()
        $v = $t.Substring($idx + 1).Trim().Trim('"', "'")
        $map[$k] = $v
      }
    }
  }
  return $map
}

function Get-MaskedKey {
  param([string]$Key)
  if ([string]::IsNullOrEmpty($Key)) { return '' }
  if ($Key.Length -le 10) { return ('*' * $Key.Length) }
  return $Key.Substring(0, 6) + ('*' * 8) + $Key.Substring($Key.Length - 4)
}

function Send-JsonResponse {
  param($Stream, [int]$StatusCode, [string]$StatusText, $Object)
  $json = $Object | ConvertTo-Json -Depth 8 -Compress
  $body = [System.Text.Encoding]::UTF8.GetBytes($json)
  $headerStr = "HTTP/1.1 $StatusCode $StatusText`r`nContent-Type: application/json; charset=utf-8`r`nContent-Length: $($body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerStr)
  $Stream.Write($headerBytes, 0, $headerBytes.Length)
  $Stream.Write($body, 0, $body.Length)
}

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.htm'  = 'text/html; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.md'   = 'text/markdown; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.ico'  = 'image/x-icon'
}

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::IPv6Any, $Port)
$listener.Server.DualMode = $true
$listener.Start()

Write-Host "Server lokal UD Pulung aktif di:"
Write-Host "  - http://localhost:$Port/"
Write-Host "  - http://127.0.0.1:$Port/"
Write-Host "  - http://localhost:$Port/prototype/pages/auth/login.html"
Write-Host "  - http://localhost:$Port/prototype/pages/chatbot/index.html"
Write-Host "Tekan Ctrl+C untuk menghentikan server."

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8, $false, 4096, $true)
      $requestLine = $reader.ReadLine()
      $contentLength = 0
      while ($true) {
        $hdr = $reader.ReadLine()
        if ([string]::IsNullOrEmpty($hdr)) { break }
        if ($hdr -match '^Content-Length:\s*(\d+)') {
          $contentLength = [int]$matches[1]
        }
      }

      $method = 'GET'
      $reqPath = 'index.html'
      if ($requestLine -match '^([A-Z]+)\s+/([^\s\?]*)') {
        $method = $matches[1].ToUpper()
        $rawPath = [System.Uri]::UnescapeDataString($matches[2])
        if (-not [string]::IsNullOrEmpty($rawPath)) {
          $reqPath = $rawPath
        }
      }

      $bodyText = ''
      if ($contentLength -gt 0) {
        $buf = New-Object char[] $contentLength
        $readTotal = 0
        while ($readTotal -lt $contentLength) {
          $n = $reader.Read($buf, $readTotal, $contentLength - $readTotal)
          if ($n -le 0) { break }
          $readTotal += $n
        }
        $bodyText = -join $buf[0..($readTotal - 1)]
      }

      $normPath = $reqPath.TrimStart('/').ToLower()

      # Block direct exposure of .env or config files
      if ($normPath -match '(^|/)\.env' -or $normPath -match '^config/') {
        $respBytes = [System.Text.Encoding]::UTF8.GetBytes("HTTP/1.1 403 Forbidden`r`nContent-Length: 9`r`nConnection: close`r`n`r`nForbidden")
        $stream.Write($respBytes, 0, $respBytes.Length)
      }
      elseif ($normPath -eq 'api/health' -or $normPath -eq 'api/health.php') {
        $envMap = Read-DotEnv (Join-Path $root '.env')
        $apiKey = $envMap['GEMINI_API_KEY']
        $model = if ($envMap['GEMINI_MODEL']) { $envMap['GEMINI_MODEL'] } else { 'gemini-3.5-flash-lite' }
        $configured = (-not [string]::IsNullOrEmpty($apiKey)) -and ($apiKey -ne 'your_api_key_here')
        Send-JsonResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -Object @{
          ok               = $true
          runtime          = 'powershell-local'
          apiKeyConfigured = $configured
          maskedKey        = Get-MaskedKey $apiKey
          model            = $model
        }
      }
      elseif ($normPath -eq 'api/chat' -or $normPath -eq 'api/chat.php') {
        if ($method -ne 'POST') {
          Send-JsonResponse -Stream $stream -StatusCode 405 -StatusText 'Method Not Allowed' -Object @{ ok = $false; error = 'Method not allowed' }
        } else {
          $envMap = Read-DotEnv (Join-Path $root '.env')
          $apiKey = $envMap['GEMINI_API_KEY']
          $model = if ($envMap['GEMINI_MODEL']) { $envMap['GEMINI_MODEL'] } else { 'gemini-3.5-flash-lite' }
          $endpoint = if ($envMap['GEMINI_ENDPOINT']) { $envMap['GEMINI_ENDPOINT'] } else { "https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent" }

          try {
            $inputObj = if ($bodyText) { $bodyText | ConvertFrom-Json } else { $null }
            $userMsg = if ($inputObj -and $inputObj.message) { [string]$inputObj.message } else { '' }
            $kbCtx = if ($inputObj -and $inputObj.knowledgeContext) { [string]$inputObj.knowledgeContext } else { '' }

            if ([string]::IsNullOrWhiteSpace($userMsg)) {
              Send-JsonResponse -Stream $stream -StatusCode 400 -StatusText 'Bad Request' -Object @{ ok = $false; error = 'Pesan pelanggan tidak boleh kosong' }
            } elseif ([string]::IsNullOrWhiteSpace($apiKey) -or $apiKey -eq 'your_api_key_here') {
              Send-JsonResponse -Stream $stream -StatusCode 500 -StatusText 'Internal Server Error' -Object @{ ok = $false; error = 'GEMINI_API_KEY belum dikonfigurasi pada .env' }
            } else {
              $sysText = @(
                'Anda adalah AI Chatbot resmi UD Pulung di Kelurahan Tegalpanggung, Kecamatan Danurejan, Kota Yogyakarta.',
                'Jawablah dengan ramah, ringkas, profesional, dan berbahasa Indonesia baku.',
                'ATURAN KETAT (PRD UD Pulung):',
                '1. Gunakan HANYA informasi resmi UD Pulung yang tersedia pada Knowledge Base di bawah.',
                '2. Informasi resmi dasar: Fotokopi Rp250/halaman; Printing Rp300-500/halaman; Pembuatan modul tersedia; Produk meliputi ATK, Kertas, Meja, Kursi, Lemari, Filling Cabinet; Jam operasional admin 08.00-16.00 WIB; Pengambilan pesanan dapat langsung di toko atau melalui Grab Mart setelah konfirmasi; Cetak ulang gratis jika kesalahan berasal dari pihak toko; WhatsApp admin 082220119553.',
                '3. Jangan pernah mengarang harga produk, stok barang, metode pembayaran, atau estimasi waktu pengerjaan yang tidak tertulis di Knowledge Base. Jika belum tersedia, sampaikan bahwa informasi perlu dikonfirmasi terlebih dahulu oleh admin UD Pulung (08.00-16.00 WIB / WA 082220119553).'
              )
              if (-not [string]::IsNullOrWhiteSpace($kbCtx)) {
                $sysText += "`nKnowledge Base Aktif Tambahan:`n$kbCtx"
              }

              $payloadObj = @{
                systemInstruction = @{
                  parts = @(@{ text = ($sysText -join "`n") })
                }
                contents = @(
                  @{
                    role  = 'user'
                    parts = @(@{ text = $userMsg })
                  }
                )
                generationConfig = @{
                  temperature     = 0.3
                  maxOutputTokens = 512
                }
              }

              $payloadJson = $payloadObj | ConvertTo-Json -Depth 10 -Compress
              $payloadBytes = [System.Text.Encoding]::UTF8.GetBytes($payloadJson)
              $headers = @{ 'x-goog-api-key' = $apiKey }

              $aiResp = Invoke-RestMethod -Uri $endpoint -Method Post -Headers $headers -ContentType 'application/json; charset=utf-8' -Body $payloadBytes -TimeoutSec 25
              $reply = ''
              if ($aiResp -and $aiResp.candidates -and $aiResp.candidates.Count -gt 0) {
                $parts = $aiResp.candidates[0].content.parts
                if ($parts -and $parts.Count -gt 0) {
                  $reply = [string]$parts[0].text
                }
              }
              if ([string]::IsNullOrWhiteSpace($reply)) {
                Send-JsonResponse -Stream $stream -StatusCode 502 -StatusText 'Bad Gateway' -Object @{ ok = $false; error = 'Respons AI kosong' }
              } else {
                Send-JsonResponse -Stream $stream -StatusCode 200 -StatusText 'OK' -Object @{
                  ok    = $true
                  reply = $reply.Trim()
                  model = $model
                }
              }
            }
          } catch {
            $errMsg = $_.Exception.Message
            if ($_.Exception.Response) {
              try {
                $es = $_.Exception.Response.GetResponseStream()
                if ($es) { $errMsg = (New-Object System.IO.StreamReader($es)).ReadToEnd() }
              } catch {}
            } elseif ($_.ErrorDetails -and $_.ErrorDetails.Message) {
              $errMsg = $_.ErrorDetails.Message
            }
            Send-JsonResponse -Stream $stream -StatusCode 502 -StatusText 'Bad Gateway' -Object @{ ok = $false; error = $errMsg }
          }
        }
      }
      else {
        $candidate = Join-Path $root ($reqPath -replace '/', '\')
        if (Test-Path -LiteralPath $candidate -PathType Container) {
          $candidate = Join-Path $candidate 'index.html'
        }

        $fullPath = [System.IO.Path]::GetFullPath($candidate)
        if (-not $fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
          $respBytes = [System.Text.Encoding]::UTF8.GetBytes("HTTP/1.1 403 Forbidden`r`nContent-Length: 9`r`nConnection: close`r`n`r`nForbidden")
          $stream.Write($respBytes, 0, $respBytes.Length)
        } elseif (Test-Path -LiteralPath $fullPath -PathType Leaf) {
          $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
          $ctype = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
          $body = [System.IO.File]::ReadAllBytes($fullPath)
          $headerStr = "HTTP/1.1 200 OK`r`nContent-Type: $ctype`r`nContent-Length: $($body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerStr)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          $stream.Write($body, 0, $body.Length)
        } else {
          $notFound = [System.Text.Encoding]::UTF8.GetBytes("HTTP/1.1 404 Not Found`r`nContent-Length: 9`r`nConnection: close`r`n`r`nNot Found")
          $stream.Write($notFound, 0, $notFound.Length)
        }
      }
      $stream.Flush()
    } catch {
      # Ignore transient client disconnect errors
    } finally {
      $client.Close()
    }
  }
} finally {
  $listener.Stop()
}
