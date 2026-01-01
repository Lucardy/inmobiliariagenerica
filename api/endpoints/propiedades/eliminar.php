<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/Response.php';
require_once __DIR__ . '/../../utils/Auth.php';

// Verificar que sea una petición POST
if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::methodNotAllowed('Método no permitido');
}

// Obtener el ID de la URL
if(!isset($_GET['id'])) {
    Response::error('ID no proporcionado');
}

try {
    // Requiere admin (comentado temporalmente para desarrollo)
    // require_admin();

    $database = new Database();
    $db = $database->getConnection();
    
    $propiedad_id = (int)$_GET['id'];
    
    // Verificar que la propiedad existe (sin importar si está activa o no)
    $sql_check = "SELECT id, titulo FROM propiedades WHERE id = ?";
    $stmt_check = $db->prepare($sql_check);
    $stmt_check->execute([$propiedad_id]);
    $propiedad = $stmt_check->fetch(PDO::FETCH_ASSOC);
    
    if (!$propiedad) {
        Response::error('Propiedad no encontrada con ID: ' . $propiedad_id);
    }
    
    // Iniciar transacción
    $db->beginTransaction();
    
    try {
        // 1. Obtener las imágenes de la propiedad para eliminarlas físicamente (todas las imágenes)
        $sql_imagenes = "SELECT ruta FROM imagenes_propiedades WHERE propiedad_id = ?";
        $stmt_imagenes = $db->prepare($sql_imagenes);
        $stmt_imagenes->execute([$propiedad_id]);
        $imagenes = $stmt_imagenes->fetchAll(PDO::FETCH_ASSOC);
        
        // 2. Eliminar archivos físicos
        foreach ($imagenes as $imagen) {
            $ruta_completa = __DIR__ . '/../../../' . $imagen['ruta'];
            if (file_exists($ruta_completa)) {
                unlink($ruta_completa);
            }
        }
        
        // 3. Eliminar completamente la propiedad (hard delete)
        $sql_delete = "DELETE FROM propiedades WHERE id = ?";
        $stmt_delete = $db->prepare($sql_delete);
        $stmt_delete->execute([$propiedad_id]);
        
        // 4. Eliminar completamente las imágenes de la propiedad
        $sql_delete_imagenes = "DELETE FROM imagenes_propiedades WHERE propiedad_id = ?";
        $stmt_delete_imagenes = $db->prepare($sql_delete_imagenes);
        $stmt_delete_imagenes->execute([$propiedad_id]);
        
        // Confirmar transacción
        $db->commit();
        
        Response::success([
            'id' => $propiedad_id,
            'titulo' => $propiedad['titulo']
        ], 'Propiedad eliminada correctamente');
        
    } catch (Exception $e) {
        // Revertir transacción en caso de error
        $db->rollBack();
        throw $e;
    }
    
} catch (Exception $e) {
    Response::serverError('Error al eliminar la propiedad: ' . $e->getMessage());
}
?>
