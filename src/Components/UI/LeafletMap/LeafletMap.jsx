import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LeafletMap.css';

const LeafletMap = ({ embedUrl, latitud, longitud, width = "100%", height = "600px", title = "Ubicación en el mapa" }) => {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const [mapError, setMapError] = useState(false);

    // Función para extraer coordenadas de la URL de Google Maps
    const extractCoordinatesFromGoogleMapsUrl = (url) => {
        if (!url) return null;

        try {
            // Si es código HTML de iframe, extraer la URL del src
            let cleanUrl = url;
            if (url.includes('<iframe') && url.includes('src=')) {
                const srcMatch = url.match(/src="([^"]+)"/);
                if (srcMatch) {
                    cleanUrl = srcMatch[1];
                }
            }

            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.log('URL limpia para extraer coordenadas:', cleanUrl);
            }

            // Método 1: Extraer del parámetro pb con múltiples patrones
            // Patrón para coordenadas en formato pb (más preciso)
            const pbPatterns = [
                /!2d(-?\d+\.?\d*)!3d(-?\d+\.?\d*)/,  // Formato: !2d-65.009184!3d-32.342146
                /!3d(-?\d+\.?\d*)!2d(-?\d+\.?\d*)/,  // Formato alternativo
                /pb=!1m\d+!1m\d+!1m3!1d([^!]+)!2d([^!]+)!3d([^!]+)/, // Formato completo pb
            ];

            for (const pattern of pbPatterns) {
                const match = cleanUrl.match(pattern);
                if (match) {
                    let lat, lng;
                    
                    if (pattern.source.includes('!2d.*!3d')) {
                        // Formato !2d-65.009184!3d-32.342146
                        lng = parseFloat(match[1]);
                        lat = parseFloat(match[2]);
                    } else if (pattern.source.includes('!3d.*!2d')) {
                        // Formato alternativo
                        lat = parseFloat(match[1]);
                        lng = parseFloat(match[2]);
                    } else {
                        // Formato pb completo
                        lat = parseFloat(match[3]);
                        lng = parseFloat(match[2]);
                    }
                    
                    if (!isNaN(lat) && !isNaN(lng)) {
                        if (import.meta.env.VITE_APP_DEBUG === 'true') {
                            console.log('Coordenadas extraídas:', { lat, lng });
                        }
                        return { lat, lng };
                    }
                }
            }

            // Método 2: Extraer de formato @lat,lng
            const coordMatch = cleanUrl.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
            if (coordMatch) {
                const lat = parseFloat(coordMatch[1]);
                const lng = parseFloat(coordMatch[2]);
                if (!isNaN(lat) && !isNaN(lng)) {
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.log('Coordenadas extraídas (formato @):', { lat, lng });
                    }
                    return { lat, lng };
                }
            }

            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.log('No se pudieron extraer coordenadas de la URL');
            }
            return null;
        } catch (error) {
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.error('Error al extraer coordenadas:', error);
            }
            return null;
        }
    };

    useEffect(() => {
        try {
            // Limpiar mapa anterior si existe
            if (mapInstanceRef.current) {
                try {
                    mapInstanceRef.current.remove();
                } catch (error) {
                    console.error('Error al limpiar mapa anterior:', error);
                }
                mapInstanceRef.current = null;
            }

            // Crear nuevo mapa solo si tenemos coordenadas
            if (mapRef.current) {
                let coords = null;
                
                // Prioridad 1: Coordenadas directas (más precisas)
                if (latitud && longitud && !isNaN(parseFloat(latitud)) && !isNaN(parseFloat(longitud))) {
                    coords = {
                        lat: parseFloat(latitud),
                        lng: parseFloat(longitud)
                    };
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.log('Usando coordenadas directas:', coords);
                    }
                }
                // Prioridad 2: Extraer de URL de Google Maps
                else if (embedUrl) {
                    coords = extractCoordinatesFromGoogleMapsUrl(embedUrl);
                    if (coords && import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.log('Coordenadas extraídas de URL:', coords);
                    }
                }
                
                if (coords) {
                    // Configurar iconos de Leaflet
                    delete L.Icon.Default.prototype._getIconUrl;
                    L.Icon.Default.mergeOptions({
                        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                    });

                    const map = L.map(mapRef.current).setView([coords.lat, coords.lng], 16);
                    mapInstanceRef.current = map;

                    // Cargar tiles de OpenStreetMap
                    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                        maxZoom: 19,
                    }).addTo(map);

                    // Agregar marcador en la ubicación específica
                    L.marker([coords.lat, coords.lng])
                        .addTo(map)
                        .bindPopup(`
                            <div class="location-popup">
                                <h4>📍 Ubicación de la propiedad</h4>
                                <p><strong>Coordenadas:</strong> ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}</p>
                                <div class="popup-actions">
                                    <a href="https://www.google.com/maps?q=${coords.lat},${coords.lng}" target="_blank" class="popup-link">
                                        Ver en Google Maps
                                    </a>
                                </div>
                            </div>
                        `);

                    setMapError(false);
                } else {
                    setMapError(true);
                }
            }
        } catch (error) {
            console.error('Error general en LeafletMap:', error);
            setMapError(true);
        }

        // Limpiar al desmontar
        return () => {
            if (mapInstanceRef.current) {
                try {
                    mapInstanceRef.current.remove();
                } catch (error) {
                    console.error('Error al limpiar el mapa:', error);
                }
                mapInstanceRef.current = null;
            }
        };
    }, [embedUrl, latitud, longitud]);

    if (!embedUrl && (!latitud || !longitud)) {
        return (
            <div className="leaflet-map-error" style={{ width, height }}>
                <div className="error-content">
                    <span className="error-icon">🗺️</span>
                    <p>No se proporcionó ubicación (coordenadas o URL)</p>
                </div>
            </div>
        );
    }

    if (mapError) {
        return (
            <div className="leaflet-map-error" style={{ width, height }}>
                <div className="error-content">
                    <span className="error-icon">⚠️</span>
                    <p>Error al cargar el mapa. Verifica que la URL de ubicación sea válida.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="leaflet-map-container" style={{ width, height }}>
            <div 
                ref={mapRef} 
                className="leaflet-map"
                style={{ width: "100%", height: "100%" }}
            />
        </div>
    );
};

export default LeafletMap;
