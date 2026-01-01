import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FaMapMarkerAlt, FaHome, FaCog, FaChartLine, FaCheckCircle, FaTimesCircle, FaStar } from 'react-icons/fa';
// import { FaUsers, FaImages } from 'react-icons/fa'; // Comentado temporalmente
import './Admin.css';

const Admin = () => {
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();
    const { showError } = useToast();
    const [activeSection, setActiveSection] = useState('dashboard');

    // Cargar estadísticas del dashboard
    const { data: estadisticasData, isLoading: loadingStats, error: statsError, refetch: refetchStats } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => {
            const response = await adminService.obtenerEstadisticas();
            if (!response.data.success) {
                throw new Error(response.data.message || 'Error al cargar estadísticas');
            }
            return response.data.data;
        },
        enabled: isAuthenticated && user?.rol_nombre === 'admin',
        staleTime: 5 * 60 * 1000, // 5 minutos
        refetchInterval: 5 * 60 * 1000, // Actualizar cada 5 minutos
    });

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

    const menuItems = [
        {
            id: 'dashboard',
            title: 'Dashboard',
            icon: <FaCog />,
            description: 'Vista general del sistema'
        },
        {
            id: 'ubicaciones',
            title: 'Gestión de Ubicaciones',
            icon: <FaMapMarkerAlt />,
            description: 'Administrar provincias, ciudades y barrios',
            route: '/admin/ubicaciones'
        },
        {
            id: 'propiedades',
            title: 'Gestión de Propiedades',
            icon: <FaHome />,
            description: 'Administrar propiedades inmobiliarias',
            route: '/admin/propiedades'
        },
        // {
        //     id: 'usuarios',
        //     title: 'Gestión de Usuarios',
        //     icon: <FaUsers />,
        //     description: 'Administrar usuarios del sistema',
        //     route: '/admin/usuarios'
        // },
        // {
        //     id: 'banners',
        //     title: 'Gestión de Banners',
        //     icon: <FaImages />,
        //     description: 'Administrar banners promocionales',
        //     route: '/admin/banners'
        // }
    ];

    const handleMenuClick = (item) => {
        if (item.route) {
            navigate(item.route);
        } else {
            setActiveSection(item.id);
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Panel de Administración</h1>
                <p>Bienvenido, {user?.nombre} {user?.apellido}</p>
            </div>

            <div className="admin-content">
                <div className="admin-sidebar">
                    <nav className="admin-nav">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                className={`admin-nav-item ${activeSection === item.id ? 'active' : ''}`}
                                onClick={() => handleMenuClick(item)}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <div className="nav-content">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="admin-main">
                    {activeSection === 'dashboard' && (
                        <div className="admin-dashboard">
                            <div className="dashboard-header">
                                <h2>Dashboard</h2>
                                <button 
                                    className="refresh-stats-btn"
                                    onClick={() => refetchStats()}
                                    title="Actualizar estadísticas"
                                    disabled={loadingStats}
                                >
                                    <FaChartLine /> {loadingStats ? 'Actualizando...' : 'Actualizar'}
                                </button>
                            </div>

                            {loadingStats ? (
                                <div className="dashboard-loading">
                                    <div className="loading-spinner"></div>
                                    <p>Cargando estadísticas...</p>
                                </div>
                            ) : statsError ? (
                                <div className="dashboard-error">
                                    <p>Error al cargar estadísticas: {statsError.message}</p>
                                    <button onClick={() => refetchStats()}>Reintentar</button>
                                </div>
                            ) : estadisticasData ? (
                                <>
                                    <div className="dashboard-stats">
                                        <div className="stat-card stat-card-primary">
                                            <div className="stat-icon">
                                                <FaHome />
                                            </div>
                                            <div className="stat-content">
                                                <h3>Propiedades</h3>
                                                <p className="stat-number">{estadisticasData.propiedades?.total || 0}</p>
                                                <p className="stat-label">Total registradas</p>
                                                <div className="stat-details">
                                                    <span className="stat-detail-item">
                                                        <FaCheckCircle className="stat-detail-icon success" />
                                                        {estadisticasData.propiedades?.activas || 0} activas
                                                    </span>
                                                    <span className="stat-detail-item">
                                                        <FaTimesCircle className="stat-detail-icon danger" />
                                                        {estadisticasData.propiedades?.inactivas || 0} inactivas
                                                    </span>
                                                    <span className="stat-detail-item">
                                                        <FaStar className="stat-detail-icon warning" />
                                                        {estadisticasData.propiedades?.destacadas || 0} destacadas
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="stat-card stat-card-secondary">
                                            <div className="stat-icon">
                                                <FaMapMarkerAlt />
                                            </div>
                                            <div className="stat-content">
                                                <h3>Ubicaciones</h3>
                                                <p className="stat-number">{estadisticasData.ubicaciones?.total || 0}</p>
                                                <p className="stat-label">Total registradas</p>
                                                <div className="stat-details">
                                                    <span className="stat-detail-item">
                                                        {estadisticasData.ubicaciones?.provincias || 0} provincias
                                                    </span>
                                                    <span className="stat-detail-item">
                                                        {estadisticasData.ubicaciones?.ciudades || 0} ciudades
                                                    </span>
                                                    <span className="stat-detail-item">
                                                        {estadisticasData.ubicaciones?.barrios || 0} barrios
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {estadisticasData.propiedades_por_tipo && estadisticasData.propiedades_por_tipo.length > 0 && (
                                            <div className="stat-card stat-card-info">
                                                <div className="stat-icon">
                                                    <FaChartLine />
                                                </div>
                                                <div className="stat-content">
                                                    <h3>Por Tipo</h3>
                                                    <div className="stat-list">
                                                        {estadisticasData.propiedades_por_tipo.slice(0, 3).map((item, index) => (
                                                            <div key={index} className="stat-list-item">
                                                                <span className="stat-list-label">{item.tipo || 'Sin especificar'}</span>
                                                                <span className="stat-list-value">{item.cantidad}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {estadisticasData.propiedades_por_operacion && estadisticasData.propiedades_por_operacion.length > 0 && (
                                            <div className="stat-card stat-card-success">
                                                <div className="stat-icon">
                                                    <FaChartLine />
                                                </div>
                                                <div className="stat-content">
                                                    <h3>Por Operación</h3>
                                                    <div className="stat-list">
                                                        {estadisticasData.propiedades_por_operacion.map((item, index) => (
                                                            <div key={index} className="stat-list-item">
                                                                <span className="stat-list-label">{item.operacion || 'Sin especificar'}</span>
                                                                <span className="stat-list-value">{item.cantidad}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                            
                                    <div className="dashboard-actions">
                                        <h3>Acciones Rápidas</h3>
                                        <div className="action-buttons">
                                            <button 
                                                className="action-btn-gestionar-ubicaciones"
                                                onClick={() => navigate('/admin/ubicaciones')}
                                            >
                                                <FaMapMarkerAlt />
                                                Gestionar Ubicaciones
                                            </button>
                                            <button 
                                                className="action-btn-crear-propiedad"
                                                onClick={() => navigate('/propiedades/crear')}
                                            >
                                                <FaHome />
                                                Crear Nueva Propiedad
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : null}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Admin;
