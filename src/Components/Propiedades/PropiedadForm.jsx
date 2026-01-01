import React, { useEffect, useMemo, useState } from 'react';
import { useTiposPropiedad } from '../../context/TiposPropiedadContext';
import { useUbicaciones } from '../../hooks/useUbicaciones';
import Input from '../UI/Input/Input';
import Textarea from '../UI/Textarea/Textarea';
import Select from '../UI/Select/Select';
import RadioGroup from '../UI/RadioGroup/RadioGroup';
import SearchableSelect from '../UI/SearchableSelect/SearchableSelect';
import ImageUploader from './ImageUploader';
import CaracteristicasSelector from '../UI/CaracteristicasSelector/CaracteristicasSelector';
import PreciosSection from './sections/PreciosSection';
import InformacionBasicaSection from './sections/InformacionBasicaSection';
import UbicacionSection from './sections/UbicacionSection';
import CaracteristicasBasicasSection from './sections/CaracteristicasBasicasSection';
import EstadoDestacadoSection from './sections/EstadoDestacadoSection';
import ImagenesSection from './sections/ImagenesSection';
import VideosSection from './sections/VideosSection';
import AccionesSection from './sections/AccionesSection';
import { FaMapMarkerAlt } from 'react-icons/fa';
import Logger from '../../utils/logger.js';
import './PropiedadForm.css';

