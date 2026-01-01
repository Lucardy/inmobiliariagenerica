/**
 * Utilidades para manejo de imágenes
 * Centraliza la construcción de URLs de imágenes usando variables de entorno
 */

import Logger from './logger.js';

/**
 * Construye la URL completa para una imagen
 * @param {string} ruta - Ruta de la imagen
 * @param {string} tipo - Tipo de imagen ('propiedades', 'banners', etc.)
 * @returns {string} URL completa de la imagen
 */
export const construirUrlImagen = (ruta, tipo = 'propiedades') => {
    if (!ruta) {
        Logger.warn('No se proporcionó ruta de imagen, usando placeholder');
        return '/placeholder-property.svg';
    }
    
    // Si ya es una URL completa (como Unsplash), devolverla tal como está
    if (ruta.startsWith('http')) {
        return ruta;
    }
    
    // Obtener la URL base de la API desde variables de entorno
    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api';
    
    // Si la ruta ya incluye 'uploads/', usar la URL base directamente
    if (ruta.startsWith('uploads/')) {
        const url = `${apiBaseUrl}/${ruta}`;
        return url;
    }
    
    // Si no, asumir que es solo el nombre del archivo y construir la ruta completa
    const url = `${apiBaseUrl}/uploads/${tipo}/${ruta}`;
    return url;
};

/**
 * Obtiene la imagen principal de una lista de imágenes
 * @param {Array} imagenes - Array de imágenes
 * @returns {string|null} Ruta de la imagen principal o null
 */
export const obtenerImagenPrincipal = (imagenes) => {
    if (!imagenes || !Array.isArray(imagenes) || imagenes.length === 0) {
        return null;
    }
    
    // Buscar imagen marcada como principal
    const imagenPrincipal = imagenes.find(img => img.es_principal);
    if (imagenPrincipal) {
        return imagenPrincipal.ruta;
    }
    
    // Si no hay imagen principal, usar la primera
    return imagenes[0].ruta;
};

/**
 * Valida si una URL de imagen es válida
 * @param {string} url - URL a validar
 * @returns {boolean} True si la URL es válida
 */
export const esUrlImagenValida = (url) => {
    if (!url || typeof url !== 'string') {
        return false;
    }
    
    // Verificar si es una URL válida
    try {
        new URL(url);
        return true;
    } catch {
        // Si no es una URL completa, verificar si es una ruta relativa válida
        return url.length > 0 && !url.includes('..');
    }
};

/**
 * Genera un placeholder para imágenes
 * @param {string} tipo - Tipo de placeholder ('propiedad', 'banner', etc.)
 * @returns {string} URL del placeholder
 */
export const obtenerPlaceholder = (tipo = 'propiedad') => {
    const placeholders = {
        propiedad: '/placeholder-property.svg',
        banner: '/placeholder-banner.svg',
        usuario: '/placeholder-user.svg',
        default: '/placeholder-property.svg'
    };
    
    return placeholders[tipo] || placeholders.default;
};

/**
 * Construye la URL de imagen con tamaño específico
 * @param {string} ruta - Ruta base de la imagen
 * @param {string} size - Tamaño deseado ('thumbnail', 'medium', 'large', 'original')
 * @param {string} tipo - Tipo de imagen ('propiedades', 'banners', etc.)
 * @param {boolean} preferWebP - Si preferir WebP cuando esté disponible
 * @returns {string} URL completa de la imagen con el tamaño especificado
 */
export const construirUrlImagenConTamaño = (ruta, size = 'medium', tipo = 'propiedades', preferWebP = true) => {
    if (!ruta) {
        return obtenerPlaceholder(tipo);
    }
    
    // Si ya es una URL completa, devolverla tal como está
    if (ruta.startsWith('http')) {
        return ruta;
    }
    
    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api';
    
    // Si la ruta ya incluye el tamaño, usarla directamente
    if (ruta.includes(`/${size}/`)) {
        if (ruta.startsWith('uploads/')) {
            return `${apiBaseUrl}/${ruta}`;
        }
        return `${apiBaseUrl}/uploads/${tipo}/${ruta}`;
    }
    
    // Extraer el nombre del archivo de la ruta
    const fileName = ruta.split('/').pop();
    
    // Si preferimos WebP y el navegador lo soporta, intentar usar WebP
    if (preferWebP && typeof window !== 'undefined') {
        const supportsWebP = document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0;
        if (supportsWebP) {
            const webpFileName = fileName.replace(/\.(jpg|jpeg|png)$/i, '.webp');
            const webpPath = `uploads/${tipo}/${size}/${webpFileName}`;
            // Nota: En producción, verificar si el archivo WebP existe antes de usarlo
            // Por ahora, intentamos usar WebP y si falla, el OptimizedImage manejará el fallback
        }
    }
    
    // Construir la ruta con el tamaño especificado
    const path = `uploads/${tipo}/${size}/${fileName}`;
    return `${apiBaseUrl}/${path}`;
};

/**
 * Obtiene la mejor URL de imagen según el tamaño de pantalla
 * @param {string} ruta - Ruta base de la imagen
 * @param {string} tipo - Tipo de imagen
 * @param {number} viewportWidth - Ancho del viewport (opcional, se detecta automáticamente)
 * @returns {string} URL optimizada según el tamaño de pantalla
 */
export const obtenerImagenResponsive = (ruta, tipo = 'propiedades', viewportWidth = null) => {
    if (!ruta) {
        return obtenerPlaceholder(tipo);
    }
    
    if (typeof window === 'undefined') {
        return construirUrlImagenConTamaño(ruta, 'medium', tipo);
    }
    
    const width = viewportWidth || window.innerWidth;
    
    // Seleccionar tamaño según viewport
    if (width < 480) {
        return construirUrlImagenConTamaño(ruta, 'thumbnail', tipo);
    } else if (width < 1024) {
        return construirUrlImagenConTamaño(ruta, 'medium', tipo);
    } else {
        return construirUrlImagenConTamaño(ruta, 'large', tipo);
    }
};
