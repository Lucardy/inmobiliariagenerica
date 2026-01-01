<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/propiedades/PropiedadesController.php';

header('Content-Type: application/json');

try {
    // Verificar que se proporcione un ID
    if (!isset($_GET['id']) || empty($_GET['id'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Se requiere el ID de la propiedad'
        ]);
        exit;
    }
    
    $id = (int)$_GET['id'];
    
    // Crear instancia del controlador
    $controller = new PropiedadesController();
    
    // Obtener propiedad por ID
    $resultado = $controller->obtenerPorId($id);
    
    // Devolver respuesta
    echo json_encode($resultado);

} catch (Exception $e) {
    error_log("Error en read_one.php: " . $e->getMessage());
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