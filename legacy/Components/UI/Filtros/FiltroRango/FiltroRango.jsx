import React from 'react';
import { FaHome, FaDollarSign } from 'react-icons/fa';
import './FiltroRango.css';

const FiltroRango = ({ 
    label, 
    minValue, 
    maxValue, 
    onMinChange, 
    onMaxChange,
    minPlaceholder = "Mínimo",
    maxPlaceholder = "Máximo",
    icon = null,
    className = ""
}) => {
    const getIcon = () => {
        if (icon) return icon;
        
        // Iconos por defecto basados en el label
        const labelLower = label.toLowerCase();
        if (labelLower.includes('precio')) return <FaDollarSign />;
        if (labelLower.includes('metros')) return <FaHome />;
        
        return null;
    };

    return (
        <div className={`filtro-rango-container ${className}`}>
            <label className="filtro-rango-label">
                {getIcon()}
                {label}
            </label>
            <div className="filtro-rango-inputs">
                <input
                    type="number"
                    placeholder={minPlaceholder}
                    value={minValue || ''}
                    onChange={onMinChange}
                    className="filtro-rango-input"
                />
                <span className="filtro-rango-separador">-</span>
                <input
                    type="number"
                    placeholder={maxPlaceholder}
                    value={maxValue || ''}
                    onChange={onMaxChange}
                    className="filtro-rango-input"
                />
            </div>
        </div>
    );
};

export default FiltroRango;
