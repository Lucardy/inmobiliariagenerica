<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/Response.php';

header('Content-Type: application/json');

try {
    $database = new Database();
    $db = $database->getConnection();
    
    echo "=== AGREGANDO CARACTERÍSTICAS FALTANTES ===\n\n";
    
    // Array de características a agregar
    $nuevasCaracteristicas = [
        // Superficies Detalladas
        ['nombre' => 'Sup cubierta', 'tipo' => 'numero', 'unidad' => 'm²', 'descripcion' => 'Superficie cubierta de la propiedad', 'orden' => 17],
        ['nombre' => 'Sup semicubierta', 'tipo' => 'numero', 'unidad' => 'm²', 'descripcion' => 'Superficie semicubierta de la propiedad', 'orden' => 18],
        ['nombre' => 'Sup Terreno', 'tipo' => 'numero', 'unidad' => 'm²', 'descripcion' => 'Superficie total del terreno', 'orden' => 19],
        
        // Ambientes Específicos
        ['nombre' => 'Cocina', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee cocina', 'orden' => 20],
        ['nombre' => 'Comedor', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee comedor', 'orden' => 21],
        
        // Estacionamiento
        ['nombre' => 'Cochera', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee cochera o garage', 'orden' => 22],
        
        // Construcción
        ['nombre' => 'Plantas', 'tipo' => 'numero', 'unidad' => '', 'descripcion' => 'Cantidad de plantas o pisos', 'orden' => 23],
        
        // Exteriores
        ['nombre' => 'Terraza', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee terraza', 'orden' => 24],
        ['nombre' => 'Parrilla', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee parrilla', 'orden' => 25],
        
        // Vistas
        ['nombre' => 'Vista a la sierra', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee vista a la sierra', 'orden' => 26],
        ['nombre' => 'Vista al valle', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee vista al valle', 'orden' => 27],
        
        // Servicios Básicos
        ['nombre' => 'Agua corriente', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee agua corriente', 'orden' => 28],
        ['nombre' => 'Electricidad', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee electricidad', 'orden' => 29],
        ['nombre' => 'Alumbrado publico', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee alumbrado público', 'orden' => 30],
        ['nombre' => 'Gas Natural', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee gas natural', 'orden' => 31],
        ['nombre' => 'Gas envasado', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee gas envasado', 'orden' => 32],
        
        // Seguridad
        ['nombre' => 'Seguridad', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee seguridad', 'orden' => 33],
        
        // Gastos
        ['nombre' => 'Expensas', 'tipo' => 'numero', 'unidad' => 'USD', 'descripcion' => 'Monto de expensas', 'orden' => 34],
        
        // Medidas del Terreno
        ['nombre' => 'Frente', 'tipo' => 'numero', 'unidad' => 'm', 'descripcion' => 'Frente del terreno', 'orden' => 35],
        ['nombre' => 'Fondo', 'tipo' => 'numero', 'unidad' => 'm', 'descripcion' => 'Fondo del terreno', 'orden' => 36],
        
        // Características del Terreno
        ['nombre' => 'Arboleda autóctona', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee arboleda autóctona', 'orden' => 37],
        ['nombre' => 'Desmalezado', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Terreno desmalezado', 'orden' => 38],
        ['nombre' => 'Alambrado', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Terreno alambrado', 'orden' => 39]
    ];
    
    $agregadas = 0;
    $existentes = 0;
    $errores = [];
    
    // Preparar la consulta
    $sql = "INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES (?, ?, ?, ?, ?)";
    $stmt = $db->prepare($sql);
    
    foreach ($nuevasCaracteristicas as $caracteristica) {
        try {
            $stmt->execute([
                $caracteristica['nombre'],
                $caracteristica['tipo'],
                $caracteristica['unidad'],
                $caracteristica['descripcion'],
                $caracteristica['orden']
            ]);
            
            if ($stmt->rowCount() > 0) {
                $agregadas++;
            } else {
                $existentes++;
            }
        } catch (Exception $e) {
            $errores[] = [
                'caracteristica' => $caracteristica['nombre'],
                'error' => $e->getMessage()
            ];
        }
    }
    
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
        'message' => 'Características agregadas exitosamente',
        'data' => [
            'resumen' => [
                'caracteristicas_agregadas' => $agregadas,
                'caracteristicas_existentes' => $existentes,
                'errores' => count($errores),
                'total_final' => (int)$total
            ],
            'errores' => $errores,
            'estadisticas_finales' => [
                'total_caracteristicas' => (int)$total,
                'por_tipo' => $porTipo
            ]
        ]
    ];
    
    echo json_encode($response, JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    error_log("Error en caracteristicas/agregar.php: " . $e->getMessage());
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
