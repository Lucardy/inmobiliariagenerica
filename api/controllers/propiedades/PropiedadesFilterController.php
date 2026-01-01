<?php
require_once __DIR__ . '/../base/BaseController.php';
require_once __DIR__ . '/PropiedadesCharacteristicController.php';

class PropiedadesFilterController extends BaseController {

    /**
     * Obtener todas las propiedades con filtros y paginación
     */
    public function obtenerTodas($filtros = []) {
        try {
            // Parámetros de paginación
            $page = isset($filtros['page']) ? (int)$filtros['page'] : 1;
            $limit = isset($filtros['limit']) ? (int)$filtros['limit'] : 10;
            $offset = ($page - 1) * $limit;

            // Construir la consulta base
            $sql = "SELECT p.*, tp.nombre as tipo_propiedad_nombre, tp.icono as tipo_propiedad_icono,
                           u.nombre as usuario_nombre, u.apellido as usuario_apellido,
                           o.nombre as operacion_nombre, o.descripcion as operacion_descripcion
                    FROM propiedades p
                    LEFT JOIN tipos_propiedad tp ON p.tipo_propiedad_id = tp.id
                    LEFT JOIN usuarios u ON p.usuario_id = u.id
                    LEFT JOIN operaciones o ON p.operacion_id = o.id
                    WHERE 1=1";

            $params = [];

            // Aplicar filtros
            $sql = $this->aplicarFiltros($sql, $filtros, $params);

            // Ordenar por destacadas primero, luego por fecha de creación
            $sql .= " ORDER BY p.destacada DESC, p.created_at DESC";

            // Agregar paginación
            $sql .= " LIMIT " . (int)$limit . " OFFSET " . (int)$offset;

            $stmt = $this->db->prepare($sql);
            $stmt->execute($params);
            $propiedades = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // Obtener total de registros para paginación
            $total = $this->obtenerTotalPropiedades($filtros);

            // Obtener imágenes, videos y características para cada propiedad
            $charController = new PropiedadesCharacteristicController($this->db);
            foreach ($propiedades as &$propiedad) {
                $propiedad['imagenes'] = $this->obtenerImagenesPropiedad($propiedad['id']);
                $propiedad['videos'] = $this->obtenerVideosPropiedad($propiedad['id']);
                $propiedad['caracteristicas'] = $charController->obtenerCaracteristicasPropiedad($propiedad['id']);
            }

            return [
                'success' => true,
                'data' => $propiedades,
                'pagination' => [
                    'page' => $page,
                    'limit' => $limit,
                    'total' => (int)$total,
                    'pages' => ceil($total / $limit)
                ]
            ];

        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesFilterController::obtenerTodas');
        }
    }

