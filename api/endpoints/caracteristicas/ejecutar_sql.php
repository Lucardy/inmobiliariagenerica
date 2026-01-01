<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../config/database.php';

header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Script SQL para agregar características
    $sql = "
    INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
    ('Sup cubierta', 'numero', 'm²', 'Superficie cubierta de la propiedad', 17),
    ('Sup semicubierta', 'numero', 'm²', 'Superficie semicubierta de la propiedad', 18),
    ('Sup Terreno', 'numero', 'm²', 'Superficie total del terreno', 19),
    ('Cocina', 'booleano', '', 'Posee cocina', 20),
    ('Comedor', 'booleano', '', 'Posee comedor', 21),
    ('Cochera', 'booleano', '', 'Posee cochera o garage', 22),
    ('Plantas', 'numero', '', 'Cantidad de plantas o pisos', 23),
    ('Terraza', 'booleano', '', 'Posee terraza', 24),
    ('Parrilla', 'booleano', '', 'Posee parrilla', 25),
    ('Vista a la sierra', 'booleano', '', 'Posee vista a la sierra', 26),
    ('Vista al valle', 'booleano', '', 'Posee vista al valle', 27),
    ('Agua corriente', 'booleano', '', 'Posee agua corriente', 28),
    ('Electricidad', 'booleano', '', 'Posee electricidad', 29),
    ('Alumbrado publico', 'booleano', '', 'Posee alumbrado público', 30),
    ('Gas Natural', 'booleano', '', 'Posee gas natural', 31),
    ('Gas envasado', 'booleano', '', 'Posee gas envasado', 32),
    ('Seguridad', 'booleano', '', 'Posee seguridad', 33),
    ('Expensas', 'numero', 'USD', 'Monto de expensas', 34),
    ('Frente', 'numero', 'm', 'Frente del terreno', 35),
    ('Fondo', 'numero', 'm', 'Fondo del terreno', 36),
    ('Arboleda autóctona', 'booleano', '', 'Posee arboleda autóctona', 37),
    ('Desmalezado', 'booleano', '', 'Terreno desmalezado', 38),
    ('Alambrado', 'booleano', '', 'Terreno alambrado', 39)
    ";
    
    $stmt = $db->prepare($sql);
    $resultado = $stmt->execute();
    
    // Obtener estadísticas finales
    $countSql = "SELECT COUNT(*) as total FROM caracteristicas";
    $countStmt = $db->prepare($countSql);
    $countStmt->execute();
    $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];
    
    $tipoSql = "SELECT tipo, COUNT(*) as cantidad FROM caracteristicas GROUP BY tipo ORDER BY tipo";
    $tipoStmt = $db->prepare($tipoSql);
    $tipoStmt->execute();
    $porTipo = $tipoStmt->fetchAll(PDO::FETCH_ASSOC);
    
    $response = [
        'success' => true,
        'message' => 'Script SQL ejecutado exitosamente',
        'data' => [
            'resultado' => $resultado,
            'total_caracteristicas' => (int)$total,
            'estadisticas_por_tipo' => $porTipo
        ]
    ];
    
    echo json_encode($response, JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    error_log("Error en ejecutar_sql.php: " . $e->getMessage());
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
