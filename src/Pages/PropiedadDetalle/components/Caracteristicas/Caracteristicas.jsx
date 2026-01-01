import React from 'react';
import { 
    FaCheckCircle,
    FaInfoCircle,
    FaHome,
    FaCog,
    FaStar,
    FaShieldAlt,
    FaTree,
    FaPlus,
    FaRulerCombined
} from 'react-icons/fa';
import './Caracteristicas.css';

const Caracteristicas = ({ 
    propiedad, 
    agruparCaracteristicasPorCategoria, 
    formatearCaracteristica 
}) => {
    // Obtener características agrupadas
    const caracteristicasAgrupadas = agruparCaracteristicasPorCategoria(propiedad.caracteristicas || []);
    
    // Iconos para cada categoría
    const iconosCategoria = {
        'Ambientes': FaHome,
        'Superficies': FaRulerCombined,
        'Servicios Básicos': FaCog,
        'Comodidades': FaStar,
        'Exteriores': FaTree,
        'Seguridad': FaShieldAlt,
        'Terreno': FaRulerCombined,
        'Otros': FaPlus
    };

    // Si no hay características adicionales, no mostrar nada
    if (!propiedad.caracteristicas || propiedad.caracteristicas.length === 0) {
        return null;
    }

    return (
        <div className="propiedad-detalle-caracteristicas-adicionales">
            <h2 className="seccion-titulo">
                <FaCheckCircle />
                Características Adicionales
            </h2>
            
            <div className="caracteristicas-categorias">
                {Object.entries(caracteristicasAgrupadas).map(([categoria, caracteristicas]) => {
                    const IconoCategoria = iconosCategoria[categoria] || FaPlus;
                    
                    return (
                        <div key={categoria} className="categoria-caracteristicas">
                            <div className="categoria-header">
                                <div className="categoria-icono-titulo">
                                    <IconoCategoria />
                                    <h4 className="categoria-titulo">{categoria}</h4>
                                </div>
                                <span className="categoria-cantidad">{caracteristicas.length}</span>
                            </div>
                            
                            <div className="caracteristicas-grid">
                                {caracteristicas.map((caract, index) => (
                                    <div key={index} className="caracteristica-item">
                                        <span className="caracteristica-nombre">{caract.nombre}</span>
                                        <span className="caracteristica-valor">
                                            {formatearCaracteristica(caract)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Caracteristicas;
