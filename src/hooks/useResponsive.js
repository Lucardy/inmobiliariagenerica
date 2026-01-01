import { useState, useEffect } from 'react';

/**
 * Hook personalizado para detectar el tamaño de la ventana
 * @param {number} breakpoint - Punto de quiebre en píxeles (default: 768)
 * @returns {boolean} - true si es móvil, false si es desktop
 */
export const useResponsive = (breakpoint = 768) => {
    const [isMobile, setIsMobile] = useState(() => window.innerWidth <= breakpoint);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= breakpoint);
        };

        // Establecer estado inicial
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [breakpoint]);

    return isMobile;
};

