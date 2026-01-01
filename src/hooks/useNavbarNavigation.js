import { useNavigate, useLocation } from 'react-router-dom';
import { useTiposPropiedad } from '../context/TiposPropiedadContext';
import { obtenerIdOperacion, construirUrlPropiedades, navegarASeccion } from '../utils/navigationUtils';

/**
 * Hook personalizado para manejar la lógica de navegación del Navbar
 * Centraliza todas las funciones de navegación y manejo de clicks
 */
export const useNavbarNavigation = (setIsMenuOpen, setOpenDropdown) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { tiposVenta, tiposAlquiler, operacionesConPropiedades } = useTiposPropiedad();

    // Cerrar menú y dropdowns
    const cerrarMenu = () => {
        setIsMenuOpen(false);
        setOpenDropdown(null);
    };

    // Manejar click en tipo de propiedad (para compra/venta)
    const handleTipoPropiedadClick = (tipo) => {
        cerrarMenu();
        const operacionId = obtenerIdOperacion(operacionesConPropiedades, 'venta', 1);
        const url = construirUrlPropiedades({
            tipo_propiedad: tipo.id,
            operacion: operacionId
        });
        navigate(url, { replace: true });
    };

    // Manejar click en tipo de propiedad (para alquiler)
    const handleTipoAlquilerClick = (tipo) => {
        cerrarMenu();
        const operacionId = obtenerIdOperacion(operacionesConPropiedades, 'alquiler', 2);
        const url = construirUrlPropiedades({
            tipo_propiedad: tipo.id,
            operacion: operacionId
        });
        navigate(url, { replace: true });
    };

    // Manejar click en operación
    const handleOperacionClick = (operacion) => {
        cerrarMenu();
        
        if (operacion === 'venta') {
            navigate('/vender-propiedad');
        } else if (operacion === 'compra') {
            const operacionId = obtenerIdOperacion(operacionesConPropiedades, 'venta', 1);
            const url = construirUrlPropiedades({ operacion: operacionId });
            navigate(url, { replace: true });
        } else if (operacion === 'alquiler') {
            const operacionId = obtenerIdOperacion(operacionesConPropiedades, 'alquiler', 2);
            const url = construirUrlPropiedades({ operacion: operacionId });
            navigate(url, { replace: true });
        } else {
            // Buscar la operación por nombre
            const operacionEncontrada = operacionesConPropiedades.find(op => op.nombre === operacion);
            const operacionId = operacionEncontrada ? operacionEncontrada.id : operacion;
            const url = construirUrlPropiedades({ operacion: operacionId });
            navigate(url, { replace: true });
        }
    };

    // Manejar scroll a sección
    const handleScrollToSection = (sectionId) => {
        navegarASeccion(navigate, location.pathname, sectionId, cerrarMenu);
    };

    // Preparar items del dropdown para Compra (tipos con propiedades para venta)
    const dropdownItemsCompra = tiposVenta ? tiposVenta.map(tipo => ({
        id: tipo.id,
        label: `${tipo.nombre} (${tipo.cantidad_propiedades} ${tipo.cantidad_propiedades === 1 ? 'propiedad' : 'propiedades'})`,
        nombre: tipo.nombre
    })) : [];

    // Preparar items del dropdown para Alquiler (tipos con propiedades para alquiler)
    const dropdownItemsAlquiler = tiposAlquiler ? tiposAlquiler.map(tipo => ({
        id: tipo.id,
        label: `${tipo.nombre} (${tipo.cantidad_propiedades} ${tipo.cantidad_propiedades === 1 ? 'propiedad' : 'propiedades'})`,
        nombre: tipo.nombre
    })) : [];

    return {
        handleTipoPropiedadClick,
        handleTipoAlquilerClick,
        handleOperacionClick,
        handleScrollToSection,
        dropdownItemsCompra,
        dropdownItemsAlquiler,
        cerrarMenu
    };
};

