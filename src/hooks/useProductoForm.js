import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePropiedades } from '../context/PropiedadesContext';
import { useToast } from '../context/ToastContext';
import { useTiposPropiedad } from '../context/TiposPropiedadContext';
import { propiedadesService } from '../services/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useImageUpload } from './useImageUpload';
import { useVideoUpload } from './useVideoUpload';
import { useFormValidation } from './useFormValidation';
import { PROPIEDAD_VALIDATION_RULES } from '../constants/validationRules';
import { handleApiError, getUserFriendlyMessage } from '../utils/errorHandler';
import Logger from '../utils/logger.js';

export const usePropiedadForm = (propiedad = null, onClose = null) => {
    const navigate = useNavigate();
    const { agregarPropiedad, actualizarPropiedad } = usePropiedades();
    const { showSuccess, showError, showWarning } = useToast();
    const { operaciones } = useTiposPropiedad();
    
    // Estado inicial del formulario
    const initialFormData = {
        id: null, // ID de la propiedad para el ordenador de imágenes
        titulo: '',
        descripcion: '',
        codigo_referencia: '',
        precio: '',
        precio_oferta: '',
        expensas: '',
        tipo_propiedad_id: '',
        operacion: 'venta',
        operacion_id: null,
        direccion: '',
        latitud: '',
        longitud: '',
        barrio: '',
        ciudad: '',
        provincia: '',
        codigo_postal: '',
        ubicacion_id: '',
        ubicacion_barrio_id: '',
        metros_cuadrados: '',
        habitaciones: '',
        banos: '',
        ambientes: '',
        ano_construccion: '',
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
        isValid,
        resetForm: resetValidationForm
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
        handleImageUpload,
        handleRemoveImage,
        resetImages,
        updateImageOrder
    } = useImageUpload(propiedad);

    // Usar el hook centralizado para manejo de videos
    const {
        videos,
        previewUrls: videoPreviewUrls,
        uploadingVideos,
        handleVideoUpload,
        handleVideoUrlAdd,
        handleRemoveVideo,
        updateVideoOrder
    } = useVideoUpload(propiedad);
    
    const queryClient = useQueryClient();
    
    const crearMutation = useMutation({
        mutationFn: (datos) => propiedadesService.crear(datos),
        onSuccess: () => {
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
        }
    });
    
    const actualizarMutation = useMutation({
        mutationFn: ({ id, datos }) => propiedadesService.actualizar(id, datos),
        onSuccess: () => {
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
        }
    });

    // Inicializar formulario con datos de la propiedad si es edición
    useEffect(() => {
        if (propiedad) {
            // Usar el operacion_id que viene de la base de datos
            const operacionId = propiedad.operacion_id || null;
            
            // Mapear operacion_nombre a operacion (venta, alquiler, alquiler_temporal)
            let operacion = 'venta';
            if (propiedad.operacion_nombre) {
                const operacionLower = propiedad.operacion_nombre.toLowerCase();
                if (operacionLower.includes('alquiler temporal')) {
                    operacion = 'alquiler_temporal';
                } else if (operacionLower.includes('alquiler')) {
                    operacion = 'alquiler';
                } else {
                    operacion = 'venta';
                }
            }
            
            setFormData({
                id: propiedad.id || null, // Agregar ID para el ordenador de imágenes
                titulo: propiedad.titulo || '',
                descripcion: propiedad.descripcion || '',
                codigo_referencia: propiedad.codigo_referencia || '',
                precio: propiedad.precio || '',
                precio_oferta: propiedad.precio_oferta || '',
                expensas: propiedad.expensas || '',
                tipo_propiedad_id: propiedad.tipo_propiedad_id || '',
                operacion: operacion,
                operacion_id: propiedad.operacion_id || operacionId,
                direccion: propiedad.direccion || '',
                latitud: propiedad.latitud || '',
                longitud: propiedad.longitud || '',
                barrio: propiedad.barrio || '',
                ciudad: propiedad.ciudad || '',
                provincia: propiedad.provincia || '',
                codigo_postal: propiedad.codigo_postal || '',
                ubicacion_id: propiedad.ubicacion_id || '',
                ubicacion_barrio_id: propiedad.ubicacion_barrio_id || '',
                metros_cuadrados: propiedad.metros_cuadrados || '',
                habitaciones: propiedad.habitaciones || '',
                banos: propiedad.banos || '',
                ambientes: propiedad.ambientes || '',
                ano_construccion: propiedad.ano_construccion || '',
                moneda: propiedad.moneda || 'ARS',
                activa: propiedad.activa === 1 || propiedad.activa === true,
                destacada: propiedad.destacada || false,
                destacada_hasta: propiedad.destacada_hasta || '',
                caracteristicas: propiedad.caracteristicas || []
            });
        }
    }, [propiedad, operaciones, setFormData]);

    // Manejar cambios con validación
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const finalValue = type === 'checkbox' ? checked : value;
        
        // Si cambia la operación, también actualizar operacion_id
        if (name === 'operacion') {
            const operacionSeleccionada = operaciones.find(op => {
                const opLower = op.nombre.toLowerCase();
                if (value === 'alquiler_temporal' && opLower.includes('temporal')) {
                    return true;
                } else if (value === 'alquiler' && opLower.includes('alquiler') && !opLower.includes('temporal')) {
                    return true;
                } else if (value === 'venta' && opLower.includes('venta')) {
                    return true;
                }
                return false;
            });
            
            // Crear evento sintético para el hook de validación
            const syntheticEvent = {
                target: {
                    name: name,
                    value: finalValue,
                    type: type,
                    checked: checked
                }
            };
            
            handleValidationChange(syntheticEvent);
            
            // Actualizar operacion_id
            setFormData(prev => ({
                ...prev,
                operacion_id: operacionSeleccionada ? operacionSeleccionada.id : null
            }));
        } else {
            // Usar el hook de validación para cambios normales
            handleValidationChange(e);
        }
    };

    // Manejar blur con validación
    const handleBlur = (e) => {
        handleValidationBlur(e);
    };

    const resetForm = () => {
        resetValidationForm(initialFormData);
        resetImages();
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
            const datosPropiedad = {
                ...formData,
                imagenes: imagenes.map(img => ({ id: img.id }))
            };
            
            
            if (propiedad) {
                // Actualizar propiedad existente
                const response = await actualizarMutation.mutateAsync({ 
                    id: propiedad.id, 
                    datos: datosPropiedad 
                });
                
                if (response.data.success) {
                    actualizarPropiedad({
                        ...propiedad,
                        ...datosPropiedad,
                        id: propiedad.id
                    });
                    showSuccess('Propiedad actualizada exitosamente');
                }
            } else {
                // Crear nueva propiedad
                const response = await crearMutation.mutateAsync(datosPropiedad);
                
                if (response.data.success) {
                    agregarPropiedad(response.data.data);
                    showSuccess('Propiedad creada exitosamente');
                    resetForm();
                }
            }
            
            if (onClose) {
                onClose();
            } else {
                navigate('/propiedades');
            }
        } catch (error) {
            const action = propiedad ? 'actualizar' : 'crear';
            handleApiError(
                error,
                showError,
                showWarning,
                `useProductoForm - ${action} propiedad`,
                {
                    customMessages: {
                        validation: 'Los datos proporcionados no son válidos. Por favor, revisa el formulario y corrige los errores.',
                        network: `Error de conexión al ${action} la propiedad. Verifica tu conexión a internet e intenta nuevamente.`,
                        server: `Error del servidor al ${action} la propiedad. Por favor, intenta nuevamente más tarde.`
                    }
                }
            );
        } finally {
            setLoading(false);
        }
    };

    const handleCaracteristicasChange = (caracteristicas) => {
        setFormData(prev => ({
            ...prev,
            caracteristicas: caracteristicas
        }));
    };

    return {
        formData,
        errors,
        loading,
        uploadingImages,
        imagenes,
        previewUrls,
        videos,
        videoPreviewUrls,
        uploadingVideos,
        handleChange,
        handleBlur,
        handleSubmit,
        handleImageUpload,
        handleRemoveImage,
        handleVideoUpload: (e) => handleVideoUpload(e, propiedad?.id),
        handleVideoUrlAdd: (url) => handleVideoUrlAdd(url, propiedad?.id),
        handleRemoveVideo: (index) => handleRemoveVideo(index, propiedad?.id),
        handleCaracteristicasChange,
        resetForm,
        updateImageOrder,
        updateVideoOrder
    };
};

// Mantener compatibilidad con el nombre anterior
export const useProductoForm = usePropiedadForm; 