    /**
     * Obtener una propiedad por ID
     */
    public function obtenerPorId($id) {
        try {
            $sql = "SELECT p.*, tp.nombre as tipo_propiedad_nombre, tp.icono as tipo_propiedad_icono,
                           u.nombre as usuario_nombre, u.apellido as usuario_apellido,
                           o.nombre as operacion_nombre, o.descripcion as operacion_descripcion
                    FROM propiedades p
                    LEFT JOIN tipos_propiedad tp ON p.tipo_propiedad_id = tp.id
                    LEFT JOIN usuarios u ON p.usuario_id = u.id
                    LEFT JOIN operaciones o ON p.operacion_id = o.id
                    WHERE p.id = ?";

            $stmt = $this->db->prepare($sql);
            $stmt->execute([$id]);
            $propiedad = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$propiedad) {
                return $this->errorResponse('Propiedad no encontrada');
            }

            // Obtener imágenes, videos y características
            $charController = new PropiedadesCharacteristicController($this->db);
            $propiedad['imagenes'] = $this->obtenerImagenesPropiedad($id);
            $propiedad['videos'] = $this->obtenerVideosPropiedad($id);
            $propiedad['caracteristicas'] = $charController->obtenerCaracteristicasPropiedad($id);

            return $this->successResponse($propiedad);

        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesFilterController::obtenerPorId');
        }
    }

    /**
     * Aplicar filtros a la consulta SQL
     */
    private function aplicarFiltros($sql, $filtros, &$params) {
        // Filtros básicos
        if (isset($filtros['tipo']) && $filtros['tipo']) {
            $sql .= " AND p.tipo_propiedad_id = ?";
            $params[] = $filtros['tipo'];
        }

        if (isset($filtros['operacion']) && $filtros['operacion']) {
            $sql .= " AND p.operacion_id = ?";
            $params[] = $filtros['operacion'];
        }

        if (isset($filtros['precio_min']) && $filtros['precio_min'] !== null) {
            $sql .= " AND p.precio >= ?";
            $params[] = $filtros['precio_min'];
        }

        if (isset($filtros['precio_max']) && $filtros['precio_max'] !== null) {
            $sql .= " AND p.precio <= ?";
            $params[] = $filtros['precio_max'];
        }

        if (isset($filtros['destacadas']) && $filtros['destacadas'] !== null) {
            $sql .= " AND p.destacada = ?";
            $params[] = $filtros['destacadas'] ? 1 : 0;
        }

        // Filtros adicionales
        if (isset($filtros['ubicacion']) && $filtros['ubicacion']) {
            $sql .= " AND (p.barrio LIKE ? OR p.ciudad LIKE ? OR p.provincia LIKE ?)";
            $params[] = "%{$filtros['ubicacion']}%";
            $params[] = "%{$filtros['ubicacion']}%";
            $params[] = "%{$filtros['ubicacion']}%";
        }

        if (isset($filtros['ubicacion_id']) && $filtros['ubicacion_id']) {
            $sql .= " AND (p.ubicacion_id = ? OR p.ubicacion_barrio_id = ?)";
            $params[] = $filtros['ubicacion_id'];
            $params[] = $filtros['ubicacion_id'];
        }

        if (isset($filtros['habitaciones']) && $filtros['habitaciones'] !== null) {
            $sql .= " AND p.habitaciones = ?";
            $params[] = $filtros['habitaciones'];
        }

        if (isset($filtros['banos']) && $filtros['banos'] !== null) {
            $sql .= " AND p.banos = ?";
            $params[] = $filtros['banos'];
        }

        if (isset($filtros['metros_min']) && $filtros['metros_min'] !== null) {
            $sql .= " AND p.metros_cuadrados >= ?";
            $params[] = $filtros['metros_min'];
        }

        if (isset($filtros['metros_max']) && $filtros['metros_max'] !== null) {
            $sql .= " AND p.metros_cuadrados <= ?";
            $params[] = $filtros['metros_max'];
        }

        // Filtro de activa - solo aplicar si no es una consulta de admin
        if (!isset($filtros['admin']) || !$filtros['admin']) {
            $sql .= " AND p.activa = 1";
        }

        return $sql;
    }

    /**
     * Obtener total de propiedades con filtros
     */
    private function obtenerTotalPropiedades($filtros) {
        $sql = "SELECT COUNT(*) as total FROM propiedades p WHERE 1=1";
        $params = [];

        $sql = $this->aplicarFiltros($sql, $filtros, $params);

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        return $result['total'];
    }

    /**
     * Obtener imágenes de una propiedad
     */
    private function obtenerImagenesPropiedad($propiedadId) {
        $sql = "SELECT * FROM imagenes_propiedades WHERE propiedad_id = ? AND activa = 1 ORDER BY orden ASC, id ASC";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$propiedadId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Obtener videos de una propiedad
     */
    private function obtenerVideosPropiedad($propiedadId) {
        $sql = "SELECT * FROM videos_propiedades WHERE propiedad_id = ? AND activo = 1 ORDER BY orden ASC, id ASC";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$propiedadId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
