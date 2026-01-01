import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { propiedadesService } from '../../../services/api';
import { usePropiedades } from '../../../context/PropiedadesContext';
import PropiedadCard from '../../UI/PropiedadCard/PropiedadCard';
import './PropiedadesDestacadas.css';

const PropiedadesDestacadas = () => {
    const navigate = useNavigate();
    const { limpiarFiltros } = usePropiedades();
    const [propiedadesDestacadas, setPropiedadesDestacadas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Cargar propiedades destacadas independientemente de los filtros del catálogo
    useEffect(() => {
        const cargarDestacadas = async () => {
            try {
                setLoading(true);
                setError(null);
                
                // Usar el servicio específico para propiedades destacadas
                const response = await propiedadesService.obtenerDestacadas(4);
                
                if (response.data?.success) {
                    setPropiedadesDestacadas(response.data.data || []);
                } else {
                    setError('Error al cargar propiedades destacadas');
                }
            } catch (err) {
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    console.error('Error cargando propiedades destacadas:', err);
                }
                setError('Error al cargar propiedades destacadas');
            } finally {
                setLoading(false);
            }
        };

        cargarDestacadas();
    }, []);

    // Función para navegar al catálogo limpiando filtros
    const handleVerTodas = () => {
        // Limpiar todos los filtros antes de navegar
        limpiarFiltros();
        // Navegar al catálogo
        navigate('/propiedades');
    };

    if (loading) {
        return (
            <section className="propiedades-destacadas">
                <div className="container">
                    <div className="section-header">
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <h2>Propiedades Destacadas</h2>
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                    </div>
                    <div className="propiedades-destacadas-grid">
                        {[...Array(4)].map((_, index) => (
                            <div key={`skeleton-${index}`} className="inmo-propiedad-card skeleton">
                                <div className="skeleton-loader"></div>
                            </div>
                        ))}
                    </div>
                    <div className="btn-ver-todas-container">
                        <button 
                            className="btn-ver-todas"
                            onClick={handleVerTodas}
                        >
                            Ver todas las propiedades
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="propiedades-destacadas">
                <div className="container">
                    <div className="section-header">
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <h2>Propiedades Destacadas</h2>
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                    </div>
                    <div className="propiedades-destacadas-grid">
                        <p className="no-destacadas">
                            {error}. <button onClick={() => window.location.reload()} className="btn-reload">Reintentar</button>
                        </p>
                    </div>
                    <div className="btn-ver-todas-container">
                        <button 
                            className="btn-ver-todas"
                            onClick={handleVerTodas}
                        >
                            Ver todas las propiedades
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="propiedades-destacadas">
            <div className="container">
                <div className="section-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>Propiedades Destacadas</h2>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>
                <div className="propiedades-destacadas-grid">
                    {propiedadesDestacadas.length > 0 ? (
                        propiedadesDestacadas.map(propiedad => (
                            <PropiedadCard 
                                key={propiedad.id} 
                                propiedad={propiedad}
                                isAuthenticated={false}
                            />
                        ))
                    ) : (
                        <p className="no-destacadas">
                            No hay propiedades destacadas disponibles en este momento.
                        </p>
                    )}
                </div>
                <div className="btn-ver-todas-container">
                    <button 
                        className="btn-ver-todas"
                        onClick={handleVerTodas}
                    >
                        Ver todas las propiedades
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PropiedadesDestacadas; 