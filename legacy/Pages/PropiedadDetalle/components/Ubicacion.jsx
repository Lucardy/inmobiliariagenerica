import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import Button from '../../../../Components/UI/Button/Button';
import GoogleMapsEmbed from '../../../../Components/UI/GoogleMapsEmbed/GoogleMapsEmbed';
import './Ubicacion.css';

const Ubicacion = ({ propiedad }) => {
    return (
        <div className="propiedad-detalle-ubicacion-mapa">
            <h3>
                <FaMapMarkerAlt />
                Ubicación
            </h3>
            <div className="ubicacion-info">
                {propiedad.direccion && (
                    <div className="direccion-completa">
                        <FaMapMarkerAlt />
                        <span>{propiedad.direccion}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Ubicacion;
