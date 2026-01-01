/**
 * Utilidad centralizada para manejo de errores
 * Proporciona funciones para manejar diferentes tipos de errores de forma consistente
 */

import Logger from './logger.js';

/**
 * Tipos de errores
 */
export const ERROR_TYPES = {
    NETWORK: 'network',           // Error de red (sin conexión, timeout, etc.)
    SERVER: 'server',             // Error del servidor (500, 502, etc.)
    CLIENT: 'client',             // Error del cliente (400, 401, 403, 404, etc.)
    VALIDATION: 'validation',     // Error de validación (422, etc.)
    UNAUTHORIZED: 'unauthorized', // Error de autenticación (401)
    FORBIDDEN: 'forbidden',       // Error de permisos (403)
    NOT_FOUND: 'not_found',       // Recurso no encontrado (404)
    UNKNOWN: 'unknown'            // Error desconocido
};

/**
 * Determina el tipo de error basado en la respuesta o el error
 * @param {Error|Object} error - Objeto de error
 * @returns {string} Tipo de error
 */
export const getErrorType = (error) => {
    // Error de red (sin respuesta del servidor)
    if (!error.response) {
        if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
            return ERROR_TYPES.NETWORK;
        }
        if (error.message?.includes('Network Error') || error.message?.includes('Failed to fetch')) {
            return ERROR_TYPES.NETWORK;
        }
        return ERROR_TYPES.NETWORK;
    }

    const status = error.response?.status;

    // Errores de autenticación
    if (status === 401) {
        return ERROR_TYPES.UNAUTHORIZED;
    }

    // Errores de permisos
    if (status === 403) {
        return ERROR_TYPES.FORBIDDEN;
    }

    // Recurso no encontrado
    if (status === 404) {
        return ERROR_TYPES.NOT_FOUND;
    }

    // Errores de validación
    if (status === 422 || status === 400) {
        return ERROR_TYPES.VALIDATION;
    }

    // Errores del servidor
    if (status >= 500) {
        return ERROR_TYPES.SERVER;
    }

    // Errores del cliente
    if (status >= 400) {
        return ERROR_TYPES.CLIENT;
    }

    return ERROR_TYPES.UNKNOWN;
};

/**
 * Extrae el mensaje de error de la respuesta
 * @param {Error|Object} error - Objeto de error
 * @returns {string} Mensaje de error
 */
export const getErrorMessage = (error) => {
    // Si hay un mensaje en la respuesta del servidor
    if (error.response?.data?.message) {
        return error.response.data.message;
    }

    // Si hay un mensaje de error general
    if (error.response?.data?.error) {
        return error.response.data.error;
    }

    // Si hay errores de validación
    if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        if (typeof errors === 'object') {
            const firstError = Object.values(errors)[0];
            if (Array.isArray(firstError)) {
                return firstError[0];
            }
            return firstError;
        }
    }

    // Mensaje por defecto según el tipo de error
    const errorType = getErrorType(error);
    return getDefaultErrorMessage(errorType);
};

/**
 * Obtiene un mensaje de error por defecto según el tipo
 * @param {string} errorType - Tipo de error
 * @returns {string} Mensaje de error
 */
export const getDefaultErrorMessage = (errorType) => {
    const messages = {
        [ERROR_TYPES.NETWORK]: 'Error de conexión. Por favor, verifica tu conexión a internet e intenta nuevamente.',
        [ERROR_TYPES.SERVER]: 'Error del servidor. Por favor, intenta nuevamente más tarde. Si el problema persiste, contacta al soporte.',
        [ERROR_TYPES.CLIENT]: 'Error en la solicitud. Por favor, verifica los datos e intenta nuevamente.',
        [ERROR_TYPES.VALIDATION]: 'Los datos proporcionados no son válidos. Por favor, revisa el formulario y corrige los errores.',
        [ERROR_TYPES.UNAUTHORIZED]: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
        [ERROR_TYPES.FORBIDDEN]: 'No tienes permisos para realizar esta acción.',
        [ERROR_TYPES.NOT_FOUND]: 'El recurso solicitado no fue encontrado.',
        [ERROR_TYPES.UNKNOWN]: 'Ha ocurrido un error inesperado. Por favor, intenta nuevamente.'
    };

    return messages[errorType] || messages[ERROR_TYPES.UNKNOWN];
};

/**
 * Determina si un error es recuperable (puede reintentarse)
 * @param {Error|Object} error - Objeto de error
 * @returns {boolean} True si el error es recuperable
 */
export const isRetryableError = (error) => {
    const errorType = getErrorType(error);
    
    // Errores de red son recuperables
    if (errorType === ERROR_TYPES.NETWORK) {
        return true;
    }

    // Errores del servidor (500-599) son recuperables
    if (errorType === ERROR_TYPES.SERVER) {
        return true;
    }

    // Errores de timeout son recuperables
    if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        return true;
    }

    return false;
};

/**
 * Formatea un error para logging
 * @param {Error|Object} error - Objeto de error
 * @param {string} context - Contexto donde ocurrió el error
 * @returns {Object} Objeto formateado para logging
 */
