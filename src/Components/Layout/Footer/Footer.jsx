import React from 'react';
import './Footer.css';
import UnikuoDeveloper from './UnikuoDeveloper';
import { CONTACTO_INFO } from '../../../constants/contacto';

const Footer = () => {
    const handleWhatsApp = () => {
        const mensaje = encodeURIComponent('Hola! Me gustaría obtener más información sobre sus propiedades y servicios inmobiliarios.');
        const telefono = '5492664618958';
        window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
    };

    const handleEmail = () => {
        window.open('mailto:info@inmobiliariacip.com.ar', '_blank');
    };

    const handleFacebook = () => {
        window.open('https://facebook.com/cipinmobiliariaconstructora', '_blank');
    };

    const handleGoogleMaps = () => {
        window.open('https://www.google.com/maps/place/CIP+Inmobiliaria+Constructora/@-32.409632,-65.0108824,19z/data=!3m1!4b1!4m6!3m5!1s0x95d2e365076bf247:0x76decc27f668639f!8m2!3d-32.4096331!4d-65.0102387!16s%2Fg%2F1jkvvyfcz?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D', '_blank');
    };

    const handleTwitter = () => {
        window.open(CONTACTO_INFO.REDES_SOCIALES.TWITTER, '_blank');
    };

    const handleYouTube = () => {
        window.open(CONTACTO_INFO.REDES_SOCIALES.YOUTUBE, '_blank');
    };

    const handleInstagram = () => {
        window.open(CONTACTO_INFO.REDES_SOCIALES.INSTAGRAM, '_blank');
    };

    return (
        <footer className="main-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Acerca de CIP</h3>
                    <p>Somos una inmobiliaria y constructora, con más de 15 años en el mercado. Nos caracteriza la confiabilidad, transparencia y cordialidad en nuestro trabajo. Conocemos la zona por haber nacido y vivido en ella.</p>
                </div>
                <div className="footer-section">
                    <h3>Contacto</h3>
                    <p>Email: info@inmobiliariacip.com.ar</p>
                    <p>Teléfono: (02656) 479 201</p>
                    <p>WhatsApp: +54 9 2664 61-8958</p>
                    <p>WhatsApp: +54 9 2665 04-6713</p>
                    <p>Dirección: Manuel Zalazar 115, Carpintería, San Luis</p>
                </div>
                <div className="footer-section">
                    <h3>Síguenos</h3>
                    <div className="social-links">
                        <a href="#" onClick={handleFacebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                        <a href="#" onClick={handleTwitter} target="_blank" rel="noopener noreferrer">Twitter</a>
                        <a href="#" onClick={handleYouTube} target="_blank" rel="noopener noreferrer">YouTube</a>
                        <a href="#" onClick={handleInstagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="#" onClick={handleWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                        <a href="#" onClick={handleGoogleMaps} target="_blank" rel="noopener noreferrer">Ubicación</a>
                    </div>
                </div>
            </div>
            <UnikuoDeveloper />
        </footer>
    );
};

export default Footer; 