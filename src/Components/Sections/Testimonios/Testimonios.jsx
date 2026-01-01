import React, { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonios.css';

const Testimonios = () => {
    const testimonios = [
        {
            nombre: "Martin Rodriguez",
            cargo: "Comprador",
            texto: "Pudimos concretar la compra despues de tener una atención personalizada. Empezamos comunicándonos a través de correos electrónicos y nos acercamos para que nos despejen todas las dudas que teníamos. Fueron super respetuosos y nos ayudaron en base al presupuesto que manejamos. Gracias a Pablo por la paciencia y todo el equipo de CIP por la atención."
        },
        {
            nombre: "Damian",
            cargo: "Comprador de Terreno",
            texto: "Los califico en 5 estrellas por no haber más. Nos asesoraron por terrenos con una profesionalidad, seriedad y además amabilidad que nos hicieron sentir más como amigos que como clientes. El trato fué cordialísimo tanto el ejecutivo de ventas como el resto de sus compañeros. Al fin nos decidimos por adquirir un terreno para nuestro retiro y además aprovechar los alquileres vacacionales que ofrecen. Sin duda son los mejores de Carpintería"
        },
        {
            nombre: "Marie Feliciano",
            cargo: "Cliente",
            texto: "Es una empresa confiable y seria, las construcciones están muy bien hechas y todos son muy atentos y amables."
        },
        {
            nombre: "Osvaldo Gonzales",
            cargo: "Comprador de Terreno y Casa",
            texto: "Vinimos a Carpintería con un sueño cambiar de vida…. llegamos y nos encontramos con una empresa que además de su gran calidad humana, nos allanaron todos los caminos para llegar a nuestro sueño, desde los más simples a los más complicados.. con gran asesoramiento en la elección de nuestro terreno.. la construcción de la casa llave en mano con una calidad pocas veces vista con detalles solo aplicables al lugar elegido. Luego lo más difícil se hizo fácil…de que vivir? Ellos a través de algunas inversiones nos dieron esa tranquilidad tan buscada y por último conseguimos amigos de los mejores, Cip es una gran familia y un cumplidor de sueños. Gracias."
        },
        {
            nombre: "Mercedes Leiva",
            cargo: "Cliente",
            texto: "Tuvieron siempre la mejor predisposición para aclarar todas nuestras dudas y nos asesoraron de la mejor manera, muy efectivos y prácticos, gente super recomendable por su seriedad y amabilidad en todo momento, y un profesionalismo más que destacado. Gracias a todos, muy agradecidos!!"
        }
    ];

    const [testimonioActual, setTestimonioActual] = useState(0);

    const siguienteTestimonio = () => {
        setTestimonioActual((prev) => (prev + 1) % testimonios.length);
    };

    const anteriorTestimonio = () => {
        setTestimonioActual((prev) => (prev - 1 + testimonios.length) % testimonios.length);
    };

    return (
        <section className="testimonios-section" id="testimonios">
            <div className="testimonios-container">
                <div className="testimonios-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>LO QUE DICEN NUESTROS CLIENTES</h2>
                    <p>Experiencias reales de quienes confían en nosotros para sus proyectos inmobiliarios</p>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>

                <div className="testimonios-carousel">
                    <button 
                        className="carousel-button prev" 
                        onClick={anteriorTestimonio}
                        aria-label="Testimonio anterior"
                    >
                        <FaChevronLeft />
                    </button>

                    <div className="testimonio-card">
                        <FaQuoteLeft className="quote-icon" aria-hidden="true" />
                        <p className="testimonio-text">{testimonios[testimonioActual].texto}</p>
                        <div className="testimonio-info">
                            <div className="testimonio-details">
                                <h3>{testimonios[testimonioActual].nombre}</h3>
                                <p>{testimonios[testimonioActual].cargo}</p>
                            </div>
                        </div>
                    </div>

                    <button 
                        className="carousel-button next" 
                        onClick={siguienteTestimonio}
                        aria-label="Testimonio siguiente"
                    >
                        <FaChevronRight />
                    </button>
                </div>

                <div className="testimonios-dots" role="tablist" aria-label="Indicadores de testimonios">
                    {testimonios.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === testimonioActual ? 'active' : ''}`}
                            onClick={() => setTestimonioActual(index)}
                            aria-label={`Ver testimonio ${index + 1} de ${testimonios.length}`}
                            role="tab"
                            aria-selected={index === testimonioActual}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonios; 