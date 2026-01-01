import React from 'react';
import { FaExclamationTriangle, FaSearch, FaSpinner, FaRedo } from 'react-icons/fa';
import Button from '../../UI/Button/Button';
import './EstadoCatalogo.css';

const EstadoCatalogo = ({ estado, mensaje, onRetry }) => {
    const renderContenido = () => {
        switch (estado) {
            case 'loading':
            case 'cargando':
                return (
                    <div className="estado-catalogo cargando">
                        <FaSpinner className="icono-spinner" />
                        <p>{mensaje || 'Cargando propiedades...'}</p>
                    </div>
                );
            case 'error':
                return (
                    <div className="estado-catalogo error">
                        <FaExclamationTriangle className="icono-error" />
                        <p>{mensaje || 'Ha ocurrido un error'}</p>
                        {onRetry && (
                            <Button
                                color="primary"
                                size="sm"
                                onClick={onRetry}
                                className="btn-retry"
                            >
                                <FaRedo />
                                Reintentar
                            </Button>
                        )}
                    </div>
                );
            case 'empty':
            case 'vacio':
                return (
                    <div className="estado-catalogo vacio">
                        <FaSearch className="icono-vacio" />
                        <p>{mensaje || 'No se encontraron propiedades'}</p>
                        {onRetry && (
                            <Button
                                color="primary"
                                size="sm"
                                onClick={onRetry}
                                className="btn-retry"
                            >
                                <FaRedo />
                                Recargar
                            </Button>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    return renderContenido();
};

export default EstadoCatalogo; 