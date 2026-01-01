<?php
/**
 * =====================================================
 * CONSTANTES DE BASE DE DATOS - BACKEND PHP
 * =====================================================
 * 
 * Este archivo contiene todas las constantes relacionadas con la base de datos
 * para mantener consistencia en los nombres de campos y valores.
 */

// 🏠 PROPIEDADES
class PropiedadFields {
    // Identificación
    const ID = 'id';
    const CODIGO_PROPIEDAD = 'codigo_propiedad';
    
    // Relaciones
    const USUARIO_ID = 'usuario_id';
    const TIPO_PROPIEDAD_ID = 'tipo_propiedad_id';
    
    // Información básica
    const TITULO = 'titulo';
    const DESCRIPCION = 'descripcion';
    const OPERACION = 'operacion';
    const ESTADO = 'estado';
    
    // Precios
    const PRECIO = 'precio';
    const MONEDA = 'moneda';
    const PRECIO_OFERTA = 'precio_oferta';
    const EXPENSAS = 'expensas';
    
    // Ubicación
    const PROVINCIA = 'provincia';
    const CIUDAD = 'ciudad';
    const BARRIO = 'barrio';
    const DIRECCION = 'direccion';
    const UBICACION_ID = 'ubicacion_id';
    const UBICACION_BARRIO_ID = 'ubicacion_barrio_id';
    
    // Características físicas
    const METROS_CUADRADOS = 'metros_cuadrados';
    const HABITACIONES = 'habitaciones';
    const BANOS = 'banos';
    const AMBIENTES = 'ambientes';
    const ANO_CONSTRUCCION = 'ano_construccion';
    
    // Disponibilidad y contacto
    const DISPONIBLE_DESDE = 'disponible_desde';
    const CONTACTO_TELEFONO = 'contacto_telefono';
    const CONTACTO_EMAIL = 'contacto_email';
    
    // Estados
    const ACTIVA = 'activa';
    const DESTACADA = 'destacada';
    const DESTACADA_HASTA = 'destacada_hasta';
    
    // Timestamps
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// 👤 USUARIOS
class UsuarioFields {
    const ID = 'id';
    const NOMBRE = 'nombre';
    const APELLIDO = 'apellido';
    const EMAIL = 'email';
    const PASSWORD = 'password';
    const TELEFONO = 'telefono';
    const AVATAR = 'avatar';
    const FECHA_NACIMIENTO = 'fecha_nacimiento';
    const DIRECCION = 'direccion';
    const DOCUMENTO_TIPO = 'documento_tipo';
    const DOCUMENTO_NUMERO = 'documento_numero';
    const ROL = 'rol';
    const ACTIVO = 'activo';
    const EMAIL_VERIFICADO = 'email_verificado';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// 🏘️ TIPOS DE PROPIEDAD
class TipoPropiedadFields {
    const ID = 'id';
    const NOMBRE = 'nombre';
    const DESCRIPCION = 'descripcion';
    const ICONO = 'icono';
    const ACTIVO = 'activo';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// 📍 UBICACIONES
class UbicacionFields {
    const ID = 'id';
    const NOMBRE = 'nombre';
    const TIPO = 'tipo';
    const PARENT_ID = 'parent_id';
    const CODIGO_POSTAL = 'codigo_postal';
    const CODIGO_POSTAL_PRINCIPAL = 'codigo_postal_principal';
    const DESCRIPCION = 'descripcion';
    const ZONA_HORARIA = 'zona_horaria';
    const ACTIVA = 'activa';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// 📋 CARACTERÍSTICAS
class CaracteristicaFields {
    const ID = 'id';
    const NOMBRE = 'nombre';
    const DESCRIPCION = 'descripcion';
    const TIPO = 'tipo';
    const ACTIVO = 'activo';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// 🔗 PROPIEDAD CARACTERÍSTICAS
class PropiedadCaracteristicaFields {
    const ID = 'id';
    const PROPIEDAD_ID = 'propiedad_id';
    const CARACTERISTICA_ID = 'caracteristica_id';
    const VALOR = 'valor';
    const CREATED_AT = 'created_at';
}

// 🖼️ IMÁGENES
class ImagenFields {
    const ID = 'id';
    const PROPIEDAD_ID = 'propiedad_id';
    const URL = 'url';
    const TITULO = 'titulo';
    const DESCRIPCION = 'descripcion';
    const ORDEN = 'orden';
    const PRINCIPAL = 'principal';
    const ACTIVA = 'activa';
    const CREATED_AT = 'created_at';
}

// 📢 BANNERS
class BannerFields {
    const ID = 'id';
    const TITULO = 'titulo';
    const DESCRIPCION = 'descripcion';
    const IMAGEN_URL = 'imagen_url';
    const ENLACE = 'enlace';
    const ORDEN = 'orden';
    const ACTIVO = 'activo';
    const FECHA_INICIO = 'fecha_inicio';
    const FECHA_FIN = 'fecha_fin';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// 📞 CONTACTOS
class ContactoFields {
    const ID = 'id';
    const NOMBRE = 'nombre';
    const EMAIL = 'email';
    const TELEFONO = 'telefono';
    const MENSAJE = 'mensaje';
    const PROPIEDAD_ID = 'propiedad_id';
    const ESTADO = 'estado';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// ❤️ FAVORITOS
class FavoritoFields {
    const ID = 'id';
    const USUARIO_ID = 'usuario_id';
    const PROPIEDAD_ID = 'propiedad_id';
    const CREATED_AT = 'created_at';
}

// 👁️ VISITAS
class VisitaFields {
    const ID = 'id';
    const PROPIEDAD_ID = 'propiedad_id';
    const USUARIO_ID = 'usuario_id';
    const IP_ADDRESS = 'ip_address';
    const USER_AGENT = 'user_agent';
    const FECHA_VISITA = 'fecha_visita';
}

// 💰 HISTORIAL PRECIOS
class HistorialPrecioFields {
    const ID = 'id';
    const PROPIEDAD_ID = 'propiedad_id';
    const PRECIO_ANTERIOR = 'precio_anterior';
    const PRECIO_NUEVO = 'precio_nuevo';
    const FECHA_CAMBIO = 'fecha_cambio';
    const MOTIVO_CAMBIO = 'motivo_cambio';
    const USUARIO_ID = 'usuario_id';
}

// ⚙️ CONFIGURACIÓN
class ConfiguracionFields {
    const ID = 'id';
    const CLAVE = 'clave';
    const VALOR = 'valor';
    const DESCRIPCION = 'descripcion';
    const TIPO = 'tipo';
    const ACTIVO = 'activo';
    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';
}

// =====================================================
// ENUMS Y VALORES CONSTANTES
// =====================================================

// Operaciones de propiedades
class Operaciones {
    const VENTA = 'venta';
    const ALQUILER = 'alquiler';
    const ALQUILER_TEMPORAL = 'alquiler_temporal';
    
