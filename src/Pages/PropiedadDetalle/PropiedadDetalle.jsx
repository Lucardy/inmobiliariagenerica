import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePropiedades } from '../../context/PropiedadesContext';
import { useTiposPropiedad } from '../../context/TiposPropiedadContext';
import { useAuth } from '../../context/AuthContext';
import { propiedadesService } from '../../services/api';
import { FaArrowLeft, FaEdit } from 'react-icons/fa';
import Button from '../../Components/UI/Button/Button';
import Loader from '../../Components/UI/Loader/Loader';
import Skeleton, { SkeletonCard, SkeletonText } from '../../Components/UI/Skeleton/Skeleton';

// Importar componentes modulares
import Galeria from './components/Galeria/Galeria';
import InformacionBasica from './components/InformacionBasica/InformacionBasica';
import UbicacionDetalle from './components/UbicacionDetalle/UbicacionDetalle';
import CaracteristicasBasicas from './components/CaracteristicasBasicas/CaracteristicasBasicas';
import Caracteristicas from './components/Caracteristicas/Caracteristicas';
import Precios from './components/Precios/Precios';
import InformacionTecnica from './components/InformacionTecnica/InformacionTecnica';
import Acciones from './components/Acciones/Acciones';
import Videos from './components/Videos/Videos';
import PropiedadesDestacadas from '../../Components/Sections/PropiedadesDestacadas/PropiedadesDestacadas';
import ModalImagen from './components/ModalImagen/ModalImagen';

// Importar utilidades
import {
    formatearPrecio,
    formatearEstado,
    formatearOperacion,
    construirUrlImagen,
    formatearFecha,
    formatearCaracteristica,
    agruparCaracteristicasPorCategoria
} from './utils/propiedadUtils';

// Importar SEO
import SEO from '../../Components/SEO/SEO';
import Breadcrumbs from '../../Components/UI/Breadcrumbs/Breadcrumbs';
import {
    generarSchemaPropiedad,
    generarTituloPropiedad,
    generarDescripcionPropiedad
} from '../../utils/seoUtils';

// Importar estilos
import './PropiedadDetalle.css';

const PropiedadDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { propiedades } = usePropiedades();
    const { tipos } = useTiposPropiedad();
    const { user, isAuthenticated } = useAuth();
    
    const [propiedad, setPropiedad] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [imagenActual, setImagenActual] = useState(0);
    const [modalImagen, setModalImagen] = useState(false);

    // Verificar si el usuario es admin
    const esAdmin = isAuthenticated && user?.rol_nombre === 'admin';

    const cargarPropiedad = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await propiedadesService.obtener(id);
            
            if (response.data.success) {
                setPropiedad(response.data.data);
            } else {
                setError('Propiedad no encontrada');
            }
        } catch (err) {
            setError('Error al cargar la propiedad');
            if (import.meta.env.VITE_APP_DEBUG === 'true') {
                console.error('Error:', err);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarPropiedad();
    }, [id]);

    const obtenerTipoPropiedad = (tipoId) => {
        const tipo = tipos.find(t => t.id == tipoId);
        return tipo ? tipo.nombre : 'Sin especificar';
    };

    const abrirModalImagen = () => setModalImagen(true);
    const cerrarModalImagen = () => setModalImagen(false);

    if (loading) {
        return (
            <div className="propiedad-detalle-page">
                <div className="propiedad-detalle-skeleton">
                    <div className="skeleton-header">
                        <Skeleton variant="text" width="60%" height="32px" />
                        <Skeleton variant="text" width="40%" height="24px" />
                    </div>
                    <div className="skeleton-gallery">
                        <Skeleton variant="rectangular" height="500px" />
                    </div>
                    <div className="skeleton-content">
                        <div className="skeleton-section">
                            <Skeleton variant="text" width="30%" height="28px" />
                            <SkeletonText lines={5} />
                        </div>
                        <div className="skeleton-section">
                            <Skeleton variant="text" width="30%" height="28px" />
                            <SkeletonText lines={3} />
                        </div>
                        <div className="skeleton-section">
                            <Skeleton variant="text" width="30%" height="28px" />
                            <SkeletonText lines={4} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !propiedad) {
        return (
            <div className="propiedad-detalle-error">
                <h2>Error</h2>
                <p>{error || 'Propiedad no encontrada'}</p>
                <Button 
                    color="primary" 
                    onClick={() => navigate('/propiedades')}
                >
                    Volver a propiedades
                </Button>
            </div>
        );
    }

    const imagenes = propiedad.imagenes || [];
    const videos = propiedad.videos || [];
    const imagenActualData = imagenes[imagenActual] || imagenes[0];

    // SEO para la propiedad
    const baseUrl = 'https://inmobiliariacip.com.ar';
    const tituloSEO = propiedad ? generarTituloPropiedad(propiedad) : 'Propiedad | Inmobiliaria CIP';
    const descripcionSEO = propiedad ? generarDescripcionPropiedad(propiedad, formatearPrecio) : 'Propiedad en Carpintería, San Luis';
    
    // Construir URL absoluta de la imagen para Open Graph
    // Siempre usar el dominio de producción para SEO
    let imagenSEO = `${baseUrl}/logo-cip.png`; // Fallback al logo
    
    if (propiedad && propiedad.imagen_principal) {
        // Si la imagen principal ya es una URL completa, usarla
        if (propiedad.imagen_principal.startsWith('http')) {
            imagenSEO = propiedad.imagen_principal;
        } else {
            // Construir URL absoluta con dominio de producción
            // Limpiar la ruta si tiene prefijos innecesarios
            const rutaLimpia = propiedad.imagen_principal.replace(/^uploads\/propiedades\//, '');
            imagenSEO = `${baseUrl}/api/uploads/propiedades/${rutaLimpia}`;
        }
    } else if (propiedad && imagenes.length > 0 && imagenes[0]?.ruta) {
        // Si no hay imagen principal pero hay imágenes, usar la primera
        const primeraImagen = imagenes[0].ruta;
        if (primeraImagen.startsWith('http')) {
            imagenSEO = primeraImagen;
        } else {
            // Limpiar la ruta si tiene prefijos innecesarios
            const rutaLimpia = primeraImagen.replace(/^uploads\/propiedades\//, '');
            imagenSEO = `${baseUrl}/api/uploads/propiedades/${rutaLimpia}`;
        }
    }
    
    const urlSEO = `${baseUrl}/propiedades/${id}`;
    const schemaPropiedad = propiedad ? generarSchemaPropiedad(propiedad, formatearPrecio) : null;

    // Breadcrumbs
    const breadcrumbItems = propiedad ? [
        { name: 'Propiedades', url: '/propiedades' },
        { name: propiedad.titulo || 'Propiedad', url: `/propiedades/${id}` }
    ] : [];

    return (
        <div className="propiedad-detalle-page">
            {propiedad && (
                <>
                    <SEO
                        title={tituloSEO}
                        description={descripcionSEO}
                        keywords={`${propiedad.titulo}, ${propiedad.ciudad || 'Carpintería'}, ${propiedad.operacion === 'alquiler' ? 'alquiler' : 'venta'}, inmobiliaria CIP, propiedades ${propiedad.ciudad || 'Carpintería'}`}
                        image={imagenSEO}
                        url={urlSEO}
                        type="article"
                        schema={schemaPropiedad}
                    />
                    <Breadcrumbs items={breadcrumbItems} />
                </>
            )}
            <div className="propiedad-detalle-container">
                {/* Header */}
                <div className="propiedad-detalle-header">
                    <Button 
                        color="secondary" 
                        onClick={() => navigate('/propiedades')}
                        className="btn-volver"
                    >
                        <FaArrowLeft />
                        Volver a propiedades
                    </Button>
                    
                    {/* Botón de editar para administradores */}
                    {esAdmin && (
                        <Button 
                            color="primary" 
                            onClick={() => navigate(`/propiedades/editar/${id}`)}
                            className="btn-editar-propiedad"
                        >
                            <FaEdit />
                            Editar Propiedad
                        </Button>
                    )}
                </div>

                {/* Contenido principal */}
                <div className="propiedad-detalle-content">
                    {/* Galería de imágenes */}
                    <Galeria 
                        imagenes={imagenes}
                        imagenActual={imagenActual}
                        setImagenActual={setImagenActual}
                        abrirModalImagen={abrirModalImagen}
                        construirUrlImagen={construirUrlImagen}
                        propiedadId={id}
                        esAdmin={esAdmin}
                        onReload={cargarPropiedad}
                        propiedad={propiedad}
                    />

                    {/* 1. Información Básica */}
                    <InformacionBasica 
                        propiedad={propiedad}
                        obtenerTipoPropiedad={obtenerTipoPropiedad}
                        formatearEstado={formatearEstado}
                        formatearOperacion={formatearOperacion}
                    />

                    {/* 2. Características Básicas */}
                    <CaracteristicasBasicas propiedad={propiedad} />

                    {/* 3. Ubicación */}
                    <UbicacionDetalle propiedad={propiedad} />

                    {/* 4. Características Adicionales */}
                    <Caracteristicas 
                        propiedad={propiedad}
                        agruparCaracteristicasPorCategoria={agruparCaracteristicasPorCategoria}
                        formatearCaracteristica={formatearCaracteristica}
                    />

                    {/* 5. Precios */}
                    <Precios 
                        propiedad={propiedad}
                        formatearPrecio={formatearPrecio}
                        formatearOperacion={formatearOperacion}
                    />

                    {/* 6. Información Técnica */}
                    <InformacionTecnica 
                        propiedad={propiedad}
                        formatearFecha={formatearFecha}
                    />

                    {/* Videos */}
                    {videos.length > 0 && (
                        <Videos videos={videos} />
                    )}

                    {/* Botones de acción */}
                    <Acciones 
                        propiedad={propiedad}
                        formatearPrecio={formatearPrecio}
                    />
                </div>


                {/* Propiedades destacadas */}
                <PropiedadesDestacadas />
            </div>

            {/* Modal de imagen */}
            <ModalImagen 
                modalImagen={modalImagen}
                cerrarModalImagen={cerrarModalImagen}
                imagenes={imagenes}
                imagenActual={imagenActual}
                setImagenActual={setImagenActual}
                construirUrlImagen={construirUrlImagen}
                imagenActualData={imagenActualData}
                propiedad={propiedad}
            />
        </div>
    );
};

export default PropiedadDetalle; 