import React from 'react';
import { 
    FaHome, 
    FaCheckCircle, 
    FaStar,
    FaInfoCircle,
    FaHandshake
} from 'react-icons/fa';
import './InformacionBasica.css';

const InformacionBasica = ({ 
    propiedad, 
    obtenerTipoPropiedad, 
    formatearEstado,
    formatearOperacion 
}) => {
    const estadoInfo = formatearEstado(propiedad.activa);

    return (
        <div className="propiedad-detalle-info-basica">
            <h2 className="seccion-titulo">
                <FaInfoCircle />
                Información Básica
            </h2>
            
            <div className="info-basica-content">
                {/* Título y códigos */}
                <div className="info-titulo-section">
                    <h1 className="propiedad-detalle-titulo">{propiedad.titulo}</h1>
                    <div className="codigos-propiedad">
                        {propiedad.codigo_referencia && (
                            <span className="codigo-propiedad">#{propiedad.codigo_referencia}</span>
                        )}
                    </div>
                </div>
                
                {/* Badges de estado */}
                <div className="info-badges">
                    <div className="propiedad-detalle-tipo">
                        <FaHome />
                        {obtenerTipoPropiedad(propiedad.tipo_propiedad_id)}
                    </div>
                    
                    <div className="operacion-badge">
                        <FaHandshake />
                        {formatearOperacion(propiedad.operacion, propiedad.operacion_nombre)}
                    </div>
                    
                    <div className={`estado-badge ${estadoInfo.color}`}>
                        <FaCheckCircle />
                        {estadoInfo.texto}
                    </div>
                    
                    {(propiedad.destacada === true || propiedad.destacada === 1) && (
                        <div className="destacada-badge">
                            <FaStar />
                            Destacada
                        </div>
                    )}
                </div>

                {/* Descripción */}
                {propiedad.descripcion && (
                    <div className="descripcion-section">
                        <h3 className="descripcion-titulo">Descripción</h3>
                        <div className="descripcion-contenido">
                            <p>{propiedad.descripcion}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InformacionBasica;

