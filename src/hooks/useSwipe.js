import { useRef, useEffect } from 'react';

/**
 * Hook para detectar gestos de swipe (deslizar) en dispositivos táctiles
 * @param {Object} options - Opciones del hook
 * @param {Function} options.onSwipeLeft - Callback cuando se desliza a la izquierda
 * @param {Function} options.onSwipeRight - Callback cuando se desliza a la derecha
 * @param {Function} options.onSwipeUp - Callback cuando se desliza hacia arriba
 * @param {Function} options.onSwipeDown - Callback cuando se desliza hacia abajo
 * @param {number} options.threshold - Distancia mínima en píxeles para considerar un swipe (default: 50)
 * @param {number} options.velocityThreshold - Velocidad mínima para considerar un swipe (default: 0.3)
 * @returns {Object} - Ref para el elemento y funciones de control
 */
export const useSwipe = ({
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    threshold = 50,
    velocityThreshold = 0.3
}) => {
    const elementRef = useRef(null);
    const touchStartRef = useRef(null);
    const touchEndRef = useRef(null);
    
    const minSwipeDistance = threshold;
    
    const onTouchStart = (e) => {
        touchEndRef.current = null; // También el final de la línea
        touchStartRef.current = e.touches[0].clientX;
    };
    
    const onTouchMove = (e) => {
        touchEndRef.current = e.touches[0].clientX;
    };
    
    const onTouchEnd = () => {
        if (!touchStartRef.current || !touchEndRef.current) return;
        
        const distance = touchStartRef.current - touchEndRef.current;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        
        if (isLeftSwipe && onSwipeLeft) {
            onSwipeLeft();
        }
        if (isRightSwipe && onSwipeRight) {
            onSwipeRight();
        }
        
        // Reset
        touchStartRef.current = null;
        touchEndRef.current = null;
    };
    
    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;
        
        element.addEventListener('touchstart', onTouchStart);
        element.addEventListener('touchmove', onTouchMove);
        element.addEventListener('touchend', onTouchEnd);
        
        return () => {
            element.removeEventListener('touchstart', onTouchStart);
            element.removeEventListener('touchmove', onTouchMove);
            element.removeEventListener('touchend', onTouchEnd);
        };
    }, [onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown]);
    
    return elementRef;
};

