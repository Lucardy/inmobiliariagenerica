import React, { createContext, useContext, useState, useEffect } from 'react';
import { tiposPropiedadService, operacionesService } from '../services/api';
import { useQuery } from '@tanstack/react-query';
import { getTodasLasOperaciones } from '../constants/operaciones';
import Logger from '../utils/logger.js';

const TiposPropiedadContext = createContext();

export const useTiposPropiedad = () => {
    const context = useContext(TiposPropiedadContext);
    if (!context) {
        throw new Error('useTiposPropiedad debe ser usado dentro de un TiposPropiedadProvider');
    }
    return context;
};

export const TiposPropiedadProvider = ({ children }) => {
    const [tipos, setTipos] = useState([]);
    const [tiposConPropiedades, setTiposConPropiedades] = useState([]);
    const [tiposVenta, setTiposVenta] = useState([]);
    const [tiposAlquiler, setTiposAlquiler] = useState([]);
    const [operaciones, setOperaciones] = useState([]);
    const [operacionesConPropiedades, setOperacionesConPropiedades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingConPropiedades, setLoadingConPropiedades] = useState(false);
    const [loadingVenta, setLoadingVenta] = useState(false);
    const [loadingAlquiler, setLoadingAlquiler] = useState(false);
    const [loadingOperaciones, setLoadingOperaciones] = useState(false);
    const [error, setError] = useState(null);

    // Los tipos de propiedad y operaciones cambian muy poco, así que un staleTime más largo
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['tipos_propiedad'],
        queryFn: async () => {
            const response = await tiposPropiedadService.listar();
            return response.data?.data || [];
        },
        staleTime: 15 * 60 * 1000, // 15 minutos - los tipos cambian muy poco
        gcTime: 30 * 60 * 1000, // 30 minutos en caché
    });

    // Query para tipos con propiedades
    const { data: dataConPropiedades, isLoading: isLoadingConPropiedades, isError: isErrorConPropiedades, refetch: refetchConPropiedades } = useQuery({
        queryKey: ['tipos_propiedad_con_propiedades'],
        queryFn: async () => {
            const response = await tiposPropiedadService.listarConPropiedades();
            return response.data?.data || [];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos - puede cambiar cuando se agregan/eliminan propiedades
        gcTime: 10 * 60 * 1000, // 10 minutos en caché
    });

    // Query para tipos con propiedades para venta
    const { data: dataVenta, isLoading: isLoadingVenta, isError: isErrorVenta, refetch: refetchVenta } = useQuery({
        queryKey: ['tipos_propiedad_venta'],
        queryFn: async () => {
            const response = await tiposPropiedadService.listarConPropiedadesVenta();
            return response.data?.data || [];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
        gcTime: 10 * 60 * 1000, // 10 minutos en caché
    });

    // Query para tipos con propiedades para alquiler
    const { data: dataAlquiler, isLoading: isLoadingAlquiler, isError: isErrorAlquiler, refetch: refetchAlquiler } = useQuery({
        queryKey: ['tipos_propiedad_alquiler'],
        queryFn: async () => {
            const response = await tiposPropiedadService.listarConPropiedadesAlquiler();
            return response.data?.data || [];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
        gcTime: 10 * 60 * 1000, // 10 minutos en caché
    });

    // Query para operaciones con propiedades
    const { data: dataOperaciones, isLoading: isLoadingOperaciones, isError: isErrorOperaciones, refetch: refetchOperaciones } = useQuery({
        queryKey: ['tipos_propiedad_operaciones_con_propiedades'],
        queryFn: async () => {
            const response = await tiposPropiedadService.listarOperacionesConPropiedades();
            return response.data?.data || [];
        },
        staleTime: 5 * 60 * 1000, // 5 minutos
        gcTime: 10 * 60 * 1000, // 10 minutos en caché
    });

    // Query para operaciones básicas - DESHABILITADA temporalmente por error 500 en hosting
    // const { data: dataOperacionesBasicas, isLoading: isLoadingOperacionesBasicas, isError: isErrorOperacionesBasicas, refetch: refetchOperacionesBasicas } = useQuery({
    //     queryKey: ['operaciones_basicas'],
    //     queryFn: async () => {
    //         const response = await operacionesService.listarConPropiedades();
    //         return response.data?.data || [];
    //     }
    // });

    useEffect(() => {
        setLoading(isLoading);
    }, [isLoading]);

    useEffect(() => {
        setLoadingConPropiedades(isLoadingConPropiedades);
    }, [isLoadingConPropiedades]);

    useEffect(() => {
        setLoadingVenta(isLoadingVenta);
    }, [isLoadingVenta]);

    useEffect(() => {
        setLoadingAlquiler(isLoadingAlquiler);
    }, [isLoadingAlquiler]);

    useEffect(() => {
        setLoadingOperaciones(isLoadingOperaciones);
    }, [isLoadingOperaciones]);

    // useEffect para operaciones básicas - DESHABILITADO
    // useEffect(() => {
    //     setLoadingOperaciones(isLoadingOperacionesBasicas);
    // }, [isLoadingOperacionesBasicas]);

    useEffect(() => {
        if (isError) setError('Error al obtener tipos de propiedad');
    }, [isError]);

    useEffect(() => {
        if (isErrorConPropiedades) setError('Error al obtener tipos de propiedad con propiedades');
    }, [isErrorConPropiedades]);

    useEffect(() => {
        if (isErrorVenta) setError('Error al obtener tipos de propiedad para venta');
    }, [isErrorVenta]);

    useEffect(() => {
        if (isErrorAlquiler) setError('Error al obtener tipos de propiedad para alquiler');
    }, [isErrorAlquiler]);

    useEffect(() => {
        if (isErrorOperaciones) setError('Error al obtener operaciones con propiedades');
    }, [isErrorOperaciones]);

    // useEffect para errores de operaciones básicas - DESHABILITADO
    // useEffect(() => {
    //     if (isErrorOperacionesBasicas) setError('Error al obtener operaciones básicas');
    // }, [isErrorOperacionesBasicas]);

    useEffect(() => {
        if (Array.isArray(data)) {
            setTipos(data);
        }
    }, [data]);

    useEffect(() => {
        if (Array.isArray(dataConPropiedades)) {
            setTiposConPropiedades(dataConPropiedades);
        }
    }, [dataConPropiedades]);

    useEffect(() => {
        if (Array.isArray(dataVenta)) {
            setTiposVenta(dataVenta);
        }
    }, [dataVenta]);

    useEffect(() => {
        if (Array.isArray(dataAlquiler)) {
            setTiposAlquiler(dataAlquiler);
        }
    }, [dataAlquiler]);

    useEffect(() => {
        if (Array.isArray(dataOperaciones)) {
            setOperacionesConPropiedades(dataOperaciones);
        }
    }, [dataOperaciones]);

    // useEffect para operaciones básicas - DESHABILITADO
    // useEffect(() => {
    //     if (Array.isArray(dataOperacionesBasicas)) {
    //         setOperaciones(dataOperacionesBasicas);
    //     }
    // }, [dataOperacionesBasicas]);

    // Fallback: usar lista completa de operaciones si operaciones está vacío
    useEffect(() => {
        if (operaciones.length === 0) {
            // Usar constantes centralizadas para operaciones
            const operacionesCompletas = getTodasLasOperaciones().map(op => ({
                id: parseInt(op.id),
                nombre: op.nombre,
                descripcion: op.descripcion,
                activa: 1,
                orden: parseInt(op.id)
            }));
            
            // Si hay operacionesConPropiedades, combinar con la lista completa
            if (Array.isArray(operacionesConPropiedades) && operacionesConPropiedades.length > 0) {
                const operacionesExistentes = operacionesConPropiedades.map(op => ({
                    id: op.id,
                    nombre: op.operacion,
                    descripcion: op.descripcion || op.operacion,
                    activa: 1,
                    orden: op.id
                }));
                
                // Combinar operaciones existentes con la lista completa, evitando duplicados
                const operacionesCombinadas = [...operacionesExistentes];
                operacionesCompletas.forEach(opCompleta => {
                    if (!operacionesExistentes.find(op => op.nombre === opCompleta.nombre)) {
                        operacionesCombinadas.push(opCompleta);
                    }
                });
                
                setOperaciones(operacionesCombinadas);
            } else {
                setOperaciones(operacionesCompletas);
            }
        }
    }, [operaciones.length, operacionesConPropiedades]);

    // Función para agregar un tipo de propiedad
    const agregarTipo = (nuevoTipo) => {
        setTipos(prev => [...prev, nuevoTipo]);
    };

    // Función para actualizar un tipo de propiedad
    const actualizarTipo = (tipoActualizado) => {
        setTipos(prev => 
            prev.map(tipo => 
                tipo.id === tipoActualizado.id ? tipoActualizado : tipo
            )
        );
    };

    // Función para eliminar un tipo de propiedad
    const eliminarTipo = (tipoId) => {
        setTipos(prev => prev.filter(tipo => tipo.id !== tipoId));
    };

    // Función para recargar tipos de propiedad
    const refetchTipos = async () => {
        try {
            setLoading(true);
            setError(null);
            await refetch();
        } catch (err) {
            setError('Error al recargar tipos de propiedad');
            console.error('Error al recargar tipos de propiedad:', err);
        } finally {
            setLoading(false);
        }
    };

    // Función para recargar tipos con propiedades
    const refetchTiposConPropiedades = async () => {
        try {
            setLoadingConPropiedades(true);
            setError(null);
            await refetchConPropiedades();
        } catch (err) {
            setError('Error al recargar tipos con propiedades');
            console.error('Error al recargar tipos con propiedades:', err);
        } finally {
            setLoadingConPropiedades(false);
        }
    };

    // Función para recargar tipos para venta
    const refetchTiposVenta = async () => {
        try {
            setLoadingVenta(true);
            setError(null);
            await refetchVenta();
        } catch (err) {
            setError('Error al recargar tipos para venta');
            console.error('Error al recargar tipos para venta:', err);
        } finally {
            setLoadingVenta(false);
        }
    };

    // Función para recargar tipos para alquiler
    const refetchTiposAlquiler = async () => {
        try {
            setLoadingAlquiler(true);
            setError(null);
            await refetchAlquiler();
        } catch (err) {
            setError('Error al recargar tipos para alquiler');
            console.error('Error al recargar tipos para alquiler:', err);
        } finally {
            setLoadingAlquiler(false);
        }
    };

    // Función para recargar operaciones con propiedades
    const refetchOperacionesConPropiedades = async () => {
        try {
            setLoadingOperaciones(true);
            setError(null);
            await refetchOperaciones();
        } catch (err) {
            setError('Error al recargar operaciones con propiedades');
            console.error('Error al recargar operaciones con propiedades:', err);
        } finally {
            setLoadingOperaciones(false);
        }
    };

    // Funciones CRUD para operaciones
    const agregarOperacion = (nuevaOperacion) => {
        setOperaciones(prev => [...prev, nuevaOperacion]);
    };

    const actualizarOperacion = (id, datosActualizados) => {
        setOperaciones(prev => 
            prev.map(operacion => 
                operacion.id === id 
                    ? { ...operacion, ...datosActualizados }
                    : operacion
            )
        );
    };

    const eliminarOperacion = (id) => {
        setOperaciones(prev => prev.filter(operacion => operacion.id !== id));
    };


    const value = {
        tipos,
        tiposConPropiedades,
        tiposVenta,
        tiposAlquiler,
        operaciones,
        operacionesConPropiedades,
        loading,
        loadingConPropiedades,
        loadingVenta,
        loadingAlquiler,
        loadingOperaciones,
        error,
        agregarTipo,
        actualizarTipo,
        eliminarTipo,
        refetchTipos,
        refetchTiposConPropiedades,
        refetchTiposVenta,
        refetchTiposAlquiler,
        refetchOperacionesConPropiedades,
        // Funciones CRUD de operaciones
        agregarOperacion,
        actualizarOperacion,
        eliminarOperacion,
        // refetchOperacionesBasicas - DESHABILITADO
    };

    return (
        <TiposPropiedadContext.Provider value={value}>
            {children}
        </TiposPropiedadContext.Provider>
    );
};
