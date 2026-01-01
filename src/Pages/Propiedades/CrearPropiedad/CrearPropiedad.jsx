import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../../context/ToastContext';
import { propiedadesService } from '../../../services/api';
import { useImageUpload } from '../../../hooks/useImageUpload';
import { useVideoUpload } from '../../../hooks/useVideoUpload';
import { useTiposPropiedad } from '../../../context/TiposPropiedadContext';
import { useQueryClient } from '@tanstack/react-query';
import { useFormValidation } from '../../../hooks/useFormValidation';
import { PROPIEDAD_VALIDATION_RULES } from '../../../constants/validationRules';
import { handleApiError, getUserFriendlyMessage } from '../../../utils/errorHandler';
import PropiedadForm from '../../../Components/Propiedades/PropiedadForm';
import { FaArrowLeft, FaHome } from 'react-icons/fa';
import './CrearPropiedad.css';

const CrearPropiedad = () => {
    const navigate = useNavigate();
    const { showSuccess, showError, showWarning } = useToast();
    const { operaciones } = useTiposPropiedad();
    const queryClient = useQueryClient();
    
    // Estado inicial del formulario
    const initialFormData = {
        titulo: '',
        descripcion: '',
        codigo_referencia: '',
        tipo_propiedad_id: '',
        operacion: 'venta',
        direccion: '',
        ubicacion_id: '',
        ubicacion_barrio_id: '',
        barrio: '',
        ciudad: '',
        provincia: '',
        codigo_postal: '',
        latitud: '',
        longitud: '',
        metros_cuadrados: '',
        habitaciones: '',
        banos: '',
        ambientes: '',
        ano_construccion: '',
        precio: '',
        precio_oferta: '',
        expensas: '',
        moneda: 'ARS',
        activa: true,
        destacada: false,
        destacada_hasta: '',
        caracteristicas: []
    };

    // Hook de validación
    const {
        formData,
        errors,
        handleChange: handleValidationChange,
        handleBlur: handleValidationBlur,
        setFormData,
        setError,
        setErrorsMultiple,
        validateAll,
        isValid
    } = useFormValidation(initialFormData, PROPIEDAD_VALIDATION_RULES, {
        validateOnChange: true,
        validateOnBlur: true,
        validateOnSubmit: true
    });

    const [loading, setLoading] = useState(false);
    
    // Usar el hook centralizado para manejo de imágenes
    const {
        imagenes,
        previewUrls,
        uploadingImages,
        setUploadingImages,
        handleImageUpload,
        handleRemoveImage,
        updateImageOrder
    } = useImageUpload();

    // Usar el hook centralizado para manejo de videos
    const {
        videos,
        previewUrls: videoPreviewUrls,
        uploadingVideos,
        setUploadingVideos,
        handleVideoUpload,
        handleVideoUrlAdd,
        handleRemoveVideo,
        updateVideoOrder
    } = useVideoUpload();

    // Manejar cambios en el formulario con validación
    const handleFormChange = (e) => {
        handleValidationChange(e);
    };

    // Manejar blur con validación
    const handleFormBlur = (e) => {
        handleValidationBlur(e);
    };

    // Manejar cambio de características (sin validación específica)
    const handleCaracteristicasChange = (caracteristicas) => {
        setFormData(prev => ({
            ...prev,
            caracteristicas: caracteristicas
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validar todos los campos antes de enviar
        const validationResult = validateAll();
        if (!validationResult.isValid) {
            // Mostrar el primer error si hay alguno
            const errorFields = Object.keys(validationResult.errors);
            if (errorFields.length > 0) {
                const firstErrorField = errorFields[0];
                showError(`Por favor, corrige los errores en el formulario. ${validationResult.errors[firstErrorField]}`);
            } else {
                showError('Por favor, completa todos los campos requeridos correctamente.');
            }
            return;
        }

        setLoading(true);
        try {
            // Primero crear la propiedad sin imágenes
            const dataToSend = {
                ...formData
                // No incluir imagenes aquí, se asociarán después
            };

            const response = await propiedadesService.crear(dataToSend);
            
            if (response.data.success) {
                const propiedadId = response.data.data.id;
                
                // Si hay imágenes pendientes, asociarlas con el propiedad_id y guardar el orden
                if (imagenes.length > 0) {
                    setUploadingImages(true);
                    try {
                        const imagenIds = imagenes.map(img => img.id).filter(id => id);
                        if (imagenIds.length > 0) {
                            // Primero asociar las imágenes con la propiedad
                            await propiedadesService.actualizarImagenesPropiedad(imagenIds, propiedadId);
                            
                            // Luego guardar el orden de las imágenes
                            // Ordenar las imágenes por su orden actual (si tienen)
                            const imagenesOrdenadas = [...imagenes].sort((a, b) => {
                                const ordenA = a.orden !== undefined && a.orden !== null ? a.orden : 999;
                                const ordenB = b.orden !== undefined && b.orden !== null ? b.orden : 999;
                                return ordenA - ordenB;
                            });
                            
                            const imagenesOrden = imagenesOrdenadas.map((img, index) => ({
                                id: img.id,
                                orden: index
                            }));
                            
                            if (imagenesOrden.length > 0) {
                                await propiedadesService.actualizarOrdenImagenes(propiedadId, imagenesOrden);
                            }
                        }
                    } catch (error) {
                        handleApiError(
                            error,
                            showError,
                            showWarning,
                            'CrearPropiedad - Asociar imágenes',
                            {
                                customMessages: {
                                    network: 'Propiedad creada pero hubo un error de conexión al asociar las imágenes. Puedes asociarlas manualmente más tarde.',
                                    server: 'Propiedad creada pero hubo un error del servidor al asociar las imágenes. Puedes asociarlas manualmente más tarde.'
                                }
                            }
                        );
                    } finally {
                        setUploadingImages(false);
                    }
                }

                // Si hay videos pendientes, asociarlos con el propiedad_id y guardar el orden
                if (videos.length > 0) {
                    setUploadingVideos(true);
                    try {
                        const videoIds = videos.map(video => video.id).filter(id => id);
                        if (videoIds.length > 0) {
                            // Primero asociar los videos con la propiedad
                            await propiedadesService.actualizarVideosPropiedad(videoIds, propiedadId);
                            
                            // Luego guardar el orden de los videos
                            const videosOrdenados = [...videos].sort((a, b) => {
                                const ordenA = a.orden !== undefined && a.orden !== null ? a.orden : 999;
                                const ordenB = b.orden !== undefined && b.orden !== null ? b.orden : 999;
                                return ordenA - ordenB;
                            });
                            
                            const videosOrden = videosOrdenados.map((video, index) => ({
                                id: video.id,
                                orden: index
                            }));
                            
                            if (videosOrden.length > 0) {
                                await propiedadesService.actualizarOrdenVideos(propiedadId, videosOrden);
                            }
                        }
                    } catch (error) {
                        handleApiError(
                            error,
                            showError,
                            showWarning,
                            'CrearPropiedad - Asociar videos',
                            {
                                customMessages: {
                                    network: 'Propiedad creada pero hubo un error de conexión al asociar los videos. Puedes asociarlos manualmente más tarde.',
                                    server: 'Propiedad creada pero hubo un error del servidor al asociar los videos. Puedes asociarlos manualmente más tarde.'
                                }
                            }
                        );
                    } finally {
                        setUploadingVideos(false);
                    }
                }
                
                showSuccess('Propiedad creada exitosamente');
                
                // Invalidar todas las consultas relacionadas con propiedades
                queryClient.invalidateQueries({ queryKey: ['propiedades'] });
                queryClient.invalidateQueries({ queryKey: ['propiedades_todas'] });
                queryClient.invalidateQueries({ queryKey: ['propiedades_filtradas'] });
                queryClient.invalidateQueries({ queryKey: ['propiedades_admin'] });
                // Invalidar consultas de tipos de propiedad para actualizar el navbar
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_con_propiedades'] });
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_venta'] });
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_alquiler'] });
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_operaciones_con_propiedades'] });
                
                navigate('/admin/propiedades');
            } else {
                showError(response.data.message || 'Error al crear la propiedad');
            }
        } catch (error) {
            handleApiError(
                error,
                showError,
                showWarning,
                'CrearPropiedad - Crear propiedad',
                {
                    customMessages: {
                        validation: 'Los datos proporcionados no son válidos. Por favor, revisa el formulario y corrige los errores.',
                        network: 'Error de conexión. Verifica tu conexión a internet e intenta nuevamente.',
                        server: 'Error del servidor. Por favor, intenta nuevamente más tarde.'
                    }
                }
            );
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/admin/propiedades');
    };

    return (
        <div className="form-propiedad-container">
            <div className="form-propiedad-header">
                <div className="header-navigation">
                    <button
                        className="volver-btn"
                        onClick={() => navigate('/admin/propiedades')}
                    >
                        <FaArrowLeft />
                        Volver al Panel
                    </button>
                </div>
                
                <div className="header-content">
                    <div className="header-icon">
                        <FaHome />
                    </div>
                    <h1>Crear Nueva Propiedad</h1>
                    <p>Complete el formulario para agregar una nueva propiedad al catálogo. Una descripción detallada y buenas imágenes aumentarán significativamente las posibilidades de venta.</p>
                </div>
            </div>
            
            <PropiedadForm 
                formData={formData}
                errors={errors}
                loading={loading}
                uploadingImages={uploadingImages}
                imagenes={imagenes}
                previewUrls={previewUrls}
                videos={videos}
                videoPreviewUrls={videoPreviewUrls}
                uploadingVideos={uploadingVideos}
                onFormChange={handleFormChange}
                onFormBlur={handleFormBlur}
                onImageUpload={handleImageUpload}
                onRemoveImage={handleRemoveImage}
                onVideoUpload={(e) => handleVideoUpload(e, null)}
                onVideoUrlAdd={(url) => handleVideoUrlAdd(url, null)}
                onRemoveVideo={(index) => handleRemoveVideo(index, null)}
                onCaracteristicasChange={handleCaracteristicasChange}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                onImageOrderChange={updateImageOrder}
                onVideoOrderChange={updateVideoOrder}
            />
        </div>
    );
};

export default CrearPropiedad;

