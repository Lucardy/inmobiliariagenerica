import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { propiedadesService } from '../services/api';
import { useTiposPropiedad } from './TiposPropiedadContext';
import { useQuery } from '@tanstack/react-query';
import Logger from '../utils/logger.js';

const PropiedadesContext = createContext();

export const usePropiedades = () => {
    const context = useContext(PropiedadesContext);
    if (!context) {
        throw new Error('usePropiedades debe ser usado dentro de un PropiedadesProvider');
    }
    return context;
};

export const PropiedadesProvider = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [propiedades, setPropiedades] = useState([]);
    const [propiedadesTodas, setPropiedadesTodas] = useState([]); // Para búsqueda local
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [paginaActual, setPaginaActual] = useState(1);
    const [paginacionServidor, setPaginacionServidor] = useState({
        page: 1,
        limit: 12,
        total: 0,
        pages: 1
    });
    const [filtros, setFiltros] = useState({
        tipo_propiedad: '',
        operacion: '',
        precio_min: '',
        precio_max: '',
        ubicacion: '',
        ubicacion_id: '',
        habitaciones: '',
        banos: '',
        metros_min: '',
        metros_max: '',
        destacadas: false
    });
    const [ordenarPor, setOrdenarPor] = useState('precio-asc');
    const [terminoBusqueda, setTerminoBusqueda] = useState('');
    const propiedadesPorPagina = 12;

    // Obtener tipos de propiedad
    const { tipos } = useTiposPropiedad();

    // Query para obtener propiedades con paginación del servidor (cuando NO hay búsqueda)
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['propiedades', paginaActual, filtros, terminoBusqueda],
        queryFn: async () => {
            // Si hay término de búsqueda, obtener TODAS las propiedades sin filtros del servidor
            // (solo filtramos por activa=1, el resto se filtra localmente)
            // Si no hay búsqueda, usar paginación normal con filtros del servidor
            const params = {
                // Si hay búsqueda, obtener todas las propiedades (límite alto) sin filtros
                // Si no hay búsqueda, usar paginación normal con filtros
                page: terminoBusqueda ? 1 : paginaActual,
                limit: terminoBusqueda ? 1000 : propiedadesPorPagina,
            };

            // Solo aplicar filtros del servidor si NO hay búsqueda
            // Cuando hay búsqueda, obtenemos todas y filtramos localmente
            if (!terminoBusqueda) {
                // Mapear los nombres de parámetros correctamente
                params.tipo = filtros.tipo_propiedad;
                params.operacion = filtros.operacion;
                params.precio_min = filtros.precio_min;
                params.precio_max = filtros.precio_max;
                params.ubicacion = filtros.ubicacion;
                params.ubicacion_id = filtros.ubicacion_id;
                params.habitaciones = filtros.habitaciones;
                params.banos = filtros.banos;
                params.metros_min = filtros.metros_min;
                params.metros_max = filtros.metros_max;
                
                // Solo agregar destacadas si es true
                if (filtros.destacadas === true) {
                    params.destacadas = true;
                }
            }

            // Limpiar parámetros vacíos
            Object.keys(params).forEach(key => {
                if (params[key] === '' || params[key] === null || params[key] === undefined) {
                    delete params[key];
                }
            });

            Logger.dev('Enviando parámetros al backend:', params);

            const response = await propiedadesService.listar(params);
            return {
                propiedades: response.data?.data || [],
                pagination: response.data?.pagination || { page: 1, limit: propiedadesPorPagina, total: 0, pages: 1 }
            };
        },
        enabled: true,
        refetchOnWindowFocus: false,
        retry: 1,
        // Configuración de caché específica para propiedades filtradas
        // Los datos filtrados pueden cambiar frecuentemente, así que un staleTime más corto
        staleTime: 2 * 60 * 1000, // 2 minutos para propiedades filtradas
        gcTime: 5 * 60 * 1000, // 5 minutos en caché
    });

    // Query separada para obtener TODAS las propiedades (para el mapa del home)
    // Estas propiedades cambian menos frecuentemente, así que un staleTime más largo
    const { data: dataTodasPropiedades, isLoading: isLoadingTodas, isError: isErrorTodas, refetch: refetchTodas } = useQuery({
        queryKey: ['propiedades_todas'],
        queryFn: async () => {
            const response = await propiedadesService.listar({ limit: 1000 }); // Límite alto para obtener todas
            return response.data?.data || [];
        },
        enabled: true,
        refetchOnWindowFocus: false,
        retry: 1,
        // Configuración de caché específica para todas las propiedades
        // Estas cambian menos frecuentemente, así que un staleTime más largo
        staleTime: 10 * 60 * 1000, // 10 minutos para todas las propiedades
        gcTime: 15 * 60 * 1000, // 15 minutos en caché
    });

    useEffect(() => {
        setLoading(isLoading);
    }, [isLoading]);

    useEffect(() => {
        if (isError) setError('Error al obtener propiedades');
    }, [isError]);

    useEffect(() => {
        if (data && data.propiedades) {
            // Si hay término de búsqueda, guardar todas las propiedades para filtrar localmente
            if (terminoBusqueda) {
                setPropiedadesTodas(data.propiedades);
            } else {
                // Si no hay búsqueda, usar paginación del servidor
                setPropiedades(data.propiedades);
                setPropiedadesTodas([]); // Limpiar propiedades de búsqueda
                // Actualizar información de paginación del servidor
                if (data.pagination) {
                    setPaginacionServidor(data.pagination);
                }
            }
        }
    }, [data, terminoBusqueda]);

    // Limpiar estado cuando se navega fuera del catálogo
    useEffect(() => {
        const isPropiedades = location.pathname.includes('/propiedades');
        if (!isPropiedades) {
            // Limpiar filtros cuando se sale del catálogo
            setFiltros({
                tipo_propiedad: '',
                operacion: '',
                precio_min: '',
                precio_max: '',
                ubicacion: '',
                ubicacion_id: '',
                habitaciones: '',
                banos: '',
                metros_min: '',
                metros_max: '',
                destacadas: false
            });
            setPaginaActual(1);
        }
    }, [location.pathname]);

    // Función para agregar una propiedad a la lista
    const agregarPropiedad = (nuevaPropiedad) => {
        setPropiedades(prev => [...prev, nuevaPropiedad]);
        // También invalidar las consultas de React Query
        refetch();
        refetchTodas();
    };

    // Función para actualizar una propiedad en la lista
    const actualizarPropiedad = (propiedadActualizada) => {
        setPropiedades(prev => 
            prev.map(propiedad => 
                propiedad.id === propiedadActualizada.id ? propiedadActualizada : propiedad
            )
        );
        // También invalidar las consultas de React Query
        refetch();
        refetchTodas();
    };

    // Función para eliminar una propiedad de la lista
    const eliminarPropiedad = (propiedadId) => {
        setPropiedades(prev => prev.filter(propiedad => propiedad.id !== propiedadId));
        // También invalidar las consultas de React Query
        refetch();
        refetchTodas();
    };

    // Función para actualizar filtros
    const actualizarFiltros = (nuevosFiltros) => {
        Logger.dev('Actualizando filtros:', nuevosFiltros);
        
        setFiltros(prev => {
            return { ...prev, ...nuevosFiltros };
        });
        
        setPaginaActual(1); // Resetear a la primera página
    };

    // Efecto para sincronizar filtros con la URL (después del renderizado)
    // Usar useRef para evitar loops infinitos
    const prevFiltrosRef = useRef(filtros);
    const isUpdatingFromUrlRef = useRef(false);
    
    useEffect(() => {
        // Solo actualizar URL si estamos en la página de propiedades
        if (!location.pathname.includes('/propiedades')) {
            return;
        }

        // Evitar actualizar si el cambio viene de la URL (no de los filtros)
        if (isUpdatingFromUrlRef.current) {
            isUpdatingFromUrlRef.current = false;
            prevFiltrosRef.current = filtros;
            return;
        }

        // Verificar si los filtros realmente cambiaron
        const filtrosCambiaron = JSON.stringify(prevFiltrosRef.current) !== JSON.stringify(filtros);
        if (!filtrosCambiaron) {
            return;
        }

        const url = new URL(window.location);
        
        // Limpiar parámetros existentes
        url.searchParams.delete('tipo_propiedad');
        url.searchParams.delete('operacion');
        url.searchParams.delete('ubicacion');
        url.searchParams.delete('ubicacion_id');
        url.searchParams.delete('precio_min');
        url.searchParams.delete('precio_max');
        url.searchParams.delete('habitaciones');
        url.searchParams.delete('banos');
        url.searchParams.delete('metros_min');
        url.searchParams.delete('metros_max');
        url.searchParams.delete('estado');
        url.searchParams.delete('destacadas');
        
        // Agregar nuevos parámetros
        Object.keys(filtros).forEach(key => {
            if (filtros[key] !== '' && filtros[key] !== null && filtros[key] !== false) {
                url.searchParams.set(key, filtros[key]);
            }
        });
        
        // Actualizar URL solo si es diferente a la actual
        const nuevaUrl = `${url.pathname}${url.search}`;
        const urlActual = location.pathname + location.search;
        if (urlActual !== nuevaUrl) {
            navigate(nuevaUrl, { replace: true });
        }
        
        prevFiltrosRef.current = filtros;
    }, [filtros, location.pathname, navigate]);

    // Función para limpiar filtros
    const limpiarFiltros = () => {
        const filtrosLimpios = {
            tipo_propiedad: '',
            operacion: '',
            precio_min: '',
            precio_max: '',
            ubicacion: '',
            ubicacion_id: '',
            habitaciones: '',
            banos: '',
            metros_min: '',
            metros_max: '',
            destacadas: false,
            estado: ''
        };
        Logger.dev('Limpiando filtros');
        setFiltros(filtrosLimpios);
        
        // Limpiar la URL
        if (typeof window !== 'undefined') {
            const url = new URL(window.location);
            url.search = '';
            window.history.replaceState({}, '', url);
        }
        
        setPaginaActual(1);
    };

    // Función para cambiar página
    const cambiarPagina = (nuevaPagina) => {
        setPaginaActual(nuevaPagina);
    };

    // Función para cambiar ordenamiento
    const cambiarOrdenamiento = (nuevoOrden) => {
        setOrdenarPor(nuevoOrden);
    };

    // Función para cambiar término de búsqueda
    const cambiarBusqueda = (nuevoTermino) => {
        setTerminoBusqueda(nuevoTermino);
        // Resetear a la primera página cuando cambia la búsqueda
        setPaginaActual(1);
    };

    // Función para recargar propiedades
    const recargarPropiedades = () => {
        refetch();
    };

    // Función para recargar todas las propiedades (para el mapa)
    const recargarTodasPropiedades = () => {
        refetchTodas();
    };

    // Calcular propiedades filtradas (búsqueda local, filtros locales, ordenamiento)
    const propiedadesFiltradas = useMemo(() => {
        // Si hay término de búsqueda, usar todas las propiedades obtenidas
        // Si no, usar las propiedades paginadas del servidor
        let resultado = terminoBusqueda ? [...propiedadesTodas] : [...propiedades];

        // Aplicar búsqueda local si hay término de búsqueda
        if (terminoBusqueda) {
            const termino = terminoBusqueda.toLowerCase();
            resultado = resultado.filter(propiedad => {
                // Búsqueda en título
                const tituloMatch = propiedad.titulo?.toLowerCase().includes(termino);
                // Búsqueda en descripción
                const descripcionMatch = propiedad.descripcion?.toLowerCase().includes(termino);
                // Búsqueda en barrio
                const barrioMatch = propiedad.barrio?.toLowerCase().includes(termino);
                // Búsqueda en ciudad
                const ciudadMatch = propiedad.ciudad?.toLowerCase().includes(termino);
                // Búsqueda en código de referencia
                const codigoMatch = propiedad.codigo_referencia?.toLowerCase().includes(termino);
                
                // Búsqueda en características
                let caracteristicasMatch = false;
                if (propiedad.caracteristicas && Array.isArray(propiedad.caracteristicas)) {
                    caracteristicasMatch = propiedad.caracteristicas.some(caracteristica => {
                        if (!caracteristica) return false;
                        
                        // Buscar en el nombre de la característica
                        const nombreMatch = caracteristica.nombre?.toLowerCase().includes(termino);
                        
                        // Para características booleanas, verificar si el valor es verdadero cuando el nombre coincide
                        if (nombreMatch && caracteristica.tipo === 'booleano') {
                            const valor = caracteristica.valor;
                            // Si el nombre coincide y es booleano, verificar que el valor sea verdadero
                            return valor === '1' || valor === 1 || valor === true || valor === 'true';
                        }
                        
                        // Para características de texto, buscar también en el valor
                        if (caracteristica.tipo === 'texto' && caracteristica.valor) {
                            const valorMatch = caracteristica.valor.toLowerCase().includes(termino);
                            return nombreMatch || valorMatch;
                        }
                        
                        // Para características numéricas, solo buscar en el nombre
                        return nombreMatch;
                    });
                }
                
                return tituloMatch || descripcionMatch || barrioMatch || ciudadMatch || codigoMatch || caracteristicasMatch;
            });

            // Cuando hay búsqueda, también aplicar filtros localmente
            if (filtros.tipo_propiedad) {
                resultado = resultado.filter(p => p.tipo_propiedad_id == filtros.tipo_propiedad);
            }
            if (filtros.operacion) {
                resultado = resultado.filter(p => p.operacion_id == filtros.operacion || p.operacion === filtros.operacion);
            }
            if (filtros.precio_min) {
                resultado = resultado.filter(p => (p.precio || 0) >= parseFloat(filtros.precio_min));
            }
            if (filtros.precio_max) {
                resultado = resultado.filter(p => (p.precio || 0) <= parseFloat(filtros.precio_max));
            }
            if (filtros.habitaciones) {
                resultado = resultado.filter(p => p.habitaciones == filtros.habitaciones);
            }
            if (filtros.banos) {
                resultado = resultado.filter(p => p.banos == filtros.banos);
            }
            if (filtros.metros_min) {
                resultado = resultado.filter(p => (p.metros_cuadrados || 0) >= parseFloat(filtros.metros_min));
            }
            if (filtros.metros_max) {
                resultado = resultado.filter(p => (p.metros_cuadrados || 0) <= parseFloat(filtros.metros_max));
            }
            if (filtros.destacadas) {
                resultado = resultado.filter(p => p.destacada === true || p.destacada === 1);
            }
            if (filtros.ubicacion_id) {
                resultado = resultado.filter(p => p.ubicacion_id == filtros.ubicacion_id || p.ubicacion_barrio_id == filtros.ubicacion_id);
            }
            if (filtros.ubicacion) {
                const ubicacionLower = filtros.ubicacion.toLowerCase();
                resultado = resultado.filter(p => 
                    p.barrio?.toLowerCase().includes(ubicacionLower) ||
                    p.ciudad?.toLowerCase().includes(ubicacionLower) ||
                    p.provincia?.toLowerCase().includes(ubicacionLower)
                );
            }
        }

        // Ordenar propiedades localmente
        resultado.sort((a, b) => {
            switch (ordenarPor) {
                case 'precio-asc':
                    return (a.precio || 0) - (b.precio || 0);
                case 'precio-desc':
                    return (b.precio || 0) - (a.precio || 0);
                case 'fecha-asc':
                    return new Date(a.created_at) - new Date(b.created_at);
                case 'fecha-desc':
                    return new Date(b.created_at) - new Date(a.created_at);
                case 'metros-asc':
                    return (a.metros_cuadrados || 0) - (b.metros_cuadrados || 0);
                case 'metros-desc':
                    return (b.metros_cuadrados || 0) - (a.metros_cuadrados || 0);
                default:
                    return 0;
            }
        });

        return resultado;
    }, [propiedades, propiedadesTodas, terminoBusqueda, ordenarPor, filtros]);

    // Calcular paginación local cuando hay búsqueda
    const paginacionLocal = useMemo(() => {
        if (!terminoBusqueda) {
            // Si no hay búsqueda, usar paginación del servidor
            return {
                total: paginacionServidor.total,
                pages: paginacionServidor.pages,
                propiedadesPagina: propiedadesFiltradas
            };
        }

        // Si hay búsqueda, paginar localmente
        const total = propiedadesFiltradas.length;
        const pages = Math.ceil(total / propiedadesPorPagina);
        const inicio = (paginaActual - 1) * propiedadesPorPagina;
        const fin = inicio + propiedadesPorPagina;
        const propiedadesPagina = propiedadesFiltradas.slice(inicio, fin);

        return {
            total,
            pages,
            propiedadesPagina
        };
    }, [propiedadesFiltradas, paginaActual, terminoBusqueda, propiedadesPorPagina, paginacionServidor]);

    const value = {
        // Estado
        propiedades: paginacionLocal.propiedadesPagina, // Propiedades paginadas (local o servidor)
        todasLasPropiedades: dataTodasPropiedades || [], // Todas las propiedades sin filtros
        loading,
        error,
        paginaActual,
        totalPaginas: paginacionLocal.pages, // Páginas totales (local o servidor)
        totalPropiedades: paginacionLocal.total, // Total de propiedades (local o servidor)
        filtros,
        ordenarPor,
        terminoBusqueda,
        
        // Acciones
        agregarPropiedad,
        actualizarPropiedad,
        eliminarPropiedad,
        actualizarFiltros,
        limpiarFiltros,
        cambiarPagina,
        cambiarOrdenamiento,
        cambiarBusqueda,
        recargarPropiedades,
        recargarTodasPropiedades
    };

    return (
        <PropiedadesContext.Provider value={value}>
            {children}
        </PropiedadesContext.Provider>
    );
};
