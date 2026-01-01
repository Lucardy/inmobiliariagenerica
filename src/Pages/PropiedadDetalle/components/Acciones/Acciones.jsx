import React from 'react';
import { 
    FaPhone, 
    FaWhatsapp, 
    FaEnvelope 
} from 'react-icons/fa';
import Button from '../../../../Components/UI/Button/Button';
import './Acciones.css';

const Acciones = ({ propiedad, formatearPrecio }) => {
    // Información de contacto real de CIP Inmobiliaria
    const contactoInfo = {
        telefono: '+5492664618958',
        telefonoSecundario: '+5492665046713',
        telefonoFijo1: '02656479201',
        email: 'info@inmobiliariacip.com.ar',
        whatsapp: '5492664618958'
    };

    const handleLlamar = () => {
        // Abrir el teléfono principal
        window.open(`tel:${contactoInfo.telefono}`, '_self');
    };

    const handleWhatsApp = () => {
        const mensaje = `Hola! Me gustaría obtener más información sobre la siguiente propiedad:

🏠 *${propiedad.titulo}*
💰 Precio: ${formatearPrecio(propiedad.precio, propiedad.moneda)}
📍 Ubicación: ${propiedad.barrio || 'Sin especificar'}, ${propiedad.ciudad || 'Sin especificar'}

¿Podrían brindarme más detalles?`;
        
        const whatsappUrl = `https://wa.me/${contactoInfo.whatsapp}?text=${encodeURIComponent(mensaje)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleEmail = () => {
        const subject = `Consulta sobre propiedad: ${propiedad.titulo}`;
        const body = `Hola, me gustaría obtener más información sobre la siguiente propiedad:

🏠 Propiedad: ${propiedad.titulo}
💰 Precio: ${formatearPrecio(propiedad.precio, propiedad.moneda)}
📍 Ubicación: ${propiedad.barrio || 'Sin especificar'}, ${propiedad.ciudad || 'Sin especificar'}

Por favor, ¿podrían brindarme más detalles sobre esta propiedad?

Saludos cordiales.`;
        
        const mailtoUrl = `mailto:${contactoInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl, '_self');
    };

    return (
        <div className="propiedad-detalle-actions">
            <div className="acciones-content">
                <Button 
                    color="primary" 
                    size="lg"
                    onClick={handleLlamar}
                >
                    <FaPhone />
                    Llamar
                </Button>
                <Button 
                    color="secondary" 
                    size="lg"
                    onClick={handleWhatsApp}
                >
                    <FaWhatsapp />
                    WhatsApp
                </Button>
                <Button 
                    color="secondary" 
                    size="lg"
                    onClick={handleEmail}
                >
                    <FaEnvelope />
                    Email
                </Button>
            </div>
        </div>
    );
};

export default Acciones;