    public static function getAll() {
        return [
            self::VENTA,
            self::ALQUILER,
            self::ALQUILER_TEMPORAL
        ];
    }
    
    public static function getLabel($operacion) {
        $labels = [
            self::VENTA => 'Venta',
            self::ALQUILER => 'Alquiler',
            self::ALQUILER_TEMPORAL => 'Alquiler Temporal'
        ];
        return $labels[$operacion] ?? $operacion;
    }
}

// Estados de propiedades
class EstadosPropiedad {
    const DISPONIBLE = 'disponible';
    const RESERVADA = 'reservada';
    const VENDIDA = 'vendida';
    const ALQUILADA = 'alquilada';
    
    public static function getAll() {
        return [
            self::DISPONIBLE,
            self::RESERVADA,
            self::VENDIDA,
            self::ALQUILADA
        ];
    }
    
    public static function getLabel($estado) {
        $labels = [
            self::DISPONIBLE => 'Disponible',
            self::RESERVADA => 'Reservada',
            self::VENDIDA => 'Vendida',
            self::ALQUILADA => 'Alquilada'
        ];
        return $labels[$estado] ?? $estado;
    }
}

// Monedas
class Monedas {
    const USD = 'USD';
    const ARS = 'ARS';
    const EUR = 'EUR';
    
    public static function getAll() {
        return [
            self::USD,
            self::ARS,
            self::EUR
        ];
    }
    
    public static function getLabel($moneda) {
        $labels = [
            self::USD => 'Dólares',
            self::ARS => 'Pesos',
            self::EUR => 'Euros'
        ];
        return $labels[$moneda] ?? $moneda;
    }
    
    public static function getSymbol($moneda) {
        $symbols = [
            self::USD => '$',
            self::ARS => '$',
            self::EUR => '€'
        ];
        return $symbols[$moneda] ?? $moneda;
    }
}

// Roles de usuario
class RolesUsuario {
    const ADMIN = 'admin';
    const AGENTE = 'agente';
    const CLIENTE = 'cliente';
    
    public static function getAll() {
        return [
            self::ADMIN,
            self::AGENTE,
            self::CLIENTE
        ];
    }
    
