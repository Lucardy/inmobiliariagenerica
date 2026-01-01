import React from 'react';
import { FaPlus, FaFilter, FaSearch } from 'react-icons/fa';
import Button from '../../UI/Button/Button';
import './CatalogoHeader.css';

const CatalogoHeader = ({ 
    isAuthenticated, 
    isMobile, 
    onOpenCrearCategoria,
    onAbrirFiltros,
    isPropiedades = true,
    terminoBusqueda = '',
    onBusquedaChange
}) => {
    return (
        <div className="catalogo-header">
            <div className="catalogo-header-content">
                <div className="catalogo-header-top">
                    <div className="catalogo-header-text">
                        <h1>Propiedades Disponibles</h1>
                        <p>Encuentra tu próxima propiedad ideal</p>
                    </div>
                </div>
                
                {isPropiedades && (
                    <div className="catalogo-header-actions">
                        {/* Input de búsqueda */}
                        <div className="catalogo-search-container">
                            <FaSearch className="catalogo-search-icon" />
                            <input
                                type="text"
                                placeholder="Buscar por título, código, barrio, ciudad o características (ej: gas natural, agua corriente)..."
                                value={terminoBusqueda}
                                onChange={(e) => onBusquedaChange && onBusquedaChange(e.target.value)}
                                className="catalogo-search-input"
                            />
                        </div>
                        
                        <Button
                            color="secondary"
                            size="sm"
                            icon={<FaFilter />}
                            onClick={onAbrirFiltros}
                            className="btn-filtros"
                        >
                            Filtros
                        </Button>
                    </div>
                )}
                
                {!isPropiedades && isAuthenticated && (
                    <div className="catalogo-actions">
                        <Button
                            color="primary"
                            size="sm"
                            icon={<FaPlus />}
                            onClick={onOpenCrearPropiedad}
                        >
                            Crear Producto
                        </Button>
                        <Button
                            color="secondary"
                            size="sm"
                            icon={<FaPlus />}
                            onClick={onOpenCrearCategoria}
                        >
                            Crear Categoría
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CatalogoHeader;


