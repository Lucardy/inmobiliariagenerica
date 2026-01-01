import { useState, useEffect } from 'react';
import { propiedadesService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { construirUrlVideo } from '../utils/videoUtils';

/**
 * Hook para manejar la subida y gestión de videos de propiedades
 */
export const useVideoUpload = (propiedad = null) => {
    const { showSuccess, showError } = useToast();
    const [videos, setVideos] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [uploadingVideos, setUploadingVideos] = useState(false);

    /**
     * Construir URL completa del video
     */
    const construirUrl = (ruta, esUrlExterna, urlExterna) => {
        if (esUrlExterna && urlExterna) {
            return urlExterna;
        }
        if (ruta) {
            return construirUrlVideo(ruta);
        }
        return null;
    };

    /**
     * Generar thumbnail desde un archivo de video
     */
    const generarThumbnailDesdeArchivo = (videoUrl) => {
        return new Promise((resolve) => {
            const video = document.createElement('video');
            video.muted = true;
            video.playsInline = true;
            video.preload = 'metadata';
            video.style.display = 'none';
            
            const handleLoadedMetadata = () => {
                video.currentTime = 0.1;
            };
            
            const handleSeeked = () => {
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth || 320;
                    canvas.height = video.videoHeight || 240;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                    const thumbnail = canvas.toDataURL('image/jpeg', 0.8);
                    cleanup();
                    resolve(thumbnail);
                } catch (error) {
                    cleanup();
                    resolve(null);
                }
            };
            
            const handleError = () => {
                cleanup();
                resolve(null);
            };
            
            const cleanup = () => {
                video.removeEventListener('loadedmetadata', handleLoadedMetadata);
                video.removeEventListener('seeked', handleSeeked);
                video.removeEventListener('error', handleError);
                video.src = '';
            };
            
            video.addEventListener('loadedmetadata', handleLoadedMetadata);
            video.addEventListener('seeked', handleSeeked);
            video.addEventListener('error', handleError);
            
            video.src = videoUrl;
        });
    };

    /**
     * Cargar videos existentes (para edición)
     */
    const loadVideos = (videosData) => {
        if (!videosData || !Array.isArray(videosData)) {
            setVideos([]);
            setPreviewUrls([]);
            return;
        }

        // Ordenar videos por orden
        const videosOrdenados = [...videosData].sort((a, b) => {
            const ordenA = a.orden !== undefined && a.orden !== null ? a.orden : 999;
            const ordenB = b.orden !== undefined && b.orden !== null ? b.orden : 999;
            return ordenA - ordenB;
        });

        setVideos(videosOrdenados);
        const urls = videosOrdenados.map(video => {
            if (video.es_url_externa) {
                return video.thumbnail || null;
            }
            return construirUrl(video.ruta, false, null);
        });
        setPreviewUrls(urls);
    };

    // Cargar videos cuando se carga la propiedad (para edición)
    useEffect(() => {
        if (propiedad && propiedad.videos) {
            loadVideos(propiedad.videos);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [propiedad]);

    /**
     * Manejar subida de video desde archivo
     */
    const handleVideoUpload = async (e, propiedadId = null) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validar tipo de archivo
        const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-msvideo'];
        if (!allowedTypes.includes(file.type)) {
            showError('Tipo de archivo no permitido. Solo se permiten MP4, WebM, OGG, MOV y AVI');
            return;
        }

        // Validar tamaño (máximo 50MB)
        const maxSize = 50 * 1024 * 1024; // 50MB
        if (file.size > maxSize) {
            showError('El archivo es demasiado grande. Máximo 50MB');
            return;
        }

        setUploadingVideos(true);

        // Generar thumbnail del archivo local antes de subirlo
        let localThumbnail = null;
        try {
            const videoUrl = URL.createObjectURL(file);
            localThumbnail = await generarThumbnailDesdeArchivo(videoUrl);
            URL.revokeObjectURL(videoUrl);
        } catch (error) {
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.warn('No se pudo generar thumbnail del archivo local:', error);
            }
        }

        try {
            const formData = new FormData();
            formData.append('video', file);
            if (propiedadId) {
                formData.append('propiedad_id', propiedadId);
            }

            const response = await propiedadesService.subirVideo(formData, {
                onUploadProgress: (progressEvent) => {
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        console.log(`Progreso de subida: ${percentCompleted}%`);
                    }
                }
            });

            // La respuesta tiene la estructura: { success: true, message: "...", data: { uploaded_videos: [...] } }
            if (response?.data?.success && response.data.data?.uploaded_videos?.length > 0) {
                const nuevoVideo = response.data.data.uploaded_videos[0];
                const nuevoVideos = [...videos, nuevoVideo];
                setVideos(nuevoVideos);
                
                // Para videos locales, usar el thumbnail generado o la URL del video
                if (!nuevoVideo.es_url_externa) {
                    // Guardar el thumbnail generado localmente para mostrarlo inmediatamente
                    const previewUrl = localThumbnail || construirUrl(nuevoVideo.ruta, false, null);
                    setPreviewUrls([...previewUrls, previewUrl]);
                } else {
                    setPreviewUrls([...previewUrls, nuevoVideo.thumbnail || null]);
                }

                showSuccess('Video subido exitosamente');
            } else {
                throw new Error(response?.data?.message || 'Error al subir el video');
            }
        } catch (error) {
            console.error('Error al subir video:', error);
            const errorMessage = error.response?.data?.message || 
                               error.response?.data?.error || 
                               error.message || 
                               'Error al subir el video';
            showError(errorMessage);
        } finally {
            setUploadingVideos(false);
            // Limpiar el input
            if (e.target) {
                e.target.value = '';
            }
        }
    };

    /**
     * Manejar agregar video desde URL externa
     */
    const handleVideoUrlAdd = async (url, propiedadId = null) => {
        if (!url || !url.trim()) {
            showError('Por favor ingresa una URL válida');
            return;
        }

        setUploadingVideos(true);

        try {
            const formData = new FormData();
            formData.append('es_url_externa', '1');
            formData.append('url_externa', url.trim());
            if (propiedadId) {
                formData.append('propiedad_id', propiedadId);
            }

            const response = await propiedadesService.subirVideo(formData);

            // La respuesta tiene la estructura: { success: true, message: "...", data: { uploaded_videos: [...] } }
            if (response?.data?.success && response.data.data?.uploaded_videos?.length > 0) {
                const nuevoVideo = response.data.data.uploaded_videos[0];
                const nuevoVideos = [...videos, nuevoVideo];
                setVideos(nuevoVideos);
                setPreviewUrls([...previewUrls, nuevoVideo.thumbnail || null]);

                showSuccess('Video externo agregado exitosamente');
            } else {
                throw new Error(response?.data?.message || 'Error al agregar el video');
            }
        } catch (error) {
            console.error('Error al agregar video externo:', error);
            const errorMessage = error.response?.data?.message || 
                               error.response?.data?.error || 
                               error.message || 
                               'Error al agregar el video externo';
            showError(errorMessage);
        } finally {
            setUploadingVideos(false);
        }
    };

    /**
     * Eliminar video
     */
    const handleRemoveVideo = async (index, propiedadId = null) => {
        const video = videos[index];
        if (!video) return;

        // Si el video tiene ID, eliminarlo del servidor (siempre intentar si tiene ID)
        if (video.id) {
            try {
                await propiedadesService.eliminarVideo(video.id);
                showSuccess('Video eliminado exitosamente');
            } catch (error) {
                console.error('Error al eliminar video:', error);
                const errorMessage = error.response?.data?.message || 
                                   error.response?.data?.error || 
                                   error.message || 
                                   'Error al eliminar el video del servidor';
                showError(errorMessage);
                // Si falla, no eliminar del estado local para mantener consistencia
                return;
            }
        }

        // Eliminar del estado local
        const nuevosVideos = videos.filter((_, i) => i !== index);
        const nuevasPreviewUrls = previewUrls.filter((_, i) => i !== index);
        setVideos(nuevosVideos);
        setPreviewUrls(nuevasPreviewUrls);
    };

    /**
     * Actualizar orden de videos
     */
    const updateVideoOrder = (orderedVideos) => {
        setVideos(orderedVideos);
        // Actualizar previewUrls según el nuevo orden
        const nuevasPreviewUrls = orderedVideos.map(video => {
            if (video.es_url_externa) {
                return video.thumbnail || null;
            }
            return construirUrl(video.ruta, false, null);
        });
        setPreviewUrls(nuevasPreviewUrls);
    };

    /**
     * Limpiar todos los videos
     */
    const clearVideos = () => {
        setVideos([]);
        setPreviewUrls([]);
    };

    return {
        videos,
        previewUrls,
        uploadingVideos,
        setUploadingVideos,
        handleVideoUpload,
        handleVideoUrlAdd,
        handleRemoveVideo,
        updateVideoOrder,
        loadVideos,
        clearVideos
    };
};

export default useVideoUpload;

