import React, { createContext, useContext, useState, useEffect } from 'react';
import { propiedadesService } from '../services/api';

const CaracteristicasContext = createContext();

export const useCaracteristicas = () => {
    const context = useContext(CaracteristicasContext);
    if (!context) {
        throw new Error('useCaracteristicas debe ser usado dentro de un CaracteristicasProvider');
    }
    return context;
};

export const CaracteristicasProvider = ({ children }) => {
    const [caracteristicas, setCaracteristicas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Cargar características al inicializar
    useEffect(() => {
        cargarCaracteristicas();
    }, []);

    const cargarCaracteristicas = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await propiedadesService.obtenerCaracteristicas();
            
            if (response.data.success) {
                setCaracteristicas(response.data.data || []);
            } else {
                setError('Error al cargar las características');
            }
        } catch (error) {
            console.error('Error cargando características:', error);
            setError('Error al cargar las características');
        } finally {
            setLoading(false);
        }
    };

    // Agrupar características por tipo
    const caracteristicasPorTipo = () => {
        const grupos = {
            numero: [],
            booleano: [],
            texto: []
        };

        caracteristicas.forEach(caract => {
            if (grupos[caract.tipo]) {
                grupos[caract.tipo].push(caract);
            }
        });

        return grupos;
    };

    // Agrupar características por categorías lógicas
    const caracteristicasPorCategoria = () => {
        const categorias = {
            'Superficies': [],
            'Ambientes': [],
            'Servicios': [],
            'Exteriores': [],
            'Seguridad': [],
            'Terreno': [],
            'Otros': []
        };

        caracteristicas.forEach(caract => {
            const nombre = caract.nombre.toLowerCase();
            
            if (nombre.includes('sup') || nombre.includes('metros') || nombre.includes('superficie')) {
                categorias['Superficies'].push(caract);
            } else if (nombre.includes('habitacion') || nombre.includes('baño') || nombre.includes('ambiente') || 
                       nombre.includes('cocina') || nombre.includes('comedor') || nombre.includes('planta')) {
                categorias['Ambientes'].push(caract);
            } else if (nombre.includes('agua') || nombre.includes('electricidad') || nombre.includes('gas') || 
                       nombre.includes('luz') || nombre.includes('alumbrado') || nombre.includes('aire') || 
                       nombre.includes('calefaccion') || nombre.includes('ascensor') || nombre.includes('expensa')) {
                categorias['Servicios'].push(caract);
            } else if (nombre.includes('balcon') || nombre.includes('terraza') || nombre.includes('jardin') || 
                       nombre.includes('piscina') || nombre.includes('parrilla') || nombre.includes('vista')) {
                categorias['Exteriores'].push(caract);
            } else if (nombre.includes('seguridad') || nombre.includes('cochera')) {
                categorias['Seguridad'].push(caract);
            } else if (nombre.includes('frente') || nombre.includes('fondo') || nombre.includes('arboleda') || 
                       nombre.includes('desmalezado') || nombre.includes('alambrado')) {
                categorias['Terreno'].push(caract);
            } else {
                categorias['Otros'].push(caract);
            }
        });

        // Filtrar categorías vacías
        return Object.fromEntries(
            Object.entries(categorias).filter(([_, caracteristicas]) => caracteristicas.length > 0)
        );
    };

    // Obtener características por tipo de propiedad (futuro uso)
    const obtenerCaracteristicasPorTipoPropiedad = (tipoPropiedadId) => {
        // Por ahora retornamos todas las características
        // En el futuro se puede filtrar según el tipo de propiedad
        return caracteristicas;
    };

    // Obtener característica por ID
    const obtenerCaracteristicaPorId = (id) => {
        return caracteristicas.find(caract => caract.id === id);
    };

    // Obtener característica por nombre
    const obtenerCaracteristicaPorNombre = (nombre) => {
        return caracteristicas.find(caract => 
            caract.nombre.toLowerCase() === nombre.toLowerCase()
        );
    };

    const value = {
        caracteristicas,
        loading,
        error,
        cargarCaracteristicas,
        caracteristicasPorTipo,
        caracteristicasPorCategoria,
        obtenerCaracteristicasPorTipoPropiedad,
        obtenerCaracteristicaPorId,
        obtenerCaracteristicaPorNombre
    };

    return (
        <CaracteristicasContext.Provider value={value}>
            {children}
        </CaracteristicasContext.Provider>
    );
};
