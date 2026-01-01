import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { useUbicaciones } from '../../../../hooks/useUbicaciones';

/**
 * Componente para filtrar por ubicación
 */
const FiltroUbicacion = ({ 
    value, 
    onChange 
}) => {
    const { ubicaciones, loading } = useUbicaciones();

    return (
        <div className="filtro-grupo">
            <label className="filtro-label">
                <FaMapMarkerAlt />
                Ubicación
            </label>
            <select
                value={value || ''}
                onChange={(e) => onChange('ubicacion_id', e.target.value)}
                className="filtro-select"
                disabled={loading}
            >
                <option value="">Todas las ubicaciones</option>
                {ubicaciones.map(ubicacion => {
                    // Crear prefijo visual para la jerarquía
                    let prefijo = '';
                    if (ubicacion.nivel === 0) {
                        prefijo = '🏙️ '; // Provincia
                    } else if (ubicacion.nivel === 1) {
                        prefijo = '    🏘️ '; // Ciudad (4 espacios + icono)
                    } else if (ubicacion.nivel === 2) {
                        prefijo = '        📍 '; // Barrio (8 espacios + icono)
                    }
                    
                    return (
                        <option 
                            key={ubicacion.id} 
                            value={ubicacion.esProvincia ? '' : ubicacion.id}
                            disabled={ubicacion.esProvincia}
                            className={`ubicacion-option nivel-${ubicacion.nivel}`}
                            style={{
                                fontWeight: ubicacion.esProvincia ? 'bold' : 'normal',
                                color: ubicacion.esProvincia ? '#666' : '#333',
                                fontFamily: 'monospace' // Para que los espacios se vean consistentes
                            }}
                        >
                            {prefijo}{ubicacion.nombre}
                        </option>
                    );
                })}
            </select>
            {loading && (
                <div className="loading-text">Cargando ubicaciones...</div>
            )}
        </div>
    );
};

export default FiltroUbicacion;

