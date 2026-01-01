import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import LoginButton from '../../Auth/LoginButton/LoginButton';
import UserMenu from '../../Auth/userMenu/UserMenu';
import NavItem from './NavItem/NavItem';
import NavDropdown from './NavDropdown/NavDropdown';
import { useAuth } from '../../../context/AuthContext';
import { useNavbarNavigation } from '../../../hooks/useNavbarNavigation';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const { isAuthenticated } = useAuth();
    
    // Hook personalizado para navegación
    const {
        handleTipoPropiedadClick,
        handleTipoAlquilerClick,
        handleOperacionClick,
        handleScrollToSection,
        dropdownItemsCompra,
        dropdownItemsAlquiler,
        cerrarMenu
    } = useNavbarNavigation(setIsMenuOpen, setOpenDropdown);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setOpenDropdown(null); // Cerrar dropdowns al abrir/cerrar menú
    };

    const toggleDropdown = (dropdownName) => {
        setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    };

    return (
        <>
            <nav id="navigation" className="navbar" role="navigation" aria-label="Navegación principal">
                <div className="navbar-container">
                    <Link to="/" className="navbar-logo" onClick={cerrarMenu} aria-label="Ir al inicio">
                        <img src="/logo-cip.png" alt="CIP Inmobiliaria" className="navbar-logo-img" />
                    </Link>

                    <button 
                        className="menu-icon" 
                        onClick={toggleMenu}
                        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    <ul className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
                        <NavDropdown
                            label="Comprar"
                            items={dropdownItemsCompra}
                            onItemClick={handleTipoPropiedadClick}
                            onTriggerClick={() => handleOperacionClick('compra')}
                            openDropdown={openDropdown}
                            dropdownName="compra"
                            onToggleDropdown={toggleDropdown}
                        />
                        
                        <NavDropdown
                            label="Alquiler"
                            items={dropdownItemsAlquiler}
                            onItemClick={handleTipoAlquilerClick}
                            onTriggerClick={() => handleOperacionClick('alquiler')}
                            openDropdown={openDropdown}
                            dropdownName="alquiler"
                            onToggleDropdown={toggleDropdown}
                        />
                        
                        <NavItem onClick={() => handleOperacionClick('venta')}>
                            Venta
                        </NavItem>
                        
                        <NavItem 
                            className="nav-item-hidden"
                            disabled={true}
                            desktopContent={
                                <span className="permuta-button">
                                    Permuta
                                    <span className="coming-soon-badge">Próximamente</span>
                                </span>
                            }
                            mobileContent={
                                <span className="permuta-button">
                                    Permuta
                                    <span className="coming-soon-badge">Próximamente</span>
                                </span>
                            }
                        />
                        
                        <NavItem to="/constructora" onClick={cerrarMenu}>
                            Constructora
                        </NavItem>
                        
                        <NavItem to="/nosotros" onClick={cerrarMenu}>
                            Nosotros
                        </NavItem>
                        
                        <NavItem onClick={() => handleScrollToSection('contacto')}>
                            Contacto
                        </NavItem>
                    </ul>

                    <div className="nav-icons">
                        {isAuthenticated ? <UserMenu /> : <LoginButton />}
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;

