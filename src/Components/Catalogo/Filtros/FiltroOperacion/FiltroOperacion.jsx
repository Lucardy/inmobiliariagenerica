import React from 'react';
import { FaDollarSign } from 'react-icons/fa';

/**
 * Componente para filtrar por operación (Venta, Alquiler, etc.)
 */
const FiltroOperacion = ({ 
    value, 
    onChange, 
    operaciones = [] 
}) => {
    return (
        <div className="filtro-grupo">
            <label className="filtro-label">
                <FaDollarSign />
                Operación
            </label>
            <select
                value={value || ''}
                onChange={(e) => onChange('operacion', e.target.value)}
                className="filtro-select"
            >
                {operaciones.map(op => (
                    <option key={op.value} value={op.value}>
                        {op.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FiltroOperacion;

