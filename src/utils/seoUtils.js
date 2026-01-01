import { CONTACTO_INFO } from '../constants/contacto';

/**
 * Genera schema.org para una propiedad inmobiliaria
 * @param {Object} propiedad - Objeto de la propiedad
 * @param {Function} formatearPrecio - Función para formatear precio
 * @returns {Object} Schema.org JSON-LD
 */
export const generarSchemaPropiedad = (propiedad, formatearPrecio) => {
    const baseUrl = 'https://inmobiliariacip.com.ar';
    const precio = formatearPrecio ? formatearPrecio(propiedad.precio, propiedad.moneda) : `${propiedad.moneda} ${propiedad.precio}`;
    
    // Determinar el tipo de operación
    const operacion = propiedad.operacion?.toLowerCase() || 'venta';
    const tipoOperacion = operacion === 'alquiler' ? 'RentAction' : 'SellAction';
    
    // Construir dirección completa
    const direccion = [
        propiedad.direccion,
        propiedad.barrio,
        propiedad.ciudad,
        propiedad.provincia || 'San Luis',
        'Argentina'
    ].filter(Boolean).join(', ');

    // Construir URL de la imagen principal
    const imagenPrincipal = propiedad.imagen_principal 
        ? `${baseUrl}/api/uploads/propiedades/${propiedad.imagen_principal}`
        : `${baseUrl}/logo-cip.png`;

    // Construir schema base
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'RealEstateListing',
        'name': propiedad.titulo || 'Propiedad en Carpintería',
        'description': propiedad.descripcion || `Propiedad en ${propiedad.ciudad || 'Carpintería'}, ${propiedad.provincia || 'San Luis'}`,
        'url': `${baseUrl}/propiedades/${propiedad.id}`,
        'image': imagenPrincipal,
        'address': {
            '@type': 'PostalAddress',
            'streetAddress': propiedad.direccion || '',
            'addressLocality': propiedad.ciudad || propiedad.barrio || 'Carpintería',
            'addressRegion': propiedad.provincia || 'San Luis',
            'addressCountry': 'AR'
        },
        'offers': {
            '@type': 'Offer',
            'price': propiedad.precio,
            'priceCurrency': propiedad.moneda === 'USD' ? 'USD' : 'ARS',
            'availability': 'https://schema.org/InStock',
            'url': `${baseUrl}/propiedades/${propiedad.id}`,
            'seller': {
                '@type': 'RealEstateAgent',
                'name': CONTACTO_INFO.NOMBRE_EMPRESA,
                'url': baseUrl,
                'telephone': CONTACTO_INFO.TELEFONO_FIJO_1,
                'email': CONTACTO_INFO.EMAIL
            }
        }
    };

    // Agregar campos opcionales solo si existen
    if (propiedad.latitud && propiedad.longitud) {
        schema.geo = {
            '@type': 'GeoCoordinates',
            'latitude': parseFloat(propiedad.latitud),
            'longitude': parseFloat(propiedad.longitud)
        };
    }

    if (propiedad.ambientes) {
        schema.numberOfRooms = propiedad.ambientes;
    }

    if (propiedad.superficie_total) {
        schema.floorSize = {
            '@type': 'QuantitativeValue',
            'value': propiedad.superficie_total,
            'unitCode': 'MTK'
        };
    }

    if (propiedad.antiguedad) {
        const yearBuilt = new Date().getFullYear() - parseInt(propiedad.antiguedad);
        if (!isNaN(yearBuilt) && yearBuilt > 1900) {
            schema.yearBuilt = yearBuilt;
        }
    }

    return schema;
};

/**
 * Genera schema.org para breadcrumbs
 * @param {Array} items - Array de items del breadcrumb [{name, url}]
 * @returns {Object} Schema.org JSON-LD para BreadcrumbList
 */
export const generarSchemaBreadcrumbs = (items) => {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': items.map((item, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'name': item.name,
            'item': item.url
        }))
    };
};

/**
 * Genera schema.org para la organización (RealEstateAgent)
 * @returns {Object} Schema.org JSON-LD
 */
export const generarSchemaOrganizacion = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        'name': CONTACTO_INFO.NOMBRE_EMPRESA,
        'description': 'Inmobiliaria especializada en propiedades en venta y alquiler en Carpintería y zona. Tu asesor inmobiliario de confianza.',
        'url': 'https://inmobiliariacip.com.ar',
        'logo': 'https://inmobiliariacip.com.ar/logo-cip.png',
        'image': 'https://inmobiliariacip.com.ar/logo-cip.png',
        'telephone': CONTACTO_INFO.TELEFONO_FIJO_1,
        'email': CONTACTO_INFO.EMAIL,
        'address': {
            '@type': 'PostalAddress',
            'streetAddress': CONTACTO_INFO.DIRECCION.CALLE,
            'addressLocality': CONTACTO_INFO.DIRECCION.LOCALIDAD,
            'addressRegion': CONTACTO_INFO.DIRECCION.PROVINCIA,
            'addressCountry': CONTACTO_INFO.DIRECCION.PAIS
        },
        'geo': {
            '@type': 'GeoCoordinates',
            'latitude': CONTACTO_INFO.COORDENADAS.LATITUD,
            'longitude': CONTACTO_INFO.COORDENADAS.LONGITUD
        },
        'areaServed': {
            '@type': 'City',
            'name': CONTACTO_INFO.DIRECCION.LOCALIDAD
        },
        'serviceType': ['Venta de Propiedades', 'Alquiler de Propiedades', 'Asesoría Inmobiliaria', 'Tasaciones', 'Gestión Legal'],
        'sameAs': [
            CONTACTO_INFO.REDES_SOCIALES.FACEBOOK,
            CONTACTO_INFO.REDES_SOCIALES.INSTAGRAM,
            CONTACTO_INFO.REDES_SOCIALES.TWITTER,
            CONTACTO_INFO.REDES_SOCIALES.YOUTUBE
        ],
        'openingHours': [
            'Mo-Fr 09:30-13:00,17:00-20:00',
            'Sa 10:00-13:00'
        ],
        'priceRange': '$$'
    };
};

