<?php
// Inicialización para hosting
require_once __DIR__ . '/../../init_hosting.php';

try {
    // Verificar que sea una petición POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        handleError('Método no permitido', 405);
    }

    $conn = testDatabaseConnection();

    // Obtener datos
    if (!isset($_POST['video_ids']) || !isset($_POST['propiedad_id'])) {
        throw new Exception('video_ids y propiedad_id son requeridos');
    }

    $propiedad_id = (int)$_POST['propiedad_id'];
    $video_ids = json_decode($_POST['video_ids'], true);

    if (!is_array($video_ids)) {
        throw new Exception('video_ids debe ser un array válido');
    }

    // Actualizar propiedad_id de los videos
    $sql = "UPDATE videos_propiedades SET propiedad_id = :propiedad_id WHERE id = :video_id";
    $stmt = $conn->prepare($sql);

    foreach ($video_ids as $video_id) {
        $video_id = (int)$video_id;
        $stmt->bindParam(':propiedad_id', $propiedad_id);
        $stmt->bindParam(':video_id', $video_id);
        $stmt->execute();
    }

    handleSuccess(['updated' => true], 'Videos asociados a la propiedad exitosamente');

} catch (Exception $e) {
    error_log("Error en update_video_property.php: " . $e->getMessage());
    handleError('Error al asociar videos: ' . $e->getMessage(), 500);
}
?>

