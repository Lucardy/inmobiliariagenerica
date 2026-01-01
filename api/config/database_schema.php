<?php
/**
 * ESQUEMA DEFINITIVO DE LA BASE DE DATOS
 * =====================================
 * 
 * Este archivo contiene la estructura COMPLETA y DEFINITIVA de todas las tablas
 * de la base de datos. NO MODIFICAR a menos que se hagan cambios reales en la BD.
 * 
 * Última actualización: 2025-09-06
 * Versión: 1.0 - Estructura final
 */

class DatabaseSchema {
    
    /**
     * ESTRUCTURA DE LA TABLA 'propiedades' - ESTRUCTURA REAL VERIFICADA
     * =================================================================
     */
    public static function getPropiedadesColumns() {
        return [
            'id' => 'int(11) - PRIMARY KEY, AUTO_INCREMENT, NOT NULL',
            'codigo_propiedad' => 'varchar(50) - Código único de la propiedad',
            'titulo' => 'varchar(255) - Título de la propiedad, NOT NULL',
            'descripcion' => 'text - Descripción detallada',
            'tipo_propiedad_id' => 'int(11) - FK a tipos_propiedad, NOT NULL',
            'precio' => 'decimal(15,2) - Precio principal, NOT NULL',
            'precio_oferta' => 'decimal(15,2) - Precio de oferta (opcional)',
            'expensas' => 'decimal(10,2) - Monto de expensas (opcional)',
            'moneda' => "enum('USD','ARS','EUR') - Moneda del precio, DEFAULT: USD",
            'operacion' => "enum('venta','alquiler','temporal') - Tipo de operación, DEFAULT: venta",
            'estado' => "enum('disponible','reservada','vendida','alquilada') - Estado actual, DEFAULT: disponible",
            'direccion' => 'text - Dirección completa',
            'google_maps_url' => 'text - URL de Google Maps',
            'barrio' => 'varchar(100) - Nombre del barrio',
            'ciudad' => 'varchar(100) - Nombre de la ciudad',
            'provincia' => 'varchar(100) - Nombre de la provincia',
            'codigo_postal' => 'varchar(20) - Código postal',
            'ubicacion_id' => 'int(11) - FK a ubicaciones',
            'ubicacion_barrio_id' => 'int(11) - FK a ubicaciones (barrio específico)',
            'latitud' => 'decimal(10,8) - Coordenada latitud',
            'longitud' => 'decimal(11,8) - Coordenada longitud',
            'metros_cuadrados' => 'decimal(8,2) - Superficie en m²',
            'habitaciones' => 'int(11) - Número de habitaciones',
            'banos' => 'int(11) - Número de baños',
            'ambientes' => 'int(11) - Número total de ambientes',
            'ano_construccion' => 'int(11) - Año de construcción',
            'destacada' => 'tinyint(1) - Si está destacada (0/1), DEFAULT: 0',
            'destacada_hasta' => 'date - Fecha hasta cuando está destacada',
            'activa' => 'tinyint(1) - Si está activa (0/1), DEFAULT: 1',
            'usuario_id' => 'int(11) - FK a usuarios',
            'created_at' => 'timestamp - Fecha de creación, NOT NULL, DEFAULT: current_timestamp()',
            'updated_at' => 'timestamp - Fecha de última actualización, NOT NULL, DEFAULT: current_timestamp()'
        ];
    }
    
    /**
     * ESTRUCTURA DE LA TABLA 'ubicaciones'
     * ====================================
     */
    public static function getUbicacionesColumns() {
        return [
            'id' => 'int(11) - PRIMARY KEY, AUTO_INCREMENT',
            'nombre' => 'varchar(255) - Nombre de la ubicación',
            'nivel' => 'int(1) - Nivel jerárquico (0=Provincia, 1=Ciudad, 2=Barrio)',
            'ubicacion_padre_id' => 'int(11) - FK a ubicaciones (padre)',
            'esProvincia' => 'tinyint(1) - Si es provincia (0/1)',
            'activa' => 'tinyint(1) - Si está activa (0/1)',
            'created_at' => 'timestamp - Fecha de creación',
            'updated_at' => 'timestamp - Fecha de última actualización'
        ];
    }
    
    /**
     * ESTRUCTURA DE LA TABLA 'imagenes_propiedades'
     * =============================================
     */
    public static function getImagenesPropiedadesColumns() {
        return [
            'id' => 'int(11) - PRIMARY KEY, AUTO_INCREMENT',
            'propiedad_id' => 'int(11) - FK a propiedades',
            'ruta' => 'varchar(500) - Ruta del archivo de imagen',
            'nombre_original' => 'varchar(255) - Nombre original del archivo',
            'tipo' => 'varchar(100) - Tipo MIME del archivo',
            'tamaño' => 'int(11) - Tamaño en bytes',
            'principal' => 'tinyint(1) - Si es imagen principal (0/1)',
            'orden' => 'int(3) - Orden de visualización',
            'activa' => 'tinyint(1) - Si está activa (0/1)',
            'created_at' => 'timestamp - Fecha de creación',
            'updated_at' => 'timestamp - Fecha de última actualización'
        ];
    }
    
