<?php
require_once __DIR__ . '/../base/BaseController.php';
require_once __DIR__ . '/PropiedadesFilterController.php';
require_once __DIR__ . '/PropiedadesCharacteristicController.php';

class PropiedadesController extends BaseController {

    /**
     * Obtener todas las propiedades con filtros y paginación
     */
    public function obtenerTodas($filtros = []) {
        try {
            $filterController = new PropiedadesFilterController($this->db);
            return $filterController->obtenerTodas($filtros);
        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesController::obtenerTodas');
        }
    }

    /**
     * Obtener una propiedad por ID
     */
    public function obtenerPorId($id) {
        try {
            $filterController = new PropiedadesFilterController($this->db);
            return $filterController->obtenerPorId($id);
        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesController::obtenerPorId');
        }
    }

    /**
     * Crear una nueva propiedad
     */
    public function crear($datos) {
        try {
            // Validación de campos obligatorios
            if (!isset($datos['tipo_propiedad_id']) || !isset($datos['precio']) || !isset($datos['titulo'])) {
                return [
                    'success' => false,
                    'message' => 'Faltan campos requeridos: tipo_propiedad_id, precio, titulo'
                ];
            }

            // Validar ubicacion_id si se proporciona
            if (isset($datos['ubicacion_id']) && !empty($datos['ubicacion_id'])) {
                $sql = "SELECT id FROM ubicaciones WHERE id = ? AND activa = 1";
                $stmt = $this->db->prepare($sql);
                $stmt->execute([$datos['ubicacion_id']]);
                if (!$stmt->fetch()) {
                    return [
                        'success' => false,
                        'message' => 'La ubicación seleccionada no existe o no está activa'
                    ];
                }
            }

            // Validar ubicacion_barrio_id si se proporciona
            if (isset($datos['ubicacion_barrio_id']) && !empty($datos['ubicacion_barrio_id'])) {
                $sql = "SELECT id FROM ubicaciones WHERE id = ? AND activa = 1";
                $stmt = $this->db->prepare($sql);
                $stmt->execute([$datos['ubicacion_barrio_id']]);
                if (!$stmt->fetch()) {
                    return [
                        'success' => false,
                        'message' => 'El barrio seleccionado no existe o no está activo'
                    ];
                }
            }

            // TEMPORAL: Sin transacción para evitar cuelgues
            // Usar mapeo centralizado - SISTEMA ROBUSTO
            $campos = $this->mapearCamposPropiedad($datos);
            error_log("PropiedadesController::crear - Campos mapeados: " . json_encode($campos));

            // Construir SQL dinámicamente
            $campos_sql = implode(', ', array_keys($campos));
            $placeholders = implode(', ', array_fill(0, count($campos), '?'));
            $valores = array_values($campos);

            $sql = "INSERT INTO propiedades ($campos_sql) VALUES ($placeholders)";
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute($valores);

            if (!$resultado) {
                return $this->errorResponse('Error al crear la propiedad');
            }

            $propiedadId = $this->db->lastInsertId();

            // Insertar características si existen
            if (isset($datos['caracteristicas']) && is_array($datos['caracteristicas'])) {
                $charController = new PropiedadesCharacteristicController($this->db);
                $charController->insertarCaracteristicas($propiedadId, $datos['caracteristicas']);
            }

            return $this->successResponse(['id' => $propiedadId], 'Propiedad creada exitosamente');

        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesController::crear');
        }
    }

    /**
     * Actualizar una propiedad existente
     */
    public function actualizar($id, $datos) {
        try {
            // Verificar que la propiedad existe
            $exists = $this->checkRecordExists('propiedades', $id);
            if (!$exists['success']) {
                return $exists;
            }

            // Validación de campos obligatorios
            if (!isset($datos['tipo_propiedad_id']) || !isset($datos['precio']) || !isset($datos['titulo'])) {
                return [
                    'success' => false,
                    'message' => 'Faltan campos requeridos: tipo_propiedad_id, precio, titulo'
                ];
            }

            // TEMPORAL: Sin transacción para evitar cuelgues
            // Usar mapeo centralizado - SISTEMA ROBUSTO
            $campos = $this->mapearCamposPropiedad($datos);

            // Construir SQL dinámicamente
            $set_clauses = [];
            foreach (array_keys($campos) as $campo) {
                $set_clauses[] = "$campo = ?";
            }
            $set_sql = implode(', ', $set_clauses);
            $valores = array_values($campos);
            $valores[] = $id; // Agregar ID al final para WHERE

            $sql = "UPDATE propiedades SET $set_sql WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute($valores);

            if (!$resultado) {
                return $this->errorResponse('Error al actualizar la propiedad');
            }

            // Actualizar características si existen
            if (isset($datos['caracteristicas']) && is_array($datos['caracteristicas'])) {
                $charController = new PropiedadesCharacteristicController($this->db);
                $charController->eliminarCaracteristicas($id);
                $charController->insertarCaracteristicas($id, $datos['caracteristicas']);
            }

            return $this->successResponse(null, 'Propiedad actualizada exitosamente');

        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesController::actualizar');
        }
    }

