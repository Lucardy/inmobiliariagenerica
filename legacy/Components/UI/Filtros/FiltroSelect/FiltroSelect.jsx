import React from 'react';
import { FaMapMarkerAlt, FaHome, FaDollarSign, FaStar } from 'react-icons/fa';
import './FiltroSelect.css';

const FiltroSelect = ({ 
    label, 
    value, 
    onChange, 
    options = [], 
    placeholder = "Seleccionar...",
    icon = null,
    disabled = false,
    loading = false,
    className = ""
}) => {
    const getIcon = () => {
        if (icon) return icon;
        
        // Iconos por defecto basados en el label
        const labelLower = label.toLowerCase();
        if (labelLower.includes('ubicación') || labelLower.includes('ubicacion')) return <FaMapMarkerAlt />;
        if (labelLower.includes('tipo')) return <FaHome />;
        if (labelLower.includes('precio') || labelLower.includes('operación') || labelLower.includes('operacion')) return <FaDollarSign />;
        if (labelLower.includes('destacada')) return <FaStar />;
        
        return null;
    };

    return (
        <div className={`filtro-select-container ${className}`}>
            <label className="filtro-select-label">
                {getIcon()}
                {label}
            </label>
            <select
                value={value || ''}
                onChange={onChange}
                className="filtro-select"
                disabled={disabled || loading}
            >
                <option value="">{placeholder}</option>
                {options.map(option => (
                    <option 
                        key={option.value} 
                        value={option.value}
                        disabled={option.disabled}
                        className={option.className}
                        style={option.style}
                    >
                        {option.label}
                    </option>
                ))}
            </select>
            {loading && (
                <div className="filtro-select-loading">Cargando...</div>
            )}
        </div>
    );
};

export default FiltroSelect;