    public static function getLabel($rol) {
        $labels = [
            self::ADMIN => 'Administrador',
            self::AGENTE => 'Agente',
            self::CLIENTE => 'Cliente'
        ];
        return $labels[$rol] ?? $rol;
    }
}

// Tipos de ubicación
class TiposUbicacion {
    const PROVINCIA = 'provincia';
    const CIUDAD = 'ciudad';
    const BARRIO = 'barrio';
    
    public static function getAll() {
        return [
            self::PROVINCIA,
            self::CIUDAD,
            self::BARRIO
        ];
    }
    
    public static function getLabel($tipo) {
        $labels = [
            self::PROVINCIA => 'Provincia',
            self::CIUDAD => 'Ciudad',
            self::BARRIO => 'Barrio'
        ];
        return $labels[$tipo] ?? $tipo;
    }
}

// Tipos de característica
class TiposCaracteristica {
    const TEXTO = 'texto';
    const NUMERO = 'numero';
    const BOOLEANO = 'booleano';
    const LISTA = 'lista';
    
    public static function getAll() {
        return [
            self::TEXTO,
            self::NUMERO,
            self::BOOLEANO,
            self::LISTA
        ];
    }
}

// Estados de contacto
class EstadosContacto {
    const NUEVO = 'nuevo';
    const EN_PROCESO = 'en_proceso';
    const RESPONDIDO = 'respondido';
    const CERRADO = 'cerrado';
    
    public static function getAll() {
        return [
            self::NUEVO,
            self::EN_PROCESO,
            self::RESPONDIDO,
            self::CERRADO
        ];
    }
    
    public static function getLabel($estado) {
        $labels = [
            self::NUEVO => 'Nuevo',
            self::EN_PROCESO => 'En Proceso',
            self::RESPONDIDO => 'Respondido',
            self::CERRADO => 'Cerrado'
        ];
        return $labels[$estado] ?? $estado;
    }
}

// Tipos de documento
class TiposDocumento {
    const DNI = 'DNI';
    const CUIL = 'CUIL';
    const CUIT = 'CUIT';
    const PASAPORTE = 'PASAPORTE';
    
    public static function getAll() {
        return [
            self::DNI,
            self::CUIL,
            self::CUIT,
            self::PASAPORTE
        ];
    }
}

// Tipos de configuración
class TiposConfiguracion {
    const TEXTO = 'texto';
    const NUMERO = 'numero';
    const BOOLEANO = 'booleano';
    const JSON = 'json';
    
    public static function getAll() {
        return [
            self::TEXTO,
            self::NUMERO,
            self::BOOLEANO,
            self::JSON
        ];
    }
}

// =====================================================
// FUNCIONES UTILITARIAS
// =====================================================

/**
 * Convierte nombres de campos de base de datos a camelCase para frontend
 * @param string $dbField Campo de la base de datos
 * @return string Campo en camelCase
 */
function toCamelCase($dbField) {
    return lcfirst(str_replace('_', '', ucwords($dbField, '_')));
}

/**
 * Convierte nombres de campos de frontend a snake_case para base de datos
 * @param string $frontendField Campo del frontend
 * @return string Campo en snake_case
 */
function toSnakeCase($frontendField) {
    return strtolower(preg_replace('/(?<!^)[A-Z]/', '_$0', $frontendField));
}

/**
 * Mapea un array de base de datos a formato frontend
 * @param array $dbArray Array de la base de datos
 * @return array Array para frontend
 */
function mapDbToFrontend($dbArray) {
    $frontendArray = [];
    foreach ($dbArray as $key => $value) {
        $frontendArray[toCamelCase($key)] = $value;
    }
    return $frontendArray;
}

/**
 * Mapea un array de frontend a formato base de datos
 * @param array $frontendArray Array del frontend
 * @return array Array para base de datos
 */
function mapFrontendToDb($frontendArray) {
    $dbArray = [];
    foreach ($frontendArray as $key => $value) {
        $dbArray[toSnakeCase($key)] = $value;
    }
    return $dbArray;
}

/**
 * Valida si una operación es válida
 * @param string $operacion Operación a validar
 * @return bool True si es válida
 */
function isValidOperacion($operacion) {
    return in_array($operacion, Operaciones::getAll());
}

/**
 * Valida si un estado de propiedad es válido
 * @param string $estado Estado a validar
 * @return bool True si es válido
 */
function isValidEstadoPropiedad($estado) {
    return in_array($estado, EstadosPropiedad::getAll());
}

/**
 * Valida si una moneda es válida
 * @param string $moneda Moneda a validar
 * @return bool True si es válida
 */
function isValidMoneda($moneda) {
    return in_array($moneda, Monedas::getAll());
}

// =====================================================
// CONFIGURACIONES POR DEFECTO
// =====================================================

class DefaultConfig {
    const PROPIEDADES_POR_PAGINA = 12;
    const MONEDA_PRINCIPAL = Monedas::USD;
    const MOSTRAR_PRECIOS = true;
    const REQUERIR_REGISTRO_CONTACTO = false;
    
