import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ubicacionesService } from '../../../services/api';
import { useToast } from '../../../context/ToastContext';
import { handleApiError } from '../../../utils/errorHandler';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaMapMarkerAlt, FaCity, FaHome } from 'react-icons/fa';
import Button from '../../UI/Button/Button';
import ConfirmModal from '../../UI/ConfirmModal/ConfirmModal';
import './GestionUbicaciones.css';

const GestionUbicaciones = () => {
    const navigate = useNavigate();
    const { showSuccess, showError, showWarning } = useToast();
    const [ubicaciones, setUbicaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [ubicacionEditando, setUbicacionEditando] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterTipo, setFilterTipo] = useState('');
    const [saving, setSaving] = useState(false);
    const [eliminando, setEliminando] = useState(new Set());
    
    const [formData, setFormData] = useState({
        nombre: '',
        tipo: 'provincia',
        parent_id: null,
        codigo_postal: '',
        descripcion: '',
        orden: 0
    });

    const [formErrors, setFormErrors] = useState({});
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [confirmDeleteNombre, setConfirmDeleteNombre] = useState('');

    // Cargar ubicaciones
    const cargarUbicaciones = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await ubicacionesService.listar({ arbol: 'true' });
            
            if (response.data.success) {
                setUbicaciones(response.data.data || []);
            } else {
                setError(response.data.message || 'Error al cargar ubicaciones');
            }
        } catch (err) {
            setError('Error de conexión al cargar ubicaciones');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    // Cargar ubicaciones padre para el select
    const [ubicacionesPadre, setUbicacionesPadre] = useState([]);
    const cargarUbicacionesPadre = async () => {
        try {
            const response = await ubicacionesService.listar();
            
            if (response.data.success) {
                setUbicacionesPadre(response.data.data || []);
            }
        } catch (err) {
            console.error('Error al cargar ubicaciones padre:', err);
        }
    };

    useEffect(() => {
        cargarUbicaciones();
        cargarUbicacionesPadre();
    }, []);

    // Manejar cambios en el formulario
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Limpiar error del campo si existe
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: null
            }));
        }
    };

    // Validar formulario
    const validarFormulario = () => {
        const errors = {};

        if (!formData.nombre.trim()) {
            errors.nombre = 'El nombre es requerido';
        }

        if (!formData.tipo) {
            errors.tipo = 'El tipo es requerido';
        }

        if (formData.tipo !== 'provincia' && !formData.parent_id) {
            errors.parent_id = 'Debe seleccionar una ubicación padre';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    // Abrir modal para editar o navegar para crear
    const abrirModal = (ubicacion = null) => {
        if (ubicacion) {
            // Editar: abrir modal
            setUbicacionEditando(ubicacion);
            setFormData({
                nombre: ubicacion.nombre,
                tipo: ubicacion.tipo,
                parent_id: ubicacion.parent_id,
                codigo_postal: ubicacion.codigo_postal || '',
                descripcion: ubicacion.descripcion || '',
                orden: ubicacion.orden || 0
            });
            setFormErrors({});
            setModalAbierto(true);
        } else {
            // Crear: navegar a la nueva página
            navigate('/admin/ubicaciones/crear');
        }
    };

    // Cerrar modal
    const cerrarModal = () => {
        setModalAbierto(false);
        setUbicacionEditando(null);
        setFormData({
            nombre: '',
            tipo: 'provincia',
            parent_id: null,
            codigo_postal: '',
            descripcion: '',
            orden: 0
        });
        setFormErrors({});
    };

    // Guardar ubicación
    const guardarUbicacion = async (e) => {
        e.preventDefault();
        
        if (!validarFormulario()) {
            return;
        }
        
        try {
            setSaving(true);
            let response;
            
            if (ubicacionEditando) {
                response = await ubicacionesService.actualizar(ubicacionEditando.id, formData);
            } else {
                response = await ubicacionesService.crear(formData);
            }
            
            if (response.data.success) {
                cerrarModal();
                cargarUbicaciones();
                cargarUbicacionesPadre();
                showSuccess(ubicacionEditando ? 'Ubicación actualizada exitosamente' : 'Ubicación creada exitosamente');
            } else {
                const errorMessage = response.data.message || 'Error al guardar ubicación';
                setError(errorMessage);
                showError(errorMessage);
            }
        } catch (err) {
            handleApiError(
                err,
                showError,
                showWarning,
                'GestionUbicaciones - Guardar ubicación',
                {
                    customMessages: {
                        network: 'Error de conexión al guardar ubicación. Verifica tu conexión a internet.',
                        validation: 'Los datos proporcionados no son válidos. Por favor, revisa el formulario.'
                    }
                }
            );
            setError('Error de conexión al guardar ubicación');
        } finally {
            setSaving(false);
        }
    };

    // Abrir modal de confirmación para eliminar
    const solicitarEliminarUbicacion = (id, nombre) => {
        setConfirmDeleteId(id);
        setConfirmDeleteNombre(nombre);
    };

    const cerrarConfirmEliminar = () => {
        setConfirmDeleteId(null);
        setConfirmDeleteNombre('');
    };

    // Eliminar ubicación (confirmado)
    const eliminarUbicacionConfirmada = async () => {
        if (!confirmDeleteId) return;
        const id = confirmDeleteId;

        try {
            setEliminando(prev => new Set(prev).add(id));
            const response = await ubicacionesService.eliminar(id);
            
            if (response.data.success) {
                cargarUbicaciones();
                cargarUbicacionesPadre();
                showSuccess('Ubicación eliminada exitosamente');
            } else {
                const errorMessage = response.data.message || 'Error al eliminar ubicación';
                setError(errorMessage);
                showError(errorMessage);
            }
        } catch (err) {
            handleApiError(
                err,
                showError,
                showWarning,
                'GestionUbicaciones - Eliminar ubicación',
                {
                    customMessages: {
                        network: 'Error de conexión al eliminar ubicación. Verifica tu conexión a internet.',
                        not_found: 'La ubicación no fue encontrada',
                        forbidden: 'No tienes permisos para eliminar esta ubicación'
                    }
                }
            );
            setError('Error de conexión al eliminar ubicación');
        } finally {
            setEliminando(prev => {
                const newSet = new Set(prev);
                newSet.delete(id);
                return newSet;
            });
            cerrarConfirmEliminar();
        }
    };

    // Función recursiva para filtrar ubicaciones en toda la jerarquía
    const filtrarUbicacionRecursiva = (ubicacion) => {
        const matchesSearch = ubicacion.nombre.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTipo = !filterTipo || ubicacion.tipo === filterTipo;
        
        // Si esta ubicación coincide con los filtros, incluirla
        if (matchesSearch && matchesTipo) {
            return true;
        }
        
        // Si no coincide pero tiene hijos, verificar si algún hijo coincide
        if (ubicacion.ciudades && ubicacion.ciudades.length > 0) {
            const ciudadesFiltradas = ubicacion.ciudades.filter(ciudad => filtrarUbicacionRecursiva(ciudad));
            if (ciudadesFiltradas.length > 0) {
                return true;
            }
        }
        
        if (ubicacion.barrios && ubicacion.barrios.length > 0) {
            const barriosFiltrados = ubicacion.barrios.filter(barrio => filtrarUbicacionRecursiva(barrio));
            if (barriosFiltrados.length > 0) {
                return true;
            }
        }
        
        return false;
    };

    // Filtrar ubicaciones usando la función recursiva
    const ubicacionesFiltradas = ubicaciones.filter(ubicacion => filtrarUbicacionRecursiva(ubicacion));

    // Obtener icono según tipo
    const getTipoIcon = (tipo) => {
        switch (tipo) {
            case 'provincia': return <FaMapMarkerAlt />;
            case 'ciudad': return <FaCity />;
            case 'barrio': return <FaHome />;
            default: return <FaMapMarkerAlt />;
        }
    };

    // Obtener color según tipo
    const getTipoColor = (tipo) => {
        switch (tipo) {
            case 'provincia': return 'primary';
            case 'ciudad': return 'secondary';
            case 'barrio': return 'success';
            default: return 'info';
        }
    };

    // Función para verificar si una ubicación coincide con los filtros
    const ubicacionCoincideConFiltros = (ubicacion) => {
        const matchesSearch = ubicacion.nombre.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTipo = !filterTipo || ubicacion.tipo === filterTipo;
        return matchesSearch && matchesTipo;
    };

    // Renderizar ubicación en árbol
    const renderUbicacion = (ubicacion, nivel = 0) => {
        const paddingLeft = nivel * 30;
        
        // Filtrar ciudades y barrios según los filtros aplicados
        const ciudadesFiltradas = ubicacion.ciudades ? 
            ubicacion.ciudades.filter(ciudad => {
                // Incluir la ciudad si coincide con los filtros o si tiene barrios que coinciden
                if (ubicacionCoincideConFiltros(ciudad)) return true;
                if (ciudad.barrios) {
                    return ciudad.barrios.some(barrio => ubicacionCoincideConFiltros(barrio));
                }
                return false;
            }) : [];
            
        const barriosFiltrados = ubicacion.barrios ? 
            ubicacion.barrios.filter(barrio => ubicacionCoincideConFiltros(barrio)) : [];
        
        return (
            <div key={ubicacion.id} className="ubicacion-item" style={{ paddingLeft: `${paddingLeft}px` }}>
                <div className="ubicacion-content">
                    <div className="ubicacion-info">
                        <div className="ubicacion-icon">
                            {getTipoIcon(ubicacion.tipo)}
                        </div>
                        <div className="ubicacion-details">
                            <div className="ubicacion-header">
                                <span className={`ubicacion-tipo tipo-${ubicacion.tipo}`}>
                                    {ubicacion.tipo.toUpperCase()}
                                </span>
                                <span className="ubicacion-nombre">{ubicacion.nombre}</span>
                            </div>
                            <div className="ubicacion-meta">
                                {ubicacion.codigo_postal && (
                                    <span className="ubicacion-codigo">CP: {ubicacion.codigo_postal}</span>
                                )}
                                {ubicacion.descripcion && (
                                    <span className="ubicacion-descripcion">{ubicacion.descripcion}</span>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    <div className="ubicacion-acciones">
                        <Button
                            size="sm"
                            color="primary"
                            icon={<FaEdit />}
                            onClick={() => abrirModal(ubicacion)}
                            title="Editar ubicación"
                        />
                        <Button
                            size="sm"
                            color="danger"
                            icon={<FaTrash />}
                            onClick={() => solicitarEliminarUbicacion(ubicacion.id, ubicacion.nombre)}
                            loading={eliminando.has(ubicacion.id)}
                            disabled={eliminando.has(ubicacion.id)}
                            title="Eliminar ubicación"
                        />
                    </div>
                </div>
                
                {ciudadesFiltradas.map(ciudad => renderUbicacion(ciudad, nivel + 1))}
                {barriosFiltrados.map(barrio => renderUbicacion(barrio, nivel + 1))}
            </div>
        );
    };

    if (loading) {
        return (
            <div className="gestion-ubicaciones-loading">
                <div className="loading-spinner"></div>
                <p>Cargando ubicaciones...</p>
            </div>
        );
    }

    return (
        <>
        <div className="gestion-ubicaciones">
            <div className="gestion-header">
                <div className="header-content">
                    <div className="header-icon">
                        <FaMapMarkerAlt />
                    </div>
                    <h2>Gestión de Ubicaciones</h2>
                    <p>Administra provincias, ciudades y barrios del sistema</p>
                </div>
                
                <div className="header-actions">
                    <Button
                        color="primary"
                        icon={<FaPlus />}
                        onClick={() => abrirModal()}
                    >
                        Nueva Ubicación
                    </Button>
                </div>
            </div>

            {error && (
                <div className="error-message">
                    <span>{error}</span>
                    <button onClick={() => setError(null)}>×</button>
                </div>
            )}

            <div className="filtros-section">
                <div className="filtros-content">
                    <div className="search-container">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Buscar ubicaciones..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    
                    <div className="filter-container">
                        <select
                            value={filterTipo}
                            onChange={(e) => setFilterTipo(e.target.value)}
                            className="filter-select"
                        >
                            <option value="">Todos los tipos</option>
                            <option value="provincia">Provincias</option>
                            <option value="ciudad">Ciudades</option>
                            <option value="barrio">Barrios</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="ubicaciones-container">
                                 <div className="ubicaciones-stats">
                     <div className="stat-card">
                         <h3>Total</h3>
                         <p className="stat-number">
                             {ubicaciones.length + 
                              ubicaciones.reduce((total, p) => total + (p.ciudades?.length || 0), 0) +
                              ubicaciones.reduce((total, p) => {
                                  const barriosProvincia = p.ciudades?.reduce((totalCiudades, ciudad) => {
                                      return totalCiudades + (ciudad.barrios?.length || 0);
                                  }, 0) || 0;
                                  return total + barriosProvincia;
                              }, 0)}
                         </p>
                     </div>
                     <div className="stat-card">
                         <h3>Provincias</h3>
                         <p className="stat-number">
                             {ubicaciones.filter(u => u.tipo === 'provincia').length}
                         </p>
                     </div>
                     <div className="stat-card">
                         <h3>Ciudades</h3>
                         <p className="stat-number">
                             {ubicaciones.reduce((total, p) => total + (p.ciudades?.length || 0), 0)}
                         </p>
                     </div>
                     <div className="stat-card">
                         <h3>Barrios</h3>
                         <p className="stat-number">
                             {ubicaciones.reduce((total, p) => {
                                 const barriosProvincia = p.ciudades?.reduce((totalCiudades, ciudad) => {
                                     return totalCiudades + (ciudad.barrios?.length || 0);
                                 }, 0) || 0;
                                 return total + barriosProvincia;
                             }, 0)}
                         </p>
                     </div>
                 </div>

                <div className="ubicaciones-lista">
                    {ubicacionesFiltradas.length > 0 ? (
                        ubicacionesFiltradas.map(ubicacion => renderUbicacion(ubicacion))
                    ) : (
                        <div className="no-ubicaciones">
                            <p>
                                {searchTerm || filterTipo 
                                    ? 'No se encontraron ubicaciones con los filtros aplicados'
                                    : 'No hay ubicaciones registradas'
                                }
                            </p>
                            {(searchTerm || filterTipo) && (
                                <Button onClick={() => {
                                    setSearchTerm('');
                                    setFilterTipo('');
                                }}>
                                    Limpiar filtros
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal para crear/editar */}
            {modalAbierto && (
                <div className="modal-overlay">
                    <div className="modal">
                        <div className="modal-header">
                            <h3>{ubicacionEditando ? 'Editar' : 'Crear'} Ubicación</h3>
                            <button onClick={cerrarModal} className="btn-cerrar">×</button>
                        </div>
                        
                        <form onSubmit={guardarUbicacion} className="form-ubicacion">
                            <div className="form-group">
                                <label>Nombre *</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleInputChange}
                                    className={formErrors.nombre ? 'error' : ''}
                                    placeholder="Ej: San Luis Capital"
                                />
                                {formErrors.nombre && <span className="error-message">{formErrors.nombre}</span>}
                            </div>

                            <div className="form-group">
                                <label>Tipo *</label>
                                <select
                                    name="tipo"
                                    value={formData.tipo}
                                    onChange={handleInputChange}
                                    className={formErrors.tipo ? 'error' : ''}
                                >
                                    <option value="provincia">Provincia</option>
                                    <option value="ciudad">Ciudad</option>
                                    <option value="barrio">Barrio</option>
                                    <option value="zona">Zona</option>
                                </select>
                                {formErrors.tipo && <span className="error-message">{formErrors.tipo}</span>}
                            </div>

                            {formData.tipo !== 'provincia' && (
                                <div className="form-group">
                                    <label>Ubicación Padre *</label>
                                    <select
                                        name="parent_id"
                                        value={formData.parent_id || ''}
                                        onChange={handleInputChange}
                                        className={formErrors.parent_id ? 'error' : ''}
                                    >
                                        <option value="">Seleccionar ubicación padre...</option>
                                        {ubicacionesPadre
                                            .filter(u => {
                                                if (formData.tipo === 'ciudad') return u.tipo === 'provincia';
                                                if (formData.tipo === 'barrio') return u.tipo === 'ciudad';
                                                return true;
                                            })
                                            .map(u => (
                                                <option key={u.id} value={u.id}>
                                                    {u.nombre} ({u.tipo})
                                                </option>
                                            ))
                                        }
                                    </select>
                                    {formErrors.parent_id && <span className="error-message">{formErrors.parent_id}</span>}
                                </div>
                            )}

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Código Postal</label>
                                    <input
                                        type="text"
                                        name="codigo_postal"
                                        value={formData.codigo_postal}
                                        onChange={handleInputChange}
                                        placeholder="Ej: 5700"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Orden</label>
                                    <input
                                        type="number"
                                        name="orden"
                                        value={formData.orden}
                                        onChange={handleInputChange}
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Descripción</label>
                                <textarea
                                    name="descripcion"
                                    value={formData.descripcion}
                                    onChange={handleInputChange}
                                    rows="3"
                                    placeholder="Descripción opcional de la ubicación..."
                                />
                            </div>

                            <div className="form-actions">
                                <Button
                                    type="button"
                                    color="secondary"
                                    onClick={cerrarModal}
                                    disabled={saving}
                                >
                                    Cancelar
                                </Button>
                                <Button
                                    type="submit"
                                    color="primary"
                                    loading={saving}
                                    disabled={saving}
                                >
                                    {ubicacionEditando ? 'Actualizar' : 'Crear'} Ubicación
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
        <ConfirmModal
            isOpen={!!confirmDeleteId}
            title="Eliminar ubicación"
            message={
                confirmDeleteNombre
                    ? `¿Estás seguro de que quieres eliminar la ubicación "${confirmDeleteNombre}"? Esta acción no se puede deshacer.`
                    : '¿Estás seguro de que quieres eliminar esta ubicación? Esta acción no se puede deshacer.'
            }
            confirmLabel="Eliminar"
            cancelLabel="Cancelar"
            confirmVariant="danger"
            onConfirm={eliminarUbicacionConfirmada}
            onCancel={cerrarConfirmEliminar}
            isLoading={confirmDeleteId ? eliminando.has(confirmDeleteId) : false}
        />
        </>
    );
};

export default GestionUbicaciones;