const PropiedadForm = ({ 
    formData, 
    errors, 
    loading, 
    uploadingImages,
    imagenes,
    previewUrls,
    videos = [],
    videoPreviewUrls = [],
    uploadingVideos = false,
    onFormChange, 
    onFormBlur,
    onImageUpload, 
    onRemoveImage,
    onVideoUpload,
    onVideoUrlAdd,
    onRemoveVideo,
    onCaracteristicasChange,
    onSubmit,
    onCancel,
    onImageOrderChange,
    onVideoOrderChange,
    onReloadPropiedad
}) => {
    const { tipos, loading: tiposLoading } = useTiposPropiedad();
    const { ubicaciones, loading: loadingUbicaciones } = useUbicaciones();

    // Preparar opciones de ubicación con jerarquía visual
    const opcionesUbicacion = useMemo(() => {
        return ubicaciones.map(ubicacion => {
            let prefijo = '';
            let nivelTexto = '';
            
            if (ubicacion.nivel === 0) {
                prefijo = '🏙️ '; // Provincia
                nivelTexto = ' (Provincia)';
            } else if (ubicacion.nivel === 1) {
                prefijo = '🏘️ '; // Ciudad
                nivelTexto = ' (Ciudad)';
            } else if (ubicacion.nivel === 2) {
                prefijo = '📍 '; // Barrio
                nivelTexto = ' (Barrio)';
            }
            
            return {
                ...ubicacion,
                nombre: `${prefijo}${ubicacion.nombre}${nivelTexto}`,
                esProvincia: ubicacion.esProvincia,
                nivel: ubicacion.nivel
            };
        }).filter(ubicacion => !ubicacion.esProvincia); // Solo mostrar ubicaciones seleccionables
    }, [ubicaciones]);

    // Función para manejar el cambio de ubicación
    const handleUbicacionChange = (ubicacionId) => {
        if (ubicacionId) {
            const ubicacionSeleccionada = ubicaciones.find(u => u.id == ubicacionId);
            if (ubicacionSeleccionada) {
                // Actualizar el estado del formulario con la ubicación seleccionada
                onFormChange({
                    target: {
                        name: 'ubicacion_id',
                        value: ubicacionId
                    }
                });
                
                // También actualizar barrio y ciudad para compatibilidad
                if (ubicacionSeleccionada.nivel === 2) { // Barrio
                    onFormChange({
                        target: {
                            name: 'ubicacion_barrio_id',
                            value: ubicacionId
                        }
                    });
                    onFormChange({
                        target: {
                            name: 'barrio',
                            value: ubicacionSeleccionada.nombre
                        }
                    });
                    
                    // Buscar la ciudad padre
                    const ciudadPadre = ubicaciones.find(u => u.id === ubicacionSeleccionada.ubicacion_padre_id);
                    if (ciudadPadre) {
                        onFormChange({
                            target: {
                                name: 'ciudad',
                                value: ciudadPadre.nombre
                            }
                        });
                    }
                } else if (ubicacionSeleccionada.nivel === 1) { // Ciudad
                    onFormChange({
                        target: {
                            name: 'ubicacion_barrio_id',
                            value: ''
                        }
                    });
                    onFormChange({
                        target: {
                            name: 'ciudad',
                            value: ubicacionSeleccionada.nombre
                        }
                    });
                    
                    // Limpiar barrio si se selecciona solo ciudad
                    onFormChange({
                        target: {
                            name: 'barrio',
                            value: ''
                        }
                    });
                }
            }
        } else {
            // Limpiar ubicación
            onFormChange({
                target: {
                    name: 'ubicacion_id',
                    value: ''
                }
            });
            onFormChange({
                target: {
                    name: 'ubicacion_barrio_id',
                    value: ''
                }
            });
            onFormChange({
                target: {
                    name: 'barrio',
                    value: ''
                }
            });
            onFormChange({
                target: {
                    name: 'ciudad',
                    value: ''
                }
            });
        }
    };
    
    return (
        <form onSubmit={onSubmit} className="propiedad-form">
            {/* INFORMACIÓN BÁSICA */}
            <InformacionBasicaSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
                onFormBlur={onFormBlur}
                tipos={tipos}
                tiposLoading={tiposLoading}
            />

            {/* UBICACIÓN */}
            <UbicacionSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
                onFormBlur={onFormBlur}
                opcionesUbicacion={opcionesUbicacion}
                handleUbicacionChange={handleUbicacionChange}
                loadingUbicaciones={loadingUbicaciones}
            />

            {/* CARACTERÍSTICAS BÁSICAS */}
            <CaracteristicasBasicasSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
                onFormBlur={onFormBlur}
            />

            {/* CARACTERÍSTICAS DETALLADAS */}
            <div className="form-section">
                <h3>✨ Características Adicionales</h3>
                <p className="form-help" style={{ marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.7' }}>
                    Selecciona todas las características que tenga la propiedad. Incluye información sobre servicios, comodidades y más. Una descripción detallada ayuda a los compradores a encontrar exactamente lo que buscan.
                </p>
                
                <CaracteristicasSelector
                    caracteristicasSeleccionadas={formData.caracteristicas || []}
                    onCaracteristicasChange={onCaracteristicasChange}
                    disabled={loading}
                />
            </div>

            {/* PRECIOS */}
            <PreciosSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
                onFormBlur={onFormBlur}
            />



            {/* ESTADO Y DESTACADO */}
            <EstadoDestacadoSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
                onFormBlur={onFormBlur}
            />

            {/* IMÁGENES */}
            <ImagenesSection 
                imagenes={imagenes}
                previewUrls={previewUrls}
                onImageUpload={onImageUpload}
                onRemoveImage={onRemoveImage}
                uploadingImages={uploadingImages}
                propiedadId={formData.id}
                onImageOrderChange={onImageOrderChange}
                onReloadPropiedad={onReloadPropiedad}
            />

            {/* VIDEOS */}
            <VideosSection 
                videos={videos}
                previewUrls={videoPreviewUrls}
                onVideoUpload={onVideoUpload}
                onVideoUrlAdd={onVideoUrlAdd}
                onRemoveVideo={onRemoveVideo}
                uploadingVideos={uploadingVideos}
                propiedadId={formData.id}
                onVideoOrderChange={onVideoOrderChange}
                onReloadPropiedad={onReloadPropiedad}
            />

            {/* ACCIONES */}
            <AccionesSection 
                loading={loading}
                uploadingImages={uploadingImages}
                onCancel={onCancel}
            />
        </form>
    );
};

export default PropiedadForm; 