/**
 * Genera schema.org para el sitio web
 * @returns {Object} Schema.org JSON-LD
 */
export const generarSchemaWebSite = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Inmobiliaria CIP',
        'url': 'https://inmobiliariacip.com.ar',
        'description': 'Inmobiliaria CIP en Carpintería - Propiedades en venta y alquiler',
        'potentialAction': {
            '@type': 'SearchAction',
            'target': {
                '@type': 'EntryPoint',
                'urlTemplate': 'https://inmobiliariacip.com.ar/propiedades?q={search_term_string}'
            },
            'query-input': 'required name=search_term_string'
        },
        'publisher': {
            '@type': 'RealEstateAgent',
            'name': CONTACTO_INFO.NOMBRE_EMPRESA
        }
    };
};

/**
 * Genera título SEO optimizado para una propiedad
 * @param {Object} propiedad - Objeto de la propiedad
 * @returns {string} Título optimizado
 */
export const generarTituloPropiedad = (propiedad) => {
    const tipo = propiedad.tipo_propiedad?.nombre || 'Propiedad';
    const operacion = propiedad.operacion === 'alquiler' ? 'Alquiler' : 'Venta';
    const ubicacion = propiedad.ciudad || propiedad.barrio || 'Carpintería';
    
    return `${tipo} en ${operacion} en ${ubicacion} | Inmobiliaria CIP`;
};

/**
 * Genera descripción SEO optimizada para una propiedad
 * @param {Object} propiedad - Objeto de la propiedad
 * @param {Function} formatearPrecio - Función para formatear precio
 * @returns {string} Descripción optimizada
 */
export const generarDescripcionPropiedad = (propiedad, formatearPrecio) => {
    const tipo = propiedad.tipo_propiedad?.nombre || 'Propiedad';
    const operacion = propiedad.operacion === 'alquiler' ? 'alquiler' : 'venta';
    const precio = formatearPrecio ? formatearPrecio(propiedad.precio, propiedad.moneda) : `${propiedad.moneda} ${propiedad.precio}`;
    const ubicacion = [propiedad.barrio, propiedad.ciudad].filter(Boolean).join(', ') || 'Carpintería';
    const ambientes = propiedad.ambientes ? `${propiedad.ambientes} ambientes` : '';
    const superficie = propiedad.superficie_total ? `${propiedad.superficie_total}m²` : '';
    
    const caracteristicas = [ambientes, superficie].filter(Boolean).join(' - ');
    
    return `${tipo} en ${operacion} en ${ubicacion}. Precio: ${precio}. ${caracteristicas ? caracteristicas + '. ' : ''}Contacta con Inmobiliaria CIP para más información.`;
};

/**
 * Genera schema.org para la página de catálogo (CollectionPage)
 * @param {Object} options - Opciones para el schema
 * @param {number} options.totalItems - Total de propiedades en el catálogo
 * @param {string} options.url - URL del catálogo
 * @param {Array} options.filtros - Filtros aplicados (opcional)
 * @returns {Object} Schema.org JSON-LD para CollectionPage
 */
export const generarSchemaCatalogo = ({ totalItems, url, filtros = [] }) => {
    const baseUrl = 'https://inmobiliariacip.com.ar';
    
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Catálogo de Propiedades - Inmobiliaria CIP',
        'description': 'Explora nuestro catálogo completo de propiedades en venta y alquiler en Carpintería y zona.',
        'url': url || `${baseUrl}/propiedades`,
        'mainEntity': {
            '@type': 'ItemList',
            'numberOfItems': totalItems || 0,
            'itemListElement': []
        },
        'breadcrumb': {
            '@type': 'BreadcrumbList',
            'itemListElement': [
                {
                    '@type': 'ListItem',
                    'position': 1,
                    'name': 'Inicio',
                    'item': baseUrl
                },
                {
                    '@type': 'ListItem',
                    'position': 2,
                    'name': 'Propiedades',
                    'item': `${baseUrl}/propiedades`
                }
            ]
        }
    };
    
    // Agregar información de filtros si existen
    if (filtros.length > 0) {
        schema.description += ` Filtros aplicados: ${filtros.join(', ')}.`;
    }
    
    return schema;
};

export default {
    generarSchemaPropiedad,
    generarSchemaBreadcrumbs,
    generarSchemaOrganizacion,
    generarSchemaWebSite,
    generarTituloPropiedad,
    generarDescripcionPropiedad,
    generarSchemaCatalogo
};

