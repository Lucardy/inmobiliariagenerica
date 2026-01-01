import React from 'react';
import Input from '../../UI/Input/Input';
import Select from '../../UI/Select/Select';

const EstadoDestacadoSection = ({ 
    formData, 
    errors, 
    onFormChange,
    onFormBlur
}) => {
    return (
        <div className="form-section">
            <h3>🏷️ Estado y Destacado</h3>
            
            <div className="form-grid">
                <div className="form-row">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="activa"
                            checked={formData.activa !== false}
                            onChange={(e) => onFormChange({
                                target: {
                                    name: 'activa',
                                    value: e.target.checked
                                }
                            })}
                        />
                        <span>Propiedad activa (visible en el sitio)</span>
                    </label>
                </div>
                
                <div className="form-row">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="destacada"
                            checked={formData.destacada || false}
                            onChange={(e) => onFormChange({
                                target: {
                                    name: 'destacada',
                                    value: e.target.checked
                                }
                            })}
                        />
                        <span>Propiedad destacada</span>
                    </label>
                </div>
            </div>

            {formData.destacada && (
                <div className="form-row">
                    <Input
                        label="Destacada hasta"
                        name="destacada_hasta"
                        value={formData.destacada_hasta || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.destacada_hasta}
                        type="date"
                    />
                </div>
            )}
        </div>
    );
};

export default EstadoDestacadoSection;
