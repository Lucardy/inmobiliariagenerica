import { useState, useEffect } from 'react';
import { propiedadesService } from '../services/api';

export const useCaracteristicas = () => {
    const [caracteristicas, setCaracteristicas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const cargarCaracteristicas = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await propiedadesService.obtenerCaracteristicas();
            if (response.data.success) {
                setCaracteristicas(response.data.data);
            } else {
                setError('Error al cargar características');
            }
        } catch (err) {
            setError('Error al cargar características');
            console.error('Error cargando características:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarCaracteristicas();
    }, []);

    return {
        caracteristicas,
        loading,
        error,
        recargar: cargarCaracteristicas
    };
};
