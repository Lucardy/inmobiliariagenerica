<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../utils/Validator.php';
require_once __DIR__ . '/../utils/ValidationRules.php';

class TiposPropiedadController {
    private $db;

    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    /**
     * Obtener todos los tipos de propiedad
     */
    public function obtenerTodos() {
        try {
            $sql = "SELECT * FROM tipos_propiedad ORDER BY nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $tipos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $tipos
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::obtenerTodos: " . $e->getMessage());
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
     * Obtener tipos de propiedad que tienen propiedades asociadas
     */
    public function obtenerConPropiedades() {
        try {
            $sql = "SELECT DISTINCT tp.*, COUNT(p.id) as cantidad_propiedades 
                    FROM tipos_propiedad tp 
                    INNER JOIN propiedades p ON tp.id = p.tipo_propiedad_id 
                    WHERE tp.activo = 1 AND p.activa = 1
                    GROUP BY tp.id 
                    ORDER BY tp.nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $tipos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $tipos
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::obtenerConPropiedades: " . $e->getMessage());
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
     * Obtener tipos de propiedad que tienen propiedades para venta
     */
    public function obtenerConPropiedadesVenta() {
        try {
            $sql = "SELECT DISTINCT tp.*, COUNT(p.id) as cantidad_propiedades 
                    FROM tipos_propiedad tp 
                    INNER JOIN propiedades p ON tp.id = p.tipo_propiedad_id 
                    INNER JOIN operaciones o ON p.operacion_id = o.id
                    WHERE tp.activo = 1 AND p.activa = 1 AND o.nombre = 'venta'
                    GROUP BY tp.id 
                    ORDER BY tp.nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $tipos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $tipos
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::obtenerConPropiedadesVenta: " . $e->getMessage());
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
     * Obtener tipos de propiedad que tienen propiedades para alquiler
     */
    public function obtenerConPropiedadesAlquiler() {
        try {
            $sql = "SELECT DISTINCT tp.*, COUNT(p.id) as cantidad_propiedades 
                    FROM tipos_propiedad tp 
                    INNER JOIN propiedades p ON tp.id = p.tipo_propiedad_id 
                    INNER JOIN operaciones o ON p.operacion_id = o.id
                    WHERE tp.activo = 1 AND p.activa = 1 AND o.nombre = 'alquiler'
                    GROUP BY tp.id 
                    ORDER BY tp.nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $tipos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $tipos
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::obtenerConPropiedadesAlquiler: " . $e->getMessage());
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
    public function obtenerOperacionesConPropiedades() {
        try {
            $sql = "SELECT DISTINCT o.id, o.nombre as operacion, o.descripcion, COUNT(p.id) as cantidad_propiedades 
                    FROM propiedades p 
                    INNER JOIN operaciones o ON p.operacion_id = o.id
                    WHERE p.activa = 1
                    GROUP BY o.id, o.nombre, o.descripcion 
                    ORDER BY o.nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            
            $operaciones = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $operaciones
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::obtenerOperacionesConPropiedades: " . $e->getMessage());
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
     * Obtener un tipo de propiedad por ID
     */
    public function obtenerPorId($id) {
        try {
            $sql = "SELECT * FROM tipos_propiedad WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$id]);
            
            $tipo = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$tipo) {
                return [
                    'success' => false,
                    'message' => 'Tipo de propiedad no encontrado'
                ];
            }

            return [
                'success' => true,
                'data' => $tipo
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::obtenerPorId: " . $e->getMessage());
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
     * Crear un nuevo tipo de propiedad
     */
    public function crear($datos) {
        try {
            // Validar datos usando el sistema centralizado
            $validator = new Validator($this->db);
            $reglas = ValidationRules::getTipoPropiedadRules();
            $errores = $validator->validate($datos, $reglas);
            
            if (!empty($errores)) {
                return [
                    'success' => false,
                    'message' => 'Datos inválidos',
                    'errors' => $errores
                ];
            }

            $sql = "INSERT INTO tipos_propiedad (nombre, descripcion, icono, activo) VALUES (?, ?, ?, ?)";
            $stmt = $this->db->prepare($sql);
            
            $resultado = $stmt->execute([
                $datos['nombre'],
                $datos['descripcion'] ?? null,
                $datos['icono'] ?? null,
                $datos['activo'] ?? 1
            ]);

            if (!$resultado) {
                return [
                    'success' => false,
                    'message' => 'Error al crear el tipo de propiedad'
                ];
            }

            $tipoId = $this->db->lastInsertId();

            return [
                'success' => true,
                'message' => 'Tipo de propiedad creado exitosamente',
                'data' => ['id' => $tipoId]
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::crear: " . $e->getMessage());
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
     * Actualizar un tipo de propiedad existente
     */
    public function actualizar($id, $datos) {
        try {
            // Verificar que el tipo existe
            $tipoExistente = $this->obtenerPorId($id);
            if (!$tipoExistente['success']) {
                return $tipoExistente;
            }

            // Validar datos usando el sistema centralizado
            $validator = new Validator($this->db);
            $reglas = ValidationRules::getTipoPropiedadRules();
            $errores = $validator->validate($datos, $reglas, $id);
            
            if (!empty($errores)) {
                return [
                    'success' => false,
                    'message' => 'Datos inválidos',
                    'errors' => $errores
                ];
            }

            $sql = "UPDATE tipos_propiedad SET nombre = ?, descripcion = ?, icono = ?, activo = ? WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            
            $resultado = $stmt->execute([
                $datos['nombre'],
                $datos['descripcion'] ?? null,
                $datos['icono'] ?? null,
                $datos['activo'] ?? 1,
                $id
            ]);

            if (!$resultado) {
                return [
                    'success' => false,
                    'message' => 'Error al actualizar el tipo de propiedad'
                ];
            }

            return [
                'success' => true,
                'message' => 'Tipo de propiedad actualizado exitosamente'
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::actualizar: " . $e->getMessage());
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
     * Eliminar un tipo de propiedad
     */
    public function eliminar($id) {
        try {
            // Verificar que el tipo existe
            $tipoExistente = $this->obtenerPorId($id);
            if (!$tipoExistente['success']) {
                return $tipoExistente;
            }

            // Verificar si hay propiedades usando este tipo
            $sql = "SELECT COUNT(*) as count FROM propiedades WHERE tipo_propiedad_id = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$id]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($result['count'] > 0) {
                return [
                    'success' => false,
                    'message' => 'No se puede eliminar el tipo de propiedad porque hay propiedades que lo están usando'
                ];
            }

            $sql = "DELETE FROM tipos_propiedad WHERE id = ?";
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute([$id]);

            if (!$resultado) {
                return [
                    'success' => false,
                    'message' => 'Error al eliminar el tipo de propiedad'
                ];
            }

            return [
                'success' => true,
                'message' => 'Tipo de propiedad eliminado exitosamente'
            ];

        } catch (Exception $e) {
            error_log("Error en TiposPropiedadController::eliminar: " . $e->getMessage());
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

    // ===== MÉTODOS PRIVADOS =====

}
