import React, { useState, useEffect } from 'react';
import './Hero.css';
import BuscadorHero from './BuscadorHero/BuscadorHero';

// Importar las imágenes locales
import portada1 from '../../../assets/portada1.jpeg';
import portada2 from '../../../assets/portada2.jpeg';
import portada3 from '../../../assets/portada3.jpeg';
import portada4 from '../../../assets/portada4.jpeg';
import portada5 from '../../../assets/portada5.jpeg';

const Hero = () => {
    const [imagenActual, setImagenActual] = useState(0);
    
    // Array de imágenes de fondo
    const imagenes = [portada1, portada2, portada3, portada4, portada5];
    
    // Cambiar imagen automáticamente cada 5 segundos
    useEffect(() => {
        const intervalo = setInterval(() => {
            setImagenActual((prevIndex) => (prevIndex + 1) % imagenes.length);
        }, 5000); // 5 segundos
        
        return () => clearInterval(intervalo);
    }, [imagenes.length]);

    return (
        <section className="hero">
            <div className="hero-background">
                <div 
                    className="hero-background-image"
                    style={{
                        backgroundImage: `url(${imagenes[imagenActual]})`
                    }}
                ></div>
                <div className="hero-overlay"></div>
            </div>
            
            <div className="hero-content">
                <div className="hero-text">
                    <h1 className="hero-title">
                        Encuentra tu <span className="hero-highlight">propiedad ideal</span>
                    </h1>
                    <p className="hero-subtitle">
                        Descubre las mejores propiedades en las ubicaciones más exclusivas
                    </p>
                </div>
                
                <BuscadorHero />
            </div>
        </section>
    );
};

export default Hero; 