import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaChevronRight } from 'react-icons/fa';
import { generarSchemaBreadcrumbs } from '../../../utils/seoUtils';
import SEO from '../../SEO/SEO';
import './Breadcrumbs.css';

/**
 * Componente de Breadcrumbs con schema.org
 * @param {Array} items - Array de items [{name, url}]
 */
const Breadcrumbs = ({ items = [] }) => {
    const location = useLocation();
    const baseUrl = 'https://inmobiliariacip.com.ar';
    
    // Construir items de breadcrumb
    const breadcrumbItems = [
        { name: 'Inicio', url: `${baseUrl}/` },
        ...items.map(item => ({
            name: item.name,
            url: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`
        }))
    ];

    // Generar schema.org
    const schema = generarSchemaBreadcrumbs(breadcrumbItems);

    if (breadcrumbItems.length <= 1) {
        return null; // No mostrar breadcrumbs si solo hay inicio
    }

    return (
        <>
            <SEO schema={schema} />
            <nav className="breadcrumbs" aria-label="Breadcrumb">
                <ol className="breadcrumbs-list">
                    {breadcrumbItems.map((item, index) => {
                        const isLast = index === breadcrumbItems.length - 1;
                        const isFirst = index === 0;
                        
                        return (
                            <li key={index} className="breadcrumbs-item">
                                {isLast ? (
                                    <span className="breadcrumbs-current" aria-current="page">
                                        {isFirst && <FaHome className="breadcrumbs-icon" />}
                                        {item.name}
                                    </span>
                                ) : (
                                    <>
                                        {isFirst ? (
                                            <Link to="/" className="breadcrumbs-link">
                                                <FaHome className="breadcrumbs-icon" />
                                                <span className="breadcrumbs-text">{item.name}</span>
                                            </Link>
                                        ) : (
                                            <Link to={item.url.replace(baseUrl, '')} className="breadcrumbs-link">
                                                {item.name}
                                            </Link>
                                        )}
                                        <FaChevronRight className="breadcrumbs-separator" aria-hidden="true" />
                                    </>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </>
    );
};

export default Breadcrumbs;

