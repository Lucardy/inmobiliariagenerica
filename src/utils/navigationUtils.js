/**
 * Utilidades para navegación y operaciones
 * Centraliza el mapeo de operaciones y funciones de navegación
 */

/**
 * Obtiene el ID de una operación por su nombre
 * @param {Array} operacionesConPropiedades - Array de operaciones
 * @param {string} nombreOperacion - Nombre de la operación ('venta', 'alquiler', etc.)
 * @param {number} fallbackId - ID de fallback si no se encuentra
 * @returns {number} ID de la operación
 */
export const obtenerIdOperacion = (operacionesConPropiedades, nombreOperacion, fallbackId) => {
    const operacion = operacionesConPropiedades.find(op => op.nombre === nombreOperacion);
    return operacion ? operacion.id : fallbackId;
};

/**
 * Construye la URL de propiedades con filtros
 * @param {Object} params - Parámetros de filtro
 * @param {number} params.tipo_propiedad - ID del tipo de propiedad (opcional)
 * @param {number} params.operacion - ID de la operación (opcional)
 * @returns {string} URL construida
 */
export const construirUrlPropiedades = (params = {}) => {
    const searchParams = new URLSearchParams();
    
    if (params.tipo_propiedad) {
        searchParams.append('tipo_propiedad', params.tipo_propiedad);
    }
    
    if (params.operacion) {
        searchParams.append('operacion', params.operacion);
    }
    
    const queryString = searchParams.toString();
    return `/propiedades${queryString ? `?${queryString}` : ''}`;
};

/**
 * Navega a una sección, ya sea haciendo scroll o navegando a la página principal
 * @param {Function} navigate - Función de navegación de react-router
 * @param {string} locationPathname - Pathname actual
 * @param {string} sectionId - ID de la sección a la que hacer scroll
 * @param {Function} onNavigate - Callback después de navegar
 */
export const navegarASeccion = (navigate, locationPathname, sectionId, onNavigate) => {
    if (onNavigate) {
        onNavigate();
    }
    
    // Si estamos en la página principal, hacer scroll a la sección
    if (locationPathname === '/') {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    } else {
        // Si estamos en otra página, navegar a la página principal y luego hacer scroll
        navigate('/');
        setTimeout(() => {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }, 100);
    }
};

