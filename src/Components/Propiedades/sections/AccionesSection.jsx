import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const AccionesSection = ({ 
    loading,
    uploadingImages,
    onCancel
}) => {
    const isDisabled = loading || uploadingImages;
    const buttonText = uploadingImages ? 'Subiendo imágenes...' : loading ? 'Guardando...' : 'Guardar Propiedad';
    
    return (
        <div className="form-actions">
            <button
                type="button"
                className="btn-cancelar"
                onClick={onCancel}
                disabled={isDisabled}
            >
                Cancelar
            </button>
            <button
                type="submit"
                className={`btn-guardar ${isDisabled ? 'loading' : ''}`}
                disabled={isDisabled}
            >
                {uploadingImages && <FaSpinner className="spinner" />}
                {buttonText}
            </button>
        </div>
    );
};

export default AccionesSection;
