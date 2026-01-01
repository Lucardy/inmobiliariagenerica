import React from 'react';
import { FaCheckCircle, FaExclamationTriangle, FaInfoCircle, FaTimesCircle, FaTimes } from 'react-icons/fa';
import './Toast.css';

const Toast = ({ message, type = 'info', onClose }) => {
    if (!message) return null;

    const getIcon = () => {
        switch (type) {
            case 'success':
                return <FaCheckCircle className="toast-icon" />;
            case 'error':
                return <FaTimesCircle className="toast-icon" />;
            case 'warning':
                return <FaExclamationTriangle className="toast-icon" />;
            case 'info':
            default:
                return <FaInfoCircle className="toast-icon" />;
        }
    };

    return (
        <div className={`toast toast-${type}`}> 
            {getIcon()}
            <span className="toast-message">{message}</span>
            <button className="toast-close" onClick={onClose} aria-label="Cerrar notificación">
                <FaTimes />
            </button>
        </div>
    );
};

export default Toast; 