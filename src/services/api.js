import axios from 'axios';
import { PROPIEDAD_FIELDS, OPERACIONES, ESTADOS_PROPIEDAD } from '@constants/database.js';
import Logger from '../utils/logger.js';
import { handleApiError, ERROR_TYPES, getErrorType } from '../utils/errorHandler.js';

// Configuración base de Axios
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api',
    timeout: 30000, // 30 segundos para operaciones complejas
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: false
});

Logger.dev('API Base URL configurada:', import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api');



// Interceptor para agregar token de autenticación
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // NO establecer Content-Type si es FormData - Axios lo maneja automáticamente
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const errorType = getErrorType(error);
        
        // Manejar errores de autenticación
        if (errorType === ERROR_TYPES.UNAUTHORIZED) {
            // Eliminar token local para forzar re-login manual si es necesario,
            // pero sin redirigir automáticamente a /login (ruta que no existe)
            localStorage.removeItem('token');
        }
        
        // Logging estructurado del error
        const errorInfo = {
            type: errorType,
            status: error.response?.status,
            statusText: error.response?.statusText,
            url: error.config?.url,
            method: error.config?.method?.toUpperCase(),
            message: error.response?.data?.message || error.message,
            data: error.response?.data
        };
        
        Logger.error('API Error:', errorInfo);
        
        return Promise.reject(error);
    }
);

// =====================================================
// SERVICIOS DE AUTENTICACIÓN
// =====================================================

export const authService = {
    login: (credentials) => api.post('/endpoints/auth/login.php', credentials),
    register: (userData) => api.post('/endpoints/auth/register.php', userData),
    logout: () => api.post('/endpoints/auth/logout.php'),
    refreshToken: () => api.post('/endpoints/auth/refresh.php'),
    verifyToken: () => api.get('/endpoints/auth/verify.php'),
    forgotPassword: (email) => api.post('/endpoints/auth/forgot-password.php', { email }),
    resetPassword: (token, password) => api.post('/endpoints/auth/reset-password.php', { token, password }),
};

// =====================================================
// SERVICIOS DE PROPIEDADES
// =====================================================

export const propiedadesService = {
    // Listar propiedades con filtros
    listar: (params = {}) => {
        const defaultParams = {
            page: 1,
            limit: 12
        };
        
        const finalParams = { ...defaultParams, ...params };

        // Limpiar parámetros vacíos
        Object.keys(finalParams).forEach(key => {
            if (finalParams[key] === '' || finalParams[key] === null || finalParams[key] === undefined) {
                delete finalParams[key];
            }
        });
        

        
        return api.get('/endpoints/propiedades/read.php', {
            params: finalParams
        });
    },

    // Obtener una propiedad específica
    obtener: (id) => api.get(`/endpoints/propiedades/read_one.php?id=${id}`),

    // Crear nueva propiedad
    crear: (propiedadData) => {
        // Enviar todos los datos del formulario
        return api.post('/endpoints/propiedades/create.php', propiedadData);
    },

    // Actualizar propiedad existente
    actualizar: (id, propiedadData) => {
        return api.put(`/endpoints/propiedades/update.php?id=${id}`, propiedadData);
    },

    // Eliminar propiedad
    eliminar: (id) => {
        return api.post(`/endpoints/propiedades/eliminar.php?id=${id}`);
    },

    // Subir imagen de propiedad
    subirImagen: (formData, config = {}) => api.post(
        '/endpoints/propiedades/upload_image.php',
        formData,
        { 
            headers: { 
                // NO establecer Content-Type manualmente - Axios lo hace automáticamente con FormData
            }, 
            ...config 
        }
    ),

    // Actualizar propiedad_id de imágenes
    actualizarImagenesPropiedad: (imagenIds, propiedadId) => api.post(
        '/endpoints/propiedades/update_image_property.php',
        {
            imagen_ids: imagenIds,
            propiedad_id: propiedadId
        }
    ),

    // Eliminar imagen de propiedad
    eliminarImagen: (imagenId) => api.post(
        '/endpoints/propiedades/delete_image.php',
        {
            imagen_id: imagenId
        }
    ),

    // Actualizar orden de imágenes
    actualizarOrdenImagenes: (propiedadId, imagenesOrden) => api.post(
        '/endpoints/propiedades/update_image_order.php',
        {
            propiedad_id: propiedadId,
            imagenes_orden: imagenesOrden
        }
    ),

    // ========== VIDEOS ==========
    // Subir video de propiedad
    subirVideo: (formData, config = {}) => api.post(
        '/endpoints/propiedades/upload_video.php',
        formData,
        { 
            headers: { 
                // NO establecer Content-Type manualmente - Axios lo hace automáticamente con FormData
            }, 
            ...config 
        }
    ),

    // Actualizar propiedad_id de videos
    actualizarVideosPropiedad: (videoIds, propiedadId) => api.post(
        '/endpoints/propiedades/update_video_property.php',
        {
            video_ids: JSON.stringify(videoIds),
            propiedad_id: propiedadId
        }
    ),

    // Eliminar video de propiedad
    eliminarVideo: (videoId) => api.post(
        '/endpoints/propiedades/delete_video.php',
        {
            video_id: videoId
        }
    ),

    // Actualizar orden de videos
    actualizarOrdenVideos: (propiedadId, videosOrden) => api.post(
        '/endpoints/propiedades/update_video_order.php',
        {
            propiedad_id: propiedadId,
            videos_orden: JSON.stringify(videosOrden)
        }
    ),

    // Obtener características disponibles
    obtenerCaracteristicas: () => {
        return api.get('/endpoints/caracteristicas/read.php');
    },

    // Obtener propiedades destacadas
    obtenerDestacadas: (limit = 6) => {
        const params = { 
            destacadas: true, 
            limit, 
            page: 1 // Siempre primera página para destacadas
        };
        
        return api.get('/endpoints/propiedades/read.php', { params });
    },

    // Buscar propiedades por término
    buscar: (termino, params = {}) => api.get('/endpoints/propiedades/read.php', {
        params: { 
            busqueda: termino, 
            activas: 'true',
            ...params 
        }
    })
};

