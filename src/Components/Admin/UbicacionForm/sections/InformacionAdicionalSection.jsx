import React from 'react';

const InformacionAdicionalSection = ({ 
    formData, 
    errors, 
    onFormChange
}) => {
    return (
        <div className="form-section">
            <h3>📝 Información Adicional</h3>
            
            <div className="form-grid">
                <div className="form-row">
                    <label>Código Postal</label>
                    <input
                        type="text"
                        name="codigo_postal"
                        value={formData.codigo_postal || ''}
                        onChange={onFormChange}
                        placeholder="Ej: 5700"
                    />
                </div>

                <div className="form-row">
                    <label>Orden</label>
                    <input
                        type="number"
                        name="orden"
                        value={formData.orden || 0}
                        onChange={onFormChange}
                        min="0"
                        placeholder="0"
                    />
                </div>
            </div>

            <div className="form-row">
                <label>Descripción</label>
                <textarea
                    name="descripcion"
                    value={formData.descripcion || ''}
                    onChange={onFormChange}
                    rows="4"
                    placeholder="Descripción opcional de la ubicación..."
                />
            </div>
        </div>
    );
};

export default InformacionAdicionalSection;
