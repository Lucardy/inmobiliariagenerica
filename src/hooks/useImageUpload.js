import { useState, useEffect } from 'react';
import { propiedadesService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { construirUrlImagen } from '../utils/imageUtils';
import Logger from '../utils/logger.js';

export const useImageUpload = (propiedad = null) => {
    const { showSuccess, showError } = useToast();
    const [imagenes, setImagenes] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [uploadingImages, setUploadingImages] = useState(false);

    // Usar la función centralizada de imageUtils
    const construirUrlImagenLocal = (ruta) => {
        return construirUrlImagen(ruta, 'propiedades');
    };

    // Inicializar con imágenes existentes de la propiedad
    useEffect(() => {
        if (propiedad && propiedad.imagenes) {
            // Ordenar imágenes por el campo 'orden' si existe
            const imagenesOrdenadas = [...propiedad.imagenes].sort((a, b) => {
                const ordenA = a.orden !== undefined && a.orden !== null ? a.orden : 999;
                const ordenB = b.orden !== undefined && b.orden !== null ? b.orden : 999;
                return ordenA - ordenB;
            });
            const urls = imagenesOrdenadas.map(img => construirUrlImagenLocal(img.ruta));
            setPreviewUrls(urls);
            setImagenes(imagenesOrdenadas);
        }
    }, [propiedad]);

    const handleImageUpload = async (event) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        // Solo loguear en modo debug
        if (import.meta.env.VITE_APP_DEBUG === 'true') {
            console.log('🔍 DEBUG: Archivos seleccionados:', files.length);
            console.log('🔍 DEBUG: Lista de archivos:', Array.from(files).map(f => ({ name: f.name, size: f.size, type: f.type })));
        }

        setUploadingImages(true);
        try {
            // Subir archivos uno por uno para evitar límites de PHP
            const nuevasImagenes = [];
            const archivosOmitidos = [];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    console.log(`🔍 DEBUG: Subiendo archivo ${i + 1}/${files.length}:`, file.name);
                }

                try {
                    const formData = new FormData();
                    formData.append('imagenes', file);

                    // Si estamos editando una propiedad, enviar el ID
                    if (propiedad && propiedad.id) {
                        formData.append('propiedad_id', propiedad.id);
                    }

                    const response = await propiedadesService.subirImagen(formData);
                    
                    if (response.data.success) {
                        const responseData = response.data.data;
                        const imagenesSubidas = responseData.uploaded_images || responseData;
                        nuevasImagenes.push(...imagenesSubidas);
                        if (import.meta.env.VITE_APP_DEBUG === 'true') {
                            console.log(`✅ Archivo ${i + 1} subido exitosamente:`, file.name);
                        }
                    } else {
                        archivosOmitidos.push({
                            archivo: file.name,
                            error: response.data.message || 'Error desconocido'
                        });
                        if (import.meta.env.VITE_APP_DEBUG === 'true') {
                            console.log(`❌ Error subiendo archivo ${i + 1}:`, file.name);
                        }
                    }
                } catch (error) {
                    archivosOmitidos.push({
                        archivo: file.name,
                        error: error.message || 'Error de conexión'
                    });
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.log(`❌ Error subiendo archivo ${i + 1}:`, file.name, error);
                    }
                }
            }

            // Actualizar el estado con todas las imágenes subidas
            if (nuevasImagenes.length > 0) {
                // Agregar las nuevas imágenes al final con orden incremental
                const imagenesActuales = imagenes.length;
                const nuevasConOrden = nuevasImagenes.map((img, index) => ({
                    ...img,
                    orden: imagenesActuales + index
                }));
                
                setImagenes(prev => [...prev, ...nuevasConOrden]);
                
                // Crear URLs de preview para las nuevas imágenes subidas
                const nuevasPreviewUrls = nuevasConOrden.map(img => construirUrlImagenLocal(img.ruta));
                setPreviewUrls(prev => [...prev, ...nuevasPreviewUrls]);
            }

            // Mostrar mensaje apropiado
            if (archivosOmitidos.length > 0) {
                const mensajeError = archivosOmitidos.map(archivo => 
                    `${archivo.archivo}: ${archivo.error}`
                ).join('\n');
                showError(`Algunas imágenes no se pudieron subir:\n${mensajeError}`);
            } else {
                showSuccess(`Todas las imágenes subidas correctamente (${nuevasImagenes.length})`);
            }
        } catch (error) {
            console.error('Error al subir imágenes:', error);
            showError('Error al subir las imágenes');
        } finally {
            setUploadingImages(false);
        }
    };

    const handleRemoveImage = async (index) => {
        const imagenAEliminar = imagenes[index];
        
        // Si la imagen tiene ID (existe en el servidor), eliminarla del servidor
        if (imagenAEliminar && imagenAEliminar.id) {
            try {
                const response = await propiedadesService.eliminarImagen(imagenAEliminar.id);
                if (response.data.success) {
                    showSuccess('Imagen eliminada correctamente');
                } else {
                    showError('Error al eliminar la imagen del servidor');
                    return; // No eliminar del estado local si falla en el servidor
                }
            } catch (error) {
                console.error('Error al eliminar imagen:', error);
                showError('Error al eliminar la imagen');
                return; // No eliminar del estado local si falla en el servidor
            }
        }
        
        // Eliminar del estado local
        setImagenes(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    const resetImages = () => {
        setImagenes([]);
        setPreviewUrls([]);
    };

    // Función para actualizar el orden de las imágenes
    const updateImageOrder = (orderedImages) => {
        // Actualizar el orden de las imágenes
        const imagenesConOrden = orderedImages.map((img, index) => ({
            ...img,
            orden: index
        }));
        
        // Crear un mapa de las imágenes originales para mantener las URLs de preview
        const imagenMap = new Map();
        imagenes.forEach((img, idx) => {
            const key = img.id || img.ruta || img.nombre_archivo || idx;
            imagenMap.set(key, { imagen: img, previewUrl: previewUrls[idx] });
        });
        
        // Actualizar las URLs de preview manteniendo el mismo orden
        const nuevasUrls = imagenesConOrden.map((img, index) => {
            // Buscar la URL de preview original
            const key = img.id || img.ruta || img.nombre_archivo || img.originalIndex;
            const original = imagenMap.get(key);
            
            if (original && original.previewUrl) {
                return original.previewUrl;
            }
            // Si no, construirla
            return construirUrlImagenLocal(img.ruta);
        });
        
        setImagenes(imagenesConOrden);
        setPreviewUrls(nuevasUrls);
    };

    return {
        imagenes,
        previewUrls,
        uploadingImages,
        setUploadingImages,
        handleImageUpload,
        handleRemoveImage,
        resetImages,
        updateImageOrder,
        setImagenes,
        setPreviewUrls
    };
};
