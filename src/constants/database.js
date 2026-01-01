// =====================================================
// CONSTANTES DE BASE DE DATOS - FRONTEND
// =====================================================

// 🏠 PROPIEDADES
export const PROPIEDAD_FIELDS = {
    // Identificación
    ID: 'id',
    CODIGO_PROPIEDAD: 'codigo_propiedad',
    
    // Relaciones
    USUARIO_ID: 'usuario_id',
    TIPO_PROPIEDAD_ID: 'tipo_propiedad_id',
    
    // Información básica
    TITULO: 'titulo',
    DESCRIPCION: 'descripcion',
    OPERACION: 'operacion',
    ESTADO: 'estado',
    
    // Precios
    PRECIO: 'precio',
    MONEDA: 'moneda',
    PRECIO_OFERTA: 'precio_oferta',
    EXPENSAS: 'expensas',
    
    // Ubicación
    PROVINCIA: 'provincia',
    CIUDAD: 'ciudad',
    BARRIO: 'barrio',
    DIRECCION: 'direccion',
    UBICACION_ID: 'ubicacion_id',
    UBICACION_BARRIO_ID: 'ubicacion_barrio_id',
    
    // Características físicas
    METROS_CUADRADOS: 'metros_cuadrados',
    HABITACIONES: 'habitaciones',
    BANOS: 'banos',
    AMBIENTES: 'ambientes',
    ANO_CONSTRUCCION: 'ano_construccion',
    
    // Disponibilidad y contacto
    DISPONIBLE_DESDE: 'disponible_desde',
    CONTACTO_TELEFONO: 'contacto_telefono',
    CONTACTO_EMAIL: 'contacto_email',
    
    // Estados
    ACTIVA: 'activa',
    DESTACADA: 'destacada',
    DESTACADA_HASTA: 'destacada_hasta',
    
    // Timestamps
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// 👤 USUARIOS
export const USUARIO_FIELDS = {
    ID: 'id',
    NOMBRE: 'nombre',
    APELLIDO: 'apellido',
    EMAIL: 'email',
    PASSWORD: 'password',
    TELEFONO: 'telefono',
    AVATAR: 'avatar',
    FECHA_NACIMIENTO: 'fecha_nacimiento',
    DIRECCION: 'direccion',
    DOCUMENTO_TIPO: 'documento_tipo',
    DOCUMENTO_NUMERO: 'documento_numero',
    ROL: 'rol',
    ACTIVO: 'activo',
    EMAIL_VERIFICADO: 'email_verificado',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// 🏘️ TIPOS DE PROPIEDAD
export const TIPO_PROPIEDAD_FIELDS = {
    ID: 'id',
    NOMBRE: 'nombre',
    DESCRIPCION: 'descripcion',
    ICONO: 'icono',
    ACTIVO: 'activo',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// 📍 UBICACIONES
export const UBICACION_FIELDS = {
    ID: 'id',
    NOMBRE: 'nombre',
    TIPO: 'tipo',
    PARENT_ID: 'parent_id',
    CODIGO_POSTAL: 'codigo_postal',
    CODIGO_POSTAL_PRINCIPAL: 'codigo_postal_principal',
    DESCRIPCION: 'descripcion',
    ZONA_HORARIA: 'zona_horaria',
    ACTIVA: 'activa',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// 📋 CARACTERÍSTICAS
export const CARACTERISTICA_FIELDS = {
    ID: 'id',
    NOMBRE: 'nombre',
    DESCRIPCION: 'descripcion',
    TIPO: 'tipo',
    ACTIVO: 'activo',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// 🔗 PROPIEDAD CARACTERÍSTICAS
export const PROPIEDAD_CARACTERISTICA_FIELDS = {
    ID: 'id',
    PROPIEDAD_ID: 'propiedad_id',
    CARACTERISTICA_ID: 'caracteristica_id',
    VALOR: 'valor',
    CREATED_AT: 'created_at'
};

// 🖼️ IMÁGENES
export const IMAGEN_FIELDS = {
    ID: 'id',
    PROPIEDAD_ID: 'propiedad_id',
    URL: 'url',
    TITULO: 'titulo',
    DESCRIPCION: 'descripcion',
    ORDEN: 'orden',
    PRINCIPAL: 'principal',
    ACTIVA: 'activa',
    CREATED_AT: 'created_at'
};

// 📢 BANNERS
export const BANNER_FIELDS = {
    ID: 'id',
    TITULO: 'titulo',
    DESCRIPCION: 'descripcion',
    IMAGEN_URL: 'imagen_url',
    ENLACE: 'enlace',
    ORDEN: 'orden',
    ACTIVO: 'activo',
    FECHA_INICIO: 'fecha_inicio',
    FECHA_FIN: 'fecha_fin',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// 📞 CONTACTOS
export const CONTACTO_FIELDS = {
    ID: 'id',
    NOMBRE: 'nombre',
    EMAIL: 'email',
    TELEFONO: 'telefono',
    MENSAJE: 'mensaje',
    PROPIEDAD_ID: 'propiedad_id',
    ESTADO: 'estado',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// ❤️ FAVORITOS
export const FAVORITO_FIELDS = {
    ID: 'id',
    USUARIO_ID: 'usuario_id',
    PROPIEDAD_ID: 'propiedad_id',
    CREATED_AT: 'created_at'
};

// 👁️ VISITAS
export const VISITA_FIELDS = {
    ID: 'id',
    PROPIEDAD_ID: 'propiedad_id',
    USUARIO_ID: 'usuario_id',
    IP_ADDRESS: 'ip_address',
    USER_AGENT: 'user_agent',
    FECHA_VISITA: 'fecha_visita'
};

// 💰 HISTORIAL PRECIOS
export const HISTORIAL_PRECIO_FIELDS = {
    ID: 'id',
    PROPIEDAD_ID: 'propiedad_id',
    PRECIO_ANTERIOR: 'precio_anterior',
    PRECIO_NUEVO: 'precio_nuevo',
    FECHA_CAMBIO: 'fecha_cambio',
    MOTIVO_CAMBIO: 'motivo_cambio',
    USUARIO_ID: 'usuario_id'
};

// ⚙️ CONFIGURACIÓN
export const CONFIGURACION_FIELDS = {
    ID: 'id',
    CLAVE: 'clave',
    VALOR: 'valor',
    DESCRIPCION: 'descripcion',
    TIPO: 'tipo',
    ACTIVO: 'activo',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
};

// =====================================================
// ENUMS Y VALORES CONSTANTES
// =====================================================

// Operaciones de propiedades
export const OPERACIONES = {
    VENTA: 'venta',
    ALQUILER: 'alquiler',
    ALQUILER_TEMPORAL: 'alquiler_temporal'
};

// Estados de propiedades
export const ESTADOS_PROPIEDAD = {
    DISPONIBLE: 'disponible',
    RESERVADA: 'reservada',
    VENDIDA: 'vendida',
    ALQUILADA: 'alquilada'
};

// Monedas
export const MONEDAS = {
    USD: 'USD',
    ARS: 'ARS',
    EUR: 'EUR'
};

// Roles de usuario
export const ROLES_USUARIO = {
    ADMIN: 'admin',
    AGENTE: 'agente',
    CLIENTE: 'cliente'
};

// Tipos de ubicación
export const TIPOS_UBICACION = {
    PROVINCIA: 'provincia',
    CIUDAD: 'ciudad',
    BARRIO: 'barrio'
};

// Tipos de característica
export const TIPOS_CARACTERISTICA = {
    TEXTO: 'texto',
    NUMERO: 'numero',
    BOOLEANO: 'booleano',
    LISTA: 'lista'
};

// Estados de contacto
export const ESTADOS_CONTACTO = {
    NUEVO: 'nuevo',
    EN_PROCESO: 'en_proceso',
    RESPONDIDO: 'respondido',
    CERRADO: 'cerrado'
};

// Tipos de documento
export const TIPOS_DOCUMENTO = {
    DNI: 'DNI',
    CUIL: 'CUIL',
    CUIT: 'CUIT',
    PASAPORTE: 'PASAPORTE'
};

// Tipos de configuración
export const TIPOS_CONFIGURACION = {
    TEXTO: 'texto',
    NUMERO: 'numero',
    BOOLEANO: 'booleano',
    JSON: 'json'
};

// =====================================================
// FUNCIONES UTILITARIAS
// =====================================================

/**
 * Convierte nombres de campos de base de datos a camelCase para frontend
 * @param {string} dbField - Campo de la base de datos
 * @returns {string} Campo en camelCase
 */
export const toCamelCase = (dbField) => {
    return dbField.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
};

/**
 * Convierte nombres de campos de frontend a snake_case para base de datos
 * @param {string} frontendField - Campo del frontend
 * @returns {string} Campo en snake_case
 */
export const toSnakeCase = (frontendField) => {
    return frontendField.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
};

/**
 * Mapea un objeto de base de datos a formato frontend
 * @param {Object} dbObject - Objeto de la base de datos
 * @returns {Object} Objeto para frontend
 */
export const mapDbToFrontend = (dbObject) => {
    const frontendObject = {};
    Object.keys(dbObject).forEach(key => {
        frontendObject[toCamelCase(key)] = dbObject[key];
    });
    return frontendObject;
};

/**
 * Mapea un objeto de frontend a formato base de datos
 * @param {Object} frontendObject - Objeto del frontend
 * @returns {Object} Objeto para base de datos
 */
export const mapFrontendToDb = (frontendObject) => {
    const dbObject = {};
    Object.keys(frontendObject).forEach(key => {
        dbObject[toSnakeCase(key)] = frontendObject[key];
    });
    return dbObject;
};

/**
 * Valida si una operación es válida
 * @param {string} operacion - Operación a validar
 * @returns {boolean} True si es válida
 */
export const isValidOperacion = (operacion) => {
    return Object.values(OPERACIONES).includes(operacion);
};

/**
 * Valida si un estado de propiedad es válido
 * @param {string} estado - Estado a validar
 * @returns {boolean} True si es válido
 */
export const isValidEstadoPropiedad = (estado) => {
    return Object.values(ESTADOS_PROPIEDAD).includes(estado);
};

/**
 * Valida si una moneda es válida
 * @param {string} moneda - Moneda a validar
 * @returns {boolean} True si es válida
 */
export const isValidMoneda = (moneda) => {
    return Object.values(MONEDAS).includes(moneda);
};

/**
 * Obtiene el label de una operación
 * @param {string} operacion - Operación
 * @returns {string} Label de la operación
 */
export const getOperacionLabel = (operacion) => {
    const labels = {
        [OPERACIONES.VENTA]: 'Venta',
        [OPERACIONES.ALQUILER]: 'Alquiler',
        [OPERACIONES.ALQUILER_TEMPORAL]: 'Alquiler Temporal'
    };
    return labels[operacion] || operacion;
};

/**
 * Obtiene el label de un estado de propiedad
 * @param {string} estado - Estado
 * @returns {string} Label del estado
 */
export const getEstadoPropiedadLabel = (estado) => {
    const labels = {
        [ESTADOS_PROPIEDAD.DISPONIBLE]: 'Disponible',
        [ESTADOS_PROPIEDAD.RESERVADA]: 'Reservada',
        [ESTADOS_PROPIEDAD.VENDIDA]: 'Vendida',
        [ESTADOS_PROPIEDAD.ALQUILADA]: 'Alquilada'
    };
    return labels[estado] || estado;
};

/**
 * Obtiene el label de una moneda
 * @param {string} moneda - Moneda
 * @returns {string} Label de la moneda
 */
export const getMonedaLabel = (moneda) => {
    const labels = {
        [MONEDAS.USD]: 'Dólares',
        [MONEDAS.ARS]: 'Pesos',
        [MONEDAS.EUR]: 'Euros'
    };
    return labels[moneda] || moneda;
};

/**
 * Obtiene el símbolo de una moneda
 * @param {string} moneda - Moneda
 * @returns {string} Símbolo de la moneda
 */
export const getMonedaSymbol = (moneda) => {
    const symbols = {
        [MONEDAS.USD]: '$',
        [MONEDAS.ARS]: '$',
        [MONEDAS.EUR]: '€'
    };
    return symbols[moneda] || moneda;
};

// =====================================================
// CONFIGURACIONES POR DEFECTO
// =====================================================

export const DEFAULT_CONFIG = {
    PROPIEDADES_POR_PAGINA: 12,
    MONEDA_PRINCIPAL: MONEDAS.USD,
    MOSTRAR_PRECIOS: true,
    REQUERIR_REGISTRO_CONTACTO: false
};

// =====================================================
// EXPORTACIÓN POR DEFECTO
// =====================================================

export default {
    PROPIEDAD_FIELDS,
    USUARIO_FIELDS,
    TIPO_PROPIEDAD_FIELDS,
    UBICACION_FIELDS,
    CARACTERISTICA_FIELDS,
    PROPIEDAD_CARACTERISTICA_FIELDS,
    IMAGEN_FIELDS,
    BANNER_FIELDS,
    CONTACTO_FIELDS,
    FAVORITO_FIELDS,
    VISITA_FIELDS,
    HISTORIAL_PRECIO_FIELDS,
    CONFIGURACION_FIELDS,
    OPERACIONES,
    ESTADOS_PROPIEDAD,
    MONEDAS,
    ROLES_USUARIO,
    TIPOS_UBICACION,
    TIPOS_CARACTERISTICA,
    ESTADOS_CONTACTO,
    TIPOS_DOCUMENTO,
    TIPOS_CONFIGURACION,
    toCamelCase,
    toSnakeCase,
    mapDbToFrontend,
    mapFrontendToDb,
    isValidOperacion,
    isValidEstadoPropiedad,
    isValidMoneda,
    getOperacionLabel,
    getEstadoPropiedadLabel,
    getMonedaLabel,
    getMonedaSymbol,
    DEFAULT_CONFIG
};
