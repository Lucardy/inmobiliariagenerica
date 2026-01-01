<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../config/database.php';

header('Content-Type: application/json');

try {
    // Verificar método HTTP
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Método no permitido'
        ]);
        exit;
    }

    $database = new Database();
    $db = $database->getConnection();

    // Obtener características activas ordenadas por nombre
    $sql = "SELECT * FROM caracteristicas WHERE activo = 1 ORDER BY nombre ASC";
    $stmt = $db->prepare($sql);
    $stmt->execute();
    $caracteristicas = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $caracteristicas,
        'message' => 'Características obtenidas exitosamente'
    ]);

} catch (Exception $e) {
    error_log("Error en read.php (características): " . $e->getMessage());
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