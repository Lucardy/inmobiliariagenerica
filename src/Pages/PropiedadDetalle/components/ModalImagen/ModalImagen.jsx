import React from 'react';
import { 
    FaChevronLeft, 
    FaChevronRight, 
    FaTimesCircle 
} from 'react-icons/fa';
import OptimizedImage from '../../../../Components/UI/OptimizedImage/OptimizedImage';
import './ModalImagen.css';

const ModalImagen = ({ 
    modalImagen, 
    cerrarModalImagen, 
    imagenes, 
    imagenActual, 
    setImagenActual, 
    construirUrlImagen, 
    imagenActualData,
    propiedad
}) => {
    const siguienteImagen = () => {
        if (imagenes && imagenes.length > 0) {
            setImagenActual((prev) => 
                prev === imagenes.length - 1 ? 0 : prev + 1
            );
        }
    };

    const imagenAnterior = () => {
        if (imagenes && imagenes.length > 0) {
            setImagenActual((prev) => 
                prev === 0 ? imagenes.length - 1 : prev - 1
            );
        }
    };

    if (!modalImagen || !imagenActualData) {
        return null;
    }

    return (
        <div className="modal-imagen" onClick={cerrarModalImagen}>
            <div className="modal-imagen-content" onClick={(e) => e.stopPropagation()}>
                <button 
                    className="modal-cerrar" 
                    onClick={cerrarModalImagen}
                    aria-label="Cerrar modal de imagen"
                >
                    <FaTimesCircle />
                </button>
                <div className="modal-imagen-container">
                    <OptimizedImage
                        src={imagenActualData.ruta}
                        alt={propiedad?.titulo ? `${propiedad.titulo} - ${propiedad.ciudad || 'Carpintería'}, San Luis` : 'Imagen de propiedad en Carpintería, San Luis - Inmobiliaria CIP'}
                        type="propiedades"
                        lazy={false}
                        placeholder="propiedad"
                    />
                </div>
                {imagenes.length > 1 && (
                    <>
                        <button 
                            className="modal-control prev" 
                            onClick={imagenAnterior}
                            aria-label="Imagen anterior"
                        >
                            <FaChevronLeft />
                        </button>
                        <button 
                            className="modal-control next" 
                            onClick={siguienteImagen}
                            aria-label="Imagen siguiente"
                        >
                            <FaChevronRight />
                        </button>
                        <div className="modal-indicadores" role="tablist" aria-label="Indicadores de imágenes">
                            {imagenes.map((_, index) => (
                                <button
                                    key={index}
                                    className={`indicador ${index === imagenActual ? 'activo' : ''}`}
                                    onClick={() => setImagenActual(index)}
                                    aria-label={`Ver imagen ${index + 1} de ${imagenes.length}`}
                                    role="tab"
                                    aria-selected={index === imagenActual}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ModalImagen;
