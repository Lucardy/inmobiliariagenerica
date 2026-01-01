import React from 'react';
import Textarea from '../../UI/Textarea/Textarea';
import Select from '../../UI/Select/Select';
import { useTiposPropiedad } from '../../../context/TiposPropiedadContext';

const InformacionBasicaSection = ({ 
    formData, 
    errors, 
    onFormChange,
    onFormBlur,
    tipos,
    tiposLoading
}) => {
    const { operaciones } = useTiposPropiedad();
    return (
        <div className="form-section">
            <h3>📋 Información Básica</h3>
            
            <div className="form-row">
                <label className="required">Título de la propiedad *</label>
                <input
                    type="text"
                    name="titulo"
                    value={formData.titulo || ''}
                    onChange={onFormChange}
                    onBlur={onFormBlur}
                    placeholder="Ej: Casa moderna en Palermo con 3 habitaciones"
                    required
                    className={errors?.titulo ? 'error-input' : ''}
                />
                {errors?.titulo && <div className="error-message">{errors.titulo}</div>}
            </div>

            <div className="form-row">
                <label>Código de Referencia</label>
                <input
                    type="text"
                    name="codigo_referencia"
                    value={formData.codigo_referencia || ''}
                    onChange={onFormChange}
                    onBlur={onFormBlur}
                    placeholder="Ej: CASA-001, APTO-2024-001, etc."
                    className={errors?.codigo_referencia ? 'error-input' : ''}
                />
                <small className="form-help">
                    Código único para identificar esta propiedad. Útil para búsquedas rápidas en el panel de administración.
                </small>
                {errors?.codigo_referencia && <div className="error-message">{errors.codigo_referencia}</div>}
            </div>


            <div className="form-row">
                <Textarea
                    label="Descripción detallada"
                    name="descripcion"
                    value={formData.descripcion || ''}
                    onChange={onFormChange}
                    onBlur={onFormBlur}
                    error={errors?.descripcion}
                    placeholder="Describe las características principales de la propiedad, incluyendo detalles sobre la construcción, acabados, orientación, vistas, etc..."
                    rows={6}
                />
            </div>

            <div className="form-grid">
                <div className="form-row">
                    <Select
                        label="Tipo de Propiedad *"
                        name="tipo_propiedad_id"
                        value={formData.tipo_propiedad_id || ''}
                        onChange={onFormChange}
                        error={errors?.tipo_propiedad_id}
                        required
                        className="required"
                        placeholder={tiposLoading ? "Cargando tipos..." : "Seleccionar tipo"}
                        options={tipos}
                        disabled={tiposLoading}
                    />
                </div>
                
                <div className="form-row">
                    <Select
                        label="Operación *"
                        name="operacion"
                        value={formData.operacion || 'venta'}
                        onChange={onFormChange}
                        error={errors?.operacion}
                        required
                        className="required"
                        placeholder="Seleccionar operación"
                        options={operaciones.map(op => ({
                            value: op.nombre,
                            label: op.nombre.charAt(0).toUpperCase() + op.nombre.slice(1)
                        }))}
                    />
                </div>
            </div>
        </div>
    );
};

export default InformacionBasicaSection;
