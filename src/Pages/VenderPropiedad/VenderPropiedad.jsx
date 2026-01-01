import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import SEO from '../../Components/SEO/SEO';
import Breadcrumbs from '../../Components/UI/Breadcrumbs/Breadcrumbs';
import './VenderPropiedad.css';

const VenderPropiedad = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        telefono: '',
        email: '',
        direccion: '',
        tipo_propiedad: '',
        metros_cuadrados: '',
        habitaciones: '',
        banos: '',
        descripcion: '',
        urgencia: 'normal',
        horario_contacto: 'cualquiera'
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Formatear el mensaje para WhatsApp
            const mensaje = formatearMensajeWhatsApp(formData);
            
            // Número de WhatsApp de destino
            const numeroWhatsApp = '5492664618958';
            
            // Crear URL de WhatsApp
            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
            
            // Abrir WhatsApp en una nueva ventana
            window.open(urlWhatsApp, '_blank');
            
            // Simular un pequeño delay para la UX
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            setIsSubmitted(true);
            setIsSubmitting(false);
        } catch (error) {
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.error('Error al enviar formulario:', error);
            }
            setIsSubmitting(false);
        }
    };

    const formatearMensajeWhatsApp = (data) => {
        return `🏠 *SOLICITUD DE VENTA DE PROPIEDAD*

👤 *DATOS PERSONALES:*
• Nombre: ${data.nombre} ${data.apellido}
• Teléfono: ${data.telefono}
• Email: ${data.email}

📍 *UBICACIÓN:*
• Dirección: ${data.direccion}

🏡 *DETALLES DE LA PROPIEDAD:*
• Tipo: ${data.tipo_propiedad}
• Metros cuadrados: ${data.metros_cuadrados}
• Habitaciones: ${data.habitaciones}
• Baños: ${data.banos}

📝 *DESCRIPCIÓN:*
${data.descripcion}

⏰ *URGENCIA:*
${data.urgencia === 'urgente' ? 'Muy urgente (1-2 semanas)' : 
  data.urgencia === 'normal' ? 'Normal (1-3 meses)' : 
  'Sin urgencia (más de 3 meses)'}

🕐 *HORARIO DE CONTACTO:*
${data.horario_contacto === 'cualquiera' ? 'Cualquier horario' :
  data.horario_contacto === 'mañana' ? 'Mañana (8:00 - 12:00)' :
  data.horario_contacto === 'tarde' ? 'Tarde (14:00 - 18:00)' :
  'Noche (18:00 - 21:00)'}

---
*Mensaje enviado desde la web de la inmobiliaria*`;
    };

    const tiposPropiedad = [
        { value: '', label: 'Selecciona el tipo de propiedad' },
        { value: 'casa', label: 'Casa' },
        { value: 'departamento', label: 'Departamento' },
        { value: 'terreno', label: 'Terreno' },
        { value: 'local_comercial', label: 'Local Comercial' },
        { value: 'cabaña', label: 'Cabaña' },
        { value: 'campo', label: 'Campo' },
        { value: 'otro', label: 'Otro' }
    ];

    const urgencias = [
        { value: 'urgente', label: 'Muy urgente (1-2 semanas)' },
        { value: 'normal', label: 'Normal (1-3 meses)' },
        { value: 'sin_urgencia', label: 'Sin urgencia (más de 3 meses)' }
    ];

    const horarios = [
        { value: 'cualquiera', label: 'Cualquier horario' },
        { value: 'mañana', label: 'Mañana (8:00 - 12:00)' },
        { value: 'tarde', label: 'Tarde (14:00 - 18:00)' },
        { value: 'noche', label: 'Noche (18:00 - 21:00)' }
    ];

    if (isSubmitted) {
        return (
            <div className="vender-propiedad-page">
                <div className="success-container">
                    <div className="success-content">
                        <FaCheckCircle className="success-icon" />
                        <h1>¡Gracias por confiar en nosotros!</h1>
                        <p>Tu solicitud se ha enviado por WhatsApp. Te contactaremos pronto para ayudarte con la venta de tu propiedad.</p>
                        <p>Nos pondremos en contacto contigo en las próximas 24 horas para coordinar una visita y evaluación de tu propiedad.</p>
                        
                        <div className="success-details">
                            <h3>¿Qué sigue?</h3>
                            <ul>
                                <li>Un agente inmobiliario se contactará contigo</li>
                                <li>Coordinarán una visita a tu propiedad</li>
                                <li>Recibirás una evaluación profesional</li>
                                <li>Te ayudaremos con la estrategia de venta</li>
                            </ul>
                        </div>

                        <div className="success-actions">
                            <button 
                                onClick={() => navigate('/')}
                                className="btn-primary"
                            >
                                Volver al Inicio
                            </button>
                            <button 
                                onClick={() => navigate('/propiedades')}
                                className="btn-secondary"
                            >
                                Ver Propiedades
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const breadcrumbItems = [
        { name: 'Vender Propiedad', url: '/vender-propiedad' }
    ];

    return (
        <div className="vender-propiedad-page">
            <SEO
                title="Vender tu Propiedad | Inmobiliaria CIP"
                description="Vende tu propiedad con Inmobiliaria CIP en Carpintería, San Luis. Más de 15 años de experiencia. Tasaciones profesionales, asesoramiento personalizado y gestión completa. Contacta con nosotros."
                keywords="vender propiedad Carpintería, vender casa Carpintería, tasación propiedad San Luis, inmobiliaria CIP, venta propiedades Carpintería"
                url="https://inmobiliariacip.com.ar/vender-propiedad"
                image="https://inmobiliariacip.com.ar/logo-cip.png"
            />
            <Breadcrumbs items={breadcrumbItems} />
            <div className="vender-propiedad-container">
                <div className="vender-propiedad-header">
                    <div className="header-content">
                        <FaHome className="header-icon" />
                        <h1>¿Queres vender tu propiedad?</h1>
                        <p>Completa el formulario y nos pondremos en contacto con vos para ayudarte a vender tu propiedad de la mejor manera.</p>
                    </div>
                </div>

                <div className="vender-propiedad-content">
                    <div className="form-section">
                        <h2>Información de Contacto</h2>
                        <form onSubmit={handleSubmit} className="vender-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="nombre">Nombre *</label>
                                    <input
                                        type="text"
                                        id="nombre"
                                        name="nombre"
                                        value={formData.nombre}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Tu nombre"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="apellido">Apellido *</label>
                                    <input
                                        type="text"
                                        id="apellido"
                                        name="apellido"
                                        value={formData.apellido}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Tu apellido"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="telefono">Teléfono *</label>
                                    <div className="input-with-icon">
                                        <FaPhone className="input-icon" />
                                        <input
                                            type="tel"
                                            id="telefono"
                                            name="telefono"
                                            value={formData.telefono}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="Tu número de teléfono"
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email *</label>
                                    <div className="input-with-icon">
                                        <FaEnvelope className="input-icon" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="Tu email"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="direccion">Dirección de la Propiedad *</label>
                                <div className="input-with-icon">
                                    <FaMapMarkerAlt className="input-icon" />
                                    <input
                                        type="text"
                                        id="direccion"
                                        name="direccion"
                                        value={formData.direccion}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Dirección completa de la propiedad"
                                    />
                                </div>
                            </div>

                            <h2>Información de la Propiedad</h2>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="tipo_propiedad">Tipo de Propiedad *</label>
                                    <select
                                        id="tipo_propiedad"
                                        name="tipo_propiedad"
                                        value={formData.tipo_propiedad}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        {tiposPropiedad.map(tipo => (
                                            <option key={tipo.value} value={tipo.value}>
                                                {tipo.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="metros_cuadrados">Metros Cuadrados</label>
                                    <input
                                        type="number"
                                        id="metros_cuadrados"
                                        name="metros_cuadrados"
                                        value={formData.metros_cuadrados}
                                        onChange={handleInputChange}
                                        placeholder="m²"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="habitaciones">Habitaciones</label>
                                    <input
                                        type="number"
                                        id="habitaciones"
                                        name="habitaciones"
                                        value={formData.habitaciones}
                                        onChange={handleInputChange}
                                        placeholder="Cantidad"
                                        min="0"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="banos">Baños</label>
                                    <input
                                        type="number"
                                        id="banos"
                                        name="banos"
                                        value={formData.banos}
                                        onChange={handleInputChange}
                                        placeholder="Cantidad"
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="descripcion">Descripción de la Propiedad</label>
                                <textarea
                                    id="descripcion"
                                    name="descripcion"
                                    value={formData.descripcion}
                                    onChange={handleInputChange}
                                    placeholder="Describe tu propiedad, características especiales, estado, etc."
                                    rows="4"
                                ></textarea>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="urgencia">¿Qué tan urgente es la venta? *</label>
                                    <select
                                        id="urgencia"
                                        name="urgencia"
                                        value={formData.urgencia}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        {urgencias.map(urgencia => (
                                            <option key={urgencia.value} value={urgencia.value}>
                                                {urgencia.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="horario_contacto">Horario preferido de contacto *</label>
                                    <select
                                        id="horario_contacto"
                                        name="horario_contacto"
                                        value={formData.horario_contacto}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        {horarios.map(horario => (
                                            <option key={horario.value} value={horario.value}>
                                                {horario.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="btn-submit"
                                    disabled={isSubmitting}
                                >
                                    <FaWhatsapp style={{ marginRight: '0.5rem' }} />
                                    {isSubmitting ? 'Abriendo WhatsApp...' : 'Enviar por WhatsApp'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="btn-cancel"
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="info-section">
                        <div className="info-card">
                            <h3>¿Por qué vender con nosotros?</h3>
                            <ul>
                                <li>✓ Evaluación profesional</li>
                                <li>✓ Marketing especializado</li>
                                <li>✓ Asesoramiento legal</li>
                                <li>✓ Negociación experta</li>
                                <li>✓ Seguimiento completo</li>
                                <li>✓ Amplio conocimiento del mercado</li>
                            </ul>
                        </div>

                        <div className="info-card">
                            <h3>Proceso de Venta</h3>
                            <div className="process-steps">
                                <div className="step">
                                    <span className="step-number">1</span>
                                    <div className="step-content">
                                        <h4>Contacto</h4>
                                        <p>Nos contactamos contigo</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <span className="step-number">2</span>
                                    <div className="step-content">
                                        <h4>Evaluación</h4>
                                        <p>Visitamos tu propiedad</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <span className="step-number">3</span>
                                    <div className="step-content">
                                        <h4>Estrategia</h4>
                                        <p>Definimos el plan de venta</p>
                                    </div>
                                </div>
                                <div className="step">
                                    <span className="step-number">4</span>
                                    <div className="step-content">
                                        <h4>Venta</h4>
                                        <p>Encontramos el comprador ideal</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VenderPropiedad;
