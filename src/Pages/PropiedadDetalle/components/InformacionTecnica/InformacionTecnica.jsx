import React from 'react';
import { 
    FaCode,
    FaMapPin,
    FaCalendarAlt
} from 'react-icons/fa';
import './InformacionTecnica.css';

const InformacionTecnica = ({ propiedad, formatearFecha }) => {
    const informacionTecnica = [
        {
            key: 'codigo',
            label: 'Código interno',
            value: propiedad.codigo,
            icono: FaCode,
            mostrar: propiedad.codigo
        },
        {
            key: 'codigo_referencia',
            label: 'Código de Referencia',
            value: propiedad.codigo_referencia,
            icono: FaCode,
            mostrar: propiedad.codigo_referencia
        },
        {
            key: 'latitud',
            label: 'Latitud',
            value: propiedad.latitud,
            icono: FaMapPin,
            mostrar: propiedad.latitud
        },
        {
            key: 'longitud',
            label: 'Longitud',
            value: propiedad.longitud,
            icono: FaMapPin,
            mostrar: propiedad.longitud
        },
        {
            key: 'created_at',
            label: 'Fecha de publicación',
            value: propiedad.created_at,
            icono: FaCalendarAlt,
            mostrar: propiedad.created_at,
            formatear: formatearFecha
        },
        {
            key: 'updated_at',
            label: 'Última actualización',
            value: propiedad.updated_at,
            icono: FaCalendarAlt,
            mostrar: propiedad.updated_at && propiedad.updated_at !== propiedad.created_at,
            formatear: formatearFecha
        },
    ];

    const informacionAMostrar = informacionTecnica.filter(item => item.mostrar);

    if (informacionAMostrar.length === 0) {
        return null;
    }

    return (
        <div className="propiedad-detalle-info-tecnica">
            <h2 className="seccion-titulo">
                <FaCode />
                Información Técnica
            </h2>
            
            <div className="info-tecnica-grid">
                {informacionAMostrar.map((item) => {
                    const Icono = item.icono;
                    const valorMostrar = item.formatear ? item.formatear(item.value) : item.value;
                    
                    return (
                        <div key={item.key} className="info-tecnica-item">
                            <div className="info-tecnica-icono">
                                <Icono />
                            </div>
                            <div className="info-tecnica-info">
                                <span className="info-tecnica-label">{item.label}</span>
                                <span className="info-tecnica-value">{valorMostrar}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default InformacionTecnica;

