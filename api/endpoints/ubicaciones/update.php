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
        case 'PUT':
            // Obtener ID de la URL
            $id = $_GET['id'] ?? null;
            
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'ID de ubicación requerido']);
                exit;
            }
            
            // Obtener datos del body
            $input = json_decode(file_get_contents('php://input'), true);
            
            if (!$input) {
                http_response_code(400);
                echo json_encode(['error' => 'Datos JSON inválidos']);
                exit;
            }
            
            // Validar datos requeridos
            if (empty($input['nombre']) || empty($input['tipo'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Nombre y tipo son requeridos']);
                exit;
            }
            
            // Preparar datos
            $datos = [
                'nombre' => trim($input['nombre']),
                'tipo' => $input['tipo'],
                'parent_id' => $input['parent_id'] ?? null,
                'codigo_postal' => $input['codigo_postal'] ?? null,
                'latitud' => $input['latitud'] ?? null,
                'longitud' => $input['longitud'] ?? null,
                'descripcion' => $input['descripcion'] ?? null,
                'orden' => $input['orden'] ?? 0,
                'activa' => $input['activa'] ?? true
            ];
            
            // Actualizar ubicación
            $controller->actualizar($id, $datos);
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
