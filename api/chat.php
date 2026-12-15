<?php
/**
 * Endpoint AI Chatbot UD Pulung (PHP Native Proxy ke Gemini API).
 * Membatasi jawaban pada Knowledge Base & informasi resmi UD Pulung (PRD §13).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once dirname(__DIR__) . '/config/env.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$input = json_decode($raw ?: '{}', true);
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Payload JSON tidak valid']);
    exit;
}

$message = trim((string)($input['message'] ?? ''));
if ($message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Pesan pelanggan tidak boleh kosong']);
    exit;
}

$apiKey = getAppEnv('GEMINI_API_KEY');
if ($apiKey === '' || $apiKey === 'your_api_key_here') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'GEMINI_API_KEY belum dikonfigurasi pada berkas .env']);
    exit;
}

$model = getAppEnv('GEMINI_MODEL', 'gemini-3.5-flash-lite');
$endpoint = getAppEnv(
    'GEMINI_ENDPOINT',
    "https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent"
);

$kbContext = trim((string)($input['knowledgeContext'] ?? ''));
$systemInstruction = implode("\n", [
    'Anda adalah AI Chatbot resmi UD Pulung di Kelurahan Tegalpanggung, Kecamatan Danurejan, Kota Yogyakarta.',
    'Jawablah dengan ramah, ringkas, profesional, dan berbahasa Indonesia baku.',
    'ATURAN KETAT (PRD UD Pulung):',
    '1. Gunakan HANYA informasi resmi UD Pulung yang tersedia pada Knowledge Base di bawah.',
    '2. Informasi resmi dasar: Fotokopi Rp250/halaman; Printing Rp300-500/halaman; Pembuatan modul tersedia; Produk meliputi ATK, Kertas, Meja, Kursi, Lemari, Filling Cabinet; Jam operasional admin 08.00-16.00 WIB; Pengambilan pesanan dapat langsung di toko atau melalui Grab Mart setelah konfirmasi; Cetak ulang gratis jika kesalahan berasal dari pihak toko; WhatsApp admin 082220119553.',
    '3. Jangan pernah mengarang harga produk, stok barang, metode pembayaran, atau estimasi waktu pengerjaan yang tidak tertulis di Knowledge Base. Jika belum tersedia, sampaikan bahwa informasi perlu dikonfirmasi terlebih dahulu oleh admin UD Pulung (08.00-16.00 WIB / WA 082220119553).',
    $kbContext !== '' ? "\nKnowledge Base Aktif Tambahan:\n" . $kbContext : ''
]);

$payload = [
    'systemInstruction' => [
        'parts' => [['text' => $systemInstruction]]
    ],
    'contents' => [
        [
            'role' => 'user',
            'parts' => [['text' => $message]]
        ]
    ],
    'generationConfig' => [
        'temperature' => 0.3,
        'maxOutputTokens' => 512
    ]
];

$ch = curl_init($endpoint);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'x-goog-api-key: ' . $apiKey
    ],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE)
]);

$responseBody = curl_exec($ch);
$curlErr = curl_error($ch);
$httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($responseBody === false || $curlErr !== '') {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Gagal menghubungi layanan AI: ' . $curlErr]);
    exit;
}

$decoded = json_decode($responseBody, true);
if ($httpCode < 200 || $httpCode >= 300) {
    $errMsg = $decoded['error']['message'] ?? ('HTTP ' . $httpCode);
    http_response_code($httpCode ?: 502);
    echo json_encode(['ok' => false, 'error' => $errMsg]);
    exit;
}

$reply = $decoded['candidates'][0]['content']['parts'][0]['text'] ?? '';
if ($reply === '') {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Respons AI kosong']);
    exit;
}

echo json_encode([
    'ok' => true,
    'reply' => trim($reply),
    'model' => $model
], JSON_UNESCAPED_UNICODE);
