<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../controllers/UbicacionController.php';

try {
    $db = new Database();
    $conn = $db->getConnection();
    $controller = new UbicacionController($conn);
    
    $method = $_SERVER['REQUEST_METHOD'];
    
    switch ($method) {
        case 'DELETE':
            // Obtener ID de la URL
            $id = $_GET['id'] ?? null;
            
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'ID de ubicación requerido']);
                exit;
            }
            
            // Eliminar ubicación
            $controller->eliminar($id);
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Método no permitido']);
            break;
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error interno del servidor: ' . $e->getMessage()]);
}
