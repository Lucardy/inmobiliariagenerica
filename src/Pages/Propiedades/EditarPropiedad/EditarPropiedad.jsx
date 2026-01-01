import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propiedadesService } from '../../../services/api';
import { usePropiedadForm } from '../../../hooks/useProductoForm';
import PropiedadForm from '../../../Components/Propiedades/PropiedadForm';
import Loader from '../../../Components/UI/Loader/Loader';
import Button from '../../../Components/UI/Button/Button';
import { FaArrowLeft } from 'react-icons/fa';
import './EditarPropiedad.css';

// Componente separado para el formulario de edición
const EditarPropiedadForm = ({ propiedad, onSuccess, onCancel, onReloadPropiedad }) => {
    const navigate = useNavigate();
    const {
        formData,
        errors,
        loading: formLoading,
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
        handleVideoUpload,
        handleVideoUrlAdd,
        handleRemoveVideo,
        handleCaracteristicasChange,
        updateImageOrder,
        updateVideoOrder
    } = usePropiedadForm(propiedad, onSuccess);

    const handleVolver = () => {
        navigate('/admin/propiedades');
    };

    return (
        <div className="form-propiedad-container">
            <div className="form-propiedad-header">
                <div className="header-navigation">
                    <Button
                        color="secondary"
                        icon={<FaArrowLeft />}
                        onClick={handleVolver}
                        className="volver-btn"
                    >
                        Volver al Panel
                    </Button>
                </div>
                <h1>Editar Propiedad</h1>
                <p>Modifique los datos de la propiedad "{propiedad.titulo}"</p>
            </div>
            
            <PropiedadForm 
                formData={formData}
                errors={errors}
                loading={formLoading}
                uploadingImages={uploadingImages}
                imagenes={imagenes}
                previewUrls={previewUrls}
                videos={videos}
                videoPreviewUrls={videoPreviewUrls}
                uploadingVideos={uploadingVideos}
                onFormChange={handleChange}
                onFormBlur={handleBlur}
                onImageUpload={handleImageUpload}
                onRemoveImage={handleRemoveImage}
                onVideoUpload={handleVideoUpload}
                onVideoUrlAdd={handleVideoUrlAdd}
                onRemoveVideo={handleRemoveVideo}
                onCaracteristicasChange={handleCaracteristicasChange}
                onSubmit={handleSubmit}
                onCancel={onCancel}
                onImageOrderChange={updateImageOrder}
                onVideoOrderChange={updateVideoOrder}
                onReloadPropiedad={onReloadPropiedad}
            />
        </div>
    );
};

const EditarPropiedad = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [propiedad, setPropiedad] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const cargarPropiedad = async () => {
        try {
            setLoading(true);
            setError(null);
            
            // Hacer petición directa al servidor para obtener la propiedad
            const response = await propiedadesService.obtener(id);
            
            if (response.data.success) {
                setPropiedad(response.data.data);
            } else {
                setError(response.data.message || 'Propiedad no encontrada');
            }
        } catch (err) {
            setError('Error al cargar la propiedad');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarPropiedad();
    }, [id]);

    const handleSuccess = useMemo(() => () => {
        navigate('/admin/propiedades');
    }, [navigate]);

    const handleCancel = useMemo(() => () => {
        navigate('/admin/propiedades');
    }, [navigate]);

    if (loading) {
        return (
            <div className="editar-propiedad-loading">
                <Loader />
                <p>Cargando propiedad...</p>
            </div>
        );
    }

    if (error || !propiedad) {
        return (
            <div className="editar-propiedad-error">
                <h2>Error</h2>
                <p>{error || 'Propiedad no encontrada'}</p>
                <button onClick={() => navigate('/admin/propiedades')}>
                    Volver a propiedades
                </button>
            </div>
        );
    }

    return (
        <EditarPropiedadForm 
            propiedad={propiedad}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
            onReloadPropiedad={cargarPropiedad}
        />
    );
};

export default EditarPropiedad;

