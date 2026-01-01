import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaCog, FaSignOutAlt, FaMapMarkerAlt, FaHome } from 'react-icons/fa';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import './UserMenu.css';

const UserMenu = () => {
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const userDropdownRef = useRef(null);
    const navigate = useNavigate();
    const { user, logout, isAuthenticated } = useAuth();
    const { showSuccess } = useToast();

    // Verificar si el usuario es admin
    const esAdmin = isAuthenticated && user?.rol_nombre === 'admin';

    useEffect(() => {
        function handleClickOutside(event) {
            if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
                setShowUserDropdown(false);
            }
        }
        
        if (showUserDropdown) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        }
        
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [showUserDropdown]);

    const handleEscape = (event) => {
        if (event.key === 'Escape') {
            setShowUserDropdown(false);
        }
    };

    const toggleDropdown = () => {
        setShowUserDropdown(prev => !prev);
    };

    const handleLogout = () => {
        logout();
        setShowUserDropdown(false);
        showSuccess('Sesión cerrada exitosamente');
        navigate('/');
    };

    const handleAdminClick = () => {
        setShowUserDropdown(false);
        navigate('/admin');
    };

    const handleUbicacionesClick = () => {
        setShowUserDropdown(false);
        navigate('/admin/ubicaciones');
    };

    const handlePropiedadesClick = () => {
        setShowUserDropdown(false);
        navigate('/admin/propiedades');
    };

    return (
        <div 
            className={`user-menu${showUserDropdown ? ' active' : ''}`} 
            ref={userDropdownRef}
        >
            <button 
                className="user-menu-button"
                aria-label="Menú de usuario"
                aria-expanded={showUserDropdown}
                aria-haspopup="true"
                onClick={toggleDropdown}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleDropdown();
                    }
                }}
            >
                <FaUser className="user-menu-icon" aria-hidden="true" />
            </button>
            
            {showUserDropdown && (
                <div 
                    className="user-dropdown"
                    role="menu"
                    aria-label="Opciones de usuario"
                >
                    <div className="user-info">
                        <span className="user-name">
                            {user?.nombre || user?.email || 'Usuario'}
                        </span>
                    </div>
                    
                    {esAdmin && (
                        <>
                            <button 
                                className="user-dropdown-button admin-button"
                                onClick={handleAdminClick}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleAdminClick();
                                    }
                                }}
                                role="menuitem"
                                aria-label="Acceder al panel de administración"
                            >
                                <FaCog aria-hidden="true" />
                                Panel de Administración
                            </button>
                            <button 
                                className="user-dropdown-button"
                                onClick={handleUbicacionesClick}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleUbicacionesClick();
                                    }
                                }}
                                role="menuitem"
                                aria-label="Gestión de ubicaciones"
                            >
                                <FaMapMarkerAlt aria-hidden="true" />
                                Gestión de Ubicaciones
                            </button>
                            <button 
                                className="user-dropdown-button"
                                onClick={handlePropiedadesClick}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handlePropiedadesClick();
                                    }
                                }}
                                role="menuitem"
                                aria-label="Gestión de propiedades"
                            >
                                <FaHome aria-hidden="true" />
                                Gestión de Propiedades
                            </button>
                        </>
                    )}
                    
                    <button 
                        className="user-dropdown-button logout-button"
                        onClick={handleLogout}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleLogout();
                            }
                        }}
                        role="menuitem"
                        aria-label="Cerrar sesión"
                    >
                        <FaSignOutAlt aria-hidden="true" />
                        Cerrar Sesión
                    </button>
                </div>
            )}
        </div>
    );
};

export default UserMenu; 