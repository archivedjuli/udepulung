<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
require_once dirname(__DIR__) . '/config/env.php';

$apiKey = getAppEnv('GEMINI_API_KEY');
$model = getAppEnv('GEMINI_MODEL', 'gemini-3.5-flash-lite');

echo json_encode([
    'ok' => true,
    'runtime' => 'php',
    'apiKeyConfigured' => $apiKey !== '' && $apiKey !== 'your_api_key_here',
    'maskedKey' => maskApiKey($apiKey),
    'model' => $model
], JSON_UNESCAPED_UNICODE);
