<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/caracteristicas/CaracteristicasController.php';
require_once __DIR__ . '/../../utils/Auth.php';

header('Content-Type: application/json');

try {
    // Verificar que sea una petición PUT
    if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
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

    // Obtener los datos enviados
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!$data) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Datos JSON inválidos'
        ]);
        exit;
    }

    $id = (int)$_GET['id'];

    // Crear instancia del controlador
    $controller = new CaracteristicasController();

    // Actualizar característica usando el controlador
    $resultado = $controller->actualizar($id, $data);

    // Devolver respuesta
    if ($resultado['success']) {
        http_response_code(200);
    } else {
        http_response_code(400);
    }
    
    echo json_encode($resultado);

} catch (Exception $e) {
    error_log("Error en caracteristicas/update.php: " . $e->getMessage());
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