    public static function getAll() {
        return [
            'propiedades_por_pagina' => self::PROPIEDADES_POR_PAGINA,
            'moneda_principal' => self::MONEDA_PRINCIPAL,
            'mostrar_precios' => self::MOSTRAR_PRECIOS,
            'requerir_registro_contacto' => self::REQUERIR_REGISTRO_CONTACTO
        ];
    }
}

// =====================================================
// NOMBRES DE TABLAS
// =====================================================

class TableNames {
    const PROPIEDADES = 'propiedades';
    const USUARIOS = 'usuarios';
    const TIPOS_PROPIEDAD = 'tipos_propiedad';
    const UBICACIONES = 'ubicaciones';
    const CARACTERISTICAS = 'caracteristicas';
    const PROPIEDAD_CARACTERISTICAS = 'propiedad_caracteristicas';
    const IMAGENES_PROPIEDADES = 'imagenes_propiedades';
    const BANNERS = 'banners';
    const CONTACTOS = 'contactos';
    const FAVORITOS = 'favoritos';
    const VISITAS_PROPIEDADES = 'visitas_propiedades';
    const HISTORIAL_PRECIOS = 'historial_precios';
    const CONFIGURACION_SISTEMA = 'configuracion_sistema';
}

// =====================================================
// CONSULTAS COMUNES
// =====================================================

class CommonQueries {
    /**
     * Obtiene propiedades con información completa
     */
    const PROPIEDADES_COMPLETAS = "
        SELECT p.*, 
               tp.nombre as tipo_propiedad_nombre, 
               tp.icono as tipo_propiedad_icono,
               u.nombre as usuario_nombre, 
               u.apellido as usuario_apellido,
               ub_ciudad.nombre as ubicacion_ciudad_nombre,
               ub_barrio.nombre as ubicacion_barrio_nombre
        FROM " . TableNames::PROPIEDADES . " p
        LEFT JOIN " . TableNames::TIPOS_PROPIEDAD . " tp ON p." . PropiedadFields::TIPO_PROPIEDAD_ID . " = tp.id
        LEFT JOIN " . TableNames::USUARIOS . " u ON p." . PropiedadFields::USUARIO_ID . " = u.id
        LEFT JOIN " . TableNames::UBICACIONES . " ub_ciudad ON p." . PropiedadFields::UBICACION_ID . " = ub_ciudad.id
        LEFT JOIN " . TableNames::UBICACIONES . " ub_barrio ON p." . PropiedadFields::UBICACION_BARRIO_ID . " = ub_barrio.id
        WHERE p." . PropiedadFields::ACTIVA . " = 1
    ";
    
    /**
     * Obtiene características de una propiedad
     */
    const CARACTERISTICAS_PROPIEDAD = "
        SELECT c." . CaracteristicaFields::NOMBRE . ", 
               pc." . PropiedadCaracteristicaFields::VALOR . "
        FROM " . TableNames::PROPIEDAD_CARACTERISTICAS . " pc
        JOIN " . TableNames::CARACTERISTICAS . " c ON pc." . PropiedadCaracteristicaFields::CARACTERISTICA_ID . " = c.id
        WHERE pc." . PropiedadCaracteristicaFields::PROPIEDAD_ID . " = ? 
          AND c." . CaracteristicaFields::ACTIVO . " = 1
        ORDER BY c." . CaracteristicaFields::NOMBRE . "
    ";
    
    /**
     * Obtiene ubicaciones jerárquicas
     */
    const UBICACIONES_JERARQUICAS = "
        SELECT u.*, 
               p." . UbicacionFields::NOMBRE . " as padre_nombre,
               p." . UbicacionFields::TIPO . " as padre_tipo
        FROM " . TableNames::UBICACIONES . " u
        LEFT JOIN " . TableNames::UBICACIONES . " p ON u." . UbicacionFields::PARENT_ID . " = p.id
        WHERE u." . UbicacionFields::ACTIVA . " = 1
        ORDER BY u." . UbicacionFields::TIPO . ", u." . UbicacionFields::NOMBRE . "
    ";
}
?>
