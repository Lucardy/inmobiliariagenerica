import React from 'react';
import { FaHome } from 'react-icons/fa';
import { OPCIONES_HABITACIONES, OPCIONES_BANOS } from '../../../../constants/filtrosOpciones';

/**
 * Componente para filtrar por características (habitaciones, baños, metros)
 */
const FiltroCaracteristicas = ({ 
    habitaciones,
    banos,
    metrosMin,
    metrosMax,
    onHabitacionesChange,
    onBanosChange,
    onMetrosMinChange,
    onMetrosMaxChange,
    onBlur
}) => {
    return (
        <>
            {/* Habitaciones */}
            <div className="filtro-grupo">
                <label className="filtro-label">
                    <FaHome />
                    Habitaciones
                </label>
                <select
                    value={habitaciones || ''}
                    onChange={(e) => onHabitacionesChange(e.target.value)}
                    className="filtro-select"
                >
                    {OPCIONES_HABITACIONES.map(hab => (
                        <option key={hab.value} value={hab.value}>
                            {hab.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Baños */}
            <div className="filtro-grupo">
                <label className="filtro-label">
                    <FaHome />
                    Baños
                </label>
                <select
                    value={banos || ''}
                    onChange={(e) => onBanosChange(e.target.value)}
                    className="filtro-select"
                >
                    {OPCIONES_BANOS.map(ban => (
                        <option key={ban.value} value={ban.value}>
                            {ban.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Metros Cuadrados */}
            <div className="filtro-grupo">
                <label className="filtro-label">
                    <FaHome />
                    Metros Cuadrados
                </label>
                <div className="filtro-rango">
                    <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Mínimo"
                        value={metrosMin || ''}
                        onChange={(e) => onMetrosMinChange(e.target.value)}
                        onBlur={onBlur}
                        className="filtro-input-rango"
                    />
                    <span className="filtro-separador">-</span>
                    <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Máximo"
                        value={metrosMax || ''}
                        onChange={(e) => onMetrosMaxChange(e.target.value)}
                        onBlur={onBlur}
                        className="filtro-input-rango"
                    />
                </div>
            </div>
        </>
    );
};

export default FiltroCaracteristicas;

