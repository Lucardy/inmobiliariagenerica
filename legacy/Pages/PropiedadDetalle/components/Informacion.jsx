import React from 'react';
import { 
    FaMapMarkerAlt, 
    FaHome, 
    FaCheckCircle, 
    FaStar 
} from 'react-icons/fa';
import './Informacion.css';

const Informacion = ({ 
    propiedad, 
    obtenerTipoPropiedad, 
    formatearEstado 
}) => {
    const estadoInfo = formatearEstado(propiedad.activa);

    return (
        <div className="propiedad-detalle-info">
            {/* Header de información */}
            <div className="info-header">
                <div className="info-titulo">
                    <h1 className="propiedad-detalle-titulo">{propiedad.titulo}</h1>
                    <div className="codigos-propiedad">
                        {propiedad.codigo && (
                            <span className="codigo-propiedad">#{propiedad.codigo}</span>
                        )}
                        {propiedad.codigo_referencia && (
                            <span className="codigo-propiedad">#{propiedad.codigo_referencia}</span>
                        )}
                    </div>
                </div>
                
                <div className="info-badges">
                    <div className="propiedad-detalle-tipo">
                        <FaHome />
                        {obtenerTipoPropiedad(propiedad.tipo_propiedad_id)}
                    </div>
                    
                    <div className={`estado-badge ${estadoInfo.color}`}>
                        <FaCheckCircle />
                        {estadoInfo.texto}
                    </div>
                    
                    {propiedad.destacada && (
                        <div className="destacada-badge">
                            <FaStar />
                            Destacada
                        </div>
                    )}
                </div>
            </div>

            {/* Ubicación */}
            <div className="propiedad-detalle-ubicacion">
                <FaMapMarkerAlt />
                <div className="ubicacion-detalle">
                    <span className="direccion-principal">
                        {propiedad.barrio}, {propiedad.ciudad}
                    </span>
                    {propiedad.provincia && (
                        <span className="provincia">{propiedad.provincia}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Informacion;
