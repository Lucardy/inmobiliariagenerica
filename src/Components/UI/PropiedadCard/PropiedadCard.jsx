import React, { useState, useMemo, useCallback } from 'react';
import { FaEdit, FaTrash, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaDoorOpen } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { usePropiedades } from '../../../context/PropiedadesContext';
import { useToast } from '../../../context/ToastContext';
import { propiedadesService } from '../../../services/api';
import { construirUrlImagen, obtenerImagenPrincipal } from '../../../utils/imageUtils.js';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import Tag from '../../UI/Tag/Tag';
import ConfirmModal from '../ConfirmModal/ConfirmModal';
import './PropiedadCard.css';

/**
 * Función auxiliar para verificar si un valor es válido para mostrar
 */
const esValorValido = (valor) => {
    return valor !== null && 
           valor !== undefined && 
           valor !== '' && 
           valor !== 0 && 
           valor !== '0';
};

/**
 * Función para formatear precio (extraída para reutilización)
 */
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

/**
 * Función para extraer características principales desde el nuevo sistema
 * Extraída fuera del componente para evitar recreación en cada render
 */
const extraerCaracteristicasPrincipales = (propiedad) => {
    const {
        habitaciones,
        banos,
        metros_cuadrados,
        ambientes,
        caracteristicas
    } = propiedad;

    const caracteristicasPrincipales = {
        habitaciones: null,
        banos: null,
        metros_cuadrados: null,
        ambientes: null
    };

    // Si tenemos las características en el formato antiguo, usarlas
    // Solo asignar si el valor es válido (no null, undefined, vacío, 0, o "0")
    if (esValorValido(habitaciones)) {
        caracteristicasPrincipales.habitaciones = habitaciones;
    }
    if (esValorValido(banos)) {
        caracteristicasPrincipales.banos = banos;
    }
    if (esValorValido(metros_cuadrados)) {
        caracteristicasPrincipales.metros_cuadrados = metros_cuadrados;
    }
    if (esValorValido(ambientes)) {
        caracteristicasPrincipales.ambientes = ambientes;
    }

    // Si tenemos el nuevo sistema de características, extraerlas
    if (caracteristicas && Array.isArray(caracteristicas)) {
        caracteristicas.forEach(caracteristica => {
            const nombre = caracteristica.nombre.toLowerCase();
            const valor = caracteristica.valor;

            // Buscar habitaciones
            if (nombre.includes('habitacion') || nombre.includes('habitaciones') || nombre.includes('recamara') || nombre.includes('cuarto') || nombre.includes('pieza')) {
                if (esValorValido(valor)) {
                    caracteristicasPrincipales.habitaciones = valor;
                }
            }
            
            // Buscar baños
            if (nombre.includes('baño') || nombre.includes('baños') || nombre.includes('bano') || nombre.includes('banos')) {
                if (esValorValido(valor)) {
                    caracteristicasPrincipales.banos = valor;
                }
            }
            
            // Buscar metros cuadrados
            if (nombre.includes('metro') || nombre.includes('metros') || nombre.includes('superficie') || nombre.includes('área') || nombre.includes('area')) {
                if (esValorValido(valor)) {
                    caracteristicasPrincipales.metros_cuadrados = valor;
                }
            }
            
            // Buscar ambientes
            if (nombre.includes('ambiente') || nombre.includes('ambientes') || nombre.includes('cocina') || nombre.includes('comedor') || nombre.includes('living')) {
                if (esValorValido(valor)) {
                    caracteristicasPrincipales.ambientes = valor;
                }
            }
        });
    }

    return caracteristicasPrincipales;
};

