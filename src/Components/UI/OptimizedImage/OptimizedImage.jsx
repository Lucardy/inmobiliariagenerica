import React, { useState, useEffect, useRef } from 'react';
import { construirUrlImagen, obtenerPlaceholder } from '../../../utils/imageUtils';
import Skeleton from '../Skeleton/Skeleton';
import './OptimizedImage.css';

/**
 * Componente de imagen optimizada con lazy loading, placeholder y manejo de errores
 * 
 * @param {string} src - Ruta o URL de la imagen
 * @param {string} alt - Texto alternativo
 * @param {string} className - Clases CSS adicionales
 * @param {boolean} lazy - Si debe usar lazy loading (default: true)
 * @param {string} placeholder - Tipo de placeholder a usar
 * @param {Function} onError - Callback cuando hay error
 * @param {Function} onLoad - Callback cuando la imagen carga
 * @param {string} type - Tipo de imagen ('propiedades', 'banners', etc.)
 * @param {Object} sizes - Tamaños para srcset (opcional)
 * @param {boolean} blurUp - Si debe usar blur-up technique (default: false)
 * @param {string} aspectRatio - Aspect ratio para mantener espacio (ej: "16/9")
 * @param {Object} rest - Props adicionales para el elemento img
 */
const OptimizedImage = ({
    src,
    alt = '',
    className = '',
    lazy = true,
    placeholder: placeholderType = 'propiedad',
    onError: onErrorCallback,
    onLoad: onLoadCallback,
    type = 'propiedades',
    sizes = null,
    blurUp = false,
    aspectRatio = null,
    ...rest
}) => {
    const [imageSrc, setImageSrc] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [isInView, setIsInView] = useState(!lazy);
    const [blurDataUrl, setBlurDataUrl] = useState(null);
    const imgRef = useRef(null);
    const observerRef = useRef(null);

    // Construir URL de la imagen
    useEffect(() => {
        if (!src) {
            setImageSrc(obtenerPlaceholder(placeholderType));
            setHasError(true);
            setIsLoading(false);
            return;
        }

        // Si ya es una URL completa, usarla directamente
        if (src.startsWith('http') || src.startsWith('data:')) {
            setImageSrc(src);
            return;
        }

        // Construir URL usando imageUtils
        const url = construirUrlImagen(src, type);
        setImageSrc(url);
    }, [src, type, placeholderType]);

    // Intersection Observer para lazy loading
    useEffect(() => {
        if (!lazy || isInView) return;

        const options = {
            root: null,
            rootMargin: '50px', // Cargar 50px antes de que sea visible
            threshold: 0.01
        };

        observerRef.current = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    if (observerRef.current && imgRef.current) {
                        observerRef.current.unobserve(imgRef.current);
                    }
                }
            });
        }, options);

        if (imgRef.current) {
            observerRef.current.observe(imgRef.current);
        }

        return () => {
            if (observerRef.current && imgRef.current) {
                observerRef.current.unobserve(imgRef.current);
            }
        };
    }, [lazy, isInView]);

    // Generar blur data URL para blur-up technique
    useEffect(() => {
        if (blurUp && imageSrc && !blurDataUrl) {
            // Crear una imagen pequeña para el blur
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = 20;
                    canvas.height = 20;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, 20, 20);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.1);
                    setBlurDataUrl(dataUrl);
                } catch (error) {
                    // Si falla, simplemente no usar blur
                    if (import.meta.env.VITE_APP_DEBUG === 'true') {
                        console.warn('No se pudo generar blur data URL:', error);
                    }
                }
            };
            img.src = imageSrc;
        }
    }, [blurUp, imageSrc, blurDataUrl]);

    const handleLoad = (e) => {
        setIsLoading(false);
        if (onLoadCallback) {
            onLoadCallback(e);
        }
    };

    const handleError = (e) => {
        setIsLoading(false);
        setHasError(true);
        
        // Intentar usar placeholder
        const placeholderUrl = obtenerPlaceholder(placeholderType);
        if (e.target.src !== placeholderUrl) {
            e.target.src = placeholderUrl;
        }
        
        if (onErrorCallback) {
            onErrorCallback(e);
        }
    };

    // Si hay error, mostrar placeholder
    if (hasError && imageSrc === obtenerPlaceholder(placeholderType)) {
        return (
            <div 
                className={`optimized-image-container optimized-image-error ${className}`}
                style={aspectRatio ? { aspectRatio } : {}}
            >
                <img
                    src={obtenerPlaceholder(placeholderType)}
                    alt={alt}
                    className="optimized-image"
                    {...rest}
                />
            </div>
        );
    }

    // Construir srcset si se proporcionan sizes
    const srcset = sizes ? Object.entries(sizes)
        .map(([width, url]) => `${url} ${width}w`)
        .join(', ') : null;

    return (
        <div 
            className={`optimized-image-container ${className}`}
            style={aspectRatio ? { aspectRatio } : {}}
            ref={imgRef}
        >
            {/* Skeleton mientras carga */}
            {isLoading && (
                <div className="optimized-image-skeleton">
                    <Skeleton variant="rectangular" height="100%" />
                </div>
            )}

            {/* Blur placeholder para blur-up technique */}
            {blurUp && blurDataUrl && isLoading && (
                <div 
                    className="optimized-image-blur"
                    style={{ backgroundImage: `url(${blurDataUrl})` }}
                />
            )}

            {/* Imagen real */}
            {isInView && imageSrc && (
                <img
                    src={imageSrc}
                    srcSet={srcset || undefined}
                    sizes={sizes ? Object.keys(sizes).map(w => `${w}px`).join(', ') : undefined}
                    alt={alt}
                    className={`optimized-image ${isLoading ? 'optimized-image-loading' : ''} ${blurUp && blurDataUrl ? 'optimized-image-blur-up' : ''}`}
                    loading={lazy ? 'lazy' : 'eager'}
                    onLoad={handleLoad}
                    onError={handleError}
                    {...rest}
                />
            )}

            {/* Placeholder mientras no está en viewport (lazy loading) */}
            {!isInView && lazy && (
                <div className="optimized-image-placeholder">
                    <Skeleton variant="rectangular" height="100%" />
                </div>
            )}
        </div>
    );
};

export default OptimizedImage;


