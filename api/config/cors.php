<?php
require_once __DIR__ . '/config.php';

class CORS {
    public static function handleCORS() {
        // Obtener el origen de la petición
        $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
        
        // Obtener configuración
        $config = require __DIR__ . '/config.php';
        $allowed_origins = $config['cors']['allowed_origins'] ?? [];
        
        // Agregar orígenes adicionales para desarrollo local
        $development_origins = [
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:3000',
            'http://localhost:4173',
            'http://localhost/inmobiliariagenerica',
            'http://127.0.0.1:5173',
            'http://127.0.0.1:5174',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:4173'
        ];
        
        // Combinar orígenes permitidos con los de desarrollo
        $all_allowed_origins = array_merge($allowed_origins, $development_origins);
        $all_allowed_origins = array_unique($all_allowed_origins);
        
        // Verificar si el origen está permitido
        if (in_array($origin, $all_allowed_origins)) {
            header("Access-Control-Allow-Origin: " . $origin);
        } else {
            // Para desarrollo, permitir cualquier origen localhost
            if (strpos($origin, 'localhost') !== false || strpos($origin, '127.0.0.1') !== false) {
                header("Access-Control-Allow-Origin: " . $origin);
            } else {
                // Para producción, usar el dominio principal
                header("Access-Control-Allow-Origin: https://inmobiliariacip.com");
            }
        }

        // Headers permitidos
        header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
        header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
        header("Access-Control-Allow-Credentials: true");
        header("Access-Control-Max-Age: 3600");
        
        // Headers adicionales para mejor compatibilidad
        header("Vary: Origin");
        header("Cache-Control: no-cache, no-store, must-revalidate");

        // Manejar preflight requests
        if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit();
        }
    }

    public static function setJSONHeaders() {
        header("Content-Type: application/json; charset=UTF-8");
    }

    public static function setErrorHeaders($code = 400) {
        http_response_code($code);
        self::setJSONHeaders();
    }

    public static function setSuccessHeaders($code = 200) {
        http_response_code($code);
        self::setJSONHeaders();
    }
}

// Aplicar CORS a todas las peticiones
CORS::handleCORS();
?> 