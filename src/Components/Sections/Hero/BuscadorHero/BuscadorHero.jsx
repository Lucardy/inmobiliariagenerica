import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaHome, FaHandshake, FaCity, FaBuilding, FaMapPin } from 'react-icons/fa';
import { useTiposPropiedad } from '../../../../context/TiposPropiedadContext';
import { useUbicaciones } from '../../../../hooks/useUbicaciones';
import { tiposPropiedadService } from '../../../../services/api';
import SearchableSelect from '../../../UI/SearchableSelect/SearchableSelect';
import './BuscadorHero.css';

const BuscadorHero = () => {
    const navigate = useNavigate();
    const { operacionesConPropiedades } = useTiposPropiedad();
    const { ubicaciones } = useUbicaciones();
    const [filtros, setFiltros] = useState({
        ubicacion: '',
        tipoPropiedad: '',
        operacion: ''
    });
    
    const [tiposPropiedad, setTiposPropiedad] = useState([]);
    const [loading, setLoading] = useState(false);

    // Cargar tipos de propiedad
    useEffect(() => {
        const cargarTiposPropiedad = async () => {
            try {
                const tiposResponse = await tiposPropiedadService.listarConPropiedades();
                if (tiposResponse.data.success) {
                    setTiposPropiedad(tiposResponse.data.data);
                }
            } catch (error) {
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    console.error('Error cargando tipos de propiedad:', error);
                }
            }
        };

        cargarTiposPropiedad();
    }, []);

    const handleInputChange = (campo, valor) => {
        setFiltros(prev => ({
            ...prev,
            [campo]: valor
        }));
    };

    const handleBuscar = () => {
        setLoading(true);
        
        // Construir query string con los nombres de parámetros correctos
        const params = new URLSearchParams();
        
        // Manejar ubicación: si es un ID válido, usarlo; si no, usar el nombre
        if (filtros.ubicacion) {
            // Verificar si es un ID válido (no es una provincia)
            const ubicacionSeleccionada = ubicaciones.find(u => u.id == filtros.ubicacion);
            if (ubicacionSeleccionada && !ubicacionSeleccionada.esProvincia) {
                params.append('ubicacion_id', filtros.ubicacion);
            } else {
                params.append('ubicacion', filtros.ubicacion);
            }
        }
        
        if (filtros.tipoPropiedad) params.append('tipo', filtros.tipoPropiedad);
        if (filtros.operacion && filtros.operacion !== '') params.append('operacion', filtros.operacion);
        
        // Navegar a propiedades con filtros
        const queryString = params.toString();
        navigate(`/propiedades${queryString ? `?${queryString}` : ''}`);
        
        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleBuscar();
        }
    };

    // Preparar opciones de ubicación con jerarquía visual
    const opcionesUbicacion = ubicaciones.map(ubicacion => {
        let icono = null;
        let nivelTexto = '';
        
        if (ubicacion.nivel === 0) {
            icono = <FaCity />; // Provincia
            nivelTexto = ' (Provincia)';
        } else if (ubicacion.nivel === 1) {
            icono = <FaBuilding />; // Ciudad
            nivelTexto = ' (Ciudad)';
        } else if (ubicacion.nivel === 2) {
            icono = <FaMapPin />; // Barrio
            nivelTexto = ' (Barrio)';
        }
        
        return {
            ...ubicacion,
            nombre: `${ubicacion.nombre}${nivelTexto}`,
            icono: icono,
            esProvincia: ubicacion.esProvincia,
            nivel: ubicacion.nivel
        };
    }).filter(ubicacion => !ubicacion.esProvincia); // Solo mostrar ubicaciones seleccionables

    // Preparar opciones de tipo de propiedad
    const opcionesTipoPropiedad = tiposPropiedad.map(tipo => ({
        ...tipo,
        nombre: tipo.nombre,
        descripcion: tipo.cantidad_propiedades 
            ? `${tipo.cantidad_propiedades} ${tipo.cantidad_propiedades === 1 ? 'propiedad disponible' : 'propiedades disponibles'}`
            : (tipo.descripcion || `Propiedades de tipo ${tipo.nombre.toLowerCase()}`)
    }));

    // Preparar opciones de operaciones
    const opcionesOperaciones = operacionesConPropiedades.map(operacion => ({
        value: operacion.id.toString(),
        label: operacion.descripcion || operacion.operacion.charAt(0).toUpperCase() + operacion.operacion.slice(1),
        icon: <FaHandshake />,
        cantidad_propiedades: operacion.cantidad_propiedades
    }));

    return (
        <div className="buscador-hero">
            <div className="buscador-container">
                <div className="buscador-filtros">
                    {/* Ubicación - SearchableSelect */}
                    <div className="filtro-grupo buscador-filtro-grupo">
                        <SearchableSelect
                            options={opcionesUbicacion}
                            value={filtros.ubicacion}
                            onChange={(valor) => handleInputChange('ubicacion', valor)}
                            placeholder="Seleccionar ubicación"
                            searchPlaceholder="Buscar ubicación..."
                            icon={FaMapMarkerAlt}
                            optionLabel="nombre"
                            optionValue="id"
                            optionIcon={(option) => option.icono}
                            maxHeight="500px"
                            allowClear={true}
                            className="filtro-searchable buscador-searchable"
                        />
                    </div>

                    {/* Tipo de Propiedad - SearchableSelect */}
                    <div className="filtro-grupo buscador-filtro-grupo">
                        <SearchableSelect
                            options={opcionesTipoPropiedad}
                            value={filtros.tipoPropiedad}
                            onChange={(valor) => handleInputChange('tipoPropiedad', valor)}
                            placeholder="Seleccionar tipo de propiedad"
                            searchPlaceholder="Buscar tipo de propiedad..."
                            icon={FaHome}
                            optionLabel="nombre"
                            optionValue="id"
                            optionDescription="descripcion"
                            maxHeight="500px"
                            allowClear={true}
                            className="filtro-searchable buscador-searchable"
                        />
                    </div>

                    {/* Operación - SearchableSelect para consistencia */}
                    <div className="filtro-grupo buscador-filtro-grupo">
                        <SearchableSelect
                            options={opcionesOperaciones}
                            value={filtros.operacion}
                            onChange={(valor) => handleInputChange('operacion', valor)}
                            placeholder="Tipo de operación"
                            searchPlaceholder="Buscar operación..."
                            icon={FaHandshake}
                            optionLabel="label"
                            optionValue="value"
                            maxHeight="300px"
                            allowClear={true}
                            className="filtro-searchable buscador-searchable"
                            showSearch={false} // No necesitamos búsqueda para operaciones
                        />
                    </div>

                    {/* Botón Buscar */}
                    <button
                        className="buscador-btn"
                        onClick={handleBuscar}
                        disabled={loading}
                    >
                        {loading ? (
                            <div className="loading-spinner"></div>
                        ) : (
                            <>
                                <FaSearch />
                                <span>Buscar</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BuscadorHero;