export const formatErrorForLogging = (error, context = '') => {
    const errorType = getErrorType(error);
    const message = getErrorMessage(error);

    return {
        type: errorType,
        message: message,
        context: context,
        status: error.response?.status,
        statusText: error.response?.statusText,
        url: error.config?.url || error.request?.responseURL,
        method: error.config?.method?.toUpperCase(),
        data: error.response?.data,
        stack: error.stack,
        timestamp: new Date().toISOString()
    };
};

/**
 * Maneja un error y retorna información estructurada
 * @param {Error|Object} error - Objeto de error
 * @param {string} context - Contexto donde ocurrió el error
 * @param {Object} options - Opciones adicionales
 * @returns {Object} Información del error
 */
export const handleError = (error, context = '', options = {}) => {
    const {
        logError = true,
        throwError = false
    } = options;

    const errorType = getErrorType(error);
    const message = getErrorMessage(error);
    const retryable = isRetryableError(error);

    // Logging estructurado
    if (logError) {
        const errorInfo = formatErrorForLogging(error, context);
        Logger.error(`Error en ${context}:`, errorInfo);
    }

    const errorInfo = {
        type: errorType,
        message: message,
        retryable: retryable,
        originalError: error,
        status: error.response?.status,
        data: error.response?.data
    };

    if (throwError) {
        throw errorInfo;
    }

    return errorInfo;
};

/**
 * Maneja errores de API y muestra notificaciones apropiadas
 * @param {Error|Object} error - Objeto de error
 * @param {Function} showError - Función para mostrar error (Toast)
 * @param {Function} showWarning - Función para mostrar advertencia (Toast)
 * @param {string} context - Contexto donde ocurrió el error
 * @param {Object} options - Opciones adicionales
 */
export const handleApiError = (error, showError, showWarning, context = '', options = {}) => {
    const {
        customMessages = {},
        logError = true,
        showNotification = true
    } = options;

    const errorType = getErrorType(error);
    let message = getErrorMessage(error);

    // Usar mensaje personalizado si existe
    if (customMessages[errorType]) {
        message = customMessages[errorType];
    } else if (customMessages[error.response?.status]) {
        message = customMessages[error.response.status];
    }

    // Logging
    if (logError) {
        const errorInfo = formatErrorForLogging(error, context);
        Logger.error(`API Error en ${context}:`, errorInfo);
    }

    // Mostrar notificación
    if (showNotification) {
        // Errores de red o servidor: mostrar como warning (pueden ser temporales)
        if (errorType === ERROR_TYPES.NETWORK || errorType === ERROR_TYPES.SERVER) {
            showWarning(message);
        } else {
            // Otros errores: mostrar como error
            showError(message);
        }
    }

    return {
        type: errorType,
        message: message,
        retryable: isRetryableError(error),
        status: error.response?.status,
        data: error.response?.data
    };
};

/**
 * Maneja errores de validación y retorna los errores formateados
 * @param {Error|Object} error - Objeto de error
 * @returns {Object} Objeto con errores por campo
 */
export const handleValidationError = (error) => {
    if (error.response?.data?.errors) {
        return error.response.data.errors;
    }

    if (error.response?.data?.message) {
        return { _general: error.response.data.message };
    }

    return { _general: 'Error de validación. Por favor, revisa el formulario.' };
};

/**
 * Crea un mensaje de error amigable para el usuario
 * @param {Error|Object} error - Objeto de error
 * @param {string} action - Acción que se estaba realizando (ej: "crear propiedad")
 * @returns {string} Mensaje amigable
 */
export const getUserFriendlyMessage = (error, action = '') => {
    const errorType = getErrorType(error);
    const baseMessage = getErrorMessage(error);

    // Si el mensaje del servidor ya es amigable, usarlo
    if (error.response?.data?.message && !error.response.data.message.includes('SQL') && !error.response.data.message.includes('database')) {
        return baseMessage;
    }

    // Crear mensajes amigables según el tipo de error
    if (action) {
        const actionMessages = {
            [ERROR_TYPES.NETWORK]: `No se pudo ${action} debido a un problema de conexión. Por favor, verifica tu internet e intenta nuevamente.`,
            [ERROR_TYPES.SERVER]: `No se pudo ${action} debido a un error del servidor. Por favor, intenta nuevamente más tarde.`,
            [ERROR_TYPES.VALIDATION]: `No se pudo ${action}. Por favor, revisa los datos del formulario y corrige los errores.`,
            [ERROR_TYPES.UNAUTHORIZED]: `No se pudo ${action}. Tu sesión ha expirado. Por favor, inicia sesión nuevamente.`,
            [ERROR_TYPES.FORBIDDEN]: `No tienes permisos para ${action}.`,
            [ERROR_TYPES.NOT_FOUND]: `No se pudo ${action}. El recurso solicitado no fue encontrado.`,
            [ERROR_TYPES.UNKNOWN]: `No se pudo ${action}. Ha ocurrido un error inesperado.`
        };

        return actionMessages[errorType] || actionMessages[ERROR_TYPES.UNKNOWN];
    }

    return baseMessage;
};

export default {
    ERROR_TYPES,
    getErrorType,
    getErrorMessage,
    getDefaultErrorMessage,
    isRetryableError,
    formatErrorForLogging,
    handleError,
    handleApiError,
    handleValidationError,
    getUserFriendlyMessage
};


