import React, { useState, useEffect } from 'react';
import { usePropiedades } from '../../context/PropiedadesContext';
import { useTiposPropiedad } from '../../context/TiposPropiedadContext';
import PropertiesMap from '../../Components/UI/PropertiesMap/PropertiesMap';
import Loader from '../../Components/UI/Loader/Loader';
import { FaMapMarkerAlt, FaFilter, FaHome } from 'react-icons/fa';
import SEO from '../../Components/SEO/SEO';
import Breadcrumbs from '../../Components/UI/Breadcrumbs/Breadcrumbs';
import './MapaPropiedades.css';

const MapaPropiedades = () => {
    const { propiedades, cargarPropiedades, loading } = usePropiedades();
    const { tiposConPropiedades, loadingConPropiedades, error } = useTiposPropiedad();
    const [propiedadesFiltradas, setPropiedadesFiltradas] = useState([]);
    const [filtros, setFiltros] = useState({
        tipo: 'todos',
        precioMin: '',
        precioMax: ''
    });

    useEffect(() => {
        if (propiedades.length === 0) {
            cargarPropiedades();
        }
    }, [propiedades.length, cargarPropiedades]);

    useEffect(() => {
        // Filtrar propiedades que tengan coordenadas
        let filtradas = propiedades.filter(prop => 
            prop.latitud && prop.longitud && 
            !isNaN(parseFloat(prop.latitud)) && 
            !isNaN(parseFloat(prop.longitud))
        );

        // Aplicar filtros

        if (filtros.tipo !== 'todos') {
            filtradas = filtradas.filter(prop => prop.tipo_propiedad_id == filtros.tipo);
        }

        if (filtros.precioMin) {
            filtradas = filtradas.filter(prop => prop.precio >= parseFloat(filtros.precioMin));
        }

        if (filtros.precioMax) {
            filtradas = filtradas.filter(prop => prop.precio <= parseFloat(filtros.precioMax));
        }

        setPropiedadesFiltradas(filtradas);
    }, [propiedades, filtros]);

    const handleFiltroChange = (e) => {
        const { name, value } = e.target;
        setFiltros(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const limpiarFiltros = () => {
        setFiltros({
            tipo: 'todos',
            precioMin: '',
            precioMax: ''
        });
    };


    if (loading || loadingConPropiedades) {
        return <Loader />;
    }


    const breadcrumbItems = [
        { name: 'Mapa de Propiedades', url: '/mapa-propiedades' }
    ];

    return (
        <div className="mapa-propiedades-page">
            <SEO
                title="Mapa de Propiedades | Inmobiliaria CIP"
                description="Explora todas nuestras propiedades en un mapa interactivo. Encuentra casas, departamentos y terrenos en Carpintería, San Luis. Filtra por tipo y precio."
                keywords="mapa propiedades Carpintería, propiedades mapa interactivo, casas mapa Carpintería, inmobiliaria CIP mapa, propiedades ubicación San Luis"
                url="https://inmobiliariacip.com.ar/mapa-propiedades"
                image="https://inmobiliariacip.com.ar/logo-cip.png"
            />
            <Breadcrumbs items={breadcrumbItems} />
            <div className="mapa-propiedades-header">
                <h1 className="mapa-propiedades-title">
                    <FaMapMarkerAlt />
                    Mapa de Propiedades
                </h1>
                <p className="mapa-propiedades-subtitle">
                    Explora todas nuestras propiedades en el mapa interactivo
                </p>
            </div>

            <div className="mapa-propiedades-content">
                {/* Panel de filtros */}
                <div className="filtros-panel">
                    <div className="filtros-header">
                        <FaFilter />
                        <h3>Filtros</h3>
                        <button 
                            className="limpiar-filtros-btn"
                            onClick={limpiarFiltros}
                        >
                            Limpiar
                        </button>
                    </div>

                    <div className="filtros-grid">
                        <div className="filtro-group">
                            <label>Tipo de Propiedad</label>
                            <select 
                                name="tipo" 
                                value={filtros.tipo}
                                onChange={handleFiltroChange}
                            >
                                <option value="todos">Todos los tipos</option>
                                {tiposConPropiedades?.map(tipo => (
                                    <option key={tipo.id} value={tipo.id}>
                                        {tipo.nombre} ({tipo.cantidad_propiedades} {tipo.cantidad_propiedades === 1 ? 'propiedad' : 'propiedades'})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="filtro-group">
                            <label>Precio Mínimo</label>
                            <input 
                                type="number"
                                name="precioMin"
                                value={filtros.precioMin}
                                onChange={handleFiltroChange}
                                placeholder="Ej: 50000"
                            />
                        </div>

                        <div className="filtro-group">
                            <label>Precio Máximo</label>
                            <input 
                                type="number"
                                name="precioMax"
                                value={filtros.precioMax}
                                onChange={handleFiltroChange}
                                placeholder="Ej: 200000"
                            />
                        </div>
                    </div>

                    <div className="filtros-stats">
                        <p>
                            <FaHome />
                            {propiedadesFiltradas.length} propiedades encontradas
                        </p>
                    </div>
                </div>

                {/* Mapa */}
                <div className="mapa-container">
                    {propiedadesFiltradas.length > 0 ? (
                        <PropertiesMap 
                            propiedades={propiedadesFiltradas}
                            center={[-32.347, -65.019]}
                            zoom={12}
                            height="600px"
                        />
                    ) : (
                        <div className="mapa-sin-propiedades">
                            <FaMapMarkerAlt />
                            <h3>No hay propiedades con coordenadas</h3>
                            <p>Las propiedades necesitan tener latitud y longitud para aparecer en el mapa.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MapaPropiedades;
