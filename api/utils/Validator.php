<?php

class Validator {
    private $db;
    private $errores = [];

    public function __construct($db = null) {
        if ($db) {
            $this->db = $db;
        } else {
            require_once __DIR__ . '/../config/database.php';
            $database = new Database();
            $this->db = $database->getConnection();
        }
    }

    /**
     * Validar datos según reglas específicas
     */
    public function validate($datos, $reglas, $id = null) {
        $this->errores = [];

        foreach ($reglas as $campo => $regla) {
            $this->aplicarRegla($campo, $datos, $regla, $id);
        }

        return $this->errores;
    }

    /**
     * Aplicar una regla específica a un campo
     */
    private function aplicarRegla($campo, $datos, $regla, $id = null) {
        $valor = $datos[$campo] ?? null;

        // Si la regla es un string, es una regla simple
        if (is_string($regla)) {
            $regla = ['type' => $regla];
        }

        // Validar campo requerido
        if (isset($regla['required']) && $regla['required'] && (is_null($valor) || $valor === '')) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} es requerido";
            return;
        }

        // Si el campo no es requerido y está vacío, no validar más
        if (is_null($valor) || $valor === '') {
            return;
        }

        // Validar tipo de dato
        if (isset($regla['type'])) {
            $this->validarTipo($campo, $valor, $regla['type'], $regla);
        }

        // Validar longitud
        if (isset($regla['min_length']) && strlen($valor) < $regla['min_length']) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe tener al menos {$regla['min_length']} caracteres";
        }

        if (isset($regla['max_length']) && strlen($valor) > $regla['max_length']) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} no puede tener más de {$regla['max_length']} caracteres";
        }

        // Validar rango numérico
        if (isset($regla['min']) && is_numeric($valor) && $valor < $regla['min']) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser mayor o igual a {$regla['min']}";
        }

        if (isset($regla['max']) && is_numeric($valor) && $valor > $regla['max']) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser menor o igual a {$regla['max']}";
        }

        // Validar valores permitidos
        if (isset($regla['in']) && !in_array($valor, $regla['in'])) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser uno de: " . implode(', ', $regla['in']);
        }

        // Validar formato de email
        if (isset($regla['email']) && $regla['email'] && !filter_var($valor, FILTER_VALIDATE_EMAIL)) {
            $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser un email válido";
        }

        // Validar unicidad en base de datos
        if (isset($regla['unique']) && $regla['unique']) {
            $this->validarUnicidad($campo, $valor, $regla['unique'], $id);
        }

        // Validar existencia en base de datos
        if (isset($regla['exists']) && $regla['exists']) {
            $this->validarExistencia($campo, $valor, $regla['exists']);
        }
    }

    /**
     * Validar tipo de dato
     */
    private function validarTipo($campo, $valor, $tipo, $regla) {
        switch ($tipo) {
            case 'string':
                if (!is_string($valor)) {
                    $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser texto";
                }
                break;

            case 'integer':
                if (!is_numeric($valor) || (int)$valor != $valor) {
                    $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser un número entero";
                }
                break;

            case 'numeric':
                if (!is_numeric($valor)) {
                    $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser un número";
                }
                break;

            case 'boolean':
                if (!is_bool($valor) && !in_array($valor, [0, 1, '0', '1', 'true', 'false'])) {
                    $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser verdadero o falso";
                }
                break;

            case 'date':
                if (!strtotime($valor)) {
                    $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser una fecha válida";
                }
                break;

            case 'url':
                if (!filter_var($valor, FILTER_VALIDATE_URL)) {
                    $this->errores[$campo] = $regla['message'] ?? "El campo {$campo} debe ser una URL válida";
                }
                break;
        }
    }

    /**
     * Validar unicidad en base de datos
     */
    private function validarUnicidad($campo, $valor, $config, $id = null) {
        // Si es un array, extraer tabla y columna
        if (is_array($config)) {
            $tabla = $config[0];
            $columna = $config[1] ?? $campo;
        } else {
            $tabla = $config;
            $columna = $campo;
        }

        $sql = "SELECT id FROM {$tabla} WHERE {$columna} = ?";
        $params = [$valor];

        if ($id) {
            $sql .= " AND id != ?";
            $params[] = $id;
        }

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);

        if ($stmt->fetch()) {
            $this->errores[$campo] = "Ya existe un registro con este valor en {$campo}";
        }
    }

    /**
     * Validar existencia en base de datos
     */
    private function validarExistencia($campo, $valor, $config) {
        // Si es un array, extraer tabla y columna
        if (is_array($config)) {
            $tabla = $config[0];
            $columna = $config[1] ?? 'id';
        } else {
            $tabla = $config;
            $columna = 'id';
        }

        $sql = "SELECT id FROM {$tabla} WHERE {$columna} = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([$valor]);

        if (!$stmt->fetch()) {
            $this->errores[$campo] = "El valor de {$campo} no existe";
        }
    }

    /**
     * Obtener errores
     */
    public function getErrors() {
        return $this->errores;
    }

    /**
     * Verificar si hay errores
     */
    public function hasErrors() {
        return !empty($this->errores);
    }
}