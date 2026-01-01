// =====================================================
// CONSTANTES DE CONTACTO - CIP INMOBILIARIA
// =====================================================

export const CONTACTO_INFO = {
    // Información de la empresa
    NOMBRE_EMPRESA: 'CIP Inmobiliaria Constructora',
    NOMBRE_CORTO: 'CIP',
    
    // Teléfonos
    TELEFONO_PRINCIPAL: '+5492664618958',
    TELEFONO_SECUNDARIO: '+5492665046713',
    TELEFONO_FIJO_1: '02656479201',
    
    // WhatsApp
    WHATSAPP: '5492664618958',
    
    // Email
    EMAIL: 'info@inmobiliariacip.com.ar',
    
    // Dirección
    DIRECCION: {
        CALLE: 'Manuel Zalazar 115',
        LOCALIDAD: 'Carpintería',
        PROVINCIA: 'San Luis',
        PAIS: 'Argentina',
        COMPLETA: 'Manuel Zalazar 115, Carpintería, San Luis, Argentina'
    },
    
    // Coordenadas GPS
    COORDENADAS: {
        LATITUD: -32.4096331,
        LONGITUD: -65.0102387
    },
    
    // Enlaces de Google Maps
    GOOGLE_MAPS: {
        EMBED: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3370.336295360528!2d-65.0102387!3d-32.4096331!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d2e365076bf247:0x76decc27f668639f!2sCIP+Inmobiliaria+Constructora!5e0!3m2!1ses-419!2sar!4v1755126108862!5m2!1ses-419!2sar',
        DIRECCION: 'https://www.google.com/maps/place/CIP+Inmobiliaria+Constructora/@-32.409632,-65.0108824,19z/data=!3m1!4b1!4m6!3m5!1s0x95d2e365076bf247:0x76decc27f668639f!8m2!3d-32.4096331!4d-65.0102387!16s%2Fg%2F1jkvvyfcz?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D'
    },
    
    // Redes sociales
    REDES_SOCIALES: {
        FACEBOOK: 'https://facebook.com/cipinmobiliariaconstructora',
        TWITTER: 'https://twitter.com/InmobiliariaCip',
        YOUTUBE: 'https://www.youtube.com/@CipInmobiliaria-x8g',
        INSTAGRAM: 'https://www.instagram.com/inmobiliariacip/'
    },
    
    // Horarios de atención
    HORARIOS: {
        LUNES_VIERNES: {
            MAÑANA: '9:30 - 13:00',
            TARDE: '17:00 - 20:00'
        },
        SABADOS: {
            MAÑANA: '12:00 - 13:00',
            NOTA: 'En temporada y fines de semana largo'
        }
    }
};

// Funciones utilitarias para contacto
export const contactoUtils = {
    /**
     * Genera un mensaje de WhatsApp para consulta de propiedad
     * @param {Object} propiedad - Objeto de la propiedad
     * @param {Function} formatearPrecio - Función para formatear precio
     * @returns {string} Mensaje formateado
     */
    generarMensajeWhatsApp: (propiedad, formatearPrecio) => {
        return `Hola! Me gustaría obtener más información sobre la siguiente propiedad:

🏠 *${propiedad.titulo}*
💰 Precio: ${formatearPrecio(propiedad.precio, propiedad.moneda)}
📍 Ubicación: ${propiedad.barrio || 'Sin especificar'}, ${propiedad.ciudad || 'Sin especificar'}

¿Podrían brindarme más detalles?`;
    },

    /**
     * Genera un mensaje de email para consulta de propiedad
     * @param {Object} propiedad - Objeto de la propiedad
     * @param {Function} formatearPrecio - Función para formatear precio
     * @returns {Object} Objeto con subject y body
     */
    generarMensajeEmail: (propiedad, formatearPrecio) => {
        const subject = `Consulta sobre propiedad: ${propiedad.titulo}`;
        const body = `Hola, me gustaría obtener más información sobre la siguiente propiedad:

🏠 Propiedad: ${propiedad.titulo}
💰 Precio: ${formatearPrecio(propiedad.precio, propiedad.moneda)}
📍 Ubicación: ${propiedad.barrio || 'Sin especificar'}, ${propiedad.ciudad || 'Sin especificar'}

Por favor, ¿podrían brindarme más detalles sobre esta propiedad?

Saludos cordiales.`;

        return { subject, body };
    },

    /**
     * Abre WhatsApp con un mensaje específico
     * @param {string} mensaje - Mensaje a enviar
     * @param {string} telefono - Número de teléfono (opcional, usa el principal por defecto)
     */
    abrirWhatsApp: (mensaje, telefono = CONTACTO_INFO.WHATSAPP) => {
        const mensajeCodificado = encodeURIComponent(mensaje);
        const url = `https://wa.me/${telefono}?text=${mensajeCodificado}`;
        window.open(url, '_blank');
    },

    /**
     * Abre el teléfono para llamar
     * @param {string} telefono - Número de teléfono (opcional, usa el principal por defecto)
     */
    llamar: (telefono = CONTACTO_INFO.TELEFONO_PRINCIPAL) => {
        window.open(`tel:${telefono}`, '_self');
    },

    /**
     * Abre el email con asunto y cuerpo
     * @param {string} subject - Asunto del email
     * @param {string} body - Cuerpo del email
     * @param {string} email - Email de destino (opcional, usa el principal por defecto)
     */
    enviarEmail: (subject, body, email = CONTACTO_INFO.EMAIL) => {
        const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl, '_self');
    },

    /**
     * Abre Google Maps en la ubicación de la empresa
     */
    abrirGoogleMaps: () => {
        window.open(CONTACTO_INFO.GOOGLE_MAPS.DIRECCION, '_blank');
    }
};

export default CONTACTO_INFO;

