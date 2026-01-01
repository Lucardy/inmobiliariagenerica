import React, { useState, useEffect } from 'react';
import { FaAward, FaHandshake, FaClipboardCheck, FaBuilding, FaTools, FaHome, FaHardHat, FaRulerCombined } from 'react-icons/fa';
import './Constructora.css';

// Importar imágenes
import img1 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.03.jpeg';
import img2 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04 (1).jpeg';
import img3 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04 (2).jpeg';
import img4 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04 (3).jpeg';
import img5 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04 (4).jpeg';
import img6 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04 (5).jpeg';
import img7 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04 (6).jpeg';
import img8 from '../../../assets/constructora/WhatsApp Image 2025-11-25 at 17.43.04.jpeg';

const Constructora = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    // Cerrar modal con tecla ESC
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && selectedImage) {
                setSelectedImage(null);
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [selectedImage]);

    const imagenes = [
        { src: img1, alt: 'Obra constructora CIP' },
        { src: img2, alt: 'Proyecto en construcción' },
        { src: img3, alt: 'Construcción CIP' },
        { src: img4, alt: 'Obra constructora' },
        { src: img5, alt: 'Proyecto constructora' },
        { src: img6, alt: 'Construcción CIP' },
        { src: img7, alt: 'Obra en desarrollo' },
        { src: img8, alt: 'Proyecto constructora CIP' }
    ];

    const modalidades = [
        {
            icon: <FaClipboardCheck />,
            titulo: "Llave en Mano",
            descripcion: "Entrega completa de su proyecto terminado y listo para habitar"
        },
        {
            icon: <FaHandshake />,
            titulo: "Por Etapas",
            descripcion: "Construcción progresiva que se adapta a su presupuesto y tiempo"
        }
    ];

    const pilares = [
        {
            icon: <FaAward />,
            titulo: "Calidad",
            descripcion: "Materiales de primera y mano de obra especializada"
        },
        {
            icon: <FaClipboardCheck />,
            titulo: "Cumplimiento",
            descripcion: "Respetamos plazos y compromisos establecidos"
        },
        {
            icon: <FaHandshake />,
            titulo: "Valor",
            descripcion: "Precios justos y transparencia en todos los costos"
        }
    ];

    return (
        <section className="constructora-section" id="constructora">
            <div className="constructora-container">
                <div className="constructora-header">
                    <div className="constructora-header-icon">
                        <FaBuilding className="header-main-icon" />
                    </div>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>Constructora</h2>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <p className="constructora-subtitle">
                        <span className="cip-highlight">CIP</span> Inmobiliaria Constructora es una empresa familiar dedicada a la actividad de la construcción.
                    </p>
                    
                    <div className="constructora-stats">
                        <div className="stat-item">
                            <div className="stat-icon">
                                <FaHardHat />
                            </div>
                            <div className="stat-content">
                                <div className="stat-number">15+</div>
                                <div className="stat-label">Años de experiencia</div>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">
                                <FaHome />
                            </div>
                            <div className="stat-content">
                                <div className="stat-number">100+</div>
                                <div className="stat-label">Proyectos realizados</div>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">
                                <FaRulerCombined />
                            </div>
                            <div className="stat-content">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Satisfacción garantizada</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="constructora-content">
                    <div className="constructora-description">
                        <div className="description-icon">
                            <FaTools />
                        </div>
                        <div className="description-content">
                            <h3>Construimos tu proyecto ideal</h3>
                            <p>
                                Construimos su vivienda, local o complejo bajo la modalidad llave en mano o también bajo el sistema por etapas.
                            </p>
                            <p>
                                Lo asesoramos de la mejor manera, ya que la elección de construir su vivienda es una decisión para toda la vida.
                            </p>
                        </div>
                    </div>

                    <div className="constructora-modalidades">
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <h3>Modalidades de Construcción</h3>
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <div className="modalidades-grid">
                            {modalidades.map((modalidad, index) => (
                                <div key={index} className="modalidad-card">
                                    <div className="modalidad-icon">
                                        {modalidad.icon}
                                    </div>
                                    <h4>{modalidad.titulo}</h4>
                                    <p>{modalidad.descripcion}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="constructora-pilares">
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <h3>Nuestros Pilares Fundamentales</h3>
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <p className="pilares-intro">
                            Calidad, cumplimiento y valor son tres pilares fundamentales que hacen que CIP Constructora, genere confianza, avalando nuestras obras el reconocido prestigio.
                        </p>
                        <div className="pilares-grid">
                            {pilares.map((pilar, index) => (
                                <div key={index} className="pilar-card">
                                    <div className="pilar-icon">
                                        {pilar.icon}
                                    </div>
                                    <h4>{pilar.titulo}</h4>
                                    <p>{pilar.descripcion}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="constructora-galeria">
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <h3>Nuestras Obras</h3>
                        <div className="header-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                        <p className="galeria-intro">
                            Conoce algunos de nuestros proyectos y obras realizadas con excelencia y dedicación.
                        </p>
                        <div className="galeria-grid">
                            {imagenes.map((imagen, index) => (
                                <div 
                                    key={index} 
                                    className="galeria-item"
                                    onClick={() => setSelectedImage(imagen.src)}
                                >
                                    <div className="galeria-image-wrapper">
                                        <img 
                                            src={imagen.src} 
                                            alt={imagen.alt}
                                            loading="lazy"
                                        />
                                        <div className="galeria-overlay">
                                            <div className="galeria-icon">🔍</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {selectedImage && (
                <div className="galeria-modal" onClick={() => setSelectedImage(null)}>
                    <div className="galeria-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button 
                            className="galeria-modal-close"
                            onClick={() => setSelectedImage(null)}
                            aria-label="Cerrar imagen"
                        >
                            ×
                        </button>
                        <img src={selectedImage} alt="Vista ampliada" />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Constructora;
