import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './PropertiesMap.css';
import { getMonedaSymbol } from '../../../constants/database';

const PropertiesMap = ({ propiedades = [], center = [-32.347, -65.019], zoom = 13, height = "500px" }) => {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const [mapError, setMapError] = useState(false);

    // Si no hay propiedades, no renderizar nada
    if (!propiedades || propiedades.length === 0) {
        return (
            <div className="mapa-placeholder">
                <p>No hay propiedades para mostrar en el mapa.</p>
            </div>
        );
    }

    // Función para formatear precio con moneda
    const formatearPrecio = (precio, moneda) => {
        if (!precio) return 'Consultar';
        
        // Convertir a número entero para quitar decimales
        const precioEntero = Math.round(parseFloat(precio));
        
        // Formatear con separadores de miles pero sin decimales
        const precioFormateado = precioEntero.toLocaleString('es-AR', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        // Obtener símbolo de moneda usando las constantes
        let simbolo = getMonedaSymbol(moneda?.toUpperCase());
        
        // Mejorar los símbolos de moneda para mayor claridad
        if (moneda?.toUpperCase() === 'USD') {
            simbolo = 'U$S';
        } else if (moneda?.toUpperCase() === 'ARS') {
            simbolo = 'ARS$';
        }
        
        return `${simbolo} ${precioFormateado}`;
    };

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

            // Método 1: Extraer del parámetro pb con múltiples patrones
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
                    return { lat, lng };
                }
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
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.error('Error al limpiar mapa anterior:', error);
                    }
                }
                mapInstanceRef.current = null;
            }

            // Crear nuevo mapa
            if (mapRef.current) {
                // Configurar iconos de Leaflet
                delete L.Icon.Default.prototype._getIconUrl;
                L.Icon.Default.mergeOptions({
                    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                });

                const map = L.map(mapRef.current).setView(center, zoom);
                mapInstanceRef.current = map;

                // Cargar tiles de OpenStreetMap
                L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                    maxZoom: 19,
                }).addTo(map);

                // Agregar marcadores
                const markers = [];
                propiedades.forEach((propiedad) => {
                    let lat, lng;
                    
                    // Intentar obtener coordenadas de diferentes fuentes
                    if (propiedad.latitud && propiedad.longitud) {
                        // Si ya tiene campos latitud y longitud
                        lat = parseFloat(propiedad.latitud);
                        lng = parseFloat(propiedad.longitud);
                    }
                    
                    if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
                        // Crear características básicas para mostrar
                        const caracteristicasBasicas = [];
                        
                        if (propiedad.habitaciones) {
                            caracteristicasBasicas.push(`<span class="caracteristica">🛏️ ${propiedad.habitaciones} hab.</span>`);
                        }
                        if (propiedad.banos) {
                            caracteristicasBasicas.push(`<span class="caracteristica">🚿 ${propiedad.banos} baños</span>`);
                        }
                        if (propiedad.ambientes) {
                            caracteristicasBasicas.push(`<span class="caracteristica">🚪 ${propiedad.ambientes} amb.</span>`);
                        }
                        if (propiedad.ano_construccion) {
                            caracteristicasBasicas.push(`<span class="caracteristica">🏗️ ${propiedad.ano_construccion}</span>`);
                        }
                        
                        // Crear popup con información de la propiedad
                        const popupContent = `
                            <div class="property-popup">
                                <h4>${propiedad.titulo || 'Propiedad'}</h4>
                                <p><strong>Precio:</strong> ${formatearPrecio(propiedad.precio, propiedad.moneda)}</p>
                                <p><strong>Operación:</strong> ${propiedad.operacion || 'Venta'}</p>
                                <p><strong>Dirección:</strong> ${propiedad.direccion || 'No especificada'}</p>
                                ${propiedad.metros_cuadrados ? `<p><strong>Superficie:</strong> ${propiedad.metros_cuadrados} m²</p>` : ''}
                                ${caracteristicasBasicas.length > 0 ? `
                                    <div class="caracteristicas-basicas">
                                        ${caracteristicasBasicas.join(' ')}
                                    </div>
                                ` : ''}
                                <div class="popup-actions">
                                    <a href="/propiedades/${propiedad.id}" target="_blank" class="popup-link">
                                        Ver detalles
                                    </a>
                                </div>
                            </div>
                        `;

                        const marker = L.marker([lat, lng])
                            .addTo(map)
                            .bindPopup(popupContent);
                        
                        markers.push(marker);
                    }
                });

                // Ajustar la vista para mostrar todos los marcadores
                // Esperar a que el mapa esté completamente inicializado antes de hacer fitBounds
                if (markers.length > 0) {
                    // Verificar que el mapa esté válido y esperar a que esté listo
                    const adjustBounds = () => {
                        try {
                            // Verificar que el mapa aún existe y está válido
                            if (!mapInstanceRef.current || !map || map._destroyed) {
                                return;
                            }
                            
                            // Verificar que todos los marcadores estén válidos y tengan posición
                            const validMarkers = markers.filter(marker => {
                                try {
                                    if (!marker || marker._destroyed) {
                                        return false;
                                    }
                                    
                                    // Verificar que el marcador tenga una posición válida
                                    const latlng = marker.getLatLng ? marker.getLatLng() : (marker._latlng || null);
                                    if (!latlng || isNaN(latlng.lat) || isNaN(latlng.lng)) {
                                        return false;
                                    }
                                    
                                    return true;
                                } catch {
                                    return false;
                                }
                            });
                            
                            if (validMarkers.length === 0) {
                                return;
                            }
                            
                            // Crear el grupo solo con marcadores válidos
                            let group;
                            try {
                                group = new L.featureGroup(validMarkers);
                            } catch (error) {
                                // Si no se puede crear el grupo, salir silenciosamente
                                return;
                            }
                            
                            // Verificar que el grupo tenga bounds válidos
                            if (group && typeof group.getBounds === 'function') {
                                try {
                                    const bounds = group.getBounds();
                                    if (bounds && bounds.isValid && bounds.isValid()) {
                                        map.fitBounds(bounds.pad(0.1));
                                    }
                                } catch (boundsError) {
                                    // Si hay error al obtener bounds, salir silenciosamente
                                    // Esto puede ocurrir si el mapa está en proceso de desmontaje
                                    return;
                                }
                            }
                        } catch (error) {
                            // Silenciar errores completamente - pueden ocurrir durante la navegación
                            // cuando el componente se desmonta antes de que se complete la operación
                            // No es necesario mostrar estos errores ya que no afectan la funcionalidad
                        }
                    };
                    
                    // Esperar a que el mapa esté completamente cargado
                    map.whenReady(() => {
                        // Usar setTimeout para asegurar que el mapa y los marcadores estén completamente renderizados
                        setTimeout(adjustBounds, 200);
                    });
                }

                setMapError(false);
            }
        } catch (error) {
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.error('Error general en PropertiesMap:', error);
            }
            setMapError(true);
        }

        // Limpiar al desmontar
        return () => {
            if (mapInstanceRef.current) {
                try {
                    mapInstanceRef.current.remove();
                } catch (error) {
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.error('Error al limpiar el mapa:', error);
                    }
                }
                mapInstanceRef.current = null;
            }
        };
    }, [propiedades, center, zoom]);

    if (mapError) {
        return (
            <div className="map-error">
                <p>Error al cargar el mapa. Por favor, recarga la página.</p>
            </div>
        );
    }

    // Verificar que las propiedades sean válidas
    if (!Array.isArray(propiedades)) {
        return (
            <div className="map-error">
                <p>Error: datos de propiedades inválidos.</p>
            </div>
        );
    }

    return (
        <div className="properties-map-container">
            <div 
                ref={mapRef} 
                className="properties-map"
                style={{ width: "100%", height: height }}
            />
        </div>
    );
};

export default PropertiesMap;