<?php
require_once __DIR__ . '/base/BaseController.php';

class AdminController extends BaseController {

    /**
     * Obtener estadísticas del dashboard
     */
    public function obtenerEstadisticas() {
        try {
            $stats = [];

            // Estadísticas de propiedades
            $sqlPropiedades = "SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN activa = 1 THEN 1 ELSE 0 END) as activas,
                SUM(CASE WHEN activa = 0 THEN 1 ELSE 0 END) as inactivas,
                SUM(CASE WHEN destacada = 1 THEN 1 ELSE 0 END) as destacadas
            FROM propiedades";
            $stmtPropiedades = $this->db->prepare($sqlPropiedades);
            $stmtPropiedades->execute();
            $propiedadesStats = $stmtPropiedades->fetch(PDO::FETCH_ASSOC);
            
            $stats['propiedades'] = [
                'total' => (int)($propiedadesStats['total'] ?? 0),
                'activas' => (int)($propiedadesStats['activas'] ?? 0),
                'inactivas' => (int)($propiedadesStats['inactivas'] ?? 0),
                'destacadas' => (int)($propiedadesStats['destacadas'] ?? 0)
            ];

            // Propiedades por tipo
            $sqlPorTipo = "SELECT 
                tp.nombre as tipo,
                COUNT(p.id) as cantidad
            FROM propiedades p
            LEFT JOIN tipos_propiedad tp ON p.tipo_propiedad_id = tp.id
            GROUP BY tp.id, tp.nombre
            ORDER BY cantidad DESC";
            $stmtPorTipo = $this->db->prepare($sqlPorTipo);
            $stmtPorTipo->execute();
            $porTipo = $stmtPorTipo->fetchAll(PDO::FETCH_ASSOC);
            $stats['propiedades_por_tipo'] = $porTipo;

            // Propiedades por operación
            $sqlPorOperacion = "SELECT 
                o.nombre as operacion,
                COUNT(p.id) as cantidad
            FROM propiedades p
            LEFT JOIN operaciones o ON p.operacion_id = o.id
            GROUP BY o.id, o.nombre
            ORDER BY cantidad DESC";
            $stmtPorOperacion = $this->db->prepare($sqlPorOperacion);
            $stmtPorOperacion->execute();
            $porOperacion = $stmtPorOperacion->fetchAll(PDO::FETCH_ASSOC);
            $stats['propiedades_por_operacion'] = $porOperacion;

            // Estadísticas de ubicaciones
            $sqlUbicaciones = "SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN tipo = 'provincia' THEN 1 ELSE 0 END) as provincias,
                SUM(CASE WHEN tipo = 'ciudad' THEN 1 ELSE 0 END) as ciudades,
                SUM(CASE WHEN tipo = 'barrio' THEN 1 ELSE 0 END) as barrios,
                SUM(CASE WHEN activa = 1 THEN 1 ELSE 0 END) as activas
            FROM ubicaciones";
            $stmtUbicaciones = $this->db->prepare($sqlUbicaciones);
            $stmtUbicaciones->execute();
            $ubicacionesStats = $stmtUbicaciones->fetch(PDO::FETCH_ASSOC);
            
            $stats['ubicaciones'] = [
                'total' => (int)($ubicacionesStats['total'] ?? 0),
                'provincias' => (int)($ubicacionesStats['provincias'] ?? 0),
                'ciudades' => (int)($ubicacionesStats['ciudades'] ?? 0),
                'barrios' => (int)($ubicacionesStats['barrios'] ?? 0),
                'activas' => (int)($ubicacionesStats['activas'] ?? 0)
            ];

            // Propiedades recientes (últimas 5)
            $sqlRecientes = "SELECT 
                p.id,
                p.titulo,
                p.precio,
                p.moneda,
                p.activa,
                p.destacada,
                p.created_at
            FROM propiedades p
            ORDER BY p.created_at DESC
            LIMIT 5";
            $stmtRecientes = $this->db->prepare($sqlRecientes);
            $stmtRecientes->execute();
            $recientes = $stmtRecientes->fetchAll(PDO::FETCH_ASSOC);
            $stats['propiedades_recientes'] = $recientes;

            return [
                'success' => true,
                'data' => $stats
            ];
        } catch (Exception $e) {
            return $this->handleError($e, 'AdminController::obtenerEstadisticas');
        }
    }
}

