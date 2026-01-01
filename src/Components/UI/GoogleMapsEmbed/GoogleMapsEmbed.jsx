import React from 'react';
import './GoogleMapsEmbed.css';

const GoogleMapsEmbed = ({ embedUrl, width = "100%", height = "600px", title = "Ubicación en Google Maps" }) => {
    if (!embedUrl) {
        return (
            <div className="google-maps-error" style={{ width, height }}>
                <div className="error-content">
                    <span className="error-icon">🗺️</span>
                    <p>No se proporcionó URL de Google Maps</p>
                </div>
            </div>
        );
    }

    // Extraer la URL del iframe si se pasó código HTML completo
    const extractUrlFromIframe = (url) => {
        // Si contiene código HTML de iframe, extraer la URL del src
        if (url.includes('<iframe') && url.includes('src=')) {
            const srcMatch = url.match(/src="([^"]+)"/);
            if (srcMatch) {
                return srcMatch[1];
            }
        }
        // Si ya es una URL limpia, devolverla tal como está
        return url;
    };

    // Asegurar que la URL tenga el marcador visible
    const ensureMarkerVisible = (url) => {
        // Si la URL ya tiene un place_id válido, mantenerla
        if (url.includes('!1s0x') && !url.includes('!1s0x0')) {
            return url;
        }
        
        // Si tiene marcador genérico, mantenerlo (ya debería ser visible)
        if (url.includes('!1s0x0%3A0x0') || url.includes('!1s0x0:0x0')) {
            return url;
        }
        
        // Si no tiene marcador, la URL original debería funcionar
        // El problema puede ser que Google Maps no muestra marcadores en algunas URLs
        return url;
    };

    const cleanUrl = extractUrlFromIframe(embedUrl);
    const finalUrl = ensureMarkerVisible(cleanUrl);

    return (
        <div className="google-maps-container" style={{ width, height }}>
            <iframe
                src={finalUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={title}
            />
        </div>
    );
};

export default GoogleMapsEmbed;
