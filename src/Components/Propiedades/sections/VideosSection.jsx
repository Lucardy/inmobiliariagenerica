import React, { useState } from 'react';
import VideoUploader from '../VideoUploader';
import { propiedadesService } from '../../../services/api';
import { useToast } from '../../../context/ToastContext';
import { useQueryClient } from '@tanstack/react-query';

const VideosSection = ({ 
    videos,
    previewUrls,
    onVideoUpload,
    onVideoUrlAdd,
    onRemoveVideo,
    uploadingVideos,
    propiedadId,
    onVideoOrderChange,
    onReloadPropiedad
}) => {
    const { showSuccess, showError } = useToast();
    const queryClient = useQueryClient();
    const [showSorter, setShowSorter] = useState(false);
    const [savingOrder, setSavingOrder] = useState(false);

    const handleOrderChange = (orderedVideos) => {
        if (onVideoOrderChange) {
            onVideoOrderChange(orderedVideos);
        }
    };

    const handleSaveOrder = async (orderedVideos) => {
        if (!propiedadId) {
            if (onVideoOrderChange) {
                onVideoOrderChange(orderedVideos);
                showSuccess('Orden de videos actualizado. Se guardará al crear la propiedad.');
                setShowSorter(false);
            }
            return;
        }

        setSavingOrder(true);
        try {
            const videosOrden = orderedVideos.map((video, index) => ({
                id: video.id,
                orden: index
            }));

            const response = await propiedadesService.actualizarOrdenVideos(propiedadId, videosOrden);
            
            if (response && response.data) {
                if (response.data.success) {
                    showSuccess('Orden de videos guardado correctamente');
                    setShowSorter(false);
                    if (onVideoOrderChange) {
                        onVideoOrderChange(orderedVideos);
                    }
                    queryClient.invalidateQueries({ queryKey: ['propiedades'] });
                    queryClient.invalidateQueries({ queryKey: ['propiedades_todas'] });
                    queryClient.invalidateQueries({ queryKey: ['propiedades_filtradas'] });
                    queryClient.invalidateQueries({ queryKey: ['propiedades_admin'] });
                    if (onReloadPropiedad) {
                        onReloadPropiedad();
                    }
                } else {
                    const errorMsg = response.data.message || response.data.error || 'Error al guardar el orden';
                    showError(errorMsg);
                }
            } else {
                showError('Error: Respuesta inválida del servidor');
            }
        } catch (error) {
            console.error('Error guardando orden:', error);
            const errorMessage = error.response?.data?.message || 
                               error.response?.data?.error || 
                               error.message || 
                               'Error al guardar el orden de los videos';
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
            <h3>🎥 Videos</h3>
            
            <VideoUploader
                videos={videos}
                previewUrls={previewUrls}
                onVideoUpload={onVideoUpload}
                onVideoUrlAdd={onVideoUrlAdd}
                onRemoveVideo={onRemoveVideo}
                uploading={uploadingVideos}
            />

            {/* Mostrar ordenador si hay más de un video */}
            {videos.length > 1 && (
                <div className="video-sorter-container">
                    {!showSorter ? (
                        <button
                            type="button"
                            className="btn-show-sorter"
                            onClick={() => setShowSorter(true)}
                        >
                            🔄 Ordenar Videos {!propiedadId && '(Se guardará al crear la propiedad)'}
                        </button>
                    ) : (
                        <div className="video-sorter">
                            <p>Arrastra los videos para cambiar su orden:</p>
                            <div className="video-sorter-list">
                                {videos.map((video, index) => (
                                    <div key={video.id || index} className="video-sorter-item">
                                        <span className="video-sorter-number">{index + 1}</span>
                                        <span className="video-sorter-title">
                                            {video.titulo || video.nombre_archivo || (video.es_url_externa ? 'Video Externo' : `Video ${index + 1}`)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="video-sorter-actions">
                                <button
                                    type="button"
                                    className="btn-save-order"
                                    onClick={() => handleSaveOrder(videos)}
                                    disabled={savingOrder}
                                >
                                    {savingOrder ? 'Guardando...' : 'Guardar Orden'}
                                </button>
                                <button
                                    type="button"
                                    className="btn-cancel-order"
                                    onClick={handleCancelOrder}
                                    disabled={savingOrder}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default VideosSection;

