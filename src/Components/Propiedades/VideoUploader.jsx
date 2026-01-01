import React, { useState, useRef, useEffect } from 'react';
import { FaUpload, FaTrash, FaVideo, FaLink } from 'react-icons/fa';
import { construirUrlVideo } from '../../utils/videoUtils';
import './VideoUploader.css';

const VideoUploader = ({ 
    videos, 
    previewUrls, 
    uploading, 
    onVideoUpload, 
    onVideoUrlAdd,
    onRemoveVideo, 
    disabled = false 
}) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [showUrlInput, setShowUrlInput] = useState(false);
    const [urlInput, setUrlInput] = useState('');
    const [videoThumbnails, setVideoThumbnails] = useState({});
    const fileInputRef = useRef(null);
    const videoRefs = useRef({});

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!disabled && !uploading) {
            setIsDragOver(true);
        }
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        
        if (disabled || uploading) return;

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const syntheticEvent = {
                target: {
                    files: files
                }
            };
            onVideoUpload(syntheticEvent);
        }
    };

    const handleClick = () => {
        if (!disabled && !uploading) {
            fileInputRef.current?.click();
        }
    };

    const handleUrlSubmit = (e) => {
        e.preventDefault();
        if (urlInput.trim()) {
            onVideoUrlAdd(urlInput.trim());
            setUrlInput('');
            setShowUrlInput(false);
        }
    };

    // Generar thumbnail del primer frame del video usando un elemento video oculto
    const generateVideoThumbnail = (videoUrl, videoId) => {
        return new Promise((resolve) => {
            const videoElement = document.createElement('video');
            videoElement.muted = true;
            videoElement.playsInline = true;
            videoElement.preload = 'metadata';
            videoElement.style.display = 'none';
            document.body.appendChild(videoElement);
            
            const handleLoadedMetadata = () => {
                videoElement.currentTime = 0.1; // Ir al primer frame
            };
            
            const handleSeeked = () => {
                try {
                    const canvas = document.createElement('canvas');
                    const width = videoElement.videoWidth || 320;
                    const height = videoElement.videoHeight || 240;
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(videoElement, 0, 0, width, height);
                    const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.8);
                    setVideoThumbnails(prev => ({ ...prev, [videoId]: thumbnailUrl }));
                    cleanup();
                    resolve(thumbnailUrl);
                } catch (error) {
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.warn('Error generando thumbnail:', error);
                    }
                    cleanup();
                    resolve(null);
                }
            };
            
            const handleError = () => {
                cleanup();
                resolve(null);
            };
            
            const cleanup = () => {
                videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
                videoElement.removeEventListener('seeked', handleSeeked);
                videoElement.removeEventListener('error', handleError);
                videoElement.src = '';
                document.body.removeChild(videoElement);
            };
            
            videoElement.addEventListener('loadedmetadata', handleLoadedMetadata);
            videoElement.addEventListener('seeked', handleSeeked);
            videoElement.addEventListener('error', handleError);
            
            videoElement.src = videoUrl;
        });
    };

    // Efecto para generar thumbnails de videos locales que aún no tienen thumbnail
    useEffect(() => {
        const loadThumbnails = async () => {
            for (let index = 0; index < videos.length; index++) {
                const video = videos[index];
                if (video.es_url_externa) continue;
                
                const videoId = video.id || `temp-${index}`;
                
                // Si ya tiene thumbnail generado, no hacer nada
                if (videoThumbnails[videoId]) continue;
                
                // Si previewUrls tiene un data URL (thumbnail ya generado), no generar otro
                const previewUrl = previewUrls[index];
                if (previewUrl && previewUrl.startsWith('data:image')) {
                    continue;
                }
                
                // Solo generar thumbnail si tenemos una URL del video
                const videoUrl = previewUrl || construirUrlVideo(video.ruta);
                if (!videoUrl || videoUrl.startsWith('data:')) continue;
                
                // Intentar generar thumbnail desde la URL del video
                try {
                    await generateVideoThumbnail(videoUrl, videoId);
                } catch (error) {
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.warn(`No se pudo generar thumbnail para video ${videoId}:`, error);
                    }
                }
            }
        };

        if (videos.length > 0) {
            loadThumbnails();
        }
    }, [videos, previewUrls]);

    const getVideoThumbnail = (video, index) => {
        if (video.es_url_externa) {
            if (video.thumbnail) {
                return video.thumbnail;
            }
            // YouTube thumbnail
            if (video.url_externa && video.url_externa.includes('youtube.com')) {
                const videoId = video.url_externa.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
                if (videoId) {
                    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
                }
            }
            // Vimeo thumbnail
            if (video.url_externa && video.url_externa.includes('vimeo.com')) {
                const videoId = video.url_externa.match(/vimeo\.com\/(?:.*\/)?(\d+)/)?.[1];
                if (videoId) {
                    return `https://vumbnail.com/${videoId}.jpg`;
                }
            }
            return null;
        }
        
        // Para videos locales:
        // 1. Verificar si previewUrls tiene un data URL (thumbnail generado)
        const previewUrl = previewUrls[index];
        if (previewUrl && previewUrl.startsWith('data:image')) {
            return previewUrl;
        }
        
        // 2. Verificar si hay un thumbnail generado dinámicamente
        const videoId = video.id || index;
        if (videoThumbnails[videoId]) {
            return videoThumbnails[videoId];
        }
        
        // 3. Si no hay thumbnail, intentar generar uno desde la URL del video
        if (previewUrl && !previewUrl.startsWith('data:')) {
            // El efecto se encargará de generar el thumbnail
            return null;
        }
        
        return null;
    };

    return (
        <div className="video-upload-container">
            <div className="video-upload-actions">
                <div 
                    className={`video-upload-area ${isDragOver ? 'drag-over' : ''} ${uploading ? 'uploading' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleClick}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        onChange={onVideoUpload}
                        disabled={disabled || uploading}
                        id="video-upload"
                        style={{ display: 'none' }}
                    />
                    <div className={`upload-button ${disabled || uploading ? 'disabled' : ''}`}>
                        <FaUpload />
                        {uploading ? 'Subiendo...' : 'Subir Video'}
                    </div>
                    <p className="upload-hint">
                        {isDragOver ? 'Suelta el video aquí' : 'Arrastra y suelta un video aquí o haz clic para seleccionar'}
                    </p>
                    <p className="upload-formats">
                        Formatos: MP4, WebM, OGG, MOV, AVI. Máximo 50MB.
                    </p>
                </div>

                <button
                    type="button"
                    className="btn-add-url"
                    onClick={() => setShowUrlInput(!showUrlInput)}
                    disabled={disabled || uploading}
                >
                    <FaLink />
                    {showUrlInput ? 'Cancelar' : 'Agregar URL Externa'}
                </button>
            </div>

            {showUrlInput && (
                <form onSubmit={handleUrlSubmit} className="url-input-form">
                    <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="URL de YouTube, Vimeo, etc."
                        className="url-input"
                        disabled={disabled || uploading}
                    />
                    <button
                        type="submit"
                        className="btn-submit-url"
                        disabled={disabled || uploading || !urlInput.trim()}
                    >
                        Agregar
                    </button>
                </form>
            )}

            {videos.length > 0 && (
                <div className="video-preview-container">
                    <h4>Videos ({videos.length}):</h4>
                    <div className="video-grid">
                        {videos.map((video, index) => {
                            const thumbnail = getVideoThumbnail(video, index);
                            const videoId = video.id || index;
                            return (
                                <div key={videoId} className="video-preview-item">
                                    {thumbnail ? (
                                        <img 
                                            src={thumbnail} 
                                            alt={video.titulo || `Video ${index + 1}`}
                                            className="video-thumbnail"
                                            onError={(e) => {
                                                // Si falla la carga de la imagen, mostrar placeholder
                                                e.target.style.display = 'none';
                                                const nextSibling = e.target.nextElementSibling;
                                                if (nextSibling) {
                                                    nextSibling.style.display = 'flex';
                                                }
                                            }}
                                        />
                                    ) : null}
                                    <div 
                                        className="video-placeholder"
                                        style={{ display: thumbnail ? 'none' : 'flex' }}
                                    >
                                        <FaVideo />
                                        {!video.es_url_externa && (
                                            <span className="video-placeholder-text">Video</span>
                                        )}
                                    </div>
                                    {video.es_url_externa && (
                                        <div className="video-external-badge">
                                            <FaLink />
                                        </div>
                                    )}
                                    <div className="video-info">
                                        <p className="video-title">
                                            {video.titulo || (video.es_url_externa ? 'Video Externo' : video.nombre_archivo || `Video ${index + 1}`)}
                                        </p>
                                        {video.es_url_externa && video.url_externa && (
                                            <p className="video-url">{video.url_externa}</p>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        className="remove-video-btn"
                                        onClick={() => onRemoveVideo(index)}
                                        disabled={disabled}
                                        title="Eliminar video"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VideoUploader;