    /**
     * Eliminar una propiedad
     */
    public function eliminar($id) {
        try {
            // Verificar que la propiedad existe
            $exists = $this->checkRecordExists('propiedades', $id);
            if (!$exists['success']) {
                return $exists;
            }

            return $this->executeTransaction(function() use ($id) {
                // Eliminar características
                $charController = new PropiedadesCharacteristicController($this->db);
                $charController->eliminarCaracteristicas($id);

                // Eliminar imágenes y videos
                $this->eliminarImagenes($id);
                $this->eliminarVideos($id);

                // Eliminar propiedad
                $sql = "DELETE FROM propiedades WHERE id = ?";
                $stmt = $this->db->prepare($sql);
                $resultado = $stmt->execute([$id]);

                if (!$resultado) {
                    return $this->errorResponse('Error al eliminar la propiedad');
                }

                return $this->successResponse(null, 'Propiedad eliminada exitosamente');
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'PropiedadesController::eliminar');
        }
    }

    /**
     * Eliminar imágenes de una propiedad
     */
    private function eliminarImagenes($propiedadId) {
        $sql = "DELETE FROM imagenes_propiedades WHERE propiedad_id = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$propiedadId]);
    }

    private function eliminarVideos($propiedadId) {
        // Obtener información de los videos antes de eliminarlos para borrar archivos físicos
        $sql = "SELECT ruta, es_url_externa FROM videos_propiedades WHERE propiedad_id = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$propiedadId]);
        $videos = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Eliminar archivos físicos si no son URLs externas
        foreach ($videos as $video) {
            if (!$video['es_url_externa'] && !empty($video['ruta'])) {
                $filePath = __DIR__ . '/../../' . $video['ruta'];
                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }
        }

        // Eliminar de la base de datos
        $sql = "DELETE FROM videos_propiedades WHERE propiedad_id = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$propiedadId]);
    }

    /**
     * Mapear campos de propiedad con valores por defecto - SISTEMA ROBUSTO
     * Este método centraliza el mapeo para evitar errores de parámetros
     * SOLO USA CAMPOS QUE REALMENTE EXISTEN EN LA BASE DE DATOS
     */
    private function mapearCamposPropiedad($datos) {
        $campos = [
            'tipo_propiedad_id' => $datos['tipo_propiedad_id'],
            'operacion_id' => $datos['operacion_id'] ?? 1,
            'precio' => $datos['precio'],
            'titulo' => $datos['titulo'],
            'descripcion' => $datos['descripcion'] ?? null,
            'codigo_referencia' => $datos['codigo_referencia'] ?? null,
            'precio_oferta' => $datos['precio_oferta'] ?? null,
            'expensas' => $datos['expensas'] ?? null,
            'moneda' => $datos['moneda'] ?? 'USD',
            'activa' => $datos['activa'] ?? 1,
            'direccion' => $datos['direccion'] ?? null,
            'barrio' => $datos['barrio'] ?? null,
            'ciudad' => $datos['ciudad'] ?? null,
            'provincia' => $datos['provincia'] ?? null,
            'codigo_postal' => $datos['codigo_postal'] ?? null,
            'ubicacion_id' => !empty($datos['ubicacion_id']) ? $datos['ubicacion_id'] : null,
            'ubicacion_barrio_id' => !empty($datos['ubicacion_barrio_id']) ? $datos['ubicacion_barrio_id'] : null,
            'latitud' => $datos['latitud'] ?? null,
            'longitud' => $datos['longitud'] ?? null,
            'metros_cuadrados' => $datos['metros_cuadrados'] ?? null,
            'habitaciones' => $datos['habitaciones'] ?? null,
            'banos' => $datos['banos'] ?? null,
            'ambientes' => $datos['ambientes'] ?? null,
            'ano_construccion' => $datos['ano_construccion'] ?? null,
            'destacada' => $datos['destacada'] ?? 0,
            'destacada_hasta' => $datos['destacada_hasta'] ?? null,
            'activa' => $datos['activa'] ?? 1,
            'usuario_id' => $datos['usuario_id'] ?? 1
        ];
        
        
        return $campos;
    }
}
