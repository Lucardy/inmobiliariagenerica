import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { ubicacionesService } from '../../services/api';
import UbicacionForm from '../../Components/Admin/UbicacionForm/UbicacionForm';
import { FaArrowLeft, FaMapMarkerAlt } from 'react-icons/fa';
import './CrearUbicacion.css';

const CrearUbicacion = () => {
    const navigate = useNavigate();
    const { showSuccess, showError } = useToast();
    
    // Estado del formulario
    const [formData, setFormData] = useState({
        nombre: '',
        tipo: 'provincia',
        parent_id: null,
        codigo_postal: '',
        descripcion: '',
        orden: 0
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Limpiar error del campo si existe
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: null
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.nombre.trim()) {
            newErrors.nombre = 'El nombre es requerido';
        }

        if (!formData.tipo) {
            newErrors.tipo = 'El tipo es requerido';
        }

        if (formData.tipo !== 'provincia' && !formData.parent_id) {
            newErrors.parent_id = 'Debe seleccionar una ubicación padre';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            const response = await ubicacionesService.crear(formData);
            
            if (response.data.success) {
                showSuccess('Ubicación creada exitosamente');
                navigate('/admin/ubicaciones');
            } else {
                showError(response.data.message || 'Error al crear la ubicación');
            }
        } catch (error) {
            showError('Error al crear la ubicación');
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/admin/ubicaciones');
    };

    return (
        <div className="crear-ubicacion-container">
            <div className="crear-ubicacion-header">
                <div className="header-navigation">
                    <button
                        className="volver-btn"
                        onClick={() => navigate('/admin/ubicaciones')}
                    >
                        <FaArrowLeft />
                        Volver al Panel
                    </button>
                </div>
                
                <div className="header-content">
                    <div className="header-icon">
                        <FaMapMarkerAlt />
                    </div>
                    <h1>Crear Nueva Ubicación</h1>
                    <p>Complete el formulario para agregar una nueva ubicación al sistema. Las ubicaciones se organizan jerárquicamente: Provincia → Ciudad → Barrio.</p>
                </div>
            </div>
            
            <UbicacionForm 
                formData={formData}
                errors={errors}
                loading={loading}
                onFormChange={handleFormChange}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
            />
        </div>
    );
};

export default CrearUbicacion;
