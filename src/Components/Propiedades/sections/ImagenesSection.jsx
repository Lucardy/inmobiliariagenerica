import React, { useState } from 'react';
import ImageUploader from '../ImageUploader';
import ImageSorter from '../../UI/ImageSorter/ImageSorter';
import { propiedadesService } from '../../../services/api';
import { useToast } from '../../../context/ToastContext';
import { useQueryClient } from '@tanstack/react-query';

const ImagenesSection = ({ 
    imagenes,
    previewUrls,
    onImageUpload,
    onRemoveImage,
    uploadingImages,
    propiedadId,
    onImageOrderChange, // Nueva prop para actualizar el orden en el componente padre
    onReloadPropiedad // Función opcional para recargar la propiedad después de guardar
}) => {
    const { showSuccess, showError } = useToast();
    const queryClient = useQueryClient();
    const [showSorter, setShowSorter] = useState(false);
    const [savingOrder, setSavingOrder] = useState(false);

    const handleOrderChange = (orderedImages) => {
        // Si hay una función callback, actualizar el orden en el componente padre
        // Esto es útil durante la creación cuando aún no hay propiedadId
        if (onImageOrderChange) {
            onImageOrderChange(orderedImages);
        }
    };

    const handleSaveOrder = async (orderedImages) => {
        // Si no hay propiedadId, solo actualizar el orden localmente
        if (!propiedadId) {
            if (onImageOrderChange) {
                onImageOrderChange(orderedImages);
                showSuccess('Orden de imágenes actualizado. Se guardará al crear la propiedad.');
                setShowSorter(false);
            }
            return;
        }

        // Si hay propiedadId, guardar en el servidor
        setSavingOrder(true);
        try {
            const imagenesOrden = orderedImages.map((img, index) => ({
                id: img.id,
                orden: index
            }));

            const response = await propiedadesService.actualizarOrdenImagenes(propiedadId, imagenesOrden);
            
            // Verificar la respuesta
            if (response && response.data) {
                if (response.data.success) {
                    showSuccess('Orden de imágenes guardado correctamente');
                    setShowSorter(false);
                    // Actualizar también el orden local
                    if (onImageOrderChange) {
                        onImageOrderChange(orderedImages);
                    }
                    // Invalidar queries para que se recarguen las propiedades
                    queryClient.invalidateQueries({ queryKey: ['propiedades'] });
                    queryClient.invalidateQueries({ queryKey: ['propiedades_todas'] });
                    queryClient.invalidateQueries({ queryKey: ['propiedades_filtradas'] });
                    queryClient.invalidateQueries({ queryKey: ['propiedades_admin'] });
                    // Si hay una función de recarga, ejecutarla
                    if (onReloadPropiedad) {
                        onReloadPropiedad();
                    }
                } else {
                    const errorMsg = response.data.message || response.data.error || 'Error al guardar el orden';
                    console.error('Error en respuesta del servidor:', response.data);
                    showError(errorMsg);
                }
            } else {
                console.error('Respuesta inválida del servidor:', response);
                showError('Error: Respuesta inválida del servidor');
            }
        } catch (error) {
            console.error('Error guardando orden:', error);
            // Mostrar más detalles del error
            const errorMessage = error.response?.data?.message || 
                               error.response?.data?.error || 
                               error.message || 
                               'Error al guardar el orden de las imágenes';
            console.error('Detalles del error:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
            showError(errorMessage);
        } finally {
            setSavingOrder(false);
        }
    };

    const handleCancelOrder = () => {
        setShowSorter(false);
    };

    return (
        <div className="form-section">
            <h3>📸 Imágenes</h3>
            
            <ImageUploader
                imagenes={imagenes}
                previewUrls={previewUrls}
                onImageUpload={onImageUpload}
                onRemoveImage={onRemoveImage}
                uploading={uploadingImages}
            />

            {/* Mostrar ordenador si hay más de una imagen (tanto en creación como edición) */}
            {imagenes.length > 1 && (
                <div className="image-sorter-container">
                    {!showSorter ? (
                        <button
                            type="button"
                            className="btn-show-sorter"
                            onClick={() => setShowSorter(true)}
                        >
                            🔄 Ordenar Imágenes {!propiedadId && '(Se guardará al crear la propiedad)'}
                        </button>
                    ) : (
                        <ImageSorter
                            imagenes={imagenes}
                            previewUrls={previewUrls}
                            onOrderChange={handleOrderChange}
                            onSave={handleSaveOrder}
                            onCancel={handleCancelOrder}
                            disabled={savingOrder}
                            isCreating={!propiedadId}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default ImagenesSection;
