<?php
/**
 * Script para verificar la configuración del entorno
 * Útil para debugging y verificación de configuración
 */

require_once __DIR__ . '/config/config.php';

header('Content-Type: application/json');

$environment_info = [
    'environment' => $config['environment'],
    'debug_mode' => $config['debug'],
    'base_url' => $config['base_url'],
    'api_url' => $config['api_url'],
    'timezone' => $config['timezone'],
    'database' => [
        'host' => $config['database']['host'],
        'port' => $config['database']['port'],
        'username' => $config['database']['username'],
        'db_name' => $config['database']['db_name'],
        'charset' => $config['database']['charset']
        // No mostramos la contraseña por seguridad
    ],
    'cors' => [
        'allowed_origins' => $config['cors']['allowed_origins']
    ],
    'jwt' => [
        'algorithm' => $config['jwt']['algorithm'],
        'expiration' => $config['jwt']['expiration']
        // No mostramos el secret por seguridad
    ],
    'server_info' => [
        'php_version' => PHP_VERSION,
        'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
        'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? 'Unknown',
        'request_uri' => $_SERVER['REQUEST_URI'] ?? 'Unknown'
    ]
];

// Verificar conexión a la base de datos
try {
    $dsn = "mysql:host={$config['database']['host']};port={$config['database']['port']};dbname={$config['database']['db_name']};charset={$config['database']['charset']}";
    $pdo = new PDO($dsn, $config['database']['username'], $config['database']['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    
    $environment_info['database_connection'] = 'success';
    $environment_info['database_info'] = [
        'version' => $pdo->query('SELECT VERSION()')->fetchColumn()
    ];
} catch (PDOException $e) {
    $environment_info['database_connection'] = 'failed';
    $environment_info['database_error'] = $e->getMessage();
}

echo json_encode($environment_info, JSON_PRETTY_PRINT);
?>
