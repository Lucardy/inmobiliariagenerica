import React from 'react';
import { 
    FaRulerCombined,
    FaBed,
    FaBath,
    FaDoorOpen,
    FaBuilding,
    FaHashtag
} from 'react-icons/fa';
import './CaracteristicasBasicas.css';

const CaracteristicasBasicas = ({ propiedad }) => {
    const caracteristicasBasicas = [
        {
            key: 'metros_cuadrados',
            label: 'Superficie',
            value: propiedad.metros_cuadrados,
            unidad: 'm²',
            icono: FaRulerCombined,
            mostrar: propiedad.metros_cuadrados
        },
        {
            key: 'habitaciones',
            label: 'Habitaciones',
            value: propiedad.habitaciones,
            icono: FaBed,
            mostrar: propiedad.habitaciones
        },
        {
            key: 'banos',
            label: 'Baños',
            value: propiedad.banos,
            icono: FaBath,
            mostrar: propiedad.banos
        },
        {
            key: 'ambientes',
            label: 'Ambientes',
            value: propiedad.ambientes,
            icono: FaDoorOpen,
            mostrar: propiedad.ambientes
        },
        {
            key: 'ano_construccion',
            label: 'Año de construcción',
            value: propiedad.ano_construccion,
            icono: FaBuilding,
            mostrar: propiedad.ano_construccion
        },
        {
            key: 'codigo_postal',
            label: 'Código postal',
            value: propiedad.codigo_postal,
            icono: FaHashtag,
            mostrar: propiedad.codigo_postal
        }
    ];

    const caracteristicasAMostrar = caracteristicasBasicas.filter(c => c.mostrar);

    if (caracteristicasAMostrar.length === 0) {
        return null;
    }

    return (
        <div className="propiedad-detalle-caracteristicas-basicas">
            <h2 className="seccion-titulo">
                <FaRulerCombined />
                Características Básicas
            </h2>
            
            <div className="caracteristicas-basicas-grid">
                {caracteristicasAMostrar.map((caract) => {
                    const Icono = caract.icono;
                    
                    return (
                        <div key={caract.key} className="caracteristica-basica-item">
                            <div className="caracteristica-basica-icono">
                                <Icono />
                            </div>
                            <div className="caracteristica-basica-info">
                                <span className="caracteristica-basica-label">{caract.label}</span>
                                <span className="caracteristica-basica-value">
                                    {caract.value}
                                    {caract.unidad && <span className="unidad">{caract.unidad}</span>}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CaracteristicasBasicas;

