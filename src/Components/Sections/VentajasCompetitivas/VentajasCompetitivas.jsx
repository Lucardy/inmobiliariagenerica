import React, { useState, useEffect } from 'react';
import { 
    FaShieldAlt, 
    FaHandshake, 
    FaChartLine, 
    FaClock, 
    FaMapMarkedAlt, 
    FaUsers,
    FaCheckCircle,
    FaArrowRight
} from 'react-icons/fa';
import './VentajasCompetitivas.css';

const VentajasCompetitivas = () => {
    const [isVisible, setIsVisible] = useState(false);
    
    const ventajas = [
        {
            icon: <FaShieldAlt />,
            titulo: "Transparencia Total",
            descripcion: "Procesos claros y honestos sin costos ocultos. Cada paso de tu operación inmobiliaria es transparente y predecible.",
            color: "#5faaa7",
            features: ["Sin costos ocultos", "Procesos claros", "Honestidad garantizada"]
        },
        {
            icon: <FaHandshake />,
            titulo: "Asesoramiento Personalizado",
            descripcion: "Cada cliente es único. Recibes atención personalizada adaptada a tus necesidades específicas y objetivos.",
            color: "#d68500",
            features: ["Atención individual", "Soluciones a medida", "Seguimiento continuo"]
        },
        {
            icon: <FaChartLine />,
            titulo: "Mejor Precio Garantizado",
            descripcion: "Nuestro análisis de mercado te asegura obtener el mejor precio, ya sea comprando o vendiendo tu propiedad.",
            color: "#4a8f8c",
            features: ["Análisis de mercado", "Precios optimizados", "Valor real"]
        },
        {
            icon: <FaClock />,
            titulo: "Procesos Rápidos",
            descripcion: "Optimizamos cada paso para que tu operación inmobiliaria se concrete en el menor tiempo posible sin comprometer calidad.",
            color: "#3d7a78",
            features: ["Optimización de procesos", "Tiempo reducido", "Calidad mantenida"]
        },
        {
            icon: <FaMapMarkedAlt />,
            titulo: "Cobertura Completa",
            descripcion: "Trabajamos en toda la región con amplio conocimiento de las mejores ubicaciones y oportunidades del mercado.",
            color: "#5faaa7",
            features: ["Amplia cobertura", "Conocimiento local", "Oportunidades únicas"]
        },
        {
            icon: <FaUsers />,
            titulo: "Equipo Experto",
            descripcion: "Profesionales con años de experiencia en el mercado inmobiliario local y nacional, certificados y actualizados.",
            color: "#d68500",
            features: ["Experiencia comprobada", "Certificaciones", "Actualización constante"]
        }
    ];

    // Intersection Observer para animaciones
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        const element = document.querySelector('.ventajas-section');
        if (element) {
            observer.observe(element);
        }

        return () => observer.disconnect();
    }, []);

    const handleWhatsApp = () => {
        const telefono = '5492664618958';
        const mensaje = `¡Hola! Me interesa conocer más sobre sus servicios inmobiliarios y por qué debería elegirlos. ¿Podrían brindarme más información?`;
        const whatsappUrl = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className={`ventajas-section ${isVisible ? 'visible' : ''}`} id="ventajas">
            <div className="ventajas-container">
                <div className="ventajas-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>¿Por qué elegirnos?</h2>
                    <p>Descubre las ventajas que nos convierten en tu mejor opción para proyectos inmobiliarios exitosos</p>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>

                <div className="ventajas-grid">
                    {ventajas.map((ventaja, index) => (
                        <div 
                            className="ventaja-card" 
                            key={index}
                            style={{ '--card-color': ventaja.color }}
                        >
                            <div className="ventaja-icon">
                                {ventaja.icon}
                            </div>
                            <div className="ventaja-content">
                                <h3>{ventaja.titulo}</h3>
                                <p className="ventaja-descripcion">{ventaja.descripcion}</p>
                                <ul className="ventaja-features">
                                    {ventaja.features.map((feature, featureIndex) => (
                                        <li key={featureIndex}>
                                            <FaCheckCircle className="feature-icon" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="ventaja-overlay"></div>
                        </div>
                    ))}
                </div>

                <div className="ventajas-cta">
                    <div className="cta-content">
                        <h3>¿Listo para comenzar tu proyecto inmobiliario?</h3>
                        <p>Contacta con nosotros y descubre cómo podemos ayudarte a alcanzar tus objetivos con profesionalismo y resultados garantizados</p>
                        <button className="cta-button" onClick={handleWhatsApp}>
                            <span>Contactar Ahora</span>
                            <FaArrowRight className="cta-icon" />
                        </button>
                    </div>
                    <div className="cta-decoration">
                        <div className="cta-circle"></div>
                        <div className="cta-line"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VentajasCompetitivas;
