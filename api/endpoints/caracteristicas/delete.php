<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/caracteristicas/CaracteristicasController.php';
require_once __DIR__ . '/../../utils/Auth.php';

header('Content-Type: application/json');

try {
    // Verificar que sea una petición DELETE
    if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Método no permitido'
        ]);
        exit;
    }

    // Obtener el ID de la URL
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'ID no proporcionado'
        ]);
        exit;
    }

    // Requiere admin
    require_admin();

    $id = (int)$_GET['id'];

    // Crear instancia del controlador
    $controller = new CaracteristicasController();

    // Eliminar característica usando el controlador
    $resultado = $controller->eliminar($id);

    // Devolver respuesta
    if ($resultado['success']) {
        http_response_code(200);
    } else {
        http_response_code(400);
    }
    
    echo json_encode($resultado);

} catch (Exception $e) {
    error_log("Error en caracteristicas/delete.php: " . $e->getMessage());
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