// =====================================================
// SERVICIOS DE TIPOS DE PROPIEDAD
// =====================================================

export const tiposPropiedadService = {
    listar: (params = {}) => api.get('/endpoints/tipos_propiedad/read.php', { params }),
    obtener: (id) => api.get(`/endpoints/tipos_propiedad/read.php?id=${id}`),
    crear: (datos) => api.post('/endpoints/tipos_propiedad/create.php', datos),
    actualizar: (id, datos) => api.put(`/endpoints/tipos_propiedad/update.php?id=${id}`, datos),
    eliminar: (id) => api.delete(`/endpoints/tipos_propiedad/delete.php?id=${id}`),
    listarActivos: () => api.get('/endpoints/tipos_propiedad/read.php', {
        params: { activos: 'true' }
    }),
    listarConPropiedades: () => api.get('/endpoints/tipos_propiedad/read.php', {
        params: { con_propiedades: 'true' }
    }),
    listarConPropiedadesVenta: () => api.get('/endpoints/tipos_propiedad/read.php', {
        params: { operacion: 'venta' }
    }),
    listarConPropiedadesAlquiler: () => api.get('/endpoints/tipos_propiedad/read.php', {
        params: { operacion: 'alquiler' }
    }),
    listarOperacionesConPropiedades: () => api.get('/endpoints/tipos_propiedad/read.php', {
        params: { operaciones_con_propiedades: 'true' }
    })
};

// =====================================================
// SERVICIOS DE OPERACIONES
// =====================================================
export const operacionesService = {
    listar: (params = {}) => api.get('/endpoints/operaciones/read.php', { params }),
    obtenerPorId: (id) => api.get(`/endpoints/operaciones/read.php?id=${id}`),
    obtenerPorNombre: (nombre) => api.get(`/endpoints/operaciones/read.php?nombre=${nombre}`),
    listarConPropiedades: () => api.get('/endpoints/operaciones/read.php', {
        params: { con_propiedades: 'true' }
    })
};

// =====================================================
// SERVICIOS DE UBICACIONES
// =====================================================

export const ubicacionesService = {
    listar: (params = {}) => api.get('/endpoints/ubicaciones/read.php', { params }),
    obtener: (id) => api.get(`/endpoints/ubicaciones/read.php?id=${id}`),
    crear: (datos) => api.post('/endpoints/ubicaciones/create.php', datos),
    actualizar: (id, datos) => api.put(`/endpoints/ubicaciones/update.php?id=${id}`, datos),
    eliminar: (id) => api.delete(`/endpoints/ubicaciones/delete.php?id=${id}`),
    listarActivas: () => api.get('/endpoints/ubicaciones/read.php', {
        params: { activas: 'true' }
    }),
    listarParaFiltros: () => api.get('/endpoints/ubicaciones/read.php', {
        params: { filtros: 'true' }
    })
};

