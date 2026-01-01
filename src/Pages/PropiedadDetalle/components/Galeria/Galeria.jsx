import React, { useState } from 'react';
import { 
    FaChevronLeft, 
    FaChevronRight, 
    FaExpand,
    FaEdit,
    FaTimes
} from 'react-icons/fa';
import ImageSorter from '../../../../Components/UI/ImageSorter/ImageSorter';
import OptimizedImage from '../../../../Components/UI/OptimizedImage/OptimizedImage';
import { propiedadesService } from '../../../../services/api';
import { useToast } from '../../../../context/ToastContext';
import { useSwipe } from '../../../../hooks/useSwipe';
import './Galeria.css';

const Galeria = ({ 
    imagenes, 
    imagenActual, 
    setImagenActual, 
    abrirModalImagen,
    construirUrlImagen,
    propiedadId,
    esAdmin = false,
    onReload,
    propiedad
}) => {
    const [modoEdicion, setModoEdicion] = useState(false);
    const { showSuccess, showError } = useToast();
    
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
    
    // Gestos táctiles para navegar entre imágenes
    const galeriaRef = useSwipe({
        onSwipeLeft: siguienteImagen,
        onSwipeRight: imagenAnterior,
        threshold: 50
    });

    const imagenActualData = imagenes[imagenActual] || imagenes[0];

    // Construir previewUrls para ImageSorter
    const previewUrls = imagenes.map(img => construirUrlImagen(img.ruta));

    const handleSaveOrder = async (orderedImages) => {
        if (!propiedadId) {
            showError('No se puede guardar el orden: ID de propiedad no disponible');
            return;
        }

        try {
            const imagenesOrden = orderedImages.map((img, index) => ({
                id: img.id,
                orden: index
            }));

            const response = await propiedadesService.actualizarOrdenImagenes(propiedadId, imagenesOrden);
            
            if (response && response.data && response.data.success) {
                showSuccess('Orden de imágenes guardado correctamente');
                setModoEdicion(false);
                // Recargar la propiedad para actualizar el orden
                if (onReload) {
                    onReload();
                }
            } else {
                const errorMsg = response?.data?.message || response?.data?.error || 'Error al guardar el orden';
                showError(errorMsg);
            }
        } catch (error) {
            console.error('Error al guardar el orden de imágenes:', error);
            showError('Error al guardar el orden de imágenes');
        }
    };

    const handleCancelOrder = () => {
        setModoEdicion(false);
    };

    // Si está en modo edición y es admin, mostrar el ImageSorter
    if (modoEdicion && esAdmin && imagenes.length > 0) {
        return (
            <div className="propiedad-detalle-galeria">
                <div className="galeria-header-admin">
                    <h3>Editar Orden de Imágenes</h3>
                    <button 
                        className="btn-cerrar-edicion"
                        onClick={() => setModoEdicion(false)}
                        aria-label="Cerrar modo edición"
                    >
                        <FaTimes />
                    </button>
                </div>
                <ImageSorter
                    imagenes={imagenes}
                    previewUrls={previewUrls}
                    onOrderChange={() => {}}
                    onSave={handleSaveOrder}
                    onCancel={handleCancelOrder}
                    disabled={false}
                    isCreating={false}
                />
            </div>
        );
    }

    return (
        <div className="propiedad-detalle-galeria">
            <div className="galeria-layout">
                {/* Imagen principal grande */}
                <div className="galeria-principal" ref={galeriaRef}>
                    <OptimizedImage
                        src={imagenActualData?.ruta}
                        alt={propiedad?.titulo ? `${propiedad.titulo} - ${propiedad.ciudad || 'Carpintería'}, San Luis - Inmobiliaria CIP` : 'Propiedad en Carpintería, San Luis - Inmobiliaria CIP'}
                        onClick={abrirModalImagen}
                        className="imagen-principal"
                        type="propiedades"
                        lazy={false}
                        placeholder="propiedad"
                        aspectRatio="16/9"
                    />
                    
                    {/* Controles de galería */}
                    {imagenes.length > 1 && (
                        <>
                            <button 
                                className="galeria-control prev"
                                onClick={imagenAnterior}
                                aria-label="Imagen anterior"
                            >
                                <FaChevronLeft />
                            </button>
                            <button 
                                className="galeria-control next"
                                onClick={siguienteImagen}
                                aria-label="Imagen siguiente"
                            >
                                <FaChevronRight />
                            </button>
                            
                            {/* Botón expandir */}
                            <button 
                                className="galeria-expandir"
                                onClick={abrirModalImagen}
                                aria-label="Expandir imagen"
                            >
                                <FaExpand />
                            </button>
                        </>
                    )}
                </div>
                
                {/* Cuadrícula de imágenes pequeñas */}
                {imagenes.length > 1 && (
                    <div className="galeria-cuadricula">
                        {imagenes.slice(1, 6).map((imagen, index) => (
                            <div 
                                key={index + 1}
                                className="imagen-cuadricula"
                                onClick={() => setImagenActual(index + 1)}
                            >
                                <OptimizedImage
                                    src={imagen.ruta}
                                    alt={propiedad?.titulo ? `${propiedad.titulo} - Imagen ${index + 2} - ${propiedad.ciudad || 'Carpintería'}` : `Imagen ${index + 2} de propiedad en Carpintería`}
                                    type="propiedades"
                                    lazy={true}
                                    placeholder="propiedad"
                                    aspectRatio="1/1"
                                />
                                {index === 4 && imagenes.length > 6 && (
                                    <div className="imagen-overlay">
                                        <span>+{imagenes.length - 6}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            {/* Indicadores y contador */}
            {imagenes.length > 1 && (
                <div className="galeria-info">
                    <div className="galeria-indicadores">
                        {imagenes.map((_, index) => (
                            <button
                                key={index}
                                className={`indicador ${index === imagenActual ? 'activo' : ''}`}
                                onClick={() => setImagenActual(index)}
                            />
                        ))}
                    </div>
                    
                    <div className="galeria-contador">
                        {imagenActual + 1} / {imagenes.length}
                    </div>
                </div>
            )}

            {/* Botón de edición para admin */}
            {esAdmin && imagenes.length > 1 && (
                <div className="galeria-admin-actions">
                    <button
                        className="btn-editar-orden"
                        onClick={() => setModoEdicion(true)}
                        aria-label="Editar orden de imágenes"
                    >
                        <FaEdit />
                        Editar Orden de Imágenes
                    </button>
                </div>
            )}
        </div>
    );
};

export default Galeria;
