<?php
/**
 * Loader konfigurasi environment (.env) untuk Backend PHP Native UD Pulung.
 */
declare(strict_types=1);

function loadEnvConfig(string $envPath): array
{
    $config = [];
    if (!is_file($envPath)) {
        return $config;
    }

    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $config;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || strpos($trimmed, '#') === 0) {
            continue;
        }
        $parts = explode('=', $trimmed, 2);
        if (count($parts) !== 2) {
            continue;
        }
        $key = trim($parts[0]);
        $val = trim($parts[1]);
        $val = trim($val, "\"'");
        $config[$key] = $val;
        if (getenv($key) === false) {
            putenv($key . '=' . $val);
        }
    }

    return $config;
}

function getAppEnv(string $key, string $default = ''): string
{
    static $loaded = null;
    if ($loaded === null) {
        $loaded = loadEnvConfig(dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env');
    }
    if (isset($loaded[$key]) && $loaded[$key] !== '') {
        return $loaded[$key];
    }
    $envVal = getenv($key);
    return ($envVal !== false && $envVal !== '') ? (string)$envVal : $default;
}

function maskApiKey(string $key): string
{
    $len = strlen($key);
    if ($len <= 10) {
        return $len > 0 ? str_repeat('*', $len) : '';
    }
    return substr($key, 0, 6) . str_repeat('*', 8) . substr($key, -4);
}
