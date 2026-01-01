import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { usePropiedades } from '../../context/PropiedadesContext';
import { useAuth } from '../../context/AuthContext';
import SEO from '../../Components/SEO/SEO';
import Breadcrumbs from '../../Components/UI/Breadcrumbs/Breadcrumbs';
import CatalogoHeader from '../../Components/Catalogo/CatalogoHeader/CatalogoHeader';
import ChipsFiltros from '../../Components/Catalogo/ChipsFiltros/ChipsFiltros';
import ContenidoCatalogo from '../../Components/Catalogo/ContenidoCatalogo/ContenidoCatalogo';
import CatalogoFiltrosModal from '../../Components/Catalogo/CatalogoFiltrosModal/CatalogoFiltrosModal';
import { useFiltrosCatalogo } from '../../hooks/useFiltrosCatalogo';
import { useSEOCatalogo } from '../../hooks/useSEOCatalogo';
import { useResponsive } from '../../hooks/useResponsive';
import { generarSchemaCatalogo, generarSchemaBreadcrumbs } from '../../utils/seoUtils';
import './Catalogo.css';

const Catalogo = () => {
    const location = useLocation();
    const isPropiedades = location.pathname.includes('/propiedades');
    
    // Hooks principales
    const { terminoBusqueda, cambiarBusqueda, propiedades } = usePropiedades();
    const { isAuthenticated } = useAuth();
    const isMobile = useResponsive();
    
    // Hook personalizado para filtros
    const {
        filtros,
        chips,
        handleFiltrosChange,
        handleLimpiarFiltros,
        handleRemoveChip
    } = useFiltrosCatalogo();
    
    // Hook personalizado para SEO
    const {
        tituloSEO,
        descripcionSEO,
        keywordsSEO,
        urlSEO
    } = useSEOCatalogo(filtros);
    
    // Estado del modal de filtros
    const [mostrarFiltrosModal, setMostrarFiltrosModal] = useState(false);

    const abrirFiltrosModal = () => {
        setMostrarFiltrosModal(true);
    };

    const cerrarFiltrosModal = () => {
        setMostrarFiltrosModal(false);
    };

    const handleLimpiarFiltrosConCierre = () => {
        handleLimpiarFiltros();
        cerrarFiltrosModal();
    };
    
    // Breadcrumbs
    const breadcrumbItems = [
        { name: 'Propiedades', url: '/propiedades' }
    ];
    
    // Generar schemas para SEO
    const schemaCatalogo = generarSchemaCatalogo({
        totalItems: propiedades?.length || 0,
        url: urlSEO,
        filtros: chips.map(chip => chip.label)
    });
    
    const schemaBreadcrumbs = generarSchemaBreadcrumbs(breadcrumbItems);

    return (
        <div className="catalogo-page">
            <SEO
                title={tituloSEO}
                description={descripcionSEO}
                keywords={keywordsSEO}
                url={urlSEO}
                image="https://inmobiliariacip.com.ar/logo-cip.png"
                schema={[schemaCatalogo, schemaBreadcrumbs]}
            />
            <Breadcrumbs items={breadcrumbItems} />
            <CatalogoHeader
                isAuthenticated={isAuthenticated}
                isMobile={isMobile}
                onAbrirFiltros={abrirFiltrosModal}
                isPropiedades={isPropiedades}
                terminoBusqueda={terminoBusqueda}
                onBusquedaChange={cambiarBusqueda}
            />

            <ChipsFiltros chips={chips} onRemove={handleRemoveChip} />

            <div className="catalogo-container">
                <main className="propiedades-main">
                    <ContenidoCatalogo 
                        isPropiedades={isPropiedades}
                        onLimpiarFiltros={handleLimpiarFiltrosConCierre}
                    />
                </main>
            </div>

            <CatalogoFiltrosModal
                isOpen={mostrarFiltrosModal}
                onClose={cerrarFiltrosModal}
                filtros={filtros}
                onFiltrosChange={handleFiltrosChange}
                onLimpiarFiltros={handleLimpiarFiltrosConCierre}
                isPropiedades={isPropiedades}
                isMobile={isMobile}
            />
        </div>
    );
};

export default Catalogo; 