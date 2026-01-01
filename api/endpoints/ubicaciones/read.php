<?php
// Inicialización para hosting
require_once __DIR__ . '/../../init_hosting.php';
require_once __DIR__ . '/../../controllers/UbicacionController.php';

try {
    // Verificar que sea una petición GET
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        handleError('Método no permitido', 405);
    }

    $conn = testDatabaseConnection();
    $controller = new UbicacionController($conn);
    
    // Obtener parámetros de la URL
    $tipo = $_GET['tipo'] ?? null;
    $parent_id = $_GET['parent_id'] ?? null;
    $id = $_GET['id'] ?? null;
    $termino = $_GET['buscar'] ?? null;
    $arbol = isset($_GET['arbol']) && $_GET['arbol'] === 'true';
    $filtros = isset($_GET['filtros']) && $_GET['filtros'] === 'true';
    
    if ($id) {
        // Obtener ubicación específica por ID
        $controller->getById($id);
    } elseif ($tipo) {
        // Obtener ubicaciones por tipo
        $controller->getByTipo($tipo);
    } elseif ($parent_id) {
        // Obtener ubicaciones hijas
        $controller->getHijas($parent_id);
    } elseif ($termino) {
        // Buscar ubicaciones
        $tipoBusqueda = $_GET['tipo_busqueda'] ?? null;
        $controller->buscar($termino, $tipoBusqueda);
    } elseif ($arbol) {
        // Obtener árbol completo de ubicaciones
        $controller->getArbol();
    } elseif ($filtros) {
        // Obtener ubicaciones para filtros
        $controller->getParaFiltrosPlano();
    } else {
        // Obtener todas las ubicaciones
        $controller->getAll();
    }
    
} catch (Exception $e) {
    error_log("Error en ubicaciones/read.php: " . $e->getMessage());
    handleError('Error interno del servidor', 500, $e->getMessage());
}
