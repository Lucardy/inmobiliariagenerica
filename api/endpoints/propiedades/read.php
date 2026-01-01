<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/propiedades/PropiedadesController.php';

header('Content-Type: application/json');

try {
    // Debug: mostrar los parámetros recibidos
    error_log("Parámetros recibidos: " . print_r($_GET, true));
    
    // Crear instancia del controlador
    $controller = new PropiedadesController();
    
    // Preparar filtros desde $_GET
    $filtros = [
        'page' => isset($_GET['page']) ? (int)$_GET['page'] : 1,
        'limit' => isset($_GET['limit']) ? (int)$_GET['limit'] : 10,
        'tipo' => isset($_GET['tipo']) ? $_GET['tipo'] : null,
        'operacion' => isset($_GET['operacion']) ? $_GET['operacion'] : null,
        'precio_min' => isset($_GET['precio_min']) ? (float)$_GET['precio_min'] : null,
        'precio_max' => isset($_GET['precio_max']) ? (float)$_GET['precio_max'] : null,
        'destacadas' => isset($_GET['destacadas']) ? ($_GET['destacadas'] === 'true' || $_GET['destacadas'] === '1') : null,
        'ubicacion' => isset($_GET['ubicacion']) ? $_GET['ubicacion'] : null,
        'ubicacion_id' => isset($_GET['ubicacion_id']) ? (int)$_GET['ubicacion_id'] : null,
        'habitaciones' => isset($_GET['habitaciones']) ? (int)$_GET['habitaciones'] : null,
        'banos' => isset($_GET['banos']) ? (int)$_GET['banos'] : null,
        'metros_min' => isset($_GET['metros_min']) ? (float)$_GET['metros_min'] : null,
        'metros_max' => isset($_GET['metros_max']) ? (float)$_GET['metros_max'] : null,
        'admin' => isset($_GET['admin']) ? ($_GET['admin'] === 'true' || $_GET['admin'] === '1') : null
    ];
    
    // Obtener propiedades usando el controlador
    $resultado = $controller->obtenerTodas($filtros);
    
    // Devolver respuesta
    echo json_encode($resultado);

} catch (Exception $e) {
    error_log("Error en read.php: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error interno del servidor',
        'debug' => [
            'error' => $e->getMessage(),
            'file' => $e->getFile(),
            'line' => $e->getLine()
        ]
    ]);
}
?>