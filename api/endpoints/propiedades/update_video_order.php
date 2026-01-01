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
    if (!isset($_POST['propiedad_id']) || !isset($_POST['videos_orden'])) {
        throw new Exception('propiedad_id y videos_orden son requeridos');
    }

    $propiedad_id = (int)$_POST['propiedad_id'];
    $videos_orden = json_decode($_POST['videos_orden'], true);

    if (!is_array($videos_orden)) {
        throw new Exception('videos_orden debe ser un array válido');
    }

    // Actualizar el orden de cada video
    $sql = "UPDATE videos_propiedades SET orden = :orden WHERE id = :video_id AND propiedad_id = :propiedad_id";
    $stmt = $conn->prepare($sql);

    foreach ($videos_orden as $video) {
        if (!isset($video['id']) || !isset($video['orden'])) {
            continue;
        }

        $video_id = (int)$video['id'];
        $orden = (int)$video['orden'];

        $stmt->bindParam(':orden', $orden);
        $stmt->bindParam(':video_id', $video_id);
        $stmt->bindParam(':propiedad_id', $propiedad_id);
        $stmt->execute();
    }

    handleSuccess(['updated' => true], 'Orden de videos actualizado exitosamente');

} catch (Exception $e) {
    error_log("Error en update_video_order.php: " . $e->getMessage());
    handleError('Error al actualizar orden de videos: ' . $e->getMessage(), 500);
}
?>

