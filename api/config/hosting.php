<?php
/**
 * Configuración específica para hosting
 * Este archivo maneja la configuración cuando no hay variables de entorno
 */

// Configuración de base de datos para hosting (valores por defecto)
$hosting_config = [
    'database' => [
        'host' => 'localhost',
        'port' => '3306',
        'username' => 'u239851822_lucardy13',
        'password' => 'u*EKpHW/S0',
        'db_name' => 'u239851822_cip',
        'charset' => 'utf8mb4'
    ],
    'environment' => 'production',
    'debug' => false,
    'base_url' => 'https://inmobiliariacip.com',
    'api_url' => 'https://inmobiliariacip.com/api',
    'cors' => [
        'allowed_origins' => [
            'https://inmobiliariacip.com',
            'https://www.inmobiliariacip.com'
        ],
        'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        'allowed_headers' => ['Content-Type', 'Authorization', 'X-Requested-With'],
        'expose_headers' => [],
        'max_age' => 86400,
        'credentials' => true
    ]
];

// Función para obtener configuración de hosting
function getHostingConfig() {
    global $hosting_config;
    return $hosting_config;
}

// Función para verificar conexión a base de datos
function testDatabaseConnection($config) {
    try {
        $dsn = "mysql:host=" . $config['host'] . ";port=" . $config['port'] . ";dbname=" . $config['db_name'] . ";charset=" . $config['charset'];
        $conn = new PDO($dsn, $config['username'], $config['password']);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return ['success' => true, 'connection' => $conn];
    } catch (PDOException $e) {
        return ['success' => false, 'error' => $e->getMessage()];
    }
}

// Configurar manejo de errores para hosting
if (!headers_sent()) {
    // En producción, no mostrar errores al usuario
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/../../logs/error.log');
    
    // Headers de seguridad
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('X-XSS-Protection: 1; mode=block');
}

?>
