import React, { useState, useEffect } from 'react';
import { FaFilter, FaTimes, FaSearch, FaStar } from 'react-icons/fa';
import { useTiposPropiedad } from '../../../context/TiposPropiedadContext';
import Button from '../../UI/Button/Button';
import FiltroOperacion from './FiltroOperacion/FiltroOperacion';
import FiltroTipoPropiedad from './FiltroTipoPropiedad/FiltroTipoPropiedad';
import FiltroUbicacion from './FiltroUbicacion/FiltroUbicacion';
import FiltroPrecio from './FiltroPrecio/FiltroPrecio';
import FiltroCaracteristicas from './FiltroCaracteristicas/FiltroCaracteristicas';
import './FiltrosPropiedades.css';

const FiltrosPropiedades = ({ 
    filtros, 
    onFiltrosChange, 
    onLimpiarFiltros,
    tipos,
    isMobile = false,
    onClose,
    isModal = false
}) => {
    const { operacionesConPropiedades } = useTiposPropiedad();
    const [filtrosLocales, setFiltrosLocales] = useState(filtros);

    // Sincronizar filtros locales con filtros externos
    useEffect(() => {
        setFiltrosLocales(filtros);
    }, [filtros]);

    // Función genérica para manejar cambios de filtros
    const handleFiltroChange = (campo, valor) => {
        const nuevosFiltros = { ...filtrosLocales, [campo]: valor };
        setFiltrosLocales(nuevosFiltros);
        // No llamar a onFiltrosChange inmediatamente para inputs numéricos
        // Solo actualizar el estado local
    };

    // Función para limpiar números (solo permite dígitos)
    const limpiarNumero = (valor) => {
        return valor === '' ? '' : valor.replace(/[^\d]/g, '');
    };

    // Manejar cambios en campos numéricos
    const handleInputNumberChange = (campo, valor) => {
        const valorLimpio = limpiarNumero(valor);
        handleFiltroChange(campo, valorLimpio);
    };

    // Aplicar filtros cuando se hace blur en inputs numéricos
    const handleBlur = () => {
        onFiltrosChange(filtrosLocales);
    };

    // Limpiar todos los filtros
    const handleLimpiarFiltros = () => {
        const filtrosLimpios = {
            tipo_propiedad: '',
            operacion: '',
            precio_min: '',
            precio_max: '',
            ubicacion: '',
            ubicacion_id: '',
            habitaciones: '',
            banos: '',
            metros_min: '',
            metros_max: '',
            destacadas: false
        };
        setFiltrosLocales(filtrosLimpios);
        onLimpiarFiltros();
    };

    // Preparar opciones de operaciones dinámicas
    const operaciones = [
        { value: '', label: 'Todas las operaciones' },
        ...operacionesConPropiedades.map(op => ({
            value: op.id.toString(),
            label: `${op.descripcion || op.nombre.charAt(0).toUpperCase() + op.nombre.slice(1)} (${op.cantidad_propiedades} ${op.cantidad_propiedades === 1 ? 'propiedad' : 'propiedades'})`
        }))
    ];

    return (
        <div className={`filtros-propiedades ${isModal ? 'modal-filtros' : ''}`}>
            {!isModal && (
                <div className="filtros-header">
                    <div className="filtros-title">
                        <FaFilter />
                        <h3>Filtros de Propiedades</h3>
                    </div>
                    {isMobile && (
                        <button 
                            className="btn-cerrar-filtros"
                            onClick={onClose}
                            aria-label="Cerrar filtros"
                        >
                            <FaTimes />
                        </button>
                    )}
                </div>
            )}

            <div className="filtros-content">
                <FiltroUbicacion
                    value={filtrosLocales.ubicacion_id}
                    onChange={handleFiltroChange}
                />

                <FiltroTipoPropiedad
                    value={filtrosLocales.tipo_propiedad}
                    onChange={handleFiltroChange}
                    tipos={tipos}
                />

                <FiltroOperacion
                    value={filtrosLocales.operacion}
                    onChange={handleFiltroChange}
                    operaciones={operaciones}
                />

                <FiltroPrecio
                    precioMin={filtrosLocales.precio_min}
                    precioMax={filtrosLocales.precio_max}
                    onPrecioMinChange={(valor) => handleInputNumberChange('precio_min', valor)}
                    onPrecioMaxChange={(valor) => handleInputNumberChange('precio_max', valor)}
                    onBlur={handleBlur}
                />

                <FiltroCaracteristicas
                    habitaciones={filtrosLocales.habitaciones}
                    banos={filtrosLocales.banos}
                    metrosMin={filtrosLocales.metros_min}
                    metrosMax={filtrosLocales.metros_max}
                    onHabitacionesChange={(valor) => handleFiltroChange('habitaciones', valor)}
                    onBanosChange={(valor) => handleFiltroChange('banos', valor)}
                    onMetrosMinChange={(valor) => handleInputNumberChange('metros_min', valor)}
                    onMetrosMaxChange={(valor) => handleInputNumberChange('metros_max', valor)}
                    onBlur={handleBlur}
                />

                {/* Propiedades destacadas */}
                <div className="filtro-grupo checkbox-grupo">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filtrosLocales.destacadas || false}
                            onChange={(e) => handleFiltroChange('destacadas', e.target.checked)}
                            className="checkbox-input"
                        />
                        <FaStar className="checkbox-icon" />
                        Solo propiedades destacadas
                    </label>
                </div>
            </div>

            {/* Acciones */}
            <div className="filtros-actions">
                <Button
                    color="primary"
                    onClick={() => {
                        onFiltrosChange(filtrosLocales);
                        if (isModal && onClose) {
                            onClose();
                        }
                    }}
                    className="btn-aplicar-filtros"
                >
                    <FaSearch />
                    Aplicar Filtros
                </Button>
                <Button
                    color="secondary"
                    onClick={handleLimpiarFiltros}
                    className="btn-limpiar-filtros"
                >
                    <FaTimes />
                    Limpiar Todo
                </Button>
                {isModal && (
                    <Button
                        color="secondary"
                        onClick={onClose}
                        className="btn-cancelar-filtros"
                    >
                        Cancelar
                    </Button>
                )}
            </div>
        </div>
    );
};

export default FiltrosPropiedades;
