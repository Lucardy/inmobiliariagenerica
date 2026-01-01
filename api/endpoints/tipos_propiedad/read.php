<?php
// Inicialización para hosting
require_once __DIR__ . '/../../init_hosting.php';
require_once __DIR__ . '/../../controllers/TiposPropiedadController.php';

try {
    // Verificar que sea una petición GET
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        handleError('Método no permitido', 405);
    }

    // Crear instancia del controlador
    $controller = new TiposPropiedadController();
    
    // Si hay un ID en la URL, obtener un tipo específico
    if (isset($_GET['id'])) {
        $id = (int)$_GET['id'];
        $resultado = $controller->obtenerPorId($id);
    } elseif (isset($_GET['con_propiedades']) && $_GET['con_propiedades'] === 'true') {
        // Si se solicita solo tipos con propiedades, usar el nuevo método
        $resultado = $controller->obtenerConPropiedades();
    } elseif (isset($_GET['operacion']) && $_GET['operacion'] === 'venta') {
        // Si se solicita tipos con propiedades para venta
        $resultado = $controller->obtenerConPropiedadesVenta();
    } elseif (isset($_GET['operacion']) && $_GET['operacion'] === 'alquiler') {
        // Si se solicita tipos con propiedades para alquiler
        $resultado = $controller->obtenerConPropiedadesAlquiler();
    } elseif (isset($_GET['operaciones_con_propiedades']) && $_GET['operaciones_con_propiedades'] === 'true') {
        // Si se solicita operaciones con propiedades
        $resultado = $controller->obtenerOperacionesConPropiedades();
    } else {
        // Si no hay ID, obtener todos los tipos de propiedad
        $resultado = $controller->obtenerTodos();
    }
    
    // Devolver respuesta
    if ($resultado['success']) {
        handleSuccess($resultado['data'], 'Tipos de propiedad obtenidos exitosamente');
    } else {
        handleError($resultado['message'], 404);
    }

} catch (Exception $e) {
    error_log("Error en tipos_propiedad/read.php: " . $e->getMessage());
    handleError('Error interno del servidor', 500, [
        'error' => $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine()
    ]);
}
?>