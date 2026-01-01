import React from 'react';
import { FaDollarSign } from 'react-icons/fa';

/**
 * Componente para filtrar por rango de precios
 */
const FiltroPrecio = ({ 
    precioMin, 
    precioMax, 
    onPrecioMinChange, 
    onPrecioMaxChange,
    onBlur
}) => {
    return (
        <div className="filtro-grupo">
            <label className="filtro-label">
                <FaDollarSign />
                Rango de Precios
            </label>
            <div className="filtro-rango">
                <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Mínimo"
                    value={precioMin || ''}
                    onChange={(e) => onPrecioMinChange(e.target.value)}
                    onBlur={onBlur}
                    className="filtro-input-rango"
                />
                <span className="filtro-separador">-</span>
                <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Máximo"
                    value={precioMax || ''}
                    onChange={(e) => onPrecioMaxChange(e.target.value)}
                    onBlur={onBlur}
                    className="filtro-input-rango"
                />
            </div>
        </div>
    );
};

export default FiltroPrecio;

