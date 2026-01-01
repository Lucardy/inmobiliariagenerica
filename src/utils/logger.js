/**
 * Sistema de logging condicional
 * Solo muestra logs en desarrollo
 */

const isDevelopment = import.meta.env.MODE === 'development';
// Solo mostrar logs si VITE_APP_DEBUG está explícitamente en 'true'
// En producción, no mostrar logs a menos que VITE_APP_DEBUG esté activado
const isDebugEnabled = import.meta.env.VITE_APP_DEBUG === 'true';

class Logger {
    static log(message, ...args) {
        if (isDebugEnabled) {
            console.log(`[${new Date().toISOString()}] ${message}`, ...args);
        }
    }

    static warn(message, ...args) {
        if (isDebugEnabled) {
            console.warn(`[${new Date().toISOString()}] WARNING: ${message}`, ...args);
        }
    }

    static error(message, ...args) {
        // Los errores siempre se muestran
        console.error(`[${new Date().toISOString()}] ERROR: ${message}`, ...args);
    }

    static info(message, ...args) {
        if (isDebugEnabled) {
            console.info(`[${new Date().toISOString()}] INFO: ${message}`, ...args);
        }
    }

    static debug(message, ...args) {
        if (isDebugEnabled) {
            console.debug(`[${new Date().toISOString()}] DEBUG: ${message}`, ...args);
        }
    }

    // Método para logs específicos de desarrollo
    static dev(message, ...args) {
        // Solo mostrar logs de desarrollo si VITE_APP_DEBUG está activado
        if (isDebugEnabled) {
            console.log(`[DEV] ${message}`, ...args);
        }
    }
}

export default Logger;
