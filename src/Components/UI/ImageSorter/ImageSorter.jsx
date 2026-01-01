import React, { useState, useEffect } from 'react';
import { FaGripVertical, FaSave, FaUndo } from 'react-icons/fa';
import './ImageSorter.css';

const ImageSorter = ({ 
    imagenes = [], 
    previewUrls = [], 
    onOrderChange,
    onSave,
    onCancel,
    disabled = false,
    isCreating = false
}) => {
    const [orderedImages, setOrderedImages] = useState([]);
    const [hasChanges, setHasChanges] = useState(false);
    const [draggedIndex, setDraggedIndex] = useState(null);

    // Inicializar el orden de las imágenes
    useEffect(() => {
        if (imagenes.length > 0) {
            const imagesWithOrder = imagenes.map((img, index) => ({
                ...img,
                originalIndex: index,
                order: img.orden !== undefined && img.orden !== null ? img.orden : index,
                // Crear un identificador único si no tiene ID
                uniqueId: img.id || `temp-${index}-${img.ruta || img.nombre_archivo || Date.now()}`
            }));
            setOrderedImages(imagesWithOrder);
        }
    }, [imagenes]);

    const handleDragStart = (e, index) => {
        if (disabled) return;
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.outerHTML);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, dropIndex) => {
        e.preventDefault();
        if (disabled || draggedIndex === null) return;

        const newOrderedImages = [...orderedImages];
        const draggedItem = newOrderedImages[draggedIndex];
        
        // Remover el elemento arrastrado
        newOrderedImages.splice(draggedIndex, 1);
        
        // Insertar en la nueva posición
        newOrderedImages.splice(dropIndex, 0, draggedItem);
        
        // Actualizar el orden
        const updatedImages = newOrderedImages.map((img, index) => ({
            ...img,
            order: index
        }));
        
        setOrderedImages(updatedImages);
        setHasChanges(true);
        setDraggedIndex(null);
        
        // Notificar al componente padre del cambio
        if (onOrderChange) {
            onOrderChange(updatedImages);
        }
    };

    const handleDragEnd = () => {
        setDraggedIndex(null);
    };

    const handleSave = () => {
        if (onSave) {
            onSave(orderedImages);
            setHasChanges(false);
        }
    };

    const handleCancel = () => {
        // Restaurar el orden original
        const originalOrder = imagenes.map((img, index) => ({
            ...img,
            originalIndex: index,
            order: img.orden !== undefined && img.orden !== null ? img.orden : index,
            uniqueId: img.id || `temp-${index}-${img.ruta || img.nombre_archivo || Date.now()}`
        }));
        setOrderedImages(originalOrder);
        setHasChanges(false);
        
        if (onCancel) {
            onCancel();
        }
    };

    if (imagenes.length === 0) {
        return (
            <div className="image-sorter-empty">
                <p>No hay imágenes para ordenar</p>
            </div>
        );
    }

    return (
        <div className="image-sorter">
            <div className="image-sorter-header">
                <h4>📸 Ordenar Imágenes</h4>
                <p>
                    Arrastra las imágenes para cambiar su orden. La primera imagen será la principal.
                    {isCreating && (
                        <span style={{ display: 'block', marginTop: '0.5rem', color: '#5faaa7', fontWeight: 500 }}>
                            💡 El orden se guardará automáticamente al crear la propiedad.
                        </span>
                    )}
                </p>
            </div>

            <div className="image-sorter-grid">
                {orderedImages.map((imagen, index) => {
                    // Obtener la URL de preview correcta
                    const previewUrl = previewUrls[imagen.originalIndex] || 
                                     previewUrls[index] || 
                                     imagen.ruta || 
                                     (typeof imagen === 'string' ? imagen : null);
                    
                    return (
                    <div
                        key={imagen.uniqueId || imagen.id || `img-${index}`}
                        className={`image-sorter-item ${draggedIndex === index ? 'dragging' : ''}`}
                        draggable={!disabled}
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, index)}
                        onDragEnd={handleDragEnd}
                    >
                        <div className="image-sorter-handle">
                            <FaGripVertical />
                        </div>
                        
                        <div className="image-sorter-preview">
                            <img
                                src={previewUrl}
                                alt={`Imagen ${index + 1}`}
                                loading="lazy"
                                onError={(e) => {
                                    e.target.src = '/placeholder-property.svg';
                                }}
                            />
                        </div>
                        
                        <div className="image-sorter-info">
                            <span className="image-order">#{index + 1}</span>
                            <span className="image-name">
                                {imagen.nombre_archivo || imagen.nombre || `Imagen ${index + 1}`}
                            </span>
                        </div>
                    </div>
                    );
                })}
            </div>

            {hasChanges && (
                <div className="image-sorter-actions">
                    <button
                        type="button"
                        className="btn-save"
                        onClick={handleSave}
                        disabled={disabled}
                    >
                        <FaSave />
                        {isCreating ? 'Confirmar Orden' : 'Guardar Orden'}
                    </button>
                    <button
                        type="button"
                        className="btn-cancel"
                        onClick={handleCancel}
                        disabled={disabled}
                    >
                        <FaUndo />
                        Cancelar
                    </button>
                </div>
            )}
        </div>
    );
};

export default ImageSorter;




