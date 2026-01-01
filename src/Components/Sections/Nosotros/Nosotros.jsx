import React from 'react';
import './Nosotros.css';
import qrImage from '../../../assets/qr.png';

const Nosotros = () => {
    return (
        <section className="nosotros-section" id="nosotros">
            <div className="nosotros-container">
                <div className="nosotros-header">
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <h2>Nosotros</h2>
                    <div className="header-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-dot"></div>
                        <div className="decoration-line"></div>
                    </div>
                </div>
                
                <div className="nosotros-content">
                    <div className="nosotros-text">
                        <p className="nosotros-description">
                            Somos una empresa familiar con más de 15 años de experiencia en el mercado. Creemos que un hogar no es solo una propiedad, sino el inicio de nuevos sueños.
                        </p>
                        
                        <p className="nosotros-caracteristicas">
                            Por eso, trabajamos con transparencia, compromiso y cercanía, acompañándote en cada paso para que encuentres el lugar ideal para tu familia, negocio o inversión.
                        </p>
                        
                        <p className="nosotros-caracteristicas">
                            Nuestra prioridad es que te sientas seguro y confiado, ofreciendo información clara, asesoramiento personalizado y las mejores opciones del mercado.
                        </p>
                        
                        <p className="nosotros-caracteristicas">
                            Con nosotros, tu búsqueda se convierte en una experiencia sencilla y emocionante, porque la confianza, transparencia y cordialidad es nuestra mejor garantía.
                        </p>
                    </div>
                </div>

                <div className="agentes-section">
                    <h3>Nuestra Martillera Pública</h3>
                    <div className="agente-single">
                        <div className="agente-card">
                            <div className="agente-imagen">
                                <div className="placeholder-imagen">
                                    <span>Imagen</span>
                                </div>
                            </div>
                            <div className="agente-info">
                                <h4>Ivana Lorena Mora</h4>
                                <p className="agente-cargo">Martillera Pública</p>
                                <p className="agente-matricula">Matrícula N° 777</p>
                            </div>
                        </div>
                        
                        <div className="certificado-section">
                            <h4>Certificado de Habilitación Profesional</h4>
                            <div className="certificado-info">
                                <div className="certificado-datos">
                                    <p><strong>Colegio:</strong> Colegio de Martilleros y Corredores Públicos de La Provincia de San Luis</p>
                                    <p><strong>Ley Provincial:</strong> N° XIV-0898-2014</p>
                                    <p><strong>Vigencia:</strong> Año 2025</p>
                                    <p><strong>CUIL/CUIT:</strong> 27-29607664-9</p>
                                    <p><strong>Empresa:</strong> CIP Inmobiliaria Constructora</p>
                                </div>
                                <div className="qr-placeholder">
                                    <div className="qr-container">
                                        <img 
                                            src={qrImage} 
                                            alt="Código QR del certificado digital" 
                                            className="qr-image"
                                            loading="lazy"
                                        />
                                        <p>Certificado digital</p>
                                    </div>
                                </div>
                            </div>
                            <div className="certificado-disclaimer">
                                <p><em>Cualquier diferencia en los datos de este documento con el certificado digital, quita la validez de este documento.</em></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Nosotros; 