<?php
require_once __DIR__ . '/../base/BaseController.php';
require_once __DIR__ . '/CaracteristicasBulkController.php';

class CaracteristicasController extends BaseController {

    /**
     * Obtener todas las características
     */
    public function obtenerTodas() {
        try {
            $sql = "SELECT * FROM caracteristicas ORDER BY orden ASC, nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $caracteristicas = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return $this->successResponse($caracteristicas);

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasController::obtenerTodas');
        }
    }

    /**
     * Obtener una característica por ID
     */
    public function obtenerPorId($id) {
        try {
            $sql = "SELECT * FROM caracteristicas WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$id]);
            
            $caracteristica = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$caracteristica) {
                return $this->errorResponse('Característica no encontrada');
            }

            return $this->successResponse($caracteristica);

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasController::obtenerPorId');
        }
    }

    /**
     * Crear una nueva característica
     */
    public function crear($datos) {
        try {
            // Validar datos usando el sistema centralizado
            $validation = $this->validateData($datos, ValidationRules::getCaracteristicaRules());
            if (!$validation['success']) {
                return $validation;
            }

            $sql = "INSERT INTO caracteristicas (nombre, tipo, unidad, descripcion, orden, activo) VALUES (?, ?, ?, ?, ?, ?)";
            $stmt = $this->db->prepare($sql);
            
            $resultado = $stmt->execute([
                $datos['nombre'],
                $datos['tipo'],
                $datos['unidad'] ?? '',
                $datos['descripcion'] ?? null,
                $datos['orden'] ?? 0,
                $datos['activo'] ?? 1
            ]);

            if (!$resultado) {
                return $this->errorResponse('Error al crear la característica');
            }

            $caracteristicaId = $this->db->lastInsertId();

            return $this->successResponse(['id' => $caracteristicaId], 'Característica creada exitosamente');

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasController::crear');
        }
    }

    /**
     * Actualizar una característica existente
     */
    public function actualizar($id, $datos) {
        try {
            // Verificar que la característica existe
            $exists = $this->checkRecordExists('caracteristicas', $id);
            if (!$exists['success']) {
                return $exists;
            }

            // Validar datos
            $validation = $this->validateData($datos, ValidationRules::getCaracteristicaRules(), $id);
            if (!$validation['success']) {
                return $validation;
            }

            $sql = "UPDATE caracteristicas SET nombre = ?, tipo = ?, unidad = ?, descripcion = ?, orden = ?, activo = ? WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            
            $resultado = $stmt->execute([
                $datos['nombre'],
                $datos['tipo'],
                $datos['unidad'] ?? '',
                $datos['descripcion'] ?? null,
                $datos['orden'] ?? 0,
                $datos['activo'] ?? 1,
                $id
            ]);

            if (!$resultado) {
                return $this->errorResponse('Error al actualizar la característica');
            }

            return $this->successResponse(null, 'Característica actualizada exitosamente');

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasController::actualizar');
        }
    }

    /**
     * Eliminar una característica
     */
    public function eliminar($id) {
        try {
            // Verificar que la característica existe
            $exists = $this->checkRecordExists('caracteristicas', $id);
            if (!$exists['success']) {
                return $exists;
            }

            // Verificar si hay propiedades usando esta característica
            $dependencies = ['propiedad_caracteristicas' => 'caracteristica_id'];
            $dependencyCheck = $this->checkDependencies('caracteristicas', $id, $dependencies);
            if (!$dependencyCheck['success']) {
                return $dependencyCheck;
            }

            $sql = "DELETE FROM caracteristicas WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute([$id]);

            if (!$resultado) {
                return $this->errorResponse('Error al eliminar la característica');
            }

            return $this->successResponse(null, 'Característica eliminada exitosamente');

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasController::eliminar');
        }
    }

    /**
     * Agregar características faltantes (delega al controlador bulk)
     */
    public function agregarFaltantes() {
        try {
            $bulkController = new CaracteristicasBulkController($this->db);
            return $bulkController->agregarFaltantes();
        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasController::agregarFaltantes');
        }
    }
}
