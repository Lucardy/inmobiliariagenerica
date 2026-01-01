import React from 'react';
import { 
    FaBuilding, 
    FaCalendarAlt, 
    FaUser,
    FaRulerCombined,
    FaBed,
    FaBath,
    FaDoorOpen,
    FaMapMarkerAlt,
    FaCode,
    FaHashtag,
    FaMoneyBillWave,
    FaClock
} from 'react-icons/fa';
import { formatearPrecio } from '../../utils/propiedadUtils';
import './InformacionAdicional.css';

const InformacionAdicional = ({ propiedad, formatearFecha }) => {
    return (
        <div className="propiedad-detalle-info-adicional">
            {/* Características básicas */}
            {propiedad.metros_cuadrados && (
                <div className="info-item">
                    <FaRulerCombined />
                    <div>
                        <span className="info-label">Superficie</span>
                        <span className="info-value">{propiedad.metros_cuadrados} m²</span>
                    </div>
                </div>
            )}
            
            {propiedad.habitaciones && (
                <div className="info-item">
                    <FaBed />
                    <div>
                        <span className="info-label">Habitaciones</span>
                        <span className="info-value">{propiedad.habitaciones}</span>
                    </div>
                </div>
            )}
            
            {propiedad.banos && (
                <div className="info-item">
                    <FaBath />
                    <div>
                        <span className="info-label">Baños</span>
                        <span className="info-value">{propiedad.banos}</span>
                    </div>
                </div>
            )}
            
            {propiedad.ambientes && (
                <div className="info-item">
                    <FaDoorOpen />
                    <div>
                        <span className="info-label">Ambientes</span>
                        <span className="info-value">{propiedad.ambientes}</span>
                    </div>
                </div>
            )}
            
            {propiedad.ano_construccion && (
                <div className="info-item">
                    <FaBuilding />
                    <div>
                        <span className="info-label">Año de construcción</span>
                        <span className="info-value">{propiedad.ano_construccion}</span>
                    </div>
                </div>
            )}
            
            {/* Información de ubicación detallada */}
            {propiedad.direccion && (
                <div className="info-item">
                    <FaMapMarkerAlt />
                    <div>
                        <span className="info-label">Dirección</span>
                        <span className="info-value">{propiedad.direccion}</span>
                    </div>
                </div>
            )}
            
            {propiedad.codigo_postal && (
                <div className="info-item">
                    <FaHashtag />
                    <div>
                        <span className="info-label">Código postal</span>
                        <span className="info-value">{propiedad.codigo_postal}</span>
                    </div>
                </div>
            )}
            
            {/* Códigos de la propiedad */}
            {propiedad.codigo && (
                <div className="info-item">
                    <FaCode />
                    <div>
                        <span className="info-label">Código</span>
                        <span className="info-value">{propiedad.codigo}</span>
                    </div>
                </div>
            )}
            
            {propiedad.codigo_referencia && (
                <div className="info-item">
                    <FaCode />
                    <div>
                        <span className="info-label">Código de Referencia</span>
                        <span className="info-value">{propiedad.codigo_referencia}</span>
                    </div>
                </div>
            )}
            
            {/* Información de precios adicional */}
            {propiedad.precio_oferta && (
                <div className="info-item">
                    <FaMoneyBillWave />
                    <div>
                        <span className="info-label">Precio de oferta</span>
                        <span className="info-value">
                            {formatearPrecio(propiedad.precio_oferta, propiedad.moneda)}
                        </span>
                    </div>
                </div>
            )}
            
            {propiedad.expensas && (
                <div className="info-item">
                    <FaBuilding />
                    <div>
                        <span className="info-label">Expensas</span>
                        <span className="info-value">
                            {formatearPrecio(propiedad.expensas, propiedad.moneda)}
                        </span>
                    </div>
                </div>
            )}
            
            {/* Información de destacado */}
            {propiedad.destacada_hasta && (
                <div className="info-item">
                    <FaClock />
                    <div>
                        <span className="info-label">Destacada hasta</span>
                        <span className="info-value">
                            {formatearFecha(propiedad.destacada_hasta)}
                        </span>
                    </div>
                </div>
            )}
            
            {/* Información de fechas */}
            <div className="info-item">
                <FaCalendarAlt />
                <div>
                    <span className="info-label">Publicada</span>
                    <span className="info-value">
                        {formatearFecha(propiedad.created_at)}
                    </span>
                </div>
            </div>
            
            {propiedad.updated_at && propiedad.updated_at !== propiedad.created_at && (
                <div className="info-item">
                    <FaCalendarAlt />
                    <div>
                        <span className="info-label">Última actualización</span>
                        <span className="info-value">
                            {formatearFecha(propiedad.updated_at)}
                        </span>
                    </div>
                </div>
            )}
            
            {/* Información del agente */}
            {propiedad.usuario_nombre && (
                <div className="info-item">
                    <FaUser />
                    <div>
                        <span className="info-label">Agente</span>
                        <span className="info-value">
                            {propiedad.usuario_nombre} {propiedad.usuario_apellido}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InformacionAdicional;
