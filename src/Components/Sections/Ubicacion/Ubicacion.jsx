import React from 'react';
import './Ubicacion.css';

const Ubicacion = () => {

    return (
        <section className="ubicacion-section" id="ubicacion">
            <div className="ubicacion-container">
                <div className="ubicacion-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>NUESTRA UBICACIÓN</h2>
                    <p>Encontranos fácilmente en Manuel Zalazar 115, Carpintería, San Luis</p>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>

                <div className="mapa-container">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3370.336295360528!2d-65.0102387!3d-32.4096331!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d2e365076bf247:0x76decc27f668639f!2sCIP+Inmobiliaria+Constructora!5e0!3m2!1ses-419!2sar!4v1755126108862!5m2!1ses-419!2sar" 
                        width="100%" 
                        height="450" 
                        style={{ border: 0 }} 
                        allowFullScreen="" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación de CIP Inmobiliaria Constructora"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default Ubicacion; 