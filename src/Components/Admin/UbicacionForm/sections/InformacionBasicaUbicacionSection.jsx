import React from 'react';

const InformacionBasicaUbicacionSection = ({ 
    formData, 
    errors, 
    onFormChange
}) => {
    return (
        <div className="form-section">
            <h3>📋 Información Básica</h3>
            
            <div className="form-row">
                <label className="required">Nombre de la ubicación *</label>
                <input
                    type="text"
                    name="nombre"
                    value={formData.nombre || ''}
                    onChange={onFormChange}
                    placeholder="Ej: San Luis Capital"
                    required
                />
                {errors?.nombre && <div className="error">{errors.nombre}</div>}
            </div>

            <div className="form-row">
                <label className="required">Tipo de ubicación *</label>
                <select
                    name="tipo"
                    value={formData.tipo || 'provincia'}
                    onChange={onFormChange}
                    required
                >
                    <option value="provincia">Provincia</option>
                    <option value="ciudad">Ciudad</option>
                    <option value="barrio">Barrio</option>
                    <option value="zona">Zona</option>
                </select>
                {errors?.tipo && <div className="error">{errors.tipo}</div>}
            </div>
        </div>
    );
};

export default InformacionBasicaUbicacionSection;
