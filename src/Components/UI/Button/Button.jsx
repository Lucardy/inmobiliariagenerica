import React from 'react';
import './Button.css';

const Button = ({ 
    children, 
    onClick, 
    color = 'primary', 
    size = 'md', 
    loading = false, 
    icon, 
    ariaLabel,
    ariaDescribedBy,
    ...props 
}) => {
    return (
        <button
            className={`ui-btn ui-btn-${color} ui-btn-${size}`}
            onClick={onClick}
            disabled={loading || props.disabled}
            aria-label={ariaLabel || (loading ? `${children || 'Cargando'}...` : undefined)}
            aria-describedby={ariaDescribedBy}
            aria-busy={loading}
            type={props.type || 'button'}
            {...props}
        >
            {loading ? (
                <>
                    <span className="ui-btn-spinner" aria-hidden="true"></span>
                    <span className="sr-only">Cargando...</span>
                </>
            ) : (
                icon && <span aria-hidden="true">{icon}</span>
            )}
            {children && <span className="ui-btn-text">{children}</span>}
        </button>
    );
};

export default Button; 