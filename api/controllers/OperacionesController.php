<?php

require_once __DIR__ . '/../config/Database.php';

class OperacionesController {
    private $db;
    private $table = 'operaciones';

    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    /**
     * Obtener todas las operaciones activas
     */
    public function obtenerTodas() {
        try {
            $sql = "SELECT * FROM {$this->table} WHERE activa = 1 ORDER BY orden ASC, nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $operaciones = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $operaciones
            ];

        } catch (Exception $e) {
            error_log("Error en OperacionesController::obtenerTodas: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }

    /**
     * Obtener operaciones que tienen propiedades disponibles
     */
    public function obtenerConPropiedades() {
        try {
            $sql = "SELECT DISTINCT o.*, COUNT(p.id) as cantidad_propiedades 
                    FROM operaciones o 
                    INNER JOIN propiedades p ON o.id = p.operacion_id 
                    WHERE o.activa = 1 AND p.activa = 1
                    GROUP BY o.id 
                    ORDER BY o.orden ASC, o.nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $operaciones = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $operaciones
            ];

        } catch (Exception $e) {
            error_log("Error en OperacionesController::obtenerConPropiedades: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }

    /**
     * Obtener una operación por ID
     */
    public function obtenerPorId($id) {
        try {
            $sql = "SELECT * FROM {$this->table} WHERE id = :id AND activa = 1";
            $stmt = $this->db->prepare($sql);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            $operacion = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($operacion) {
                return [
                    'success' => true,
                    'data' => $operacion
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Operación no encontrada'
                ];
            }

        } catch (Exception $e) {
            error_log("Error en OperacionesController::obtenerPorId: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }

    /**
     * Obtener una operación por nombre
     */
    public function obtenerPorNombre($nombre) {
        try {
            $sql = "SELECT * FROM {$this->table} WHERE nombre = :nombre AND activa = 1";
            $stmt = $this->db->prepare($sql);
            $stmt->bindParam(':nombre', $nombre, PDO::PARAM_STR);
            $stmt->execute();
            
            $operacion = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($operacion) {
                return [
                    'success' => true,
                    'data' => $operacion
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Operación no encontrada'
                ];
            }

        } catch (Exception $e) {
            error_log("Error en OperacionesController::obtenerPorNombre: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }

    /**
     * Crear una nueva operación
     */
    public function crear($datos) {
        try {
            $sql = "INSERT INTO {$this->table} (nombre, descripcion, activa, orden) 
                    VALUES (:nombre, :descripcion, :activa, :orden)";
            $stmt = $this->db->prepare($sql);
            
            $stmt->bindParam(':nombre', $datos['nombre'], PDO::PARAM_STR);
            $stmt->bindParam(':descripcion', $datos['descripcion'], PDO::PARAM_STR);
            $stmt->bindParam(':activa', $datos['activa'], PDO::PARAM_INT);
            $stmt->bindParam(':orden', $datos['orden'], PDO::PARAM_INT);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'data' => [
                        'id' => $this->db->lastInsertId(),
                        'nombre' => $datos['nombre'],
                        'descripcion' => $datos['descripcion'],
                        'activa' => $datos['activa'],
                        'orden' => $datos['orden']
                    ]
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Error al crear la operación'
                ];
            }

        } catch (Exception $e) {
            error_log("Error en OperacionesController::crear: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }

    /**
     * Actualizar una operación
     */
    public function actualizar($id, $datos) {
        try {
            $sql = "UPDATE {$this->table} SET 
                    nombre = :nombre, 
                    descripcion = :descripcion, 
                    activa = :activa, 
                    orden = :orden,
                    updated_at = CURRENT_TIMESTAMP
                    WHERE id = :id";
            $stmt = $this->db->prepare($sql);
            
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->bindParam(':nombre', $datos['nombre'], PDO::PARAM_STR);
            $stmt->bindParam(':descripcion', $datos['descripcion'], PDO::PARAM_STR);
            $stmt->bindParam(':activa', $datos['activa'], PDO::PARAM_INT);
            $stmt->bindParam(':orden', $datos['orden'], PDO::PARAM_INT);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Operación actualizada exitosamente'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Error al actualizar la operación'
                ];
            }

        } catch (Exception $e) {
            error_log("Error en OperacionesController::actualizar: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }

    /**
     * Eliminar una operación (soft delete)
     */
    public function eliminar($id) {
        try {
            $sql = "UPDATE {$this->table} SET activa = 0 WHERE id = :id";
            $stmt = $this->db->prepare($sql);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Operación eliminada exitosamente'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Error al eliminar la operación'
                ];
            }

        } catch (Exception $e) {
            error_log("Error en OperacionesController::eliminar: " . $e->getMessage());
            return [
                'success' => false,
                'message' => 'Error interno del servidor',
                'debug' => [
                    'error' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }
}
?>
