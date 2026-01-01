import React, { useEffect, useState, useMemo } from 'react';
import { usePropiedades } from '../../context/PropiedadesContext';
import { useTiposPropiedad } from '../../context/TiposPropiedadContext';
import Hero from '../../Components/Sections/Hero/Hero';
// import Carousel from '../../Components/Sections/Carousel/Carousel';
// import CarouselAdmin from '../../Components/Sections/Carousel/CarouselAdmin';
import PropertiesMap from '../../Components/UI/PropertiesMap/PropertiesMap';
import PropiedadesDestacadas from '../../Components/Sections/PropiedadesDestacadas/PropiedadesDestacadas';
import Contacto from '../../Components/Sections/Contacto/Contacto';
import Ubicacion from '../../Components/Sections/Ubicacion/Ubicacion';
import SEO from '../../Components/SEO/SEO';
import './Home.css';

const Home = () => {
    const { todasLasPropiedades, recargarTodasPropiedades } = usePropiedades();
    const { tiposConPropiedades } = useTiposPropiedad();
    const [tipoSeleccionado, setTipoSeleccionado] = useState('');

    useEffect(() => {
        // Cargar todas las propiedades al montar el componente
        recargarTodasPropiedades();
    }, [recargarTodasPropiedades]);

    // Filtrar propiedades que tengan coordenadas válidas (optimizado con useMemo)
    const propiedadesConCoordenadas = useMemo(() => {
        return todasLasPropiedades.filter(prop => {
            if (!prop.latitud || !prop.longitud) return false;
            
            const lat = parseFloat(prop.latitud);
            const lng = parseFloat(prop.longitud);
            
            return !isNaN(lat) && !isNaN(lng);
        });
    }, [todasLasPropiedades]);

    // Filtrar por tipo de propiedad si está seleccionado (optimizado con useMemo)
    const propiedadesFiltradas = useMemo(() => {
        if (!tipoSeleccionado) return propiedadesConCoordenadas;
        return propiedadesConCoordenadas.filter(prop => 
            prop.tipo_propiedad_id == tipoSeleccionado
        );
    }, [propiedadesConCoordenadas, tipoSeleccionado]);

    // Función para manejar el cambio de tipo de propiedad
    const handleTipoChange = (e) => {
        setTipoSeleccionado(e.target.value);
    };

    // Debug: información sobre las propiedades (solo con flag de debug explícito)
    // Mover a useEffect para evitar ejecutarse en cada render
    useEffect(() => {
        if (import.meta.env.VITE_APP_DEBUG === 'true') {
            console.log(`Total de propiedades cargadas: ${todasLasPropiedades.length}`);
            console.log(`Propiedades con coordenadas: ${propiedadesConCoordenadas.length}`);
            console.log(`Propiedades filtradas: ${propiedadesFiltradas.length}`);
            console.log(`Tipos con propiedades:`, tiposConPropiedades);
            if (tipoSeleccionado) {
                console.log(`Tipo seleccionado: ${tipoSeleccionado}`);
            }
        }
    }, [todasLasPropiedades.length, propiedadesConCoordenadas.length, propiedadesFiltradas.length, tiposConPropiedades, tipoSeleccionado]);

    return (
        <div className="home">
            <SEO
                title="Inmobiliaria CIP | Propiedades en Venta y Alquiler en Carpintería, San Luis"
                description="Inmobiliaria CIP en Carpintería, San Luis - Tu asesor inmobiliario de confianza. Más de 15 años de experiencia. Propiedades en venta y alquiler. Casas, departamentos, terrenos y más en Carpintería y zona."
                keywords="inmobiliaria CIP, inmobiliaria Carpintería, propiedades Carpintería, casas en venta Carpintería, departamentos alquiler Carpintería, terrenos Carpintería, inmobiliaria San Luis, propiedades San Luis, venta propiedades Carpintería, alquiler propiedades Carpintería"
                url="https://inmobiliariacip.com.ar/"
                image="https://inmobiliariacip.com.ar/logo-cip.png"
            />
            <Hero />
            {/* <Carousel />
            <CarouselAdmin /> */}
            
            <PropiedadesDestacadas />
            
            {/* Mapa de Propiedades */}
            <section className="home-section" id="mapa-propiedades">
                <div className="section-container">
                    <div className="mapa-propiedades-home">
                        <div className="section-header">
                            <div className="header-decoration">
                                <div className="decoration-line"></div>
                                <div className="decoration-dot"></div>
                                <div className="decoration-line"></div>
                            </div>
                            <h2 className="section-title">Nuestras Propiedades en el Mapa</h2>
                            <p className="section-subtitle">Explora todas nuestras propiedades disponibles en un mapa interactivo</p>
                            <div className="header-decoration">
                                <div className="decoration-line"></div>
                                <div className="decoration-dot"></div>
                                <div className="decoration-line"></div>
                            </div>
                        </div>
                        
                        {/* Selectores de filtros */}
                        {tiposConPropiedades && tiposConPropiedades.length > 0 && (
                            <div className="mapa-filtros-container">
                                <div className="mapa-filtro-container">
                                    <label htmlFor="tipo-propiedad" className="mapa-filtro-label">
                                        Tipo de propiedad:
                                    </label>
                                    <select 
                                        id="tipo-propiedad"
                                        value={tipoSeleccionado}
                                        onChange={handleTipoChange}
                                        className="mapa-filtro-select"
                                    >
                                        <option value="">Todos los tipos</option>
                                        {tiposConPropiedades && tiposConPropiedades.length > 0 && tiposConPropiedades.map(tipo => (
                                            tipo && tipo.id ? (
                                                <option key={tipo.id} value={tipo.id}>
                                                    {tipo.nombre} ({tipo.cantidad_propiedades} {tipo.cantidad_propiedades === 1 ? 'propiedad' : 'propiedades'})
                                                </option>
                                            ) : null
                                        ))}
                                    </select>
                                </div>

                            </div>
                        )}

                        {propiedadesFiltradas.length > 0 ? (
                            <PropertiesMap 
                                propiedades={propiedadesFiltradas}
                                center={[-32.347, -65.019]}
                                zoom={12}
                                height="650px"
                            />
                        ) : (
                            <div className="mapa-placeholder">
                                <p>No hay propiedades con ubicación disponible para mostrar en el mapa.</p>
                                <p>Las propiedades aparecerán aquí una vez que tengan coordenadas de ubicación.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="home-section" id="contacto">
                <div className="section-container">
                    <Contacto />
                </div>
            </section>

            <section className="home-section" id="ubicacion">
                <div className="section-container">
                    <Ubicacion />
                </div>
            </section>
        </div>
    );
};

export default Home; 