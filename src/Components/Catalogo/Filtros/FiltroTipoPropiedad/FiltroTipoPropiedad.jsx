import React from 'react';
import { FaHome } from 'react-icons/fa';

/**
 * Componente para filtrar por tipo de propiedad
 */
const FiltroTipoPropiedad = ({ 
    value, 
    onChange, 
    tipos = [] 
}) => {
    return (
        <div className="filtro-grupo">
            <label className="filtro-label">
                <FaHome />
                Tipo de Propiedad
            </label>
            <select
                value={value || ''}
                onChange={(e) => onChange('tipo_propiedad', e.target.value)}
                className="filtro-select"
            >
                <option value="">Todos los tipos</option>
                {tipos.map(tipo => (
                    <option key={tipo.id} value={tipo.id}>
                        {tipo.nombre} {tipo.cantidad_propiedades ? `(${tipo.cantidad_propiedades} ${tipo.cantidad_propiedades === 1 ? 'propiedad' : 'propiedades'})` : ''}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FiltroTipoPropiedad;

