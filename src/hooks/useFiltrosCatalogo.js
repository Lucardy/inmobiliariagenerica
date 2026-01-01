import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePropiedades } from '../context/PropiedadesContext';
import { useTiposPropiedad } from '../context/TiposPropiedadContext';
import { useUbicaciones } from './useUbicaciones';
import { getOperacionLabelById } from '../constants/operaciones';
import Logger from '../utils/logger.js';

/**
 * Hook personalizado para manejar la lógica de filtros del catálogo
 * Incluye sincronización con URL, generación de chips y manejo de cambios
 */
export const useFiltrosCatalogo = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isPropiedades = location.pathname.includes('/propiedades');
    
    const { filtros, actualizarFiltros, limpiarFiltros } = usePropiedades();
    const { tiposConPropiedades } = useTiposPropiedad();
    const { ubicaciones } = useUbicaciones();
    
    const [filtrosInicializados, setFiltrosInicializados] = useState(false);
    const actualizandoDesdeInterno = useRef(false);

    // Leer parámetros de URL y aplicarlos como filtros
    useEffect(() => {
        if (isPropiedades) {
            const urlParams = new URLSearchParams(location.search);
            const filtrosDesdeURL = {};
            
            Logger.dev('Leyendo parámetros de URL:', location.search);
            
            // Mapear parámetros de URL a filtros
            if (urlParams.get('tipo_propiedad')) filtrosDesdeURL.tipo_propiedad = urlParams.get('tipo_propiedad');
            if (urlParams.get('tipo')) filtrosDesdeURL.tipo_propiedad = urlParams.get('tipo'); // Compatibilidad
            if (urlParams.get('operacion')) filtrosDesdeURL.operacion = urlParams.get('operacion');
            if (urlParams.get('ubicacion')) filtrosDesdeURL.ubicacion = urlParams.get('ubicacion');
            if (urlParams.get('ubicacion_id')) filtrosDesdeURL.ubicacion_id = urlParams.get('ubicacion_id');
            if (urlParams.get('precio_min')) filtrosDesdeURL.precio_min = urlParams.get('precio_min');
            if (urlParams.get('precio_max')) filtrosDesdeURL.precio_max = urlParams.get('precio_max');
            if (urlParams.get('habitaciones')) filtrosDesdeURL.habitaciones = urlParams.get('habitaciones');
            if (urlParams.get('banos')) filtrosDesdeURL.banos = urlParams.get('banos');
            if (urlParams.get('metros_min')) filtrosDesdeURL.metros_min = urlParams.get('metros_min');
            if (urlParams.get('metros_max')) filtrosDesdeURL.metros_max = urlParams.get('metros_max');
            if (urlParams.get('destacadas')) filtrosDesdeURL.destacadas = urlParams.get('destacadas') === 'true';
            
            // Solo aplicar filtros desde URL si es la primera carga o si la URL cambió desde navegación externa
            if (!filtrosInicializados) {
                Logger.dev('Primera carga, aplicando filtros desde URL:', filtrosDesdeURL);
                if (Object.keys(filtrosDesdeURL).length > 0) {
                    actualizarFiltros(filtrosDesdeURL);
                }
                setFiltrosInicializados(true);
            } else if (!actualizandoDesdeInterno.current) {
                // Verificar si los filtros de la URL son diferentes a los actuales
                const filtrosActuales = { ...filtros };
                const hayCambios = Object.keys(filtrosDesdeURL).some(key => 
                    filtrosDesdeURL[key] !== filtrosActuales[key]
                ) || Object.keys(filtrosActuales).some(key => 
                    filtrosActuales[key] !== '' && filtrosActuales[key] !== null && filtrosActuales[key] !== false && 
                    !urlParams.has(key)
                );
                
                // Solo aplicar cambios si la URL cambió desde navegación externa
                if (hayCambios) {
                    Logger.dev('Detectados cambios en URL desde navegación externa, aplicando filtros:', filtrosDesdeURL);
                    actualizarFiltros(filtrosDesdeURL);
                }
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.search, isPropiedades, filtrosInicializados]);

    // Generar chips para mostrar filtros activos
    const generarChips = () => {
        const chips = [];
        
        if (filtros.tipo_propiedad) {
            const tipoSeleccionado = tiposConPropiedades.find(t => t.id == filtros.tipo_propiedad);
            if (tipoSeleccionado) {
                chips.push({
                    id: 'tipo',
                    label: `Tipo: ${tipoSeleccionado.nombre}`,
                    value: filtros.tipo_propiedad
                });
            }
        }
        
        if (filtros.operacion) {
            const nombreOperacion = getOperacionLabelById(filtros.operacion);
            chips.push({
                id: 'operacion',
                label: `Operación: ${nombreOperacion}`,
                value: filtros.operacion
            });
        }
        
        if (filtros.precio_min || filtros.precio_max) {
            const precioLabel = `Precio: ${filtros.precio_min || '0'} - ${filtros.precio_max || '∞'}`;
            chips.push({
                id: 'precio',
                label: precioLabel,
                value: `${filtros.precio_min}-${filtros.precio_max}`
            });
        }
        
        if (filtros.ubicacion_id) {
            const ubicacionSeleccionada = ubicaciones.find(u => u.id == filtros.ubicacion_id);
            if (ubicacionSeleccionada) {
                chips.push({
                    id: 'ubicacion',
                    label: `Ubicación: ${ubicacionSeleccionada.nombre}`,
                    value: filtros.ubicacion_id
                });
            }
        } else if (filtros.ubicacion) {
            chips.push({
                id: 'ubicacion',
                label: `Ubicación: ${filtros.ubicacion}`,
                value: filtros.ubicacion
            });
        }
        
        if (filtros.habitaciones) {
            chips.push({
                id: 'habitaciones',
                label: `${filtros.habitaciones} habitación${filtros.habitaciones > 1 ? 'es' : ''}`,
                value: filtros.habitaciones
            });
        }
        
        if (filtros.banos) {
            chips.push({
                id: 'banos',
                label: `${filtros.banos} baño${filtros.banos > 1 ? 's' : ''}`,
                value: filtros.banos
            });
        }
        
        if (filtros.destacadas) {
            chips.push({
                id: 'destacadas',
                label: 'Solo destacadas',
                value: 'destacadas'
            });
        }
        
        return chips;
    };

    // Manejar cambio de filtros desde modal
    const handleFiltrosChange = (nuevosFiltros) => {
        Logger.dev('Actualizando filtros desde modal:', nuevosFiltros);
        
        // Marcar que estamos actualizando desde interno para evitar bucle
        actualizandoDesdeInterno.current = true;
        actualizarFiltros(nuevosFiltros);
        
        // Resetear la bandera después de un breve delay
        setTimeout(() => {
            actualizandoDesdeInterno.current = false;
        }, 100);
    };

    // Manejar limpieza de filtros
    const handleLimpiarFiltros = () => {
        Logger.dev('Limpiando filtros desde modal');
        
        // Marcar que estamos actualizando desde interno para evitar bucle
        actualizandoDesdeInterno.current = true;
        limpiarFiltros();
        
        // Limpiar también la URL
        navigate('/propiedades', { replace: true });
        
        // Resetear la bandera después de un breve delay
        setTimeout(() => {
            actualizandoDesdeInterno.current = false;
        }, 100);
    };

    // Manejar remoción de un chip individual
    const handleRemoveChip = (chipId) => {
        Logger.dev('Removiendo chip:', chipId);
        const nuevosFiltros = { ...filtros };
        
        switch (chipId) {
            case 'tipo':
                nuevosFiltros.tipo_propiedad = '';
                break;
            case 'operacion':
                nuevosFiltros.operacion = '';
                break;
            case 'precio':
                nuevosFiltros.precio_min = '';
                nuevosFiltros.precio_max = '';
                break;
            case 'ubicacion':
                nuevosFiltros.ubicacion = '';
                nuevosFiltros.ubicacion_id = '';
                break;
            case 'habitaciones':
                nuevosFiltros.habitaciones = '';
                break;
            case 'banos':
                nuevosFiltros.banos = '';
                break;
            case 'destacadas':
                nuevosFiltros.destacadas = false;
                break;
            default:
                Logger.dev('Chip ID no reconocido:', chipId);
                return;
        }
        
        Logger.dev('Filtros antes de actualizar:', filtros);
        Logger.dev('Nuevos filtros:', nuevosFiltros);
        
        // Marcar que estamos actualizando desde interno para evitar bucle
        actualizandoDesdeInterno.current = true;
        actualizarFiltros(nuevosFiltros);
        
        // Resetear la bandera después de un breve delay
        setTimeout(() => {
            actualizandoDesdeInterno.current = false;
        }, 100);
    };

    return {
        filtros,
        chips: generarChips(),
        handleFiltrosChange,
        handleLimpiarFiltros,
        handleRemoveChip
    };
};

