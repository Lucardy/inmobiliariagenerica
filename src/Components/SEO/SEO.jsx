import { useEffect } from 'react';
import { CONTACTO_INFO } from '../../constants/contacto';

/**
 * Componente SEO para gestionar meta tags dinámicos
 * @param {Object} props - Propiedades del componente
 * @param {string} props.title - Título de la página
 * @param {string} props.description - Descripción de la página
 * @param {string} props.keywords - Palabras clave (opcional)
 * @param {string} props.image - URL de la imagen para Open Graph (opcional)
 * @param {string} props.url - URL canónica de la página (opcional)
 * @param {string} props.type - Tipo de Open Graph (website, article, etc.) (opcional)
 * @param {Object} props.schema - Schema.org JSON-LD adicional (opcional)
 * @param {boolean} props.noindex - Si la página no debe ser indexada (opcional)
 */
const SEO = ({
    title = 'Inmobiliaria CIP | Propiedades en Venta y Alquiler en Carpintería',
    description = 'Inmobiliaria CIP en Carpintería - Tu asesor inmobiliario de confianza. Propiedades en venta y alquiler. Casas, departamentos, terrenos y más en Carpintería y zona.',
    keywords = 'inmobiliaria CIP, inmobiliaria Carpintería, propiedades Carpintería, casas en venta Carpintería, departamentos alquiler Carpintería, terrenos Carpintería, inmobiliaria San Luis',
    image = 'https://inmobiliariacip.com.ar/logo-cip.png',
    url = typeof window !== 'undefined' ? window.location.href : 'https://inmobiliariacip.com.ar',
    type = 'website',
    schema = null,
    noindex = false
}) => {
    const baseUrl = 'https://inmobiliariacip.com.ar';
    const siteName = 'Inmobiliaria CIP';
    const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

    useEffect(() => {
        // Actualizar título
        document.title = fullTitle;

        // Función para actualizar o crear meta tag
        const updateMetaTag = (name, content, isProperty = false) => {
            const attribute = isProperty ? 'property' : 'name';
            let meta = document.querySelector(`meta[${attribute}="${name}"]`);
            
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute(attribute, name);
                document.head.appendChild(meta);
            }
            meta.setAttribute('content', content);
        };

        // Meta tags básicos
        updateMetaTag('description', description);
        updateMetaTag('keywords', keywords);
        updateMetaTag('author', 'Inmobiliaria CIP');
        updateMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow');
        
        // Canonical URL
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', url);

        // Asegurar que la imagen tenga URL absoluta
        const imageUrl = image.startsWith('http') 
            ? image 
            : image.startsWith('/') 
                ? `${baseUrl}${image}`
                : `${baseUrl}/${image}`;

        // Open Graph
        updateMetaTag('og:title', fullTitle, true);
        updateMetaTag('og:description', description, true);
        updateMetaTag('og:image', imageUrl, true);
        updateMetaTag('og:image:url', imageUrl, true); // Algunos servicios requieren esto
        updateMetaTag('og:image:secure_url', imageUrl, true); // Para HTTPS
        updateMetaTag('og:image:type', 'image/png', true); // Tipo de imagen
        updateMetaTag('og:image:width', '1200', true); // Ancho recomendado para Facebook
        updateMetaTag('og:image:height', '630', true); // Alto recomendado para Facebook
        updateMetaTag('og:image:alt', fullTitle, true); // Texto alternativo
        updateMetaTag('og:url', url, true);
        updateMetaTag('og:type', type, true);
        updateMetaTag('og:site_name', siteName, true);
        updateMetaTag('og:locale', 'es_AR', true);

        // Twitter Cards
        updateMetaTag('twitter:card', 'summary_large_image');
        updateMetaTag('twitter:title', fullTitle);
        updateMetaTag('twitter:description', description);
        updateMetaTag('twitter:image', imageUrl);
        updateMetaTag('twitter:image:src', imageUrl); // Algunos servicios requieren esto
        updateMetaTag('twitter:image:alt', fullTitle); // Texto alternativo

        // Schema.org JSON-LD
        // Remover solo los schemas dinámicos (no los base del index.html)
        const removeDynamicSchemas = () => {
            const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
            existingScripts.forEach(script => {
                try {
                    const data = JSON.parse(script.textContent);
                    // Remover solo schemas dinámicos (RealEstateListing, BreadcrumbList, etc.)
                    // Mantener los schemas base (RealEstateAgent y WebSite del index.html)
                    if (data['@type'] === 'RealEstateListing' || 
                        data['@type'] === 'BreadcrumbList' ||
                        (Array.isArray(data) && data.some(item => item['@type'] === 'RealEstateListing' || item['@type'] === 'BreadcrumbList'))) {
                        script.remove();
                    }
                } catch (e) {
                    // Si no es JSON válido, mantenerlo
                }
            });
        };

        removeDynamicSchemas();

        // Agregar schema adicional si se proporciona
        if (schema) {
            // Si es un array, agregar cada schema por separado
            const schemas = Array.isArray(schema) ? schema : [schema];
            schemas.forEach(schemaData => {
                const schemaScript = document.createElement('script');
                schemaScript.type = 'application/ld+json';
                schemaScript.textContent = JSON.stringify(schemaData);
                document.head.appendChild(schemaScript);
            });
        }

        // Cleanup
        return () => {
            // No limpiar los meta tags base, solo los dinámicos
        };
    }, [title, description, keywords, image, url, type, schema, noindex, fullTitle]);

    return null; // Este componente no renderiza nada
};

export default SEO;

