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
    
    if (!isset($input['imagen_id'])) {
        throw new Exception('Falta parámetro requerido: imagen_id');
    }

    $imagen_id = (int)$input['imagen_id'];

    // Verificar que la imagen existe
    $sql = "SELECT id, ruta, nombre_archivo FROM imagenes_propiedades WHERE id = ? AND activa = 1";
    $stmt = $db->prepare($sql);
    $stmt->execute([$imagen_id]);
    $imagen = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$imagen) {
        throw new Exception('Imagen no encontrada o ya eliminada');
    }

    // Marcar la imagen como inactiva (soft delete)
    $sql = "UPDATE imagenes_propiedades SET activa = 0 WHERE id = ?";
    $stmt = $db->prepare($sql);
    
    if ($stmt->execute([$imagen_id])) {
        // Intentar eliminar el archivo físico si existe
        $ruta_archivo = null;
        if ($imagen['ruta'] && !str_starts_with($imagen['ruta'], 'http')) {
            // Si es una ruta local, construir la ruta completa
            if (str_starts_with($imagen['ruta'], 'uploads/')) {
                $ruta_archivo = __DIR__ . '/../../' . $imagen['ruta'];
            } else {
                $ruta_archivo = __DIR__ . '/../../uploads/propiedades/' . $imagen['ruta'];
            }
            
            // Eliminar el archivo si existe
            if (file_exists($ruta_archivo)) {
                unlink($ruta_archivo);
            }
        }

        echo json_encode([
            'success' => true,
            'message' => 'Imagen eliminada exitosamente',
            'data' => [
                'imagen_id' => $imagen_id,
                'archivo_eliminado' => $ruta_archivo ? file_exists($ruta_archivo) === false : 'N/A'
            ]
        ]);
    } else {
        throw new Exception('Error al eliminar la imagen');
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
            'trace' => $e->getTraceAsString()
        ]
    ]);
}
?>