const PropiedadCard = ({ propiedad, isAuthenticated }) => {
    const navigate = useNavigate();
    const { eliminarPropiedad } = usePropiedades();
    const { showSuccess, showError } = useToast();
    const [eliminando, setEliminando] = useState(false);
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);

    const {
        id,
        titulo,
        precio,
        precio_oferta,
        operacion,
        operacion_nombre,
        moneda,
        barrio,
        ciudad,
        tipo_propiedad_nombre,
        imagenes,
        destacada,
        estado
    } = propiedad;

    // Memoizar extracción de características principales (cálculo costoso)
    const caracteristicasPrincipales = useMemo(
        () => extraerCaracteristicasPrincipales(propiedad),
        [propiedad]
    );

    // Memoizar imagen principal y URL de imagen
    const imagenPrincipal = useMemo(
        () => obtenerImagenPrincipal(imagenes),
        [imagenes]
    );

    const imagenUrl = useMemo(
        () => construirUrlImagen(imagenPrincipal, 'propiedades'),
        [imagenPrincipal]
    );

    // Memoizar precios formateados
    const precioFormateado = useMemo(
        () => formatearPrecio(precio, moneda),
        [precio, moneda]
    );

    const precioOfertaFormateado = useMemo(
        () => formatearPrecio(precio_oferta, moneda),
        [precio_oferta, moneda]
    );

    // Memoizar verificación de oferta
    const tieneOferta = useMemo(
        () => precio_oferta && precio_oferta > 0 && precio_oferta < precio,
        [precio_oferta, precio]
    );

    // Memoizar clases CSS
    const cardClasses = useMemo(
        () => `inmo-propiedad-card ${destacada ? 'inmo-destacada' : ''} ${estado ? `inmo-${estado}` : ''}`,
        [destacada, estado]
    );

    // Memoizar clases de precios
    const preciosClassName = useMemo(
        () => tieneOferta ? "inmo-precios-con-oferta" : "inmo-precios-container",
        [tieneOferta]
    );

    // Memoizar ubicación formateada
    const ubicacionTexto = useMemo(
        () => `${barrio || ''}, ${ciudad || ''}`.replace(/^,\s*|,\s*$/g, ''),
        [barrio, ciudad]
    );

    // Abrir modal de confirmación
    const solicitarEliminar = useCallback((e) => {
        e.stopPropagation();
        setShowConfirmDelete(true);
    }, []);

    const cerrarConfirmEliminar = useCallback(() => {
        setShowConfirmDelete(false);
    }, []);

    // Eliminar propiedad (confirmado)
    const handleEliminarConfirmado = useCallback(async () => {
        setEliminando(true);
        try {
            const response = await propiedadesService.eliminar(id);
            
            if (response.data.success) {
                eliminarPropiedad(id);
                showSuccess('Propiedad eliminada correctamente');
            } else {
                showError(response.data.message || 'Error al eliminar la propiedad');
            }
        } catch (error) {
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.error('Error al eliminar propiedad:', error);
            }
            showError('Error al eliminar la propiedad');
        } finally {
            setEliminando(false);
            setShowConfirmDelete(false);
        }
    }, [id, eliminarPropiedad, showSuccess, showError]);

    // Callback para manejar el clic en la tarjeta
    const handleCardClick = useCallback((e) => {
        // Evitar navegación si se hace clic en botones de admin
        if (e.target.closest('.propiedad-admin-buttons') || e.target.closest('.inmo-admin-buttons')) {
            return;
        }
        navigate(`/propiedades/${id}`);
    }, [navigate, id]);

    // Callback para navegar a editar
    const handleEditar = useCallback((e) => {
        e.stopPropagation();
        navigate(`/propiedades/editar/${id}`);
    }, [navigate, id]);

    // Callback para manejar error de imagen
    const handleImageError = useCallback((e) => {
        e.target.src = '/placeholder-property.svg';
        e.target.classList.add('inmo-error');
    }, []);

    return (
        <div className={cardClasses} onClick={handleCardClick}>
            {/* Imagen */}
            <div className="inmo-imagen-container">
                <OptimizedImage
                    src={imagenPrincipal}
                    alt={titulo}
                    className="inmo-imagen"
                    type="propiedades"
                    lazy={true}
                    placeholder="propiedad"
                    onError={handleImageError}
                    aspectRatio="16/9"
                />
                
                {/* Tags - Solo se renderiza si hay tags para mostrar */}
                {destacada && (
                    <div className="inmo-tags">
                        <Tag color="destacada">Destacada</Tag>
                    </div>
                )}

                {/* Botones de administrador */}
                {isAuthenticated && (
                    <div className="inmo-admin-buttons">
                        <button
                            onClick={handleEditar}
                            className="inmo-btn-edit"
                            title="Editar propiedad"
                            aria-label="Editar propiedad"
                        >
                            <FaEdit />
                        </button>
                        <button
                            onClick={solicitarEliminar}
                            className="inmo-btn-delete"
                            title="Eliminar propiedad"
                            aria-label="Eliminar propiedad"
                            disabled={eliminando}
                        >
                            <FaTrash />
                        </button>
                    </div>
                )}
            </div>

            {/* Información */}
            <div className="inmo-info">
                {/* Información Superior */}
                <div className="inmo-info-superior">
                    <h3 className="inmo-titulo">{titulo}</h3>
                    <p className="inmo-tipo">{tipo_propiedad_nombre}</p>
                    
                    <div className="inmo-ubicacion">
                        <FaMapMarkerAlt />
                        <span>{ubicacionTexto}</span>
                    </div>
                </div>

                {/* Información Inferior */}
                <div className="inmo-info-inferior">
                    <div className="inmo-caracteristicas">
                        {esValorValido(caracteristicasPrincipales.habitaciones) && (
                            <div className="inmo-caracteristica">
                                <FaBed />
                                <span>{caracteristicasPrincipales.habitaciones} hab.</span>
                            </div>
                        )}
                        {esValorValido(caracteristicasPrincipales.banos) && (
                            <div className="inmo-caracteristica">
                                <FaBath />
                                <span>{caracteristicasPrincipales.banos} baños</span>
                            </div>
                        )}
                        {esValorValido(caracteristicasPrincipales.metros_cuadrados) && (
                            <div className="inmo-caracteristica">
                                <FaRulerCombined />
                                <span>{caracteristicasPrincipales.metros_cuadrados}m²</span>
                            </div>
                        )}
                        {esValorValido(caracteristicasPrincipales.ambientes) && (
                            <div className="inmo-caracteristica">
                                <FaDoorOpen />
                                <span>{caracteristicasPrincipales.ambientes} amb.</span>
                            </div>
                        )}
                    </div>

                    <div className={preciosClassName}>
                        <div className="inmo-precio-principal">
                            <span className="inmo-operacion">{operacion_nombre || operacion}</span>
                            {tieneOferta ? (
                                <>
                                    <span className="inmo-precio-con-oferta">{precioFormateado}</span>
                                    <span className="inmo-precio-oferta">{precioOfertaFormateado}</span>
                                </>
                            ) : (
                                <span className="inmo-precio">{precioFormateado}</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <ConfirmModal
                isOpen={showConfirmDelete}
                title="Eliminar propiedad"
                message={`¿Estás seguro de que quieres eliminar la propiedad "${titulo}"? Esta acción no se puede deshacer.`}
                confirmLabel="Eliminar"
                cancelLabel="Cancelar"
                confirmVariant="danger"
                onConfirm={handleEliminarConfirmado}
                onCancel={cerrarConfirmEliminar}
                isLoading={eliminando}
            />
        </div>
    );
};

// Función de comparación personalizada para React.memo
const areEqual = (prevProps, nextProps) => {
    // Comparar propiedades críticas
    if (prevProps.propiedad.id !== nextProps.propiedad.id) return false;
    if (prevProps.propiedad.destacada !== nextProps.propiedad.destacada) return false;
    if (prevProps.propiedad.estado !== nextProps.propiedad.estado) return false;
    if (prevProps.propiedad.precio !== nextProps.propiedad.precio) return false;
    if (prevProps.propiedad.precio_oferta !== nextProps.propiedad.precio_oferta) return false;
    if (prevProps.isAuthenticated !== nextProps.isAuthenticated) return false;
    
    // Comparar arrays de imágenes (referencia)
    if (prevProps.propiedad.imagenes !== nextProps.propiedad.imagenes) {
        // Si las referencias son diferentes, comparar contenido
        const prevImagenes = prevProps.propiedad.imagenes || [];
        const nextImagenes = nextProps.propiedad.imagenes || [];
        if (prevImagenes.length !== nextImagenes.length) return false;
        
        // Comparar características (referencia)
        const prevCaracteristicas = prevProps.propiedad.caracteristicas || [];
        const nextCaracteristicas = nextProps.propiedad.caracteristicas || [];
        if (prevCaracteristicas.length !== nextCaracteristicas.length) return false;
    }
    
    // Si todas las propiedades críticas son iguales, no re-renderizar
    return true;
};

// Exportar componente memoizado
export default React.memo(PropiedadCard, areEqual); 