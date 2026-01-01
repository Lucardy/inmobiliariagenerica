import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propiedadesService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useQueryClient } from '@tanstack/react-query';
import Button from '../UI/Button/Button';
import { formatearPrecio } from '../../Pages/PropiedadDetalle/utils/propiedadUtils';
import './FormPropiedad.css';

const EliminarPropiedad = ({ propiedad, onClose }) => {
    const navigate = useNavigate();
    const { showSuccess, showError } = useToast();
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false);

    const handleEliminar = async () => {
        try {
            setLoading(true);
            const response = await propiedadesService.eliminar(propiedad.id);
            
            if (response.data.success) {
                showSuccess('Propiedad eliminada exitosamente');
                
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
                
                onClose();
                navigate('/propiedades');
            } else {
                showError(response.data.message || 'Error al eliminar la propiedad');
            }
        } catch (error) {
            showError('Error al eliminar la propiedad');
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="eliminar-propiedad-container">
            <div className="eliminar-propiedad-header">
                <h2>Eliminar Propiedad</h2>
                <p>¿Estás seguro de que quieres eliminar la propiedad "{propiedad.titulo}"?</p>
                <p className="warning">Esta acción no se puede deshacer.</p>
            </div>
            
            <div className="eliminar-propiedad-info">
                <h3>Información de la propiedad:</h3>
                <ul>
                    <li><strong>Título:</strong> {propiedad.titulo}</li>
                    <li><strong>Tipo:</strong> {propiedad.tipo_propiedad_nombre}</li>
                    <li><strong>Ubicación:</strong> {propiedad.barrio}, {propiedad.ciudad}</li>
                    <li><strong>Precio:</strong> {formatearPrecio(propiedad.precio, propiedad.moneda)}</li>
                </ul>
            </div>
            
            <div className="eliminar-propiedad-actions">
                <Button 
                    color="secondary" 
                    onClick={onClose}
                    disabled={loading}
                >
                    Cancelar
                </Button>
                <Button 
                    color="danger" 
                    onClick={handleEliminar}
                    loading={loading}
                >
                    {loading ? 'Eliminando...' : 'Eliminar Propiedad'}
                </Button>
            </div>
        </div>
    );
};

export default EliminarPropiedad; 