/**
 * Sistema de constantes para operaciones de propiedades
 * Centraliza el mapeo de IDs, nombres y labels de operaciones
 * 
 * IDs basados en la base de datos:
 * - 1: Venta
 * - 2: Alquiler
 * - 3: Alquiler Temporal
 * - 4: Permuta
 */

// IDs de operaciones
export const OPERACIONES_IDS = {
    VENTA: '1',
    ALQUILER: '2',
    ALQUILER_TEMPORAL: '3',
    PERMUTA: '4'
};

// Nombres de operaciones (valores en BD)
export const OPERACIONES_NOMBRES = {
    VENTA: 'venta',
    ALQUILER: 'alquiler',
    ALQUILER_TEMPORAL: 'alquiler_temporal',
    PERMUTA: 'permuta'
};

// Labels de operaciones (para mostrar al usuario)
export const OPERACIONES_LABELS = {
    VENTA: 'Venta',
    ALQUILER: 'Alquiler',
    ALQUILER_TEMPORAL: 'Alquiler Temporal',
    PERMUTA: 'Permuta'
};

// Labels en minúsculas (para SEO y URLs)
export const OPERACIONES_LABELS_LOWER = {
    VENTA: 'venta',
    ALQUILER: 'alquiler',
    ALQUILER_TEMPORAL: 'alquiler temporal',
    PERMUTA: 'permuta'
};

// Mapeo de ID a Label (para uso en chips, filtros, etc.)
export const OPERACIONES_ID_TO_LABEL = {
    '1': OPERACIONES_LABELS.VENTA,
    '2': OPERACIONES_LABELS.ALQUILER,
    '3': OPERACIONES_LABELS.ALQUILER_TEMPORAL,
    '4': OPERACIONES_LABELS.PERMUTA
};

// Mapeo de ID a Label en minúsculas (para SEO)
export const OPERACIONES_ID_TO_LABEL_LOWER = {
    '1': OPERACIONES_LABELS_LOWER.VENTA,
    '2': OPERACIONES_LABELS_LOWER.ALQUILER,
    '3': OPERACIONES_LABELS_LOWER.ALQUILER_TEMPORAL,
    '4': OPERACIONES_LABELS_LOWER.PERMUTA
};

// Mapeo de nombre a Label (para compatibilidad con datos antiguos)
export const OPERACIONES_NOMBRE_TO_LABEL = {
    'venta': OPERACIONES_LABELS.VENTA,
    'alquiler': OPERACIONES_LABELS.ALQUILER,
    'alquiler_temporal': OPERACIONES_LABELS.ALQUILER_TEMPORAL,
    'temporal': OPERACIONES_LABELS.ALQUILER_TEMPORAL, // Alias
    'permuta': OPERACIONES_LABELS.PERMUTA
};

// Mapeo de ID a nombre (para uso en navegación, etc.)
export const OPERACIONES_ID_TO_NOMBRE = {
    '1': OPERACIONES_NOMBRES.VENTA,
    '2': OPERACIONES_NOMBRES.ALQUILER,
    '3': OPERACIONES_NOMBRES.ALQUILER_TEMPORAL,
    '4': OPERACIONES_NOMBRES.PERMUTA
};

// Mapeo de nombre a ID (para uso en navegación, etc.)
export const OPERACIONES_NOMBRE_TO_ID = {
    'venta': OPERACIONES_IDS.VENTA,
    'alquiler': OPERACIONES_IDS.ALQUILER,
    'alquiler_temporal': OPERACIONES_IDS.ALQUILER_TEMPORAL,
    'temporal': OPERACIONES_IDS.ALQUILER_TEMPORAL, // Alias
    'permuta': OPERACIONES_IDS.PERMUTA
};

/**
 * Obtiene el label de una operación por su ID
 * @param {string|number} operacionId - ID de la operación
 * @returns {string} Label de la operación o el ID si no se encuentra
 */
export const getOperacionLabelById = (operacionId) => {
    const id = String(operacionId);
    return OPERACIONES_ID_TO_LABEL[id] || id;
};

/**
 * Obtiene el label de una operación por su nombre
 * @param {string} operacionNombre - Nombre de la operación
 * @returns {string} Label de la operación o el nombre si no se encuentra
 */
export const getOperacionLabelByNombre = (operacionNombre) => {
    if (!operacionNombre) return '';
    const nombre = operacionNombre.toLowerCase();
    return OPERACIONES_NOMBRE_TO_LABEL[nombre] || operacionNombre;
};

/**
 * Obtiene el label en minúsculas de una operación por su ID (para SEO)
 * @param {string|number} operacionId - ID de la operación
 * @returns {string} Label en minúsculas o el ID si no se encuentra
 */
export const getOperacionLabelLowerById = (operacionId) => {
    const id = String(operacionId);
    return OPERACIONES_ID_TO_LABEL_LOWER[id] || id;
};

/**
 * Obtiene el ID de una operación por su nombre
 * @param {string} operacionNombre - Nombre de la operación
 * @returns {string} ID de la operación o null si no se encuentra
 */
export const getOperacionIdByNombre = (operacionNombre) => {
    if (!operacionNombre) return null;
    const nombre = operacionNombre.toLowerCase();
    return OPERACIONES_NOMBRE_TO_ID[nombre] || null;
};

/**
 * Obtiene el nombre de una operación por su ID
 * @param {string|number} operacionId - ID de la operación
 * @returns {string} Nombre de la operación o el ID si no se encuentra
 */
export const getOperacionNombreById = (operacionId) => {
    const id = String(operacionId);
    return OPERACIONES_ID_TO_NOMBRE[id] || id;
};

/**
 * Formatea una operación (compatibilidad con función existente)
 * @param {string} operacion - Nombre de la operación
 * @param {string} operacion_nombre - Nombre de la operación del backend (opcional)
 * @returns {string} Label formateado de la operación
 */
export const formatearOperacion = (operacion, operacion_nombre = null) => {
    // Si tenemos operacion_nombre del backend, usarlo directamente
    if (operacion_nombre) {
        return operacion_nombre.charAt(0).toUpperCase() + operacion_nombre.slice(1);
    }
    
    // Usar el mapeo centralizado
    return getOperacionLabelByNombre(operacion);
};

/**
 * Obtiene todas las operaciones como array de objetos
 * @returns {Array} Array de objetos con id, nombre, label
 */
export const getTodasLasOperaciones = () => {
    return [
        {
            id: OPERACIONES_IDS.VENTA,
            nombre: OPERACIONES_NOMBRES.VENTA,
            label: OPERACIONES_LABELS.VENTA,
            descripcion: 'Propiedades en venta'
        },
        {
            id: OPERACIONES_IDS.ALQUILER,
            nombre: OPERACIONES_NOMBRES.ALQUILER,
            label: OPERACIONES_LABELS.ALQUILER,
            descripcion: 'Propiedades en alquiler'
        },
        {
            id: OPERACIONES_IDS.ALQUILER_TEMPORAL,
            nombre: OPERACIONES_NOMBRES.ALQUILER_TEMPORAL,
            label: OPERACIONES_LABELS.ALQUILER_TEMPORAL,
            descripcion: 'Propiedades en alquiler temporal'
        },
        {
            id: OPERACIONES_IDS.PERMUTA,
            nombre: OPERACIONES_NOMBRES.PERMUTA,
            label: OPERACIONES_LABELS.PERMUTA,
            descripcion: 'Propiedades en permuta'
        }
    ];
};

