import React from 'react';
import Input from '../../UI/Input/Input';

const CaracteristicasBasicasSection = ({ 
    formData, 
    errors, 
    onFormChange,
    onFormBlur
}) => {
    return (
        <div className="form-section">
            <h3>📐 Características Básicas</h3>
            
            <div className="form-grid">
                <div className="form-row">
                    <Input
                        label="Metros cuadrados"
                        name="metros_cuadrados"
                        type="number"
                        value={formData.metros_cuadrados || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.metros_cuadrados}
                        placeholder="0"
                        min="0"
                        step="0.01"
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Habitaciones"
                        name="habitaciones"
                        type="number"
                        value={formData.habitaciones || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.habitaciones}
                        placeholder="0"
                        min="0"
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Baños"
                        name="banos"
                        type="number"
                        value={formData.banos || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.banos}
                        placeholder="0"
                        min="0"
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Ambientes"
                        name="ambientes"
                        type="number"
                        value={formData.ambientes || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.ambientes}
                        placeholder="0"
                        min="0"
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Año de construcción"
                        name="ano_construccion"
                        type="number"
                        value={formData.ano_construccion || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.ano_construccion}
                        placeholder="2020"
                        min="1800"
                        max={new Date().getFullYear()}
                    />
                </div>
            </div>
        </div>
    );
};

export default CaracteristicasBasicasSection;
