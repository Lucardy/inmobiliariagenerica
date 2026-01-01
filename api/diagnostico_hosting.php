<?php
// Archivo de diagnóstico para el hosting
// Este archivo te ayudará a identificar problemas en el servidor de producción

// Configurar para mostrar errores
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Headers para JSON
header('Content-Type: application/json; charset=UTF-8');

$diagnostico = [
    'timestamp' => date('Y-m-d H:i:s'),
    'servidor' => [
        'php_version' => phpversion(),
        'servidor_web' => $_SERVER['SERVER_SOFTWARE'] ?? 'Desconocido',
        'sistema_operativo' => php_uname(),
        'directorio_actual' => __DIR__,
        'archivo_config_existe' => file_exists(__DIR__ . '/config/config.php'),
        'archivo_database_existe' => file_exists(__DIR__ . '/config/database.php'),
    ],
    'extensiones_php' => [
        'pdo' => extension_loaded('pdo'),
        'pdo_mysql' => extension_loaded('pdo_mysql'),
        'json' => extension_loaded('json'),
        'curl' => extension_loaded('curl'),
    ],
    'configuracion' => [],
    'base_datos' => [],
    'errores' => []
];

try {
    // Verificar archivos de configuración
    if ($diagnostico['servidor']['archivo_config_existe']) {
        $config = require __DIR__ . '/config/config.php';
        $diagnostico['configuracion'] = [
            'entorno' => $config['environment'] ?? 'No definido',
            'debug' => $config['debug'] ?? 'No definido',
            'base_url' => $config['base_url'] ?? 'No definido',
            'api_url' => $config['api_url'] ?? 'No definido',
            'cors_origins' => count($config['cors']['allowed_origins'] ?? [])
        ];
        
        // Verificar configuración de base de datos
        if (isset($config['database'])) {
            $db_config = $config['database'];
            $diagnostico['base_datos'] = [
                'host' => $db_config['host'] ?? 'No definido',
                'puerto' => $db_config['port'] ?? 'No definido',
                'nombre_bd' => $db_config['db_name'] ?? 'No definido',
                'usuario' => $db_config['username'] ?? 'No definido',
                'charset' => $db_config['charset'] ?? 'No definido',
                'password_definida' => !empty($db_config['password'])
            ];
            
            // Intentar conexión a la base de datos
            try {
                $dsn = "mysql:host=" . $db_config['host'] . ";port=" . $db_config['port'] . ";dbname=" . $db_config['db_name'] . ";charset=" . $db_config['charset'];
                $conn = new PDO($dsn, $db_config['username'], $db_config['password']);
                $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                
                // Probar consulta simple
                $stmt = $conn->query("SELECT COUNT(*) as count FROM tipos_propiedad");
                $result = $stmt->fetch(PDO::FETCH_ASSOC);
                
                $diagnostico['base_datos']['conexion'] = 'Exitosa';
                $diagnostico['base_datos']['tipos_propiedad_count'] = $result['count'];
                
            } catch (PDOException $e) {
                $diagnostico['base_datos']['conexion'] = 'Error';
                $diagnostico['base_datos']['error_conexion'] = $e->getMessage();
                $diagnostico['errores'][] = 'Error de conexión a BD: ' . $e->getMessage();
            }
        } else {
            $diagnostico['errores'][] = 'Configuración de base de datos no encontrada';
        }
    } else {
        $diagnostico['errores'][] = 'Archivo config.php no encontrado';
    }
    
} catch (Exception $e) {
    $diagnostico['errores'][] = 'Error general: ' . $e->getMessage();
}

// Verificar variables de entorno
$diagnostico['variables_entorno'] = [
    'DB_HOST' => getenv('DB_HOST') ?: 'No definida',
    'DB_USERNAME' => getenv('DB_USERNAME') ?: 'No definida',
    'DB_PASSWORD' => getenv('DB_PASSWORD') ? 'Definida' : 'No definida',
    'DB_NAME' => getenv('DB_NAME') ?: 'No definida',
    'ENVIRONMENT' => getenv('ENVIRONMENT') ?: 'No definida'
];

// Verificar permisos de directorios
$diagnostico['permisos'] = [
    'directorio_uploads' => is_writable(__DIR__ . '/uploads/') ? 'Escribible' : 'No escribible',
    'directorio_logs' => is_writable(__DIR__ . '/logs/') ? 'Escribible' : 'No escribible',
    'directorio_config' => is_readable(__DIR__ . '/config/') ? 'Legible' : 'No legible'
];

echo json_encode($diagnostico, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

?>
