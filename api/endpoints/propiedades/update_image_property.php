<?php
header('Content-Type: application/json');

// Configurar CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

try {
    require_once __DIR__ . '/../../config/database.php';
    require_once __DIR__ . '/../../utils/Response.php';

    $database = new Database();
    $db = $database->getConnection();

    // Verificar que sea una petición POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Método no permitido'
        ]);
        exit;
    }

    // Obtener datos del POST
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($input['imagen_ids']) || !isset($input['propiedad_id'])) {
        throw new Exception('Faltan parámetros requeridos: imagen_ids, propiedad_id');
    }

    $imagen_ids = $input['imagen_ids'];
    $propiedad_id = (int)$input['propiedad_id'];

    if (!is_array($imagen_ids) || empty($imagen_ids)) {
        throw new Exception('imagen_ids debe ser un array no vacío');
    }

    // Actualizar el propiedad_id de las imágenes
    $placeholders = str_repeat('?,', count($imagen_ids) - 1) . '?';
    $sql = "UPDATE imagenes_propiedades SET propiedad_id = ? WHERE id IN ($placeholders)";
    
    $params = array_merge([$propiedad_id], $imagen_ids);
    $stmt = $db->prepare($sql);
    
    if ($stmt->execute($params)) {
        $affected_rows = $stmt->rowCount();
        echo json_encode([
            'success' => true,
            'message' => "Se actualizaron $affected_rows imágenes",
            'data' => [
                'propiedad_id' => $propiedad_id,
                'imagenes_actualizadas' => $affected_rows
            ]
        ]);
    } else {
        throw new Exception('Error al actualizar las imágenes');
    }

} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage(),
        'debug' => [
            'error' => $e->getMessage(),
            'file' => __FILE__,
            'line' => $e->getLine(),
            'trace' => $e->getTraceAsString(),
            'server_info' => [
                'php_version' => phpversion(),
                'upload_max_filesize' => ini_get('upload_max_filesize'),
                'post_max_size' => ini_get('post_max_size'),
                'memory_limit' => ini_get('memory_limit')
            ]
        ]
    ]);
}
?>
