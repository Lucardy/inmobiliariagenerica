<?php
/**
 * Archivo de inicialización para hosting
 * Este archivo se debe incluir al inicio de cada endpoint
 */

// Configurar manejo de errores desde el inicio
error_reporting(E_ALL);
ini_set('display_errors', 0); // No mostrar errores al usuario
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/logs/error.log');

// Configurar PHP para hosting
ini_set('upload_max_filesize', '10M');
ini_set('post_max_size', '10M');
ini_set('max_execution_time', 300);
ini_set('memory_limit', '256M');
ini_set('default_charset', 'UTF-8');

// Headers básicos
if (!headers_sent()) {
    header('Content-Type: application/json; charset=UTF-8');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('X-XSS-Protection: 1; mode=block');
}

// Función para manejar errores de forma consistente
function handleError($message, $code = 500, $details = null) {
    $response = [
        'success' => false,
        'message' => $message,
        'code' => $code
    ];
    
    if ($details && ini_get('display_errors')) {
        $response['debug'] = $details;
    }
    
    http_response_code($code);
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit();
}

// Función para manejar respuestas exitosas
function handleSuccess($data, $message = 'Operación exitosa', $code = 200) {
    $response = [
        'success' => true,
        'message' => $message,
        'data' => $data
    ];
    
    http_response_code($code);
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit();
}

// Función para verificar conexión a base de datos
function testDatabaseConnection() {
    try {
        $config = require __DIR__ . '/config/config.php';
        $db_config = $config['database'];
        
        $dsn = "mysql:host=" . $db_config['host'] . ";port=" . $db_config['port'] . ";dbname=" . $db_config['db_name'] . ";charset=" . $db_config['charset'];
        $conn = new PDO($dsn, $db_config['username'], $db_config['password']);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        return $conn;
    } catch (PDOException $e) {
        handleError('Error de conexión a la base de datos', 500, $e->getMessage());
    }
}

// Función para manejar CORS de forma simple
function handleCORS() {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    
    // Orígenes permitidos
    $allowed_origins = [
        'https://inmobiliariacip.com',
        'https://www.inmobiliariacip.com',
        'http://localhost:5173',
        'http://localhost:3000',
        'http://localhost:4173'
    ];
    
    if (in_array($origin, $allowed_origins)) {
        header("Access-Control-Allow-Origin: " . $origin);
    } else {
        header("Access-Control-Allow-Origin: https://inmobiliariacip.com");
    }
    
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
    header("Access-Control-Allow-Credentials: true");
    
    // Manejar preflight requests
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

// Aplicar CORS
handleCORS();

?>
