import React, { useState, useEffect } from 'react';
import { ubicacionesService } from '../../../services/api';
import InformacionBasicaUbicacionSection from './sections/InformacionBasicaUbicacionSection';
import UbicacionPadreSection from './sections/UbicacionPadreSection';
import InformacionAdicionalSection from './sections/InformacionAdicionalSection';
import AccionesUbicacionSection from './sections/AccionesUbicacionSection';
import './UbicacionForm.css';

const UbicacionForm = ({ 
    formData, 
    errors, 
    loading, 
    onFormChange, 
    onSubmit,
    onCancel
}) => {
    const [ubicacionesPadre, setUbicacionesPadre] = useState([]);
    const [loadingUbicaciones, setLoadingUbicaciones] = useState(false);

    // Cargar ubicaciones padre para el select
    const cargarUbicacionesPadre = async () => {
        try {
            setLoadingUbicaciones(true);
            const response = await ubicacionesService.listar();
            
            if (response.data.success) {
                setUbicacionesPadre(response.data.data || []);
            }
        } catch (err) {
            console.error('Error al cargar ubicaciones padre:', err);
        } finally {
            setLoadingUbicaciones(false);
        }
    };

    useEffect(() => {
        cargarUbicacionesPadre();
    }, []);

    return (
        <form onSubmit={onSubmit} className="ubicacion-form">
            {/* INFORMACIÓN BÁSICA */}
            <InformacionBasicaUbicacionSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
            />

            {/* UBICACIÓN PADRE */}
            {formData.tipo !== 'provincia' && (
                <UbicacionPadreSection 
                    formData={formData}
                    errors={errors}
                    onFormChange={onFormChange}
                    ubicacionesPadre={ubicacionesPadre}
                    loadingUbicaciones={loadingUbicaciones}
                />
            )}

            {/* INFORMACIÓN ADICIONAL */}
            <InformacionAdicionalSection 
                formData={formData}
                errors={errors}
                onFormChange={onFormChange}
            />

            {/* ACCIONES */}
            <AccionesUbicacionSection 
                loading={loading}
                onCancel={onCancel}
            />
        </form>
    );
};

export default UbicacionForm;
