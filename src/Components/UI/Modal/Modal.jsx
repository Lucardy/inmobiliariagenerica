import React, { useEffect, useRef, useMemo } from 'react';
import './Modal.css';

const Modal = ({ 
    isOpen, 
    onClose, 
    children, 
    size = 'auto', 
    className = '', 
    formType = null,
    title = '',
    ariaLabelledBy = null,
    ariaDescribedBy = null
}) => {
    // Importante: los hooks deben ejecutarse en cada render y ANTES de cualquier return condicional
    const dialogRef = useRef(null);
    const previousActiveElement = useRef(null);
    
    // Generar IDs únicos para aria-labelledby y aria-describedby si no se proporcionan
    // Estos hooks DEBEN estar antes del return condicional
    const titleId = useMemo(() => {
        if (ariaLabelledBy) return ariaLabelledBy;
        if (title) return `modal-title-${Date.now()}`;
        return null;
    }, [ariaLabelledBy, title]);
    
    const descriptionId = useMemo(() => {
        return ariaDescribedBy || `modal-description-${Date.now()}`;
    }, [ariaDescribedBy]);

    // Focus trap mejorado y cerrar con Escape (solo cuando el modal esté abierto)
    useEffect(() => {
        if (!isOpen) return;
        
        // Guardar el elemento que tenía el foco antes de abrir el modal
        previousActiveElement.current = document.activeElement;
        
        const node = dialogRef.current;
        if (!node) return;
        
        // Obtener todos los elementos enfocables
        const focusable = node.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        
        // Enfocar el primer elemento o el modal mismo
        if (first) {
            first.focus();
        } else {
            node.focus();
        }
        
        // Prevenir scroll del body cuando el modal está abierto
        document.body.style.overflow = 'hidden';
        
        const handleKey = (e) => {
            if (e.key === 'Escape') {
                onClose?.();
                return;
            }
            
            if (e.key === 'Tab' && focusable.length > 0) {
                if (e.shiftKey) {
                    // Shift + Tab
                    if (document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    }
                } else {
                    // Tab
                    if (document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            }
        };
        
        document.addEventListener('keydown', handleKey);
        
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
            
            // Restaurar el foco al elemento anterior
            if (previousActiveElement.current && previousActiveElement.current.focus) {
                previousActiveElement.current.focus();
            }
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    let sizeClass = size !== 'auto' ? `modal-${size}` : '';
    
    // Si se especifica formType, usar las clases de formulario correspondientes
    if (formType) {
        sizeClass = `modal-form modal-form-${formType}`;
    }
    
    const modalClass = `modal-ui-content ${sizeClass} ${className}`.trim();

    return (
        <div 
            className={`modal-ui-overlay ${formType === 'login' ? 'modal-login-overlay' : ''}`} 
            onClick={onClose} 
            role="dialog" 
            aria-modal="true"
            aria-labelledby={titleId || undefined}
            aria-describedby={descriptionId}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh'
            }}
        >
            <div 
                ref={dialogRef} 
                className={modalClass} 
                onClick={e => e.stopPropagation()}
                tabIndex={-1}
            >
                {title && (
                    <h2 id={titleId} className="modal-title" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                        {title}
                    </h2>
                )}
                <div id={descriptionId} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                    Contenido del modal
                </div>
                <button 
                    className="modal-ui-close" 
                    onClick={onClose} 
                    aria-label="Cerrar modal"
                    type="button"
                >
                    <span aria-hidden="true">&times;</span>
                    <span className="sr-only">Cerrar</span>
                </button>
                {children}
            </div>
        </div>
    );
};

export default Modal; 