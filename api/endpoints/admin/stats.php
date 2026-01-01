<?php
require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../controllers/AdminController.php';

header('Content-Type: application/json');

try {
    // NOTA: Por ahora no se aplica verificación de sesión aquí porque
    // la autenticación se maneja en el frontend (useAuth) y el backend
    // utiliza sesiones PHP que no se comparten correctamente con la app
    // de Vite en desarrollo.
    //
    // Si más adelante se habilita autenticación estricta por backend,
    // se puede reactivar require_admin() desde utils/Auth.php.

    // Crear instancia del controlador
    $controller = new AdminController();
    
    // Obtener estadísticas
    $resultado = $controller->obtenerEstadisticas();
    
    // Devolver respuesta
    echo json_encode($resultado);

} catch (Exception $e) {
    error_log("Error en stats.php: " . $e->getMessage());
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

