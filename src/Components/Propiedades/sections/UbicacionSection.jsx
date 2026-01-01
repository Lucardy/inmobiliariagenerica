import React from 'react';
import Input from '../../UI/Input/Input';
import './UbicacionSection.css';
import SearchableSelect from '../../UI/SearchableSelect/SearchableSelect';
import { FaMapMarkerAlt } from 'react-icons/fa';

const UbicacionSection = ({ 
    formData, 
    errors, 
    onFormChange,
    onFormBlur,
    opcionesUbicacion,
    handleUbicacionChange,
    loadingUbicaciones
}) => {
    return (
        <div className="form-section">
            <h3>📍 Ubicación</h3>
            
            <div className="form-row">
                <Input
                    label="Dirección exacta"
                    name="direccion"
                    value={formData.direccion || ''}
                    onChange={onFormChange}
                    onBlur={onFormBlur}
                    error={errors?.direccion}
                    placeholder="Calle, número, piso, departamento"
                />
            </div>

            <div className="form-row">
                <SearchableSelect
                    label="Ubicación *"
                    options={opcionesUbicacion}
                    value={formData.ubicacion_id || ''}
                    onChange={handleUbicacionChange}
                    placeholder={loadingUbicaciones ? "Cargando ubicaciones..." : "Seleccionar ubicación"}
                    searchPlaceholder="Buscar ubicación..."
                    icon={FaMapMarkerAlt}
                    optionLabel="nombre"
                    optionValue="id"
                    maxHeight="400px"
                    allowClear={true}
                    loading={loadingUbicaciones}
                    disabled={loadingUbicaciones}
                    error={errors?.ubicacion_id}
                    required
                    className="required"
                />
            </div>


            <div className="form-row">
                <Input
                    label="Código postal"
                    name="codigo_postal"
                    value={formData.codigo_postal || ''}
                    onChange={onFormChange}
                    onBlur={onFormBlur}
                    error={errors?.codigo_postal}
                    placeholder="5700"
                />
            </div>

            {/* Input para coordenadas completas */}
            <div className="form-row">
                <Input
                    label="Coordenadas GPS (Latitud, Longitud)"
                    name="coordenadas_completas"
                    type="text"
                    value=""
                    onChange={(e) => {
                        const value = e.target.value;
                        
                        // Función para procesar coordenadas
                        const processCoordinates = (coordString) => {
                            // Limpiar el string de caracteres no deseados
                            const cleanString = coordString.replace(/[^\d.,\-\s]/g, '');
                            
                            // Intentar diferentes separadores
                            const separators = [',', ' ', '\t'];
                            let coords = [];
                            
                            for (const sep of separators) {
                                if (cleanString.includes(sep)) {
                                    coords = cleanString.split(sep).map(coord => coord.trim()).filter(coord => coord);
                                    if (coords.length === 2) break;
                                }
                            }
                            
                            if (coords.length === 2) {
                                const lat = parseFloat(coords[0]);
                                const lng = parseFloat(coords[1]);
                                
                                if (!isNaN(lat) && !isNaN(lng)) {
                                    // Validar rangos de coordenadas
                                    if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
                                        // Actualizar los campos individuales
                                        onFormChange({
                                            target: {
                                                name: 'latitud',
                                                value: lat.toString()
                                            }
                                        });
                                        onFormChange({
                                            target: {
                                                name: 'longitud',
                                                value: lng.toString()
                                            }
                                        });
                                        
                                        // Limpiar el input después de procesar
                                        e.target.value = '';
                                        return true;
                                    }
                                }
                            }
                            return false;
                        };
                        
                        // Procesar coordenadas cuando se detecta un separador
                        if (value.includes(',') || value.includes(' ') || value.includes('\t')) {
                            processCoordinates(value);
                        }
                    }}
                    placeholder="-32.34229673356137, -65.00399556637784"
                    helpText="Pega las coordenadas completas de Google Maps (latitud, longitud)"
                />
            </div>

            <div className="form-grid">
                <div className="form-row">
                    <Input
                        label="Latitud (GPS)"
                        name="latitud"
                        type="number"
                        value={formData.latitud || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.latitud}
                        placeholder="-33.123456"
                        step="0.000001"
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Longitud (GPS)"
                        name="longitud"
                        type="number"
                        value={formData.longitud || ''}
                        onChange={onFormChange}
                        onBlur={onFormBlur}
                        error={errors?.longitud}
                        placeholder="-66.123456"
                        step="0.000001"
                    />
                </div>
            </div>

            {/* Botón para copiar coordenadas */}
            {formData.latitud && formData.longitud && (
                <div className="form-row">
                    <button
                        type="button"
                        className="copy-coordinates-btn"
                        onClick={() => {
                            const coords = `${formData.latitud}, ${formData.longitud}`;
                            navigator.clipboard.writeText(coords).then(() => {
                                // Coordenadas copiadas (sin log en producción)
                                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                                    console.log('Coordenadas copiadas:', coords);
                                }
                            });
                        }}
                    >
                        📋 Copiar coordenadas: {formData.latitud}, {formData.longitud}
                    </button>
                </div>
            )}
        </div>
    );
};

export default UbicacionSection;
