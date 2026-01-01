import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Componente reutilizable para items del navbar
 * Maneja tanto links como botones con soporte para desktop y mobile
 */
const NavItem = ({ 
    children, 
    to, 
    onClick, 
    className = '', 
    disabled = false,
    desktopContent,
    mobileContent
}) => {
    const content = desktopContent || mobileContent || children;
    
    return (
        <li className={`nav-item ${className}`}>
            {/* Desktop */}
            <div className="desktop-dropdown">
                {to ? (
                    <Link to={to} className="nav-link" onClick={onClick}>
                        {desktopContent || content}
                    </Link>
                ) : (
                    <button 
                        className="nav-link" 
                        onClick={onClick}
                        disabled={disabled}
                    >
                        {desktopContent || content}
                    </button>
                )}
            </div>
            
            {/* Mobile */}
            <div className="mobile-dropdown">
                {to ? (
                    <Link to={to} className="nav-link" onClick={onClick}>
                        {mobileContent || content}
                    </Link>
                ) : (
                    <button 
                        className="nav-link" 
                        onClick={onClick}
                        disabled={disabled}
                    >
                        {mobileContent || content}
                    </button>
                )}
            </div>
        </li>
    );
};

export default NavItem;

