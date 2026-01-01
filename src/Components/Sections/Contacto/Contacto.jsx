import React, { useState } from 'react';
import { FaPhone, FaMapMarkerAlt, FaClock, FaWhatsapp, FaEnvelope, FaFacebook, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa';
import { useToast } from '../../../context/ToastContext';
import './Contacto.css';

const Contacto = () => {
    const { showError } = useToast();
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validar que los campos requeridos estén completos
        if (!formData.nombre || !formData.email || !formData.mensaje) {
            showError('Por favor completa todos los campos requeridos (Nombre, Email y Mensaje)');
            return;
        }

        // Formatear el mensaje para WhatsApp
        const mensajeFormateado = `*NUEVO MENSAJE DESDE LA WEB*

*Nombre:* ${formData.nombre}
*Email:* ${formData.email}
${formData.telefono ? `*Teléfono:* ${formData.telefono}` : ''}

*Mensaje:*
${formData.mensaje}

---
Enviado desde la página web de Inmobiliaria CIP`;

        // Codificar el mensaje para la URL
        const mensajeCodificado = encodeURIComponent(mensajeFormateado);
        const telefono = '5492664618958';
        
        // Abrir WhatsApp con el mensaje formateado
        window.open(`https://wa.me/${telefono}?text=${mensajeCodificado}`, '_blank');
        
        // Limpiar el formulario después de enviar
        setFormData({
            nombre: '',
            email: '',
            telefono: '',
            mensaje: ''
        });
    };

    const handleWhatsApp = () => {
        const mensaje = encodeURIComponent('Hola! Me gustaría obtener más información sobre sus propiedades y servicios inmobiliarios.');
        const telefono = '5492664618958';
        window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
    };

    const handleWhatsApp1 = () => {
        const mensaje = encodeURIComponent('Hola! Me gustaría obtener más información sobre sus propiedades y servicios inmobiliarios.');
        window.open(`https://wa.me/5492664618958?text=${mensaje}`, '_blank');
    };

    const handleWhatsApp2 = () => {
        const mensaje = encodeURIComponent('Hola! Me gustaría obtener más información sobre sus propiedades y servicios inmobiliarios.');
        window.open(`https://wa.me/5492665046713?text=${mensaje}`, '_blank');
    };

    const handleGoogleMaps = () => {
        // Ubicación exacta de CIP Inmobiliaria Constructora
        window.open('https://www.google.com/maps/place/CIP+Inmobiliaria+Constructora/@-32.409632,-65.0108824,19z/data=!3m1!4b1!4m6!3m5!1s0x95d2e365076bf247:0x76decc27f668639f!8m2!3d-32.4096331!4d-65.0102387!16s%2Fg%2F1jkvvyfcz?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D', '_blank');
    };

    const handleFacebook = () => {
        window.open('https://facebook.com/cipinmobiliariaconstructora', '_blank');
    };

    const handleTwitter = () => {
        window.open('https://twitter.com/InmobiliariaCip', '_blank');
    };

    const handleYouTube = () => {
        window.open('https://www.youtube.com/@CipInmobiliaria-x8g', '_blank');
    };

    const handleInstagram = () => {
        window.open('https://www.instagram.com/inmobiliariacip/', '_blank');
    };

    const handleEmail = () => {
        window.open('mailto:info@inmobiliariacip.com.ar', '_blank');
    };

    return (
        <section className="contacto-section" id="contacto">
            <div className="contacto-container">
                <div className="contacto-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>CONTACTO</h2>
                    <p>Estamos aquí para ayudarte a encontrar tu próxima propiedad</p>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>

                <div className="contacto-main">
                    <div className="contacto-info-section">
                        <div className="contacto-card">
                            <div className="card-header">
                                <FaPhone className="card-icon" />
                                <h3>Teléfonos</h3>
                            </div>
                            <div className="card-content">
                                <p>Teléfono: (02656) 479 201</p>
                                <p className="clickable-whatsapp" onClick={handleWhatsApp1}>
                                    WhatsApp: +54 9 2664 61-8958
                                </p>
                                <p className="clickable-whatsapp" onClick={handleWhatsApp2}>
                                    WhatsApp: +54 9 2665 04-6713
                                </p>
                            </div>
                            <div className="card-action">
                                <FaWhatsapp className="action-icon" />
                                <span>Contactar por WhatsApp</span>
                            </div>
                        </div>

                        <div className="contacto-card clickable" onClick={handleGoogleMaps}>
                            <div className="card-header">
                                <FaMapMarkerAlt className="card-icon" />
                                <h3>Ubicación</h3>
                            </div>
                            <div className="card-content">
                                <p>Manuel Zalazar 115</p>
                                <p>Carpintería, San Luis</p>
                                <p>Argentina</p>
                            </div>
                            <div className="card-action">
                                <span>Ver en Google Maps</span>
                            </div>
                        </div>

                        <div className="contacto-card">
                            <div className="card-header">
                                <FaClock className="card-icon" />
                                <h3>Horarios de Atención</h3>
                            </div>
                            <div className="horarios-simple">
                                <div className="horario-principal">
                                    <div className="horario-dias">Lunes a Viernes</div>
                                    <div className="horario-detalle">
                                        <div className="horario-turno">
                                            <span className="turno-label">Mañana:</span>
                                            <span className="turno-hora">9:30 - 13:00</span>
                                        </div>
                                        <div className="horario-turno">
                                            <span className="turno-label">Tarde:</span>
                                            <span className="turno-hora">17:00 - 20:00</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="horario-principal">
                                    <div className="horario-dias">Sábados</div>
                                    <div className="horario-detalle">
                                        <div className="horario-turno">
                                            <span className="turno-label">Mañana:</span>
                                            <span className="turno-hora">10:00 - 13:00</span>
                                        </div>
                                        <div className="horario-nota">
                                            <span className="nota-texto">En temporada y fines de semana largo</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contacto-form-section">
                        <div className="form-container">
                            <div className="form-header">
                                <FaEnvelope className="form-icon" />
                                <h3>Envíanos un mensaje</h3>
                                <p>Completa el formulario y se abrirá WhatsApp con tu mensaje</p>
                            </div>
                            
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="nombre">Nombre completo *</label>
                                        <input
                                            type="text"
                                            id="nombre"
                                            name="nombre"
                                            value={formData.nombre}
                                            onChange={handleChange}
                                            required
                                            placeholder="Tu nombre completo"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email">Email *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="tu@email.com"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="telefono">Teléfono</label>
                                    <input
                                        type="tel"
                                        id="telefono"
                                        name="telefono"
                                        value={formData.telefono}
                                        onChange={handleChange}
                                        placeholder="Tu número de teléfono (opcional)"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="mensaje">Mensaje *</label>
                                    <textarea
                                        id="mensaje"
                                        name="mensaje"
                                        value={formData.mensaje}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Cuéntanos en qué podemos ayudarte..."
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="submit-button">
                                    <FaWhatsapp className="submit-icon" />
                                    Enviar por WhatsApp
                                </button>
                            </form>
                        </div>

                        <div className="contacto-digital-section">
                            <div className="contacto-card">
                                <div className="card-header">
                                    <FaEnvelope className="card-icon" />
                                    <h3>Contacto Digital</h3>
                                </div>
                                <div className="card-content">
                                    <p className="email-contact">info@inmobiliariacip.com.ar</p>
                                </div>
                                <div className="card-action">
                                    <button onClick={handleEmail} className="email-button">
                                        <FaEnvelope className="action-icon" />
                                        <span>Enviar Email</span>
                                    </button>
                                </div>
                            </div>

                            <div className="contacto-card">
                                <div className="card-header">
                                    <FaFacebook className="card-icon" />
                                    <h3>Redes Sociales</h3>
                                </div>
                                <div className="card-action">
                                    <div className="social-buttons">
                                        <button onClick={handleFacebook} className="social-button facebook">
                                            <FaFacebook className="action-icon" />
                                            <span>Facebook</span>
                                        </button>
                                        <button onClick={handleTwitter} className="social-button twitter">
                                            <FaTwitter className="action-icon" />
                                            <span>Twitter</span>
                                        </button>
                                        <button onClick={handleYouTube} className="social-button youtube">
                                            <FaYoutube className="action-icon" />
                                            <span>YouTube</span>
                                        </button>
                                        <button onClick={handleInstagram} className="social-button instagram">
                                            <FaInstagram className="action-icon" />
                                            <span>Instagram</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contacto; 