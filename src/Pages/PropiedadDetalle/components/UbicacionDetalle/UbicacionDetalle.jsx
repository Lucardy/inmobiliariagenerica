import React from 'react';
import { 
    FaMapMarkerAlt,
    FaGlobe,
    FaMapPin
} from 'react-icons/fa';
import LeafletMap from '../../../../Components/UI/LeafletMap/LeafletMap';
import './UbicacionDetalle.css';

const UbicacionDetalle = ({ propiedad }) => {
    return (
        <div className="propiedad-detalle-ubicacion-detalle">
            <h2 className="seccion-titulo">
                <FaMapMarkerAlt />
                Ubicación
            </h2>
            
            <div className="ubicacion-content">
                {/* Dirección */}
                {propiedad.direccion && (
                    <div className="ubicacion-item">
                        <div className="ubicacion-icono">
                            <FaMapPin />
                        </div>
                        <div className="ubicacion-info">
                            <span className="ubicacion-label">Dirección</span>
                            <span className="ubicacion-value">{propiedad.direccion}</span>
                        </div>
                    </div>
                )}

                {/* Ubicación jerárquica */}
                <div className="ubicacion-item">
                    <div className="ubicacion-icono">
                        <FaMapMarkerAlt />
                    </div>
                    <div className="ubicacion-info">
                        <span className="ubicacion-label">Ubicación</span>
                        <div className="ubicacion-jerarquica">
                            {propiedad.barrio && (
                                <span className="ubicacion-barrio">{propiedad.barrio}</span>
                            )}
                            {propiedad.ciudad && (
                                <span className="ubicacion-ciudad">{propiedad.ciudad}</span>
                            )}
                            {propiedad.provincia && (
                                <span className="ubicacion-provincia">{propiedad.provincia}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Código postal */}
                {propiedad.codigo_postal && (
                    <div className="ubicacion-item">
                        <div className="ubicacion-icono">
                            <FaMapPin />
                        </div>
                        <div className="ubicacion-info">
                            <span className="ubicacion-label">Código postal</span>
                            <span className="ubicacion-value">{propiedad.codigo_postal}</span>
                        </div>
                    </div>
                )}

            </div>

            {/* Mapa de ubicación */}
            {(propiedad.latitud && propiedad.longitud) && (
                <div className="ubicacion-mapa-container">
                    <LeafletMap
                        latitud={propiedad.latitud}
                        longitud={propiedad.longitud}
                        width="100%"
                        height="400px"
                        title={`Ubicación de ${propiedad.titulo}`}
                    />
                </div>
            )}
        </div>
    );
};

export default UbicacionDetalle;

