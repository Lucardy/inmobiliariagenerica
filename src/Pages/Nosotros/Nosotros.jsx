import React from 'react';
import NosotrosSection from '../../Components/Sections/Nosotros/Nosotros';
import Servicios from '../../Components/Sections/Servicios/Servicios';
import VentajasCompetitivas from '../../Components/Sections/VentajasCompetitivas/VentajasCompetitivas';
import Estadisticas from '../../Components/Sections/Estadisticas/Estadisticas';
import Testimonios from '../../Components/Sections/Testimonios/Testimonios';
import SEO from '../../Components/SEO/SEO';
import Breadcrumbs from '../../Components/UI/Breadcrumbs/Breadcrumbs';
import './Nosotros.css';

const Nosotros = () => {
    const breadcrumbItems = [
        { name: 'Nosotros', url: '/nosotros' }
    ];

    return (
        <div className="nosotros-page">
            <SEO
                title="Nosotros | CIP Inmobiliaria - Más de 15 años de experiencia"
                description="Conoce más sobre CIP Inmobiliaria. Somos una empresa familiar con más de 15 años de experiencia en el mercado inmobiliario en Carpintería, San Luis. Transparencia, compromiso y cercanía."
                keywords="nosotros CIP, inmobiliaria Carpintería, experiencia inmobiliaria, martillera pública Carpintería, servicios inmobiliarios San Luis"
                url="https://inmobiliariacip.com.ar/nosotros"
                image="https://inmobiliariacip.com.ar/logo-cip.png"
            />
            <Breadcrumbs items={breadcrumbItems} />
            <div className="nosotros-page-container">
                <section className="nosotros-section-page" id="nosotros">
                    <div className="section-container">
                        <NosotrosSection />
                    </div>
                </section>

                <section className="nosotros-section-page" id="servicios">
                    <div className="section-container">
                        <Servicios />
                    </div>
                </section>

                <section className="nosotros-section-page" id="ventajas">
                    <div className="section-container">
                        <VentajasCompetitivas />
                    </div>
                </section>

                <section className="nosotros-section-page" id="estadisticas">
                    <div className="section-container">
                        <Estadisticas />
                    </div>
                </section>

                <section className="nosotros-section-page" id="testimonios">
                    <div className="section-container">
                        <Testimonios />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Nosotros;

