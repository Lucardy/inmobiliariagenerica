<?php
require_once __DIR__ . '/../base/BaseController.php';

class PropiedadesCharacteristicController extends BaseController {

    /**
     * Obtener características de una propiedad
     */
    public function obtenerCaracteristicasPropiedad($propiedadId) {
        try {
            $sql = "SELECT c.nombre, c.tipo, c.unidad, pc.valor
                    FROM propiedad_caracteristicas pc
                    JOIN caracteristicas c ON pc.caracteristica_id = c.id
                    WHERE pc.propiedad_id = ? AND c.activo = 1
                    ORDER BY c.orden ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$propiedadId]);
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (Exception $e) {
            error_log("Error en PropiedadesCharacteristicController::obtenerCaracteristicasPropiedad: " . $e->getMessage());
            return [];
        }
    }

    /**
     * Insertar características de una propiedad - OPTIMIZADO
     */
    public function insertarCaracteristicas($propiedadId, $caracteristicas) {
        try {
            if (empty($caracteristicas) || !is_array($caracteristicas)) {
                return true;
            }

            // Preparar datos para inserción masiva
            $valores = [];
            $placeholders = [];
            
            foreach ($caracteristicas as $caracteristica) {
                if (isset($caracteristica['caracteristica_id']) && isset($caracteristica['valor'])) {
                    $valores[] = $propiedadId;
                    $valores[] = $caracteristica['caracteristica_id'];
                    $valores[] = $caracteristica['valor'];
                    $placeholders[] = '(?, ?, ?)';
                }
            }
            
            if (empty($valores)) {
                return true;
            }

            // Inserción masiva en una sola consulta
            $sql = "INSERT INTO propiedad_caracteristicas (propiedad_id, caracteristica_id, valor) VALUES " . 
                   implode(', ', $placeholders);
            
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute($valores);

            return $resultado;
        } catch (Exception $e) {
            error_log("Error en PropiedadesCharacteristicController::insertarCaracteristicas: " . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Eliminar características de una propiedad
     */
    public function eliminarCaracteristicas($propiedadId) {
        try {
            $sql = "DELETE FROM propiedad_caracteristicas WHERE propiedad_id = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$propiedadId]);
            return true;
        } catch (Exception $e) {
            error_log("Error en PropiedadesCharacteristicController::eliminarCaracteristicas: " . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Actualizar características de una propiedad
     */
    public function actualizarCaracteristicas($propiedadId, $caracteristicas) {
        try {
            // Eliminar características existentes
            $this->eliminarCaracteristicas($propiedadId);
            
            // Insertar nuevas características
            $this->insertarCaracteristicas($propiedadId, $caracteristicas);
            
            return true;
        } catch (Exception $e) {
            error_log("Error en PropiedadesCharacteristicController::actualizarCaracteristicas: " . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Obtener todas las características disponibles
     */
    public function obtenerCaracteristicasDisponibles() {
        try {
            $sql = "SELECT * FROM caracteristicas WHERE activo = 1 ORDER BY orden ASC, nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (Exception $e) {
            error_log("Error en PropiedadesCharacteristicController::obtenerCaracteristicasDisponibles: " . $e->getMessage());
            return [];
        }
    }

    /**
     * Validar características antes de insertar
     */
    public function validarCaracteristicas($caracteristicas) {
        $errores = [];

        if (!is_array($caracteristicas)) {
            $errores[] = "Las características deben ser un array";
            return $errores;
        }

        foreach ($caracteristicas as $index => $caracteristica) {
            if (!isset($caracteristica['caracteristica_id']) || !is_numeric($caracteristica['caracteristica_id'])) {
                $errores["caracteristicas.{$index}.caracteristica_id"] = "ID de característica inválido";
            }

            if (!isset($caracteristica['valor'])) {
                $errores["caracteristicas.{$index}.valor"] = "Valor de característica requerido";
            }
        }

        return $errores;
    }
}