    /**
     * ESTRUCTURA DE LA TABLA 'tipos_propiedad'
     * ========================================
     */
    public static function getTiposPropiedadColumns() {
        return [
            'id' => 'int(11) - PRIMARY KEY, AUTO_INCREMENT',
            'nombre' => 'varchar(100) - Nombre del tipo',
            'descripcion' => 'text - Descripción del tipo',
            'activa' => 'tinyint(1) - Si está activa (0/1)',
            'created_at' => 'timestamp - Fecha de creación',
            'updated_at' => 'timestamp - Fecha de última actualización'
        ];
    }
    
    /**
     * ESTRUCTURA DE LA TABLA 'caracteristicas'
     * ========================================
     */
    public static function getCaracteristicasColumns() {
        return [
            'id' => 'int(11) - PRIMARY KEY, AUTO_INCREMENT',
            'nombre' => 'varchar(100) - Nombre de la característica',
            'tipo' => "enum('texto','numero','booleano','fecha') - Tipo de valor",
            'unidad' => 'varchar(20) - Unidad de medida (opcional)',
            'activa' => 'tinyint(1) - Si está activa (0/1)',
            'created_at' => 'timestamp - Fecha de creación',
            'updated_at' => 'timestamp - Fecha de última actualización'
        ];
    }
    
    /**
     * ESTRUCTURA DE LA TABLA 'propiedad_caracteristicas'
     * ==================================================
     */
    public static function getPropiedadCaracteristicasColumns() {
        return [
            'id' => 'int(11) - PRIMARY KEY, AUTO_INCREMENT',
            'propiedad_id' => 'int(11) - FK a propiedades',
            'caracteristica_id' => 'int(11) - FK a caracteristicas',
            'valor' => 'text - Valor de la característica',
            'created_at' => 'timestamp - Fecha de creación',
            'updated_at' => 'timestamp - Fecha de última actualización'
        ];
    }
    
    /**
     * CAMPOS OBLIGATORIOS PARA CREAR UNA PROPIEDAD
     * ============================================
     */
    public static function getPropiedadesRequiredFields() {
        return [
            'titulo',
            'tipo_propiedad_id',
            'precio',
            'operacion'
        ];
    }
    
    /**
     * CAMPOS OPCIONALES PARA CREAR UNA PROPIEDAD
     * ==========================================
     */
    public static function getPropiedadesOptionalFields() {
        return [
            'descripcion',
            'precio_oferta',
            'expensas',
            'moneda',
            'estado',
            'direccion',
            'google_maps_url',
            'barrio',
            'ciudad',
            'provincia',
            'codigo_postal',
            'ubicacion_id',
            'ubicacion_barrio_id',
            'latitud',
            'longitud',
            'metros_cuadrados',
            'habitaciones',
            'banos',
            'ambientes',
            'ano_construccion',
            'destacada',
            'destacada_hasta',
            'activa',
            'usuario_id',
        ];
    }
    
    /**
     * CAMPOS QUE NO EXISTEN EN LA BASE DE DATOS
     * =========================================
     * IMPORTANTE: Estos campos NO deben usarse nunca
     */
    public static function getNonExistentFields() {
        return [
            'disponible_desde',    // NO EXISTE - eliminado
            'contacto_telefono',   // NO EXISTE - eliminado
            'contacto_email'       // NO EXISTE - eliminado
        ];
    }
    
    /**
     * VERIFICAR SI UN CAMPO EXISTE EN LA TABLA PROPIEDADES
     * ====================================================
     */
    public static function fieldExists($fieldName) {
        $allFields = array_merge(
            array_keys(self::getPropiedadesColumns()),
            array_keys(self::getPropiedadesOptionalFields())
        );
        return in_array($fieldName, $allFields);
    }
    
    /**
     * OBTENER TODOS LOS CAMPOS VÁLIDOS DE PROPIEDADES
     * ===============================================
     */
    public static function getAllValidPropiedadesFields() {
        return array_keys(self::getPropiedadesColumns());
    }
    
    /**
     * IMPRIMIR ESQUEMA COMPLETO (para debugging)
     * ==========================================
     */
    public static function printSchema() {
        echo "=== ESQUEMA COMPLETO DE LA BASE DE DATOS ===\n\n";
        
        echo "TABLA: propiedades\n";
        echo "==================\n";
        foreach (self::getPropiedadesColumns() as $field => $description) {
            echo "- $field: $description\n";
        }
        
        echo "\nCAMPOS OBLIGATORIOS:\n";
        foreach (self::getPropiedadesRequiredFields() as $field) {
            echo "- $field\n";
        }
        
        echo "\nCAMPOS OPCIONALES:\n";
        foreach (self::getPropiedadesOptionalFields() as $field) {
            echo "- $field\n";
        }
        
        echo "\nCAMPOS QUE NO EXISTEN (NO USAR):\n";
        foreach (self::getNonExistentFields() as $field) {
            echo "- $field\n";
        }
        
        echo "\n=== FIN DEL ESQUEMA ===\n";
    }
}

// Si se ejecuta directamente, mostrar el esquema
if (basename(__FILE__) == basename($_SERVER['SCRIPT_NAME'])) {
    DatabaseSchema::printSchema();
}
?>
