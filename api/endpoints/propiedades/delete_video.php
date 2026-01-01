<?php
// Inicialización para hosting
require_once __DIR__ . '/../../init_hosting.php';

try {
    // Verificar que sea una petición POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        handleError('Método no permitido', 405);
    }

    $conn = testDatabaseConnection();

    // Obtener video_id - puede venir en POST o en JSON
    $video_id = null;
    if (isset($_POST['video_id'])) {
        $video_id = (int)$_POST['video_id'];
    } else {
        // Intentar leer desde JSON
        $input = json_decode(file_get_contents('php://input'), true);
        if (isset($input['video_id'])) {
            $video_id = (int)$input['video_id'];
        }
    }

    if (!$video_id) {
        throw new Exception('video_id es requerido');
    }

    // Verificar que la tabla existe
    $checkTable = $conn->query("SHOW TABLES LIKE 'videos_propiedades'");
    if ($checkTable->rowCount() === 0) {
        throw new Exception('La tabla videos_propiedades no existe. Por favor ejecuta el script SQL para crearla.');
    }

    // Obtener información del video antes de eliminarlo
    $sql = "SELECT ruta, es_url_externa FROM videos_propiedades WHERE id = :video_id";
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':video_id', $video_id, PDO::PARAM_INT);
    
    if (!$stmt->execute()) {
        $errorInfo = $stmt->errorInfo();
        throw new Exception('Error al consultar el video: ' . ($errorInfo[2] ?? 'Error desconocido'));
    }
    
    $video = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$video) {
        throw new Exception('Video no encontrado con ID: ' . $video_id);
    }

    // Eliminar el archivo físico si no es URL externa
    if (isset($video['es_url_externa']) && !$video['es_url_externa'] && !empty($video['ruta'])) {
        // Construir la ruta completa del archivo
        $filePath = __DIR__ . '/../../' . $video['ruta'];
        
        // Normalizar la ruta (eliminar barras dobles, etc.)
        $filePath = realpath($filePath) ?: $filePath;
        
        if (file_exists($filePath) && is_file($filePath)) {
            if (!unlink($filePath)) {
                error_log("No se pudo eliminar el archivo: $filePath");
            }
        }
    }

    // Eliminar de la base de datos
    $sql = "DELETE FROM videos_propiedades WHERE id = :video_id";
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':video_id', $video_id, PDO::PARAM_INT);

    if ($stmt->execute()) {
        handleSuccess(['deleted' => true], 'Video eliminado exitosamente');
    } else {
        $errorInfo = $stmt->errorInfo();
        throw new Exception('Error al eliminar el video de la base de datos: ' . ($errorInfo[2] ?? 'Error desconocido'));
    }

} catch (Exception $e) {
    error_log("Error en delete_video.php: " . $e->getMessage());
    handleError('Error al eliminar video: ' . $e->getMessage(), 500);
}
?>

