import React, { useState, useEffect } from 'react';
import { 
    FaHome, 
    FaBuilding, 
    FaHandshake, 
    FaChartLine, 
    FaShieldAlt, 
    FaUsers,
    FaSearch,
    FaFileContract,
    FaCalculator,
    FaMapMarkedAlt,
    FaHandHoldingUsd,
    FaClipboardCheck,
    FaArrowRight
} from 'react-icons/fa';
import './Servicios.css';

const Servicios = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    
    const servicios = [
        {
            icon: <FaHome />,
            titulo: "COMPRA Y VENTA",
            descripcion: "Asesoramiento completo en la compra y venta de propiedades residenciales, comerciales e industriales con garantía de transparencia.",
            features: ["Asesoramiento personalizado", "Análisis de mercado", "Negociación profesional"]
        },
        {
            icon: <FaBuilding />,
            titulo: "ALQUILERES",
            descripcion: "Gestión integral de alquileres temporarios y permanentes con garantías y seguros incluidos para tu tranquilidad.",
            features: ["Gestión completa", "Garantías incluidas", "Mantenimiento"]
        },
        {
            icon: <FaHandshake />,
            titulo: "TASACIONES",
            descripcion: "Tasaciones profesionales y certificadas para determinar el valor real de tu propiedad con máxima precisión.",
            features: ["Certificadas", "Mercado actual", "Informe detallado"]
        },
        {
            icon: <FaChartLine />,
            titulo: "INVERSIONES",
            descripcion: "Asesoramiento en inversiones inmobiliarias y análisis de rentabilidad de proyectos con proyecciones realistas.",
            features: ["Análisis de rentabilidad", "Proyecciones", "Estrategias"]
        },
        {
            icon: <FaShieldAlt />,
            titulo: "GESTIÓN LEGAL",
            descripcion: "Tramitación de escrituras, contratos y toda la documentación legal necesaria para tu operación inmobiliaria.",
            features: ["Documentación completa", "Asesoría legal", "Tramitación"]
        },
        {
            icon: <FaUsers />,
            titulo: "ASESORAMIENTO INTEGRAL",
            descripcion: "Acompañamiento personalizado en cada paso de tu proceso inmobiliario desde la idea hasta la concreción.",
            features: ["Acompañamiento", "Personalizado", "Seguimiento"]
        }
    ];

    const serviciosPorSlide = 3;
    const totalSlides = Math.ceil(servicios.length / serviciosPorSlide);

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

        const element = document.querySelector('.servicios-section');
        if (element) {
            observer.observe(element);
        }

        return () => observer.disconnect();
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const goToSlide = (slideIndex) => {
        setCurrentSlide(slideIndex);
    };

    const getServiciosVisibles = () => {
        const startIndex = currentSlide * serviciosPorSlide;
        return servicios.slice(startIndex, startIndex + serviciosPorSlide);
    };

    const handleWhatsApp = () => {
        const telefono = '5492664618958';
        const mensaje = `¡Hola! Me interesa conocer más sobre sus servicios inmobiliarios. ¿Podrían brindarme más información?`;
        const whatsappUrl = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className={`servicios-section ${isVisible ? 'visible' : ''}`} id="servicios">
            <div className="servicios-container">
                <div className="servicios-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>SERVICIOS INMOBILIARIOS</h2>
                    <p>Soluciones integrales y profesionales para todas tus necesidades inmobiliarias</p>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>

                <div className="servicios-carousel">
                    <button 
                        className={`servicios-nav-btn prev ${currentSlide === 0 ? 'disabled' : ''}`}
                        onClick={prevSlide}
                        disabled={currentSlide === 0}
                        aria-label="Servicios anteriores"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M15 18l-6-6 6-6"/>
                        </svg>
                    </button>

                    <div className="servicios-slide">
                        {getServiciosVisibles().map((servicio, index) => (
                            <div 
                                className="servicio-card" 
                                key={index}
                            >
                                <div className="servicio-icon">
                                    {servicio.icon}
                                </div>
                                <div className="servicio-content">
                                    <h3>{servicio.titulo}</h3>
                                    <p className="servicio-descripcion">{servicio.descripcion}</p>
                                    <ul className="servicio-features">
                                        {servicio.features.map((feature, featureIndex) => (
                                            <li key={featureIndex}>
                                                <span className="feature-icon">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="servicio-overlay"></div>
                            </div>
                        ))}
                    </div>

                    <button 
                        className={`servicios-nav-btn next ${currentSlide === totalSlides - 1 ? 'disabled' : ''}`}
                        onClick={nextSlide}
                        disabled={currentSlide === totalSlides - 1}
                        aria-label="Siguientes servicios"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 18l6-6-6-6"/>
                        </svg>
                    </button>
                </div>

                <div className="servicios-pagination">
                    {Array.from({ length: totalSlides }, (_, index) => (
                        <button
                            key={index}
                            className={`pagination-dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Ir al slide ${index + 1}`}
                        />
                    ))}
                </div>

                <div className="servicios-cta">
                    <p>¿Necesitas asesoramiento personalizado?</p>
                    <button className="cta-button" onClick={handleWhatsApp}>
                        <span>Consultar Servicios</span>
                        <FaArrowRight className="cta-icon" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Servicios; 