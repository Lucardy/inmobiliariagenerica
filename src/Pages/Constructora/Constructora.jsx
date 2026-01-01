import React from 'react';
import ConstructoraSection from '../../Components/Sections/Constructora/Constructora';
import SEO from '../../Components/SEO/SEO';
import Breadcrumbs from '../../Components/UI/Breadcrumbs/Breadcrumbs';
import './Constructora.css';

const Constructora = () => {
    const breadcrumbItems = [
        { name: 'Constructora', url: '/constructora' }
    ];

    return (
        <div className="constructora-page">
            <SEO
                title="Constructora CIP | Construcción de Casas y Proyectos en Carpintería"
                description="CIP Constructora en Carpintería, San Luis. Construcción de casas llave en mano, proyectos personalizados y desarrollos inmobiliarios. Más de 15 años de experiencia en construcción."
                keywords="constructora Carpintería, construcción casas Carpintería, casas llave en mano San Luis, constructora CIP, proyectos construcción Carpintería"
                url="https://inmobiliariacip.com.ar/constructora"
                image="https://inmobiliariacip.com.ar/logo-cip.png"
            />
            <Breadcrumbs items={breadcrumbItems} />
            <div className="constructora-page-container">
                <ConstructoraSection />
            </div>
        </div>
    );
};

export default Constructora;
