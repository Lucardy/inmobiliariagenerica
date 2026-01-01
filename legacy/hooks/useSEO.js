import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../Components/SEO/SEO';

/**
 * Hook personalizado para gestionar SEO en cada página
 * @param {Object} seoConfig - Configuración de SEO
 * @returns {JSX.Element} Componente SEO
 */
export const useSEO = (seoConfig = {}) => {
    const location = useLocation();
    const baseUrl = 'https://inmobiliariacip.com.ar';
    
    // Construir URL completa
    const fullUrl = `${baseUrl}${location.pathname}${location.search}`;

    return (
        <SEO
            {...seoConfig}
            url={seoConfig.url || fullUrl}
        />
    );
};

export default useSEO;

