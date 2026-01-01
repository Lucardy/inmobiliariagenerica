import React, { useState, useEffect } from 'react';
import { FaCheck, FaTimes, FaInfoCircle } from 'react-icons/fa';
import { useCaracteristicas } from '../../hooks/useCaracteristicas';
import './CaracteristicasForm.css';

const CaracteristicasForm = ({ formData, onFormChange, errors }) => {
    const { caracteristicas, loading, error } = useCaracteristicas();
    const [caracteristicasSeleccionadas, setCaracteristicasSeleccionadas] = useState({});

    // Inicializar características seleccionadas desde formData
    useEffect(() => {
        if (formData.caracteristicas && Array.isArray(formData.caracteristicas)) {
            const inicial = {};
            formData.caracteristicas.forEach(caract => {
                inicial[caract.caracteristica_id] = caract.valor;
            });
            setCaracteristicasSeleccionadas(inicial);
        }
    }, [formData.caracteristicas]);

    // Agrupar características por tipo
    const caracteristicasPorTipo = caracteristicas.reduce((acc, caract) => {
        if (!acc[caract.tipo]) {
            acc[caract.tipo] = [];
        }
        acc[caract.tipo].push(caract);
        return acc;
    }, {});

    const handleCaracteristicaChange = (caracteristicaId, valor) => {
        const nuevasCaracteristicas = { ...caracteristicasSeleccionadas };
        
        if (valor === '' || valor === null || valor === undefined) {
            delete nuevasCaracteristicas[caracteristicaId];
        } else {
            nuevasCaracteristicas[caracteristicaId] = valor;
        }
        
        setCaracteristicasSeleccionadas(nuevasCaracteristicas);
        
        // Convertir a formato esperado por el backend
        const caracteristicasArray = Object.entries(nuevasCaracteristicas).map(([id, valor]) => ({
            caracteristica_id: parseInt(id),
            valor: valor.toString()
        }));
        
        onFormChange({
            target: {
                name: 'caracteristicas',
                value: caracteristicasArray
            }
        });
    };

    const renderCaracteristica = (caracteristica) => {
        const valorActual = caracteristicasSeleccionadas[caracteristica.id] || '';
        
        switch (caracteristica.tipo) {
            case 'booleano':
                return (
                    <div key={caracteristica.id} className="caracteristica-booleana">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={valorActual === '1' || valorActual === 'true'}
                                onChange={(e) => handleCaracteristicaChange(
                                    caracteristica.id, 
                                    e.target.checked ? '1' : ''
                                )}
                            />
                            <span className="checkbox-custom">
                                {valorActual === '1' || valorActual === 'true' ? (
                                    <FaCheck className="check-icon" />
                                ) : (
                                    <FaTimes className="times-icon" />
                                )}
                            </span>
                            <span className="checkbox-text">
                                {caracteristica.nombre}
                                {caracteristica.descripcion && (
                                    <span className="descripcion" title={caracteristica.descripcion}>
                                        <FaInfoCircle />
                                    </span>
                                )}
                            </span>
                        </label>
                    </div>
                );
                
            case 'numero':
                return (
                    <div key={caracteristica.id} className="caracteristica-numero">
                        <label className="input-label">
                            {caracteristica.nombre}
                            {caracteristica.unidad && (
                                <span className="unidad">({caracteristica.unidad})</span>
                            )}
                            {caracteristica.descripcion && (
                                <span className="descripcion" title={caracteristica.descripcion}>
                                    <FaInfoCircle />
                                </span>
                            )}
                        </label>
                        <input
                            type="number"
                            value={valorActual}
                            onChange={(e) => handleCaracteristicaChange(caracteristica.id, e.target.value)}
                            placeholder={`Ingrese ${caracteristica.nombre.toLowerCase()}`}
                            min="0"
                            step="0.01"
                        />
                    </div>
                );
                
            case 'texto':
                return (
                    <div key={caracteristica.id} className="caracteristica-texto">
                        <label className="input-label">
                            {caracteristica.nombre}
                            {caracteristica.descripcion && (
                                <span className="descripcion" title={caracteristica.descripcion}>
                                    <FaInfoCircle />
                                </span>
                            )}
                        </label>
                        <input
                            type="text"
                            value={valorActual}
                            onChange={(e) => handleCaracteristicaChange(caracteristica.id, e.target.value)}
                            placeholder={`Ingrese ${caracteristica.nombre.toLowerCase()}`}
                        />
                    </div>
                );
                
            default:
                return null;
        }
    };

    if (loading) {
        return (
            <div className="caracteristicas-form">
                <h3>🏷️ Características Adicionales</h3>
                <div className="loading">Cargando características...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="caracteristicas-form">
                <h3>🏷️ Características Adicionales</h3>
                <div className="error">Error al cargar características: {error}</div>
            </div>
        );
    }

    return (
        <div className="caracteristicas-form">
            <h3>🏷️ Características Adicionales</h3>
            <p className="form-help">
                Selecciona las características que apliquen a tu propiedad. Esto ayudará a los compradores a encontrar exactamente lo que buscan.
            </p>
            
            {Object.entries(caracteristicasPorTipo).map(([tipo, caracteristicas]) => (
                <div key={tipo} className="tipo-caracteristicas">
                    <h4 className="tipo-titulo">
                        {tipo === 'booleano' && '✅ Servicios y Comodidades'}
                        {tipo === 'numero' && '📊 Medidas y Cantidades'}
                        {tipo === 'texto' && '📝 Información Adicional'}
                    </h4>
                    
                    <div className="caracteristicas-grid">
                        {caracteristicas.map(renderCaracteristica)}
                    </div>
                </div>
            ))}
            
            {errors?.caracteristicas && (
                <div className="error-message">{errors.caracteristicas}</div>
            )}
        </div>
    );
};

export default CaracteristicasForm;
