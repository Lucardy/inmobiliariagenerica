<?php
class ValidationRules {
    
    /**
     * Reglas de validación para propiedades
     */
    public static function getPropiedadRules() {
        return [
            'tipo_propiedad_id' => [
                'required' => true,
                'type' => 'integer',
                'min' => 1,
                'exists' => ['tipos_propiedad', 'id']
            ],
            'operacion' => [
                'required' => true,
                'in' => ['venta', 'alquiler', 'alquiler_temporal']
            ],
            'precio' => [
                'required' => true,
                'type' => 'numeric',
                'min' => 0
            ],
            'titulo' => [
                'required' => true,
                'min_length' => 3,
                'max_length' => 200
            ],
            'descripcion' => [
                'required' => false,
                'min_length' => 10
            ],
            'habitaciones' => [
                'type' => 'integer',
                'min' => 0
            ],
            'banos' => [
                'type' => 'integer',
                'min' => 0
            ],
            'metros_cuadrados' => [
                'type' => 'numeric',
                'min' => 0
            ],
            'barrio' => [
                'max_length' => 100
            ],
            'ciudad' => [
                'max_length' => 100
            ],
            'provincia' => [
                'max_length' => 100
            ],
            'direccion' => [
                'max_length' => 255
            ],
            'google_maps_url' => [
                'type' => 'url',
                'max_length' => 500
            ],
            'destacada' => [
                'type' => 'boolean'
            ],
            'activa' => [
                'type' => 'boolean'
            ],
            'usuario_id' => [
                'type' => 'integer',
                'min' => 1
            ]
        ];
    }

    /**
     * Reglas de validación para tipos de propiedad
     */
    public static function getTipoPropiedadRules() {
        return [
            'nombre' => [
                'required' => true,
                'min_length' => 3,
                'max_length' => 100,
                'unique' => ['tipos_propiedad', 'nombre']
            ],
            'descripcion' => [
                'max_length' => 500
            ],
            'icono' => [
                'max_length' => 50
            ],
            'activo' => [
                'type' => 'boolean'
            ]
        ];
    }

    /**
     * Reglas de validación para características
     */
    public static function getCaracteristicaRules() {
        return [
            'nombre' => [
                'required' => true,
                'min_length' => 3,
                'max_length' => 100,
                'unique' => ['caracteristicas', 'nombre']
            ],
            'tipo' => [
                'required' => true,
                'in' => ['booleano', 'numero', 'texto']
            ],
            'unidad' => [
                'max_length' => 20
            ],
            'descripcion' => [
                'max_length' => 500
            ],
            'orden' => [
                'type' => 'integer',
                'min' => 0
            ],
            'activo' => [
                'type' => 'boolean'
            ]
        ];
    }

    /**
     * Reglas de validación para banners
     */
    public static function getBannerRules() {
        return [
            'titulo' => [
                'required' => true,
                'min_length' => 3,
                'max_length' => 255
            ],
            'subtitulo' => [
                'max_length' => 500
            ],
            'imagen' => [
                'required' => true,
                'max_length' => 255
            ],
            'enlace' => [
                'url' => true,
                'max_length' => 500
            ],
            'orden' => [
                'type' => 'integer',
                'min' => 0
            ],
            'activo' => [
                'type' => 'boolean'
            ]
        ];
    }

    /**
     * Reglas de validación para categorías
     */
    public static function getCategoriaRules() {
        return [
            'nombre' => [
                'required' => true,
                'min_length' => 3,
                'max_length' => 100,
                'unique' => ['categorias', 'nombre']
            ],
            'descripcion' => [
                'max_length' => 500
            ],
            'parent_id' => [
                'type' => 'integer',
                'min' => 0,
                'exists' => ['categorias', 'id']
            ]
        ];
    }

    /**
     * Reglas de validación para usuarios
     */
    public static function getUserRules() {
        return [
            'nombre' => [
                'required' => true,
                'min_length' => 2,
                'max_length' => 100
            ],
            'apellido' => [
                'required' => true,
                'min_length' => 2,
                'max_length' => 100
            ],
            'email' => [
                'required' => true,
                'email' => true,
                'unique' => ['usuarios', 'email']
            ],
            'password' => [
                'required' => true,
                'min_length' => 8
            ],
            'rol_id' => [
                'required' => true,
                'type' => 'integer',
                'exists' => ['roles', 'id']
            ],
            'activo' => [
                'type' => 'boolean'
            ]
        ];
    }
}