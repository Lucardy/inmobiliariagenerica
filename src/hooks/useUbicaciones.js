import { useState, useEffect, useRef } from 'react';
import Logger from '../utils/logger.js';

/**
 * Hook personalizado para cargar y gestionar ubicaciones
 * Centraliza la carga de ubicaciones para evitar duplicación de código
 * Incluye caché para evitar múltiples llamadas simultáneas
 */
export const useUbicaciones = () => {
    const [ubicaciones, setUbicaciones] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const cargandoRef = useRef(false);

    const cargarUbicaciones = async () => {
        // Evitar múltiples llamadas simultáneas
        if (cargandoRef.current) {
            return;
        }

        // Si ya tenemos ubicaciones cargadas, no volver a cargar
        if (ubicaciones.length > 0) {
            return;
        }

        setLoading(true);
        setError(null);
        cargandoRef.current = true;
        
        try {
            const response = await fetch('/api/endpoints/ubicaciones/read.php?filtros=true');
            const data = await response.json();
            
            if (data.success) {
                setUbicaciones(data.data || []);
            } else {
                setError('Error al cargar ubicaciones');
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    Logger.error('Error cargando ubicaciones:', data);
                }
            }
        } catch (error) {
            setError('Error de conexión');
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                Logger.error('Error cargando ubicaciones:', error);
            }
        } finally {
            setLoading(false);
            cargandoRef.current = false;
        }
    };

    // Cargar ubicaciones al montar el hook
    useEffect(() => {
        cargarUbicaciones();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Función para obtener opciones formateadas para selects
    const getOpcionesUbicacion = () => {
        return ubicaciones.map(ubicacion => ({
            value: ubicacion.esProvincia ? '' : ubicacion.id,
            label: ubicacion.nombre,
            disabled: ubicacion.esProvincia,
            className: `ubicacion-option nivel-${ubicacion.nivel}`,
            style: {
                fontWeight: ubicacion.esProvincia ? 'bold' : 'normal',
                color: ubicacion.esProvincia ? '#666' : '#333',
                paddingLeft: `${(ubicacion.nivel * 20) + 8}px`
            }
        }));
    };

    // Función para obtener ubicación por ID
    const getUbicacionPorId = (id) => {
        return ubicaciones.find(u => u.id == id);
    };

    // Función para obtener nombre de ubicación por ID
    const getNombreUbicacion = (id) => {
        const ubicacion = getUbicacionPorId(id);
        return ubicacion ? ubicacion.nombre : '';
    };

    return {
        ubicaciones,
        loading,
        error,
        cargarUbicaciones,
        getOpcionesUbicacion,
        getUbicacionPorId,
        getNombreUbicacion
    };
};
