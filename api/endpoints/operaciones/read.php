<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../controllers/OperacionesController.php';
require_once __DIR__ . '/../../config/cors.php';

// Función para manejar respuestas exitosas
function handleSuccess($data, $message = 'Operación exitosa') {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => $message,
        'data' => $data
    ]);
}

// Función para manejar errores
function handleError($message, $code = 400, $debug = null) {
    http_response_code($code);
    $response = [
        'success' => false,
        'message' => $message
    ];
    
    if ($debug && $_ENV['DEBUG'] === 'true') {
        $response['debug'] = $debug;
    }
    
    echo json_encode($response);
}

try {
    $controller = new OperacionesController();
    
    // Determinar qué operación realizar basado en los parámetros
    if (isset($_GET['id'])) {
        $id = (int)$_GET['id'];
        $resultado = $controller->obtenerPorId($id);
    } elseif (isset($_GET['nombre'])) {
        $nombre = $_GET['nombre'];
        $resultado = $controller->obtenerPorNombre($nombre);
    } elseif (isset($_GET['con_propiedades']) && $_GET['con_propiedades'] === 'true') {
        // Si se solicita solo operaciones con propiedades, usar el nuevo método
        $resultado = $controller->obtenerConPropiedades();
    } else {
        // Si no hay ID, obtener todas las operaciones
        $resultado = $controller->obtenerTodas();
    }
    
    // Devolver respuesta
    if ($resultado['success']) {
        handleSuccess($resultado['data'], 'Operaciones obtenidas exitosamente');
    } else {
        handleError($resultado['message'], 400, $resultado['debug'] ?? null);
    }
    
} catch (Exception $e) {
    error_log("Error en endpoint operaciones: " . $e->getMessage());
    handleError('Error interno del servidor', 500, [
        'error' => $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine()
    ]);
}
?>
