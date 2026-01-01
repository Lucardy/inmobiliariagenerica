import React from 'react';
import './Input.css';

const Input = ({ label, error, valid, helpText, id, required, ...props }) => {
    // Generar IDs únicos si no se proporcionan
    const inputId = React.useMemo(() => id || `input-${Date.now()}`, [id]);
    const labelId = label ? `${inputId}-label` : null;
    const helpTextId = helpText ? `${inputId}-help` : null;
    const errorId = error ? `${inputId}-error` : null;
    const describedBy = [helpTextId, errorId].filter(Boolean).join(' ') || undefined;

    return (
        <div className="auth-ui-input-group">
            {label && (
                <label 
                    id={labelId}
                    htmlFor={inputId}
                    className="auth-ui-input-label form-label"
                >
                    {label}
                    {required && <span className="required" aria-label="requerido"> *</span>}
                </label>
            )}
            <input
                id={inputId}
                className={`auth-ui-input ${error ? 'invalid' : valid ? 'valid' : ''}`}
                aria-labelledby={labelId || undefined}
                aria-describedby={describedBy}
                aria-invalid={error ? 'true' : 'false'}
                aria-required={required || undefined}
                {...props}
            />
            {helpText && (
                <span id={helpTextId} className="auth-ui-input-help-text">
                    {helpText}
                </span>
            )}
            {error && (
                <span id={errorId} className="auth-ui-input-error-msg error-text" role="alert">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input; 