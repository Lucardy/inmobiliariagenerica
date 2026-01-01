import React from 'react';
import { FaVideo, FaPlay, FaLink } from 'react-icons/fa';
import { construirUrlVideo, obtenerEmbedVideo, obtenerThumbnailVideo } from '../../../../utils/videoUtils';
import './Videos.css';

const Videos = ({ videos = [] }) => {
    if (!videos || videos.length === 0) {
        return null;
    }

    const renderVideo = (video, index) => {
        const thumbnail = obtenerThumbnailVideo(video);
        const embedUrl = video.es_url_externa ? obtenerEmbedVideo(video) : null;
        const videoUrl = video.es_url_externa ? video.url_externa : construirUrlVideo(video.ruta);

        return (
            <div key={video.id || index} className="video-item">
                <div className="video-wrapper">
                    {video.es_url_externa && embedUrl ? (
                        // Video externo (YouTube, Vimeo) - usar iframe
                        <div className="video-embed-container">
                            <iframe
                                src={embedUrl}
                                title={video.titulo || `Video ${index + 1}`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="video-embed"
                            />
                        </div>
                    ) : (
                        // Video local - usar tag video
                        <div className="video-local-container">
                            <video
                                controls
                                className="video-player"
                                poster={thumbnail || undefined}
                            >
                                <source src={videoUrl} type={video.tipo || 'video/mp4'} />
                                Tu navegador no soporta el elemento de video.
                            </video>
                        </div>
                    )}
                </div>
                
                {(video.titulo || video.descripcion) && (
                    <div className="video-info">
                        {video.titulo && (
                            <h4 className="video-title">{video.titulo}</h4>
                        )}
                        {video.descripcion && (
                            <p className="video-description">{video.descripcion}</p>
                        )}
                        {video.es_url_externa && (
                            <a 
                                href={video.url_externa} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="video-external-link"
                            >
                                <FaLink />
                                Ver en {video.url_externa.includes('youtube') ? 'YouTube' : video.url_externa.includes('vimeo') ? 'Vimeo' : 'sitio original'}
                            </a>
                        )}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="propiedad-videos">
            <div className="videos-header">
                <FaVideo className="videos-icon" />
                <h3>Videos</h3>
                <span className="videos-count">({videos.length})</span>
            </div>
            
            <div className="videos-grid">
                {videos.map((video, index) => renderVideo(video, index))}
            </div>
        </div>
    );
};

export default Videos;

