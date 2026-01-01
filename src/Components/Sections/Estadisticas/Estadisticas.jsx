import React, { useState, useEffect, useRef } from 'react';
import { 
    FaHome, 
    FaHandshake, 
    FaUsers, 
    FaStar,
    FaChartLine,
    FaAward,
    FaShieldAlt,
    FaHeart
} from 'react-icons/fa';
import './Estadisticas.css';

const Estadisticas = () => {
    const [counters, setCounters] = useState({
        propiedades: 0,
        clientes: 0,
        anos: 0,
        satisfaccion: 0
    });
    const [isVisible, setIsVisible] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);

    const estadisticas = [
        {
            icon: <FaHome />,
            numero: 1250,
            sufijo: '+',
            titulo: 'Propiedades Vendidas',
            descripcion: 'Transacciones exitosas completadas con excelencia',
            color: '#5faaa7',
            features: ['Compra y venta', 'Alquileres', 'Tasaciones']
        },
        {
            icon: <FaUsers />,
            numero: 750,
            sufijo: '+',
            titulo: 'Familias Satisfechas',
            descripcion: 'Clientes que confían en nuestro profesionalismo',
            color: '#d68500',
            features: ['Atención personalizada', 'Resultados garantizados', 'Seguimiento continuo']
        },
        {
            icon: <FaHandshake />,
            numero: 15,
            sufijo: '+',
            titulo: 'Años de Experiencia',
            descripcion: 'Liderando el mercado inmobiliario local',
            color: '#4a8f8c',
            features: ['Mercado local', 'Tendencias actuales', 'Innovación constante']
        },
        {
            icon: <FaStar />,
            numero: 100,
            sufijo: '%',
            titulo: 'Satisfacción del Cliente',
            descripcion: 'Basado en encuestas y testimonios reales',
            color: '#3d7a78',
            features: ['Calidad de servicio', 'Comunicación efectiva', 'Resultados superiores']
        }
    ];

    // Intersection Observer para animaciones
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setIsVisible(true);
                    setHasAnimated(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    // Animación de contadores
    useEffect(() => {
        if (!isVisible) return;

        const animateCounters = () => {
            const duration = 2500; // 2.5 segundos
            const steps = 80;
            const stepDuration = duration / steps;

            const interval = setInterval(() => {
                setCounters(prev => {
                    const newCounters = { ...prev };
                    let allComplete = true;

                    estadisticas.forEach((stat, index) => {
                        const key = Object.keys(newCounters)[index];
                        const target = stat.numero;
                        const current = newCounters[key];
                        
                        if (current < target) {
                            const increment = Math.ceil(target / steps);
                            newCounters[key] = Math.min(current + increment, target);
                            allComplete = false;
                        }
                    });

                    if (allComplete) {
                        clearInterval(interval);
                    }

                    return newCounters;
                });
            }, stepDuration);

            return () => clearInterval(interval);
        };

        // Iniciar animación después de un pequeño delay
        const timer = setTimeout(animateCounters, 300);
        return () => clearTimeout(timer);
    }, [isVisible, estadisticas]);

    const handleWhatsApp = () => {
        const telefono = '5492664618958';
        const mensaje = `¡Hola! Me interesa conocer más sobre sus servicios inmobiliarios y estadísticas de éxito. ¿Podrían brindarme más información?`;
        const whatsappUrl = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section 
            ref={sectionRef}
            className={`estadisticas-section ${isVisible ? 'visible' : ''}`} 
            id="estadisticas"
        >
            <div className="estadisticas-container">
                <div className="estadisticas-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>NÚMEROS QUE HABLAN POR SÍ SOLOS</h2>
                    <p>Nuestro historial de éxito y confianza en el mercado inmobiliario</p>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>

                <div className="estadisticas-grid">
                    {estadisticas.map((estadistica, index) => (
                        <div 
                            className="estadistica-card" 
                            key={index}
                            style={{ '--card-color': estadistica.color }}
                        >
                            <div className="estadistica-icon">
                                {estadistica.icon}
                            </div>
                            <div className="estadistica-content">
                                <div className="estadistica-numero">
                                    <span className="numero">{counters[Object.keys(counters)[index]]}</span>
                                    <span className="sufijo">{estadistica.sufijo}</span>
                                </div>
                                <h3>{estadistica.titulo}</h3>
                                <p className="estadistica-descripcion">{estadistica.descripcion}</p>
                                <ul className="estadistica-features">
                                    {estadistica.features.map((feature, featureIndex) => (
                                        <li key={featureIndex}>
                                            <FaHeart className="feature-icon" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="estadistica-overlay"></div>
                        </div>
                    ))}
                </div>

                <div className="estadisticas-cta">
                    <div className="cta-content">
                        <h3>¿Quieres ser parte de nuestra historia de éxito?</h3>
                        <p>Únete a las cientos de familias que ya confiaron en nosotros y descubre por qué somos la mejor opción en el mercado inmobiliario</p>
                        <div className="cta-buttons">
                            <a href="/propiedades" className="estadisticas-btn estadisticas-btn-primary">
                                <span>Ver Propiedades</span>
                                <FaChartLine className="estadisticas-btn-icon" />
                            </a>
                            <button className="estadisticas-btn estadisticas-btn-secondary" onClick={handleWhatsApp}>
                                <span>Contactar</span>
                                <FaHandshake className="estadisticas-btn-icon" />
                            </button>
                        </div>
                    </div>
                    <div className="cta-decoration">
                        <div className="cta-circle"></div>
                        <div className="cta-line"></div>
                        <div className="cta-dots">
                            <div className="cta-dot"></div>
                            <div className="cta-dot"></div>
                            <div className="cta-dot"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Estadisticas;
