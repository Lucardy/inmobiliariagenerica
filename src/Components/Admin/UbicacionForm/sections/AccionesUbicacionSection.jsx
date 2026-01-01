import React from 'react';

const AccionesUbicacionSection = ({ 
    loading,
    onCancel
}) => {
    return (
        <div className="form-actions">
            <button
                type="button"
                className="btn-cancelar-ubicacion"
                onClick={onCancel}
                disabled={loading}
            >
                Cancelar
            </button>
            <button
                type="submit"
                className="btn-guardar-ubicacion"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <span className="loading-spinner"></span>
                        Creando...
                    </>
                ) : (
                    'Crear Ubicación'
                )}
            </button>
        </div>
    );
};

export default AccionesUbicacionSection;
