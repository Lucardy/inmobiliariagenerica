<?php
// Incluir archivos de configuración de forma segura
try {
    require_once __DIR__ . '/database.php';
    require_once __DIR__ . '/cors.php';
    require_once __DIR__ . '/error_log.php';
    require_once __DIR__ . '/production.php';
} catch (Exception $e) {
    // Si hay error cargando archivos, continuar con configuración básica
    error_log("Error cargando archivos de configuración: " . $e->getMessage());
}

// Detectar si estamos en hosting/producción
$isHosting = !getenv('DB_HOST') && (strpos($_SERVER['HTTP_HOST'] ?? '', 'inmobiliariacip.com') !== false);

// Configuración de hosting como fallback
$hostingConfig = [
    'host' => 'localhost',
    'port' => '3306',
    'username' => 'u239851822_lucardy13',
    'password' => 'u*EKpHW/S0',
    'db_name' => 'u239851822_cip',
    'charset' => 'utf8mb4'
];

$config = [
    'base_url' => getenv('BASE_URL') ?: ($isHosting ? 'https://inmobiliariacip.com' : getBaseUrl()),
    'api_url' => getenv('API_URL') ?: ($isHosting ? 'https://inmobiliariacip.com/api' : getApiUrl()),
    'environment' => getenv('ENVIRONMENT') ?: ($isHosting ? 'production' : 'development'),
    'debug' => filter_var(getenv('DEBUG'), FILTER_VALIDATE_BOOLEAN) ?: !$isHosting,
    'timezone' => getenv('TIMEZONE') ?: 'America/Argentina/Buenos_Aires',
    'database' => [
        'host' => getenv('DB_HOST') ?: ($isHosting ? $hostingConfig['host'] : 'localhost'),
        'port' => getenv('DB_PORT') ?: ($isHosting ? $hostingConfig['port'] : '3306'),
        'username' => getenv('DB_USERNAME') ?: ($isHosting ? $hostingConfig['username'] : 'root'),
        'password' => getenv('DB_PASSWORD') ?: ($isHosting ? $hostingConfig['password'] : ''),
        'db_name' => getenv('DB_NAME') ?: ($isHosting ? $hostingConfig['db_name'] : 'inmobiliariagenerica'),
        'charset' => getenv('DB_CHARSET') ?: ($isHosting ? $hostingConfig['charset'] : 'utf8mb4')
    ],
    'jwt' => [
        'secret' => getenv('JWT_SECRET') ?: 'tu_clave_secreta_muy_segura_aqui',
        'expiration' => getenv('JWT_EXPIRATION') ?: 3600 * 24 * 7, // 7 días
        'algorithm' => getenv('JWT_ALGORITHM') ?: 'HS256'
    ],
    'cors' => [
        'allowed_origins' => array_filter(explode(',', getenv('ALLOWED_ORIGINS') ?: ($isHosting ? 'https://inmobiliariacip.com,https://www.inmobiliariacip.com' : 'http://localhost:5173,http://localhost/inmobiliariagenerica,http://localhost:3000,http://localhost:4173'))),
        'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        'allowed_headers' => ['Content-Type', 'Authorization', 'X-Requested-With'],
        'expose_headers' => [],
        'max_age' => 86400,
        'credentials' => true
    ],
    'uploads' => [
        'max_size' => 5 * 1024 * 1024, // 5MB
        'allowed_types' => ['jpg', 'jpeg', 'png', 'gif', 'webp'],
        'upload_path' => __DIR__ . '/../uploads/',
        'temp_path' => __DIR__ . '/../uploads/temp/'
    ]
];

// Configurar zona horaria
date_default_timezone_set($config['timezone']);

// Configurar manejo de errores y PHP
if ($config['debug']) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/../../logs/error.log');
}

// Configuración adicional de PHP para hosting
ini_set('upload_max_filesize', '10M');
ini_set('post_max_size', '10M');
ini_set('max_execution_time', 300);
ini_set('memory_limit', '256M');
ini_set('default_charset', 'UTF-8');

// Headers de seguridad (sin .htaccess)
if (!headers_sent()) {
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('X-XSS-Protection: 1; mode=block');
    header('Referrer-Policy: strict-origin-when-cross-origin');
}

return $config; 