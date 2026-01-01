import React from 'react';
import Input from '../../UI/Input/Input';
import Select from '../../UI/Select/Select';

const PreciosSection = ({ 
    formData, 
    errors, 
    onFormChange,
    onFormBlur
}) => {
    return (
        <div className="form-section">
            <h3>💰 Precios</h3>
            
            <div className="form-grid">
                <div className="form-row">
                    <Input
                        label="Precio principal *"
                        name="precio"
                        type="number"
                        value={formData.precio || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.precio}
                        placeholder="0"
                        min="0"
                        required
                        className="required"
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Precio de oferta (opcional)"
                        name="precio_oferta"
                        type="number"
                        value={formData.precio_oferta || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.precio_oferta}
                        placeholder="0"
                        min="0"
                    />
                </div>
            </div>

            <div className="form-grid">
                <div className="form-row">
                    <Select
                        label="Moneda"
                        name="moneda"
                        value={formData.moneda || 'ARS'}
                        onChange={onFormChange}
                        error={errors?.moneda}
                        options={[
                            { value: 'USD', label: 'USD - Dólar Estadounidense' },
                            { value: 'ARS', label: 'ARS - Peso Argentino' },
                            { value: 'EUR', label: 'EUR - Euro' }
                        ]}
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Expensas (opcional)"
                        name="expensas"
                        type="number"
                        value={formData.expensas || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.expensas}
                        placeholder="0"
                        min="0"
                        step="0.01"
                    />
                </div>
            </div>
        </div>
    );
};

export default PreciosSection;
