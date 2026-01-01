<?php
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/Response.php';
require_once __DIR__ . '/../../utils/Validator.php';
require_once __DIR__ . '/../../utils/ValidationRules.php';

abstract class BaseController {
    protected $db;

    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    /**
     * Manejar errores de manera consistente
     */
    protected function handleError($e, $context = '') {
        error_log("Error en {$context}: " . $e->getMessage());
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

    /**
     * Validar datos usando el sistema centralizado
     */
    protected function validateData($datos, $reglas, $id = null) {
        $validator = new Validator($this->db);
        $errores = $validator->validate($datos, $reglas, $id);
        
        if (!empty($errores)) {
            return [
                'success' => false,
                'message' => 'Datos inválidos',
                'errors' => $errores
            ];
        }

        return ['success' => true];
    }

    /**
     * Verificar que un registro existe
     */
    protected function checkRecordExists($table, $id, $idColumn = 'id') {
        $sql = "SELECT id FROM {$table} WHERE {$idColumn} = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);
        
        if (!$stmt->fetch()) {
            return [
                'success' => false,
                'message' => 'Registro no encontrado'
            ];
        }

        return ['success' => true];
    }

    /**
     * Verificar dependencias antes de eliminar
     */
    protected function checkDependencies($table, $id, $dependencies) {
        foreach ($dependencies as $depTable => $depColumn) {
            $sql = "SELECT COUNT(*) as count FROM {$depTable} WHERE {$depColumn} = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$id]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($result['count'] > 0) {
                return [
                    'success' => false,
                    'message' => "No se puede eliminar porque hay registros en {$depTable} que lo están usando"
                ];
            }
        }

        return ['success' => true];
    }

    /**
     * Ejecutar transacción de base de datos
     */
    protected function executeTransaction($callback) {
        try {
            $this->db->beginTransaction();
            $result = $callback();
            
            if ($result['success']) {
                $this->db->commit();
            } else {
                $this->db->rollBack();
            }
            
            return $result;
        } catch (Exception $e) {
            $this->db->rollBack();
            return $this->handleError($e, 'Transaction');
        }
    }

    /**
     * Respuesta exitosa estándar
     */
    protected function successResponse($data = null, $message = 'Operación exitosa') {
        return [
            'success' => true,
            'message' => $message,
            'data' => $data
        ];
    }

    /**
     * Respuesta de error estándar
     */
    protected function errorResponse($message = 'Error en la operación', $errors = null) {
        $response = [
            'success' => false,
            'message' => $message
        ];

        if ($errors) {
            $response['errors'] = $errors;
        }

        return $response;
    }
}
