<?php
header('Content-Type: application/json');

try {
    require_once __DIR__ . '/config/database.php';
    
    // Verificar características
    $sql = "SELECT COUNT(*) as total FROM caracteristicas WHERE activo = 1";
    $stmt = $db->prepare($sql);
    $stmt->execute();
    $total = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Verificar duplicados eliminados
    $duplicados = [1, 2, 3, 4, 5, 35];
    $eliminados = 0;
    
    foreach ($duplicados as $id) {
        $sql = "SELECT id FROM caracteristicas WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([$id]);
        if (!$stmt->fetch()) {
            $eliminados++;
        }
    }
    
    echo json_encode([
        'success' => true,
        'data' => [
            'total_caracteristicas' => $total['total'],
            'duplicados_eliminados' => $eliminados,
            'duplicados_totales' => count($duplicados)
        ]
    ], JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_PRETTY_PRINT);
}

