import React, { useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EstadoCatalogo from '../Estados/EstadoCatalogo';
import PropiedadCard from '../../UI/PropiedadCard/PropiedadCard';
import VirtualizedGrid from '../../UI/VirtualizedGrid/VirtualizedGrid';
import PaginacionCatalogo from '../Paginacion/PaginacionCatalogo';
import { usePropiedades } from '../../../context/PropiedadesContext';
import { useTiposPropiedad } from '../../../context/TiposPropiedadContext';

/**
 * Componente para renderizar el contenido del catálogo
 * Maneja estados de carga, error, vacío y muestra las propiedades o tipos
 */
const ContenidoCatalogo = ({ isPropiedades, onLimpiarFiltros }) => {
    const navigate = useNavigate();
    const {
        propiedades,
        loading: loadingPropiedades,
        error: propiedadesError,
        recargarPropiedades,
        paginaActual,
        totalPaginas,
        cambiarPagina
    } = usePropiedades();
    
    const { tiposConPropiedades } = useTiposPropiedad();

    // Hacer scroll hacia arriba cuando cambie la página
    useEffect(() => {
        if (isPropiedades && paginaActual > 1) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [paginaActual, isPropiedades]);

    if (isPropiedades) {
        // Renderizar contenido de propiedades
        if (loadingPropiedades) {
            return (
                <EstadoCatalogo 
                    estado="loading" 
                    mensaje="Cargando propiedades..." 
                />
            );
        }

        if (propiedadesError) {
            return (
                <EstadoCatalogo 
                    estado="error" 
                    mensaje="Error al cargar las propiedades"
                    onRetry={recargarPropiedades}
                />
            );
        }

        if (propiedades.length === 0) {
            return (
                <EstadoCatalogo 
                    estado="empty" 
                    mensaje="No se encontraron propiedades con los filtros aplicados"
                    onRetry={() => {
                        if (onLimpiarFiltros) {
                            onLimpiarFiltros();
                        }
                        navigate('/propiedades', { replace: true });
                    }}
                />
            );
        }

        // Usar virtualización si hay más de 20 propiedades para mejor rendimiento
        const useVirtualization = propiedades.length > 20;

        // Función para renderizar cada propiedad
        const renderPropiedad = (propiedad) => (
            <PropiedadCard 
                key={propiedad.id} 
                propiedad={propiedad}
            />
        );

        if (useVirtualization) {
            return (
                <>
                    <VirtualizedGrid
                        items={propiedades}
                        renderItem={renderPropiedad}
                        itemHeight={450}
                        gap={32}
                        className="propiedades-grid-virtualized"
                        containerStyle={{ minHeight: '600px' }}
                    />
                    {totalPaginas > 1 && (
                        <PaginacionCatalogo
                            paginaActual={paginaActual}
                            totalPaginas={totalPaginas}
                            onCambiarPagina={cambiarPagina}
                        />
                    )}
                </>
            );
        }

        return (
            <>
                <div className="propiedades-grid">
                    {propiedades.map(propiedad => renderPropiedad(propiedad))}
                </div>
                {totalPaginas > 1 && (
                    <PaginacionCatalogo
                        paginaActual={paginaActual}
                        totalPaginas={totalPaginas}
                        onCambiarPagina={cambiarPagina}
                    />
                )}
            </>
        );
    } else {
        // Renderizar contenido de tipos de propiedad
        return (
            <div className="tipos-propiedad-grid">
                {tiposConPropiedades.map(tipo => (
                    <div key={tipo.id} className="tipo-propiedad-card">
                        <h3>{tipo.nombre}</h3>
                        <p>
                            {tipo.descripcion || 
                                `${tipo.cantidad_propiedades} ${tipo.cantidad_propiedades === 1 ? 'propiedad disponible' : 'propiedades disponibles'}`
                            }
                        </p>
                    </div>
                ))}
            </div>
        );
    }
};

export default ContenidoCatalogo;

