/**
 * Utilidades para trabajar con características de propiedades
 */

/**
 * Extrae las características principales de una propiedad desde el nuevo sistema de características agrupadas
 * @param {Object} propiedad - Objeto de la propiedad
 * @returns {Object} Objeto con las características principales extraídas
 */
export const extraerCaracteristicasPrincipales = (propiedad) => {
    const caracteristicasPrincipales = {
        habitaciones: null,
        banos: null,
        metros_cuadrados: null,
        ambientes: null
    };

    // Si tenemos las características en el formato antiguo, usarlas
    if (propiedad.habitaciones || propiedad.banos || propiedad.metros_cuadrados || propiedad.ambientes) {
        caracteristicasPrincipales.habitaciones = propiedad.habitaciones;
        caracteristicasPrincipales.banos = propiedad.banos;
        caracteristicasPrincipales.metros_cuadrados = propiedad.metros_cuadrados;
        caracteristicasPrincipales.ambientes = propiedad.ambientes;
    }

    // Si tenemos el nuevo sistema de características, extraerlas
    if (propiedad.caracteristicas && Array.isArray(propiedad.caracteristicas)) {
        propiedad.caracteristicas.forEach(caracteristica => {
            const nombre = caracteristica.nombre.toLowerCase();
            const valor = caracteristica.valor;

            // Buscar habitaciones
            if (nombre.includes('habitacion') || nombre.includes('habitaciones') || nombre.includes('recamara') || nombre.includes('cuarto') || nombre.includes('pieza')) {
                caracteristicasPrincipales.habitaciones = valor;
            }
            
            // Buscar baños
            if (nombre.includes('baño') || nombre.includes('baños') || nombre.includes('bano') || nombre.includes('banos')) {
                caracteristicasPrincipales.banos = valor;
            }
            
            // Buscar metros cuadrados
            if (nombre.includes('metro') || nombre.includes('metros') || nombre.includes('superficie') || nombre.includes('área') || nombre.includes('area')) {
                caracteristicasPrincipales.metros_cuadrados = valor;
            }
            
            // Buscar ambientes
            if (nombre.includes('ambiente') || nombre.includes('ambientes') || nombre.includes('cocina') || nombre.includes('comedor') || nombre.includes('living')) {
                caracteristicasPrincipales.ambientes = valor;
            }
        });
    }

    return caracteristicasPrincipales;
};

/**
 * Extrae solo las características básicas (sin ambientes) para tarjetas más compactas
 * @param {Object} propiedad - Objeto de la propiedad
 * @returns {Object} Objeto con las características básicas extraídas
 */
export const extraerCaracteristicasBasicas = (propiedad) => {
    const caracteristicasPrincipales = extraerCaracteristicasPrincipales(propiedad);
    
    // Solo retornar las características más importantes para tarjetas
    return {
        habitaciones: caracteristicasPrincipales.habitaciones,
        banos: caracteristicasPrincipales.banos,
        metros_cuadrados: caracteristicasPrincipales.metros_cuadrados
    };
};

/**
 * Formatea las características para mostrar en tarjetas
 * @param {Object} caracteristicas - Características extraídas
 * @returns {Array} Array de características formateadas para mostrar
 */
export const formatearCaracteristicasParaTarjeta = (caracteristicas) => {
    const formateadas = [];
    
    if (caracteristicas.habitaciones) {
        formateadas.push({
            icono: 'FaBed',
            texto: `${caracteristicas.habitaciones} hab.`,
            valor: caracteristicas.habitaciones
        });
    }
    
    if (caracteristicas.banos) {
        formateadas.push({
            icono: 'FaBath',
            texto: `${caracteristicas.banos} baños`,
            valor: caracteristicas.banos
        });
    }
    
    if (caracteristicas.metros_cuadrados) {
        formateadas.push({
            icono: 'FaRulerCombined',
            texto: `${caracteristicas.metros_cuadrados}m²`,
            valor: caracteristicas.metros_cuadrados
        });
    }
    
    if (caracteristicas.ambientes) {
        formateadas.push({
            icono: 'FaDoorOpen',
            texto: `${caracteristicas.ambientes} amb.`,
            valor: caracteristicas.ambientes
        });
    }
    
    return formateadas;
};
