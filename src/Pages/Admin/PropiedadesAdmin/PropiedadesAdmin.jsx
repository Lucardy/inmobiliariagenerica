import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePropiedades } from '../../../context/PropiedadesContext';
import { propiedadesService } from '../../../services/api';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '../../../context/ToastContext';
import { handleApiError, getUserFriendlyMessage } from '../../../utils/errorHandler';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaArrowLeft, FaHome } from 'react-icons/fa';
import Button from '../../../Components/UI/Button/Button';
import ConfirmModal from '../../../Components/UI/ConfirmModal/ConfirmModal';
import { construirUrlImagen, obtenerImagenPrincipal } from '../../../utils/imageUtils.js';
import Logger from '../../../utils/logger.js';
import './PropiedadesAdmin.css';

const PropiedadesAdmin = () => {
    const navigate = useNavigate();
    const { propiedades, loading, error, recargarPropiedades } = usePropiedades();
    const queryClient = useQueryClient();
    const { showSuccess, showError } = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredPropiedades, setFilteredPropiedades] = useState([]);
    const [adminPropiedades, setAdminPropiedades] = useState([]);
    const [adminLoading, setAdminLoading] = useState(true);
    const [eliminandoPropiedades, setEliminandoPropiedades] = useState(new Set());
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(25);
    const [filterEstado, setFilterEstado] = useState('todas');
    const [filterOperacion, setFilterOperacion] = useState('');
    const [filterTipo, setFilterTipo] = useState('');
    const [filterDestacada, setFilterDestacada] = useState('todas');
    const [sortField, setSortField] = useState(null);
    const [sortDirection, setSortDirection] = useState('asc'); // 'asc' | 'desc'
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [confirmDeleteTitulo, setConfirmDeleteTitulo] = useState('');

    // Cargar todas las propiedades para el panel de administración
    useEffect(() => {
        const cargarTodasLasPropiedades = async () => {
            setAdminLoading(true);
            try {
                const params = { limit: 1000, admin: true };
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    console.log('Parámetros enviados al admin:', params);
                }
                const response = await propiedadesService.listar(params); // Obtener todas las propiedades para admin
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    console.log('Respuesta del admin:', response.data);
                }
                if (response.data?.success) {
                    setAdminPropiedades(response.data.data || []);
                }
            } catch (error) {
                if (import.meta.env.VITE_APP_DEBUG === 'true') {
                    console.error('Error cargando propiedades para admin:', error);
                }
            } finally {
                setAdminLoading(false);
            }
        };

        cargarTodasLasPropiedades();
    }, []);

    // Opciones únicas de tipo y operación (derivadas de los datos cargados)
    const tiposDisponibles = useMemo(() => {
        const set = new Set();
        adminPropiedades.forEach((p) => {
            if (p.tipo_propiedad_nombre) {
                set.add(p.tipo_propiedad_nombre);
            }
        });
        return Array.from(set).sort();
    }, [adminPropiedades]);

    const operacionesDisponibles = useMemo(() => {
        const set = new Set();
        adminPropiedades.forEach((p) => {
            if (p.operacion_nombre) {
                set.add(p.operacion_nombre);
            }
        });
        return Array.from(set).sort();
    }, [adminPropiedades]);

    useEffect(() => {
        if (adminPropiedades) {
            Logger.dev('PropiedadesAdmin - Todas las propiedades:', adminPropiedades);
            if (adminPropiedades.length > 0) {
                Logger.dev('PropiedadesAdmin - Primera propiedad completa:', adminPropiedades[0]);
                Logger.dev('PropiedadesAdmin - Imágenes de la primera propiedad:', adminPropiedades[0].imagenes);
            }
            
            const filtered = adminPropiedades.filter(propiedad => {
                const searchLower = searchTerm.toLowerCase();
                
                // Búsqueda básica
                const tituloMatch = propiedad.titulo.toLowerCase().includes(searchLower);
                const barrioMatch = propiedad.barrio && propiedad.barrio.toLowerCase().includes(searchLower);
                const ciudadMatch = propiedad.ciudad && propiedad.ciudad.toLowerCase().includes(searchLower);
                
                // Búsqueda por código de referencia
                const codigoReferencia = obtenerCodigoReferencia(propiedad);
                const codigoMatch = codigoReferencia && codigoReferencia.toLowerCase().includes(searchLower);

                const matchesSearch = tituloMatch || barrioMatch || ciudadMatch || codigoMatch;

                // Filtro por estado
                const esActiva = propiedad.activa === true || propiedad.activa === 1;
                const matchesEstado =
                    filterEstado === 'todas' ||
                    (filterEstado === 'activas' && esActiva) ||
                    (filterEstado === 'inactivas' && !esActiva);

                // Filtro por operación
                const matchesOperacion =
                    !filterOperacion || propiedad.operacion_nombre === filterOperacion;

                // Filtro por tipo
                const matchesTipo =
                    !filterTipo || propiedad.tipo_propiedad_nombre === filterTipo;

                // Filtro por destacada
                const matchesDestacada =
                    filterDestacada === 'todas' ||
                    (filterDestacada === 'si' && propiedad.destacada) ||
                    (filterDestacada === 'no' && !propiedad.destacada);

                return (
                    matchesSearch &&
                    matchesEstado &&
                    matchesOperacion &&
                    matchesTipo &&
                    matchesDestacada
                );
            });
            setFilteredPropiedades(filtered);
            setCurrentPage(1); // Reiniciar a la primera página cuando cambian filtros/búsqueda
        }
    }, [adminPropiedades, searchTerm, filterEstado, filterOperacion, filterTipo, filterDestacada]);

    // Ordenamiento de propiedades filtradas
    const sortedPropiedades = useMemo(() => {
        if (!sortField) return filteredPropiedades;

        const sorted = [...filteredPropiedades];

        sorted.sort((a, b) => {
            let valA;
            let valB;

            switch (sortField) {
                case 'codigo':
                    valA = obtenerCodigoReferencia(a) || '';
                    valB = obtenerCodigoReferencia(b) || '';
                    break;
                case 'titulo':
                    valA = a.titulo || '';
                    valB = b.titulo || '';
                    break;
                case 'tipo':
                    valA = a.tipo_propiedad_nombre || '';
                    valB = b.tipo_propiedad_nombre || '';
                    break;
                case 'operacion':
                    valA = a.operacion_nombre || '';
                    valB = b.operacion_nombre || '';
                    break;
                case 'ubicacion':
                    valA = `${a.barrio || ''} ${a.ciudad || ''}`.trim();
                    valB = `${b.barrio || ''} ${b.ciudad || ''}`.trim();
                    break;
                case 'precio':
                    valA = Number(a.precio) || 0;
                    valB = Number(b.precio) || 0;
                    break;
                case 'estado':
                    // Activas primero
                    const activaA = a.activa === true || a.activa === 1 ? 1 : 0;
                    const activaB = b.activa === true || b.activa === 1 ? 1 : 0;
                    valA = activaA;
                    valB = activaB;
                    break;
                default:
                    return 0;
            }

            if (typeof valA === 'string' && typeof valB === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }

            if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
            if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });

        return sorted;
    }, [filteredPropiedades, sortField, sortDirection]);

    // Datos de paginación calculados en el frontend
    const totalPropiedades = sortedPropiedades.length;
    const totalPages = Math.max(1, Math.ceil(totalPropiedades / pageSize));
    const currentPageSafe = Math.min(currentPage, totalPages);
    const startIndex = (currentPageSafe - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const propiedadesPagina = sortedPropiedades.slice(startIndex, endIndex);

    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > totalPages) return;
        setCurrentPage(newPage);
    };

    const handlePageSizeChange = (e) => {
        const newSize = Number(e.target.value) || 25;
        setPageSize(newSize);
        setCurrentPage(1);
    };

    const handleSort = (field) => {
        if (sortField === field) {
            // Alternar dirección
            setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const getSortIndicator = (field) => {
        if (sortField !== field) return '↕';
        return sortDirection === 'asc' ? '↑' : '↓';
    };

    const handleCrearPropiedad = () => {
        navigate('/propiedades/crear');
    };

    const handleEditarPropiedad = (id) => {
        navigate(`/propiedades/editar/${id}`);
    };

    const handleVerPropiedad = (id) => {
        navigate(`/propiedades/${id}`);
    };

    const solicitarEliminarPropiedad = (propiedad) => {
        setConfirmDeleteId(propiedad.id);
        setConfirmDeleteTitulo(propiedad.titulo);
    };

    const cerrarConfirmEliminar = () => {
        setConfirmDeleteId(null);
        setConfirmDeleteTitulo('');
    };

    const handleEliminarPropiedadConfirmado = async () => {
        if (!confirmDeleteId) return;
        const id = confirmDeleteId;

        try {
            // Marcar la propiedad como en proceso de eliminación
            setEliminandoPropiedades(prev => new Set(prev).add(id));
            
            const response = await propiedadesService.eliminar(id);
            
            if (response.data.success) {
                // Actualizar la lista local eliminando la propiedad
                setAdminPropiedades(prev => prev.filter(p => p.id !== id));
                setFilteredPropiedades(prev => prev.filter(p => p.id !== id));
                
                // Invalidar todas las consultas relacionadas con propiedades
                queryClient.invalidateQueries({ queryKey: ['propiedades'] });
                queryClient.invalidateQueries({ queryKey: ['propiedades_todas'] });
                queryClient.invalidateQueries({ queryKey: ['propiedades_filtradas'] });
                queryClient.invalidateQueries({ queryKey: ['propiedades_admin'] });
                // Invalidar consultas de tipos de propiedad para actualizar el navbar
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_con_propiedades'] });
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_venta'] });
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_alquiler'] });
                queryClient.invalidateQueries({ queryKey: ['tipos_propiedad_operaciones_con_propiedades'] });
                
                // Mostrar mensaje de éxito
                showSuccess('Propiedad eliminada permanentemente de la base de datos');
            } else {
                showError(response.data.message || 'Error al eliminar la propiedad');
            }
        } catch (error) {
            handleApiError(
                error,
                showError,
                showError, // Usar showError también para warnings en este caso
                'PropiedadesAdmin - Eliminar propiedad',
                {
                    customMessages: {
                        not_found: 'La propiedad no fue encontrada',
                        forbidden: 'No tienes permisos para eliminar esta propiedad'
                    }
                }
            );
        } finally {
            // Remover la propiedad del estado de eliminación
            setEliminandoPropiedades(prev => {
                const newSet = new Set(prev);
                newSet.delete(id);
                return newSet;
            });
            cerrarConfirmEliminar();
        }
    };

    const formatearPrecio = (precio, moneda = 'USD') => {
        if (!precio) return 'Consultar';
        
        // Formatear el número con separadores de miles
        const precioFormateado = new Intl.NumberFormat('es-AR', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(precio);
        
        // Agregar símbolo de moneda según el tipo
        if (moneda === 'USD') {
            return `U$S ${precioFormateado}`;
        } else if (moneda === 'EUR') {
            return `€ ${precioFormateado}`;
        } else if (moneda === 'ARS') {
            return `ARS$ ${precioFormateado}`;
        }
        
        return `$${precioFormateado}`;
    };

    const formatearEstado = (activa) => {
        if (activa === true || activa === 1) {
            return { texto: 'Activa', color: 'success' };
        } else {
            return { texto: 'Inactiva', color: 'danger' };
        }
    };

    const formatearOperacion = (operacionNombre) => {
        if (!operacionNombre) {
            return { texto: 'Sin especificar', color: 'secondary' };
        }
        
        // Los nombres vienen directamente de la base de datos
        const operaciones = {
            'Venta': { texto: 'Venta', color: 'primary' },
            'Alquiler': { texto: 'Alquiler', color: 'info' },
            'Alquiler Temporal': { texto: 'Alquiler Temporal', color: 'warning' }
        };
        return operaciones[operacionNombre] || { texto: operacionNombre, color: 'secondary' };
    };

    // Función para obtener imagen principal usando el utilitario
    const obtenerImagen = (imagenes) => {
        return obtenerImagenPrincipal(imagenes);
    };

    // Función para obtener el código de referencia (ahora es un campo directo)
    const obtenerCodigoReferencia = (propiedad) => {
        return propiedad.codigo_referencia || null;
    };

    if (adminLoading) {
        return (
            <div className="propiedades-admin-loading">
                <div className="loading-spinner"></div>
                <p>Cargando propiedades...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="propiedades-admin-error">
                <h2>Error</h2>
                <p>{error}</p>
                <Button onClick={() => window.location.reload()}>
                    Reintentar
                </Button>
            </div>
        );
    }

    return (
        <>
        <div className="propiedades-admin-page">
            <div className="propiedades-admin-header">
                <button 
                    className="back-button"
                    onClick={() => navigate('/admin')}
                >
                    <FaArrowLeft />
                    Volver al Panel
                </button>
                
                <div className="header-content">
                    <div className="header-icon">
                        <FaHome />
                    </div>
                    <div className="header-text">
                        <h1>Gestión de Propiedades</h1>
                        <p>Administra todas las propiedades del sistema</p>
                    </div>
                </div>
                
                <div className="header-actions">
                    <div className="search-container">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Buscar por título, código de referencia, barrio o ciudad..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    
                    <Button
                        color="primary"
                        icon={<FaPlus />}
                        onClick={handleCrearPropiedad}
                    >
                        Crear Propiedad
                    </Button>
                </div>
            </div>

            <div className="propiedades-filters">
                <div className="filter-group">
                    <label htmlFor="filter-estado">Estado</label>
                    <select
                        id="filter-estado"
                        value={filterEstado}
                        onChange={(e) => setFilterEstado(e.target.value)}
                    >
                        <option value="todas">Todas</option>
                        <option value="activas">Activas</option>
                        <option value="inactivas">Inactivas</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="filter-destacada">Destacadas</label>
                    <select
                        id="filter-destacada"
                        value={filterDestacada}
                        onChange={(e) => setFilterDestacada(e.target.value)}
                    >
                        <option value="todas">Todas</option>
                        <option value="si">Solo destacadas</option>
                        <option value="no">No destacadas</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="filter-tipo">Tipo de propiedad</label>
                    <select
                        id="filter-tipo"
                        value={filterTipo}
                        onChange={(e) => setFilterTipo(e.target.value)}
                    >
                        <option value="">Todos</option>
                        {tiposDisponibles.map((tipo) => (
                            <option key={tipo} value={tipo}>
                                {tipo}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="filter-operacion">Operación</label>
                    <select
                        id="filter-operacion"
                        value={filterOperacion}
                        onChange={(e) => setFilterOperacion(e.target.value)}
                    >
                        <option value="">Todas</option>
                        {operacionesDisponibles.map((op) => (
                            <option key={op} value={op}>
                                {op}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="propiedades-admin-content">
                <div className="propiedades-stats">
                    <div className="stat-card">
                        <h3>Total</h3>
                        <p className="stat-number">{adminPropiedades?.length || 0}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Disponibles</h3>
                        <p className="stat-number">
                            {adminPropiedades?.filter(p => p.activa === true || p.activa === 1).length || 0}
                        </p>
                    </div>
                    <div className="stat-card">
                        <h3>Destacadas</h3>
                        <p className="stat-number">
                            {adminPropiedades?.filter(p => p.destacada).length || 0}
                        </p>
                    </div>
                </div>

                <div className="propiedades-table-container">
                    <table className="propiedades-table">
                        <thead>
                            <tr>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('codigo')}
                                    >
                                        <span>Código</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('codigo')}
                                        </span>
                                    </button>
                                </th>
                                <th>Imagen</th>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('titulo')}
                                    >
                                        <span>Título</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('titulo')}
                                        </span>
                                    </button>
                                </th>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('tipo')}
                                    >
                                        <span>Tipo</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('tipo')}
                                        </span>
                                    </button>
                                </th>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('operacion')}
                                    >
                                        <span>Operación</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('operacion')}
                                        </span>
                                    </button>
                                </th>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('ubicacion')}
                                    >
                                        <span>Ubicación</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('ubicacion')}
                                        </span>
                                    </button>
                                </th>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('precio')}
                                    >
                                        <span>Precio</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('precio')}
                                        </span>
                                    </button>
                                </th>
                                <th>
                                    <button
                                        type="button"
                                        className="sortable-header"
                                        onClick={() => handleSort('estado')}
                                    >
                                        <span>Estado</span>
                                        <span className="sort-indicator">
                                            {getSortIndicator('estado')}
                                        </span>
                                    </button>
                                </th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {propiedadesPagina.map(propiedad => {
                                const estadoInfo = formatearEstado(propiedad.activa);
                                const operacionInfo = formatearOperacion(propiedad.operacion_nombre);
                                return (
                                    <tr key={propiedad.id}>
                                        <td className="propiedad-id">
                                            {(() => {
                                                const codigoReferencia = obtenerCodigoReferencia(propiedad);
                                                return codigoReferencia ? (
                                                    <span className="codigo-referencia">{codigoReferencia}</span>
                                                ) : (
                                                    <span className="sin-codigo">-</span>
                                                );
                                            })()}
                                        </td>
                                        <td className="propiedad-imagen">
                                            <img
                                                src={construirUrlImagen(
                                                    obtenerImagen(propiedad.imagenes),
                                                    'propiedades'
                                                )}
                                                alt={propiedad.titulo}
                                                onError={(e) => {
                                                    e.target.src = '/placeholder-property.svg';
                                                }}
                                            />
                                        </td>
                                        <td className="propiedad-titulo">
                                            <div>
                                                <h4>{propiedad.titulo}</h4>
                                                {propiedad.destacada && (
                                                    <span className="destacada-badge">Destacada</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="propiedad-tipo">
                                            {propiedad.tipo_propiedad_nombre || 'Sin especificar'}
                                        </td>
                                        <td className="propiedad-operacion">
                                            <span className={`operacion-badge ${operacionInfo.color}`}>
                                                {operacionInfo.texto || 'Sin especificar'}
                                            </span>
                                        </td>
                                        <td className="propiedad-ubicacion">
                                            <div>
                                                {propiedad.barrio && <span>{propiedad.barrio}</span>}
                                                {propiedad.ciudad && <span>{propiedad.ciudad}</span>}
                                                {!propiedad.barrio && !propiedad.ciudad && (
                                                    <span className="no-ubicacion">Sin ubicación</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="propiedad-precio">
                                            {formatearPrecio(propiedad.precio, propiedad.moneda)}
                                        </td>
                                        <td className="propiedad-estado">
                                            <span className={`estado-badge ${estadoInfo.color}`}>
                                                {estadoInfo.texto}
                                            </span>
                                        </td>
                                        <td className="propiedad-acciones">
                                            <div className="acciones-buttons">
                                                <Button
                                                    size="sm"
                                                    color="secondary"
                                                    icon={<FaEye />}
                                                    onClick={() => handleVerPropiedad(propiedad.id)}
                                                    title="Ver propiedad"
                                                />
                                                <Button
                                                    size="sm"
                                                    color="primary"
                                                    icon={<FaEdit />}
                                                    onClick={() => handleEditarPropiedad(propiedad.id)}
                                                    title="Editar propiedad"
                                                />
                                                <Button
                                                    size="sm"
                                                    color="danger"
                                                    icon={<FaTrash />}
                                                    onClick={() => solicitarEliminarPropiedad(propiedad)}
                                                    title="Eliminar propiedad"
                                                    loading={eliminandoPropiedades.has(propiedad.id)}
                                                    disabled={eliminandoPropiedades.has(propiedad.id)}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {/* Controles de paginación */}
                    {filteredPropiedades.length > 0 && (
                        <div className="propiedades-pagination">
                            <div className="pagination-info">
                                <span>
                                    Mostrando{' '}
                                    <strong>
                                        {totalPropiedades === 0 ? 0 : startIndex + 1}-
                                        {Math.min(endIndex, totalPropiedades)}
                                    </strong>{' '}
                                    de <strong>{totalPropiedades}</strong> propiedades
                                </span>
                            </div>
                            <div className="pagination-controls">
                                <button
                                    className="pagination-btn"
                                    onClick={() => handlePageChange(currentPageSafe - 1)}
                                    disabled={currentPageSafe === 1}
                                >
                                    Anterior
                                </button>
                                <span className="pagination-page-info">
                                    Página <strong>{currentPageSafe}</strong> de <strong>{totalPages}</strong>
                                </span>
                                <button
                                    className="pagination-btn"
                                    onClick={() => handlePageChange(currentPageSafe + 1)}
                                    disabled={currentPageSafe === totalPages}
                                >
                                    Siguiente
                                </button>
                                <div className="pagination-page-size">
                                    <label htmlFor="pageSize-select">Por página:</label>
                                    <select
                                        id="pageSize-select"
                                        value={pageSize}
                                        onChange={handlePageSizeChange}
                                    >
                                        <option value={10}>10</option>
                                        <option value={25}>25</option>
                                        <option value={50}>50</option>
                                        <option value={100}>100</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {filteredPropiedades.length === 0 && (
                        <div className="no-propiedades">
                            <p>
                                {searchTerm 
                                    ? 'No se encontraron propiedades con ese criterio de búsqueda'
                                    : 'No hay propiedades registradas'
                                }
                            </p>
                            {searchTerm && (
                                <Button onClick={() => setSearchTerm('')}>
                                    Limpiar búsqueda
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
        <ConfirmModal
            isOpen={!!confirmDeleteId}
            title="Eliminar propiedad"
            message={
                confirmDeleteTitulo
                    ? `¿Estás seguro de que quieres eliminar PERMANENTEMENTE la propiedad "${confirmDeleteTitulo}"? Esta acción eliminará completamente la propiedad y todas sus imágenes de la base de datos. Esta acción NO se puede deshacer.`
                    : '¿Estás seguro de que quieres eliminar PERMANENTEMENTE esta propiedad? Esta acción eliminará completamente la propiedad y todas sus imágenes de la base de datos. Esta acción NO se puede deshacer.'
            }
            confirmLabel="Eliminar definitivamente"
            cancelLabel="Cancelar"
            confirmVariant="danger"
            onConfirm={handleEliminarPropiedadConfirmado}
            onCancel={cerrarConfirmEliminar}
            isLoading={confirmDeleteId ? eliminandoPropiedades.has(confirmDeleteId) : false}
        />
        </>
    );
};

export default PropiedadesAdmin;
