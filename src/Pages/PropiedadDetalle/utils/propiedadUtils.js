// Funciones auxiliares para formatear datos de propiedades
import { construirUrlImagen as construirUrlImagenUtil } from '../../../utils/imageUtils';
import { formatearOperacion as formatearOperacionUtil } from '../../../constants/operaciones';

export const formatearPrecio = (precio, moneda = 'USD') => {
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

export const formatearEstado = (activa) => {
    if (activa === true || activa === 1) {
        return { texto: 'Activa', color: 'success' };
    } else {
        return { texto: 'Inactiva', color: 'danger' };
    }
};

// Re-exportar formatearOperacion desde constantes para mantener compatibilidad
export const formatearOperacion = formatearOperacionUtil;

export const construirUrlImagen = (ruta) => {
    return construirUrlImagenUtil(ruta, 'propiedades');
};

export const formatearFecha = (fecha) => {
    if (!fecha) return 'Recientemente';
    return new Date(fecha).toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

export const formatearCaracteristica = (caracteristica) => {
    if (caracteristica.tipo === 'booleano') {
        return caracteristica.valor === '1' || caracteristica.valor === 'true' ? 'Sí' : 'No';
    }
    if (caracteristica.unidad) {
        return `${caracteristica.valor} ${caracteristica.unidad}`;
    }
    return caracteristica.valor;
};

export const agruparCaracteristicasPorCategoria = (caracteristicas) => {
    if (!caracteristicas || caracteristicas.length === 0) return {};

    const categorias = {
        'Ambientes': [],
        'Superficies': [],
        'Servicios Básicos': [],
        'Comodidades': [],
        'Exteriores': [],
        'Seguridad': [],
        'Terreno': [],
        'Otros': []
    };

    caracteristicas.forEach(caract => {
        const nombre = caract.nombre.toLowerCase();
        
        // AMBIENTES - Incluye habitaciones, baños, cocina, comedor, etc.
        if (nombre.includes('habitacion') || nombre.includes('baño') || nombre.includes('banos') || 
            nombre.includes('bano') || nombre.includes('ambiente') || nombre.includes('cocina') || 
            nombre.includes('comedor') || nombre.includes('living') || nombre.includes('dormitorio') || 
            nombre.includes('suite') || nombre.includes('planta') || nombre.includes('sala') || 
            nombre.includes('estudio') || nombre.includes('office') || nombre.includes('toilette') || 
            nombre.includes('lavadero') || nombre.includes('galeria') || nombre.includes('recamara') ||
            nombre.includes('recámara') || nombre.includes('cuarto') || nombre.includes('pieza')) {
            categorias['Ambientes'].push(caract);
        }
        // SUPERFICIES - Todas las medidas y dimensiones
        else if (nombre.includes('sup') || nombre.includes('metros') || nombre.includes('superficie') ||
                 nombre.includes('dimension') || nombre.includes('altura') || nombre.includes('largo') ||
                 nombre.includes('ancho') || nombre.includes('profundidad') || nombre.includes('area') ||
                 nombre.includes('área') || nombre.includes('tamaño') || nombre.includes('tamano')) {
            categorias['Superficies'].push(caract);
        }
        // SERVICIOS BÁSICOS - Infraestructura esencial
        else if (nombre.includes('agua') || nombre.includes('electricidad') || nombre.includes('gas') || 
                 nombre.includes('luz') || nombre.includes('alumbrado') || nombre.includes('aire') || 
                 nombre.includes('calefaccion') || nombre.includes('ascensor') || nombre.includes('expensa') ||
                 nombre.includes('cloaca') || nombre.includes('desagüe') || nombre.includes('desague') ||
                 nombre.includes('pozo') || nombre.includes('cisterna') || nombre.includes('tanque') ||
                 nombre.includes('calefacción') || nombre.includes('calefaccion')) {
            categorias['Servicios Básicos'].push(caract);
        }
        // COMODIDADES - Elementos que mejoran la calidad de vida
        else if (nombre.includes('aire acondicionado') || nombre.includes('aireacondicionado') || 
                 nombre.includes('calefacción') || nombre.includes('calefaccion') || nombre.includes('ventilador') ||
                 nombre.includes('ventilación') || nombre.includes('ventilacion') || nombre.includes('extractor') ||
                 nombre.includes('calefón') || nombre.includes('calefon') || nombre.includes('termotanque') ||
                 nombre.includes('caldera') || nombre.includes('estufa') || nombre.includes('parrilla') ||
                 nombre.includes('horno') || nombre.includes('microondas') || nombre.includes('heladera') ||
                 nombre.includes('lavarropas') || nombre.includes('secarropas') || nombre.includes('tv') ||
                 nombre.includes('internet') || nombre.includes('wifi') || nombre.includes('cable') ||
                 nombre.includes('telefono') || nombre.includes('teléfono') || nombre.includes('portero') ||
                 nombre.includes('intercomunicador') || nombre.includes('lavavajillas') || nombre.includes('lavavajilla')) {
            categorias['Comodidades'].push(caract);
        }
        // EXTERIORES - Espacios y vistas al aire libre
        else if (nombre.includes('balcon') || nombre.includes('balcón') || nombre.includes('terraza') || 
                 nombre.includes('jardin') || nombre.includes('jardín') || nombre.includes('piscina') || 
                 nombre.includes('parrilla') || nombre.includes('vista') || nombre.includes('patio') || 
                 nombre.includes('deck') || nombre.includes('quincho') || nombre.includes('galpón') || 
                 nombre.includes('galpon') || nombre.includes('cochera') || nombre.includes('garage') ||
                 nombre.includes('playroom') || nombre.includes('solarium') || nombre.includes('azotea')) {
            categorias['Exteriores'].push(caract);
        }
        // SEGURIDAD - Elementos de protección
        else if (nombre.includes('seguridad') || nombre.includes('alarma') || nombre.includes('cámara') ||
                 nombre.includes('camara') || nombre.includes('vigilancia') || nombre.includes('portero') || 
                 nombre.includes('intercomunicador') || nombre.includes('rejas') || nombre.includes('cerco') || 
                 nombre.includes('alambrado') || nombre.includes('candado') || nombre.includes('llave') || 
                 nombre.includes('control') || nombre.includes('portero electrico') || nombre.includes('portero eléctrico')) {
            categorias['Seguridad'].push(caract);
        }
        // TERRENO - Características del lote
        else if (nombre.includes('frente') || nombre.includes('fondo') || nombre.includes('arboleda') || 
                 nombre.includes('desmalezado') || nombre.includes('alambrado') || nombre.includes('lote') ||
                 nombre.includes('terreno') || nombre.includes('esquina') || nombre.includes('medianera') ||
                 nombre.includes('orientación') || nombre.includes('orientacion') || nombre.includes('pendiente') || 
                 nombre.includes('nivel') || nombre.includes('fondo') || nombre.includes('lateral')) {
            categorias['Terreno'].push(caract);
        }
        // OTROS - Características que no encajan en las categorías anteriores
        else {
            categorias['Otros'].push(caract);
        }
    });

    // Filtrar categorías vacías y ordenar por prioridad
    const ordenCategorias = ['Ambientes', 'Superficies', 'Servicios Básicos', 'Comodidades', 'Exteriores', 'Seguridad', 'Terreno', 'Otros'];
    
    const categoriasFiltradas = {};
    ordenCategorias.forEach(categoria => {
        if (categorias[categoria] && categorias[categoria].length > 0) {
            categoriasFiltradas[categoria] = categorias[categoria];
        }
    });

    return categoriasFiltradas;
};
