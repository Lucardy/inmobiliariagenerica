import React from 'react';
import './SkipLinks.css';

/**
 * Componente SkipLinks para navegación rápida por teclado
 * Permite a los usuarios saltar directamente al contenido principal
 * sin tener que navegar por todos los elementos del header
 */
const SkipLinks = () => {
    const skipLinks = [
        { id: 'main-content', label: 'Saltar al contenido principal', href: '#main-content' },
        { id: 'navigation', label: 'Saltar a navegación', href: '#navigation' },
        { id: 'search', label: 'Saltar a búsqueda', href: '#search' },
    ];

    return (
        <div className="skip-links">
            {skipLinks.map((link) => (
                <a
                    key={link.id}
                    href={link.href}
                    className="skip-link"
                    onClick={(e) => {
                        e.preventDefault();
                        const target = document.querySelector(link.href);
                        if (target) {
                            target.focus();
                            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    }}
                >
                    {link.label}
                </a>
            ))}
        </div>
    );
};

export default SkipLinks;