// =====================================================
// SERVICIOS DE CARACTERÍSTICAS
// =====================================================

export const caracteristicasService = {
    listar: (params = {}) => api.get('/endpoints/caracteristicas/read.php', { params }),
    obtener: (id) => api.get(`/endpoints/caracteristicas/read.php?id=${id}`),
    crear: (datos) => api.post('/endpoints/caracteristicas/create.php', datos),
    actualizar: (id, datos) => api.put(`/endpoints/caracteristicas/update.php?id=${id}`, datos),
    eliminar: (id) => api.delete(`/endpoints/caracteristicas/delete.php?id=${id}`),
    listarActivas: () => api.get('/endpoints/caracteristicas/read.php', {
        params: { activas: 'true' }
    })
};

// =====================================================
// SERVICIOS DE BANNERS
// =====================================================

export const bannersService = {
    listar: (params = {}) => api.get('/endpoints/banners/read.php', { params }),
    obtener: (id) => api.get(`/endpoints/banners/read.php?id=${id}`),
    crear: (datos) => api.post('/endpoints/banners/create.php', datos),
    actualizar: (id, datos) => api.put(`/endpoints/banners/update.php?id=${id}`, datos),
    eliminar: (id) => api.delete(`/endpoints/banners/delete.php?id=${id}`),
    subirImagen: (formData, config = {}) => api.post(
        '/endpoints/banners/upload_image.php',
        formData,
        { 
            headers: { 
                // NO establecer Content-Type manualmente - Axios lo hace automáticamente con FormData
            }, 
            ...config 
        }
    ),
    listarActivos: () => api.get('/endpoints/banners/read.php', {
        params: { activos: 'true' }
    })
};

// =====================================================
// SERVICIOS DE CONTACTOS
// =====================================================

export const contactosService = {
    listar: (params = {}) => api.get('/endpoints/contactos/read.php', { params }),
    obtener: (id) => api.get(`/endpoints/contactos/read.php?id=${id}`),
    crear: (datos) => api.post('/endpoints/contactos/create.php', datos),
    actualizar: (id, datos) => api.put(`/endpoints/contactos/update.php?id=${id}`, datos),
    eliminar: (id) => api.delete(`/endpoints/contactos/delete.php?id=${id}`)
};

// =====================================================
// SERVICIOS DE FAVORITOS
// =====================================================

export const favoritosService = {
    listar: (usuarioId) => api.get('/endpoints/favoritos/read.php', {
        params: { usuario_id: usuarioId }
    }),
    agregar: (usuarioId, propiedadId) => api.post('/endpoints/favoritos/create.php', {
        usuario_id: usuarioId,
        propiedad_id: propiedadId
    }),
    eliminar: (usuarioId, propiedadId) => api.delete('/endpoints/favoritos/delete.php', {
        params: { 
            usuario_id: usuarioId, 
            propiedad_id: propiedadId 
        }
    }),
    verificar: (usuarioId, propiedadId) => api.get('/endpoints/favoritos/check.php', {
        params: { 
            usuario_id: usuarioId, 
            propiedad_id: propiedadId 
        }
    })
};

// =====================================================
// SERVICIOS DE VISITAS
// =====================================================

export const visitasService = {
    registrar: (propiedadId, datos = {}) => api.post('/endpoints/visitas_propiedades/create.php', {
        propiedad_id: propiedadId,
        ...datos
    }),
    listar: (propiedadId) => api.get('/endpoints/visitas_propiedades/read.php', {
        params: { propiedad_id: propiedadId }
    }),
    estadisticas: (propiedadId) => api.get('/endpoints/visitas_propiedades/stats.php', {
        params: { propiedad_id: propiedadId }
    })
};

// =====================================================
// SERVICIOS DE ADMINISTRACIÓN
// =====================================================

export const adminService = {
    obtenerEstadisticas: () => api.get('/endpoints/admin/stats.php')
};

// Exportar configuración de API para uso externo
export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api',
    TIMEOUT: 10000,
    HEADERS: {
        'Content-Type': 'application/json',
    }
};

// Exportar instancia de axios para uso directo si es necesario
export default api; 