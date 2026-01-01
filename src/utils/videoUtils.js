/**
 * Utilidades para manejar videos de propiedades
 */

/**
 * Construye la URL completa de un video
 * @param {string} ruta - Ruta relativa del video
 * @returns {string} URL completa del video
 */
export const construirUrlVideo = (ruta) => {
    if (!ruta) return null;
    
    // Si ya es una URL completa, retornarla
    if (ruta.startsWith('http://') || ruta.startsWith('https://')) {
        return ruta;
    }
    
    // Construir URL completa
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api';
    return `${apiUrl}/${ruta}`;
};

/**
 * Obtiene el video principal de una lista de videos
 * @param {Array} videos - Array de videos
 * @returns {Object|null} Video principal o null
 */
export const obtenerVideoPrincipal = (videos) => {
    if (!videos || !Array.isArray(videos) || videos.length === 0) {
        return null;
    }
    
    // Buscar video con orden 0 o el primero
    const videoPrincipal = videos.find(v => v.orden === 0) || videos[0];
    return videoPrincipal;
};

/**
 * Extrae el ID de video de YouTube desde una URL
 * @param {string} url - URL de YouTube
 * @returns {string|null} ID del video o null
 */
export const extraerIdYouTube = (url) => {
    if (!url) return null;
    
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
};

/**
 * Extrae el ID de video de Vimeo desde una URL
 * @param {string} url - URL de Vimeo
 * @returns {string|null} ID del video o null
 */
export const extraerIdVimeo = (url) => {
    if (!url) return null;
    
    const regex = /vimeo\.com\/(?:.*\/)?(\d+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
};

/**
 * Obtiene la URL de embed de YouTube
 * @param {string} url - URL de YouTube
 * @returns {string|null} URL de embed o null
 */
export const obtenerEmbedYouTube = (url) => {
    const videoId = extraerIdYouTube(url);
    if (!videoId) return null;
    return `https://www.youtube.com/embed/${videoId}`;
};

/**
 * Obtiene la URL de embed de Vimeo
 * @param {string} url - URL de Vimeo
 * @returns {string|null} URL de embed o null
 */
export const obtenerEmbedVimeo = (url) => {
    const videoId = extraerIdVimeo(url);
    if (!videoId) return null;
    return `https://player.vimeo.com/video/${videoId}`;
};

/**
 * Obtiene la URL de embed de un video externo
 * @param {Object} video - Objeto de video
 * @returns {string|null} URL de embed o null
 */
export const obtenerEmbedVideo = (video) => {
    if (!video || !video.es_url_externa || !video.url_externa) {
        return null;
    }
    
    const url = video.url_externa;
    
    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        return obtenerEmbedYouTube(url);
    }
    
    // Vimeo
    if (url.includes('vimeo.com')) {
        return obtenerEmbedVimeo(url);
    }
    
    return null;
};

/**
 * Obtiene la miniatura de un video
 * @param {Object} video - Objeto de video
 * @returns {string|null} URL de la miniatura o null
 */
export const obtenerThumbnailVideo = (video) => {
    if (!video) return null;
    
    // Si tiene thumbnail definido, usarlo
    if (video.thumbnail) {
        return video.thumbnail;
    }
    
    // Si es YouTube
    if (video.es_url_externa && video.url_externa) {
        const youtubeId = extraerIdYouTube(video.url_externa);
        if (youtubeId) {
            return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
        }
        
        // Si es Vimeo
        const vimeoId = extraerIdVimeo(video.url_externa);
        if (vimeoId) {
            return `https://vumbnail.com/${vimeoId}.jpg`;
        }
    }
    
    return null;
};

export default {
    construirUrlVideo,
    obtenerVideoPrincipal,
    extraerIdYouTube,
    extraerIdVimeo,
    obtenerEmbedYouTube,
    obtenerEmbedVimeo,
    obtenerEmbedVideo,
    obtenerThumbnailVideo
};

