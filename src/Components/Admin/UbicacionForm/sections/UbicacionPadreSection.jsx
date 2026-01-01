import React from 'react';

const UbicacionPadreSection = ({ 
    formData, 
    errors, 
    onFormChange,
    ubicacionesPadre,
    loadingUbicaciones
}) => {
    // Filtrar ubicaciones padre según el tipo
    const ubicacionesFiltradas = ubicacionesPadre.filter(ubicacion => {
        if (formData.tipo === 'ciudad') return ubicacion.tipo === 'provincia';
        if (formData.tipo === 'barrio') return ubicacion.tipo === 'ciudad';
        if (formData.tipo === 'zona') return ubicacion.tipo === 'barrio';
        return true;
    });

    return (
        <div className="form-section">
            <h3>🏗️ Ubicación Padre</h3>
            
            <div className="form-row">
                <label className="required">Ubicación padre *</label>
                <select
                    name="parent_id"
                    value={formData.parent_id || ''}
                    onChange={onFormChange}
                    required
                    disabled={loadingUbicaciones}
                >
                    <option value="">
                        {loadingUbicaciones ? 'Cargando ubicaciones...' : 'Seleccionar ubicación padre...'}
                    </option>
                    {ubicacionesFiltradas.map(ubicacion => (
                        <option key={ubicacion.id} value={ubicacion.id}>
                            {ubicacion.nombre} ({ubicacion.tipo})
                        </option>
                    ))}
                </select>
                {errors?.parent_id && <div className="error">{errors.parent_id}</div>}
            </div>
        </div>
    );
};

export default UbicacionPadreSection;
