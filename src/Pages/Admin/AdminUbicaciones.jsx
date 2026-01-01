import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt } from 'react-icons/fa';
import GestionUbicaciones from '../../Components/Admin/GestionUbicaciones/GestionUbicaciones';
import './AdminUbicaciones.css';

const AdminUbicaciones = () => {
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    // Verificar si el usuario es admin
    const esAdmin = isAuthenticated && user?.rol_nombre === 'admin';

    if (!esAdmin) {
        return (
            <div className="admin-access-denied">
                <h2>Acceso Denegado</h2>
                <p>Necesitas permisos de administrador para acceder a esta sección.</p>
            </div>
        );
    }

    return (
        <div className="admin-ubicaciones-page">
            <div className="admin-ubicaciones-header">
                <button 
                    className="back-button"
                    onClick={() => navigate('/admin')}
                >
                    <FaArrowLeft />
                    Volver al Panel
                </button>
            </div>

            <div className="admin-ubicaciones-content">
                <div className="ubicaciones-info">
                    <div className="info-card">
                        <h3>¿Cómo funciona?</h3>
                        <ul>
                            <li><strong>Provincias:</strong> Nivel superior (ej: San Luis, Buenos Aires)</li>
                            <li><strong>Ciudades:</strong> Dependen de una provincia (ej: San Luis Capital, Villa Mercedes)</li>
                            <li><strong>Barrios:</strong> Dependen de una ciudad (ej: Centro, La Florida)</li>
                        </ul>
                    </div>
                    
                    <div className="info-card">
                        <h3>Funcionalidades</h3>
                        <ul>
                            <li>✅ Crear nuevas ubicaciones</li>
                            <li>✅ Editar ubicaciones existentes</li>
                            <li>✅ Eliminar ubicaciones (soft delete)</li>
                            <li>✅ Vista jerárquica en árbol</li>
                            <li>✅ Búsqueda y filtros</li>
                        </ul>
                    </div>
                </div>

                <div className="ubicaciones-main">
                    <GestionUbicaciones />
                </div>
            </div>
        </div>
    );
};

export default AdminUbicaciones;
