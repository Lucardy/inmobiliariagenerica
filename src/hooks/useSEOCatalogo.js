import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useTiposPropiedad } from '../context/TiposPropiedadContext';
import { useUbicaciones } from './useUbicaciones';
import { getOperacionLabelById, getOperacionLabelLowerById } from '../constants/operaciones';

/**
 * Hook personalizado para generar SEO dinámico basado en los filtros del catálogo
 */
export const useSEOCatalogo = (filtros) => {
    const location = useLocation();
    const { tiposConPropiedades } = useTiposPropiedad();
    const { ubicaciones } = useUbicaciones();

    // Generar título SEO dinámico
    const tituloSEO = useMemo(() => {
        const partes = ['Propiedades'];
        
        if (filtros.operacion) {
            partes.push(`en ${getOperacionLabelById(filtros.operacion) || 'Venta'}`);
        }
        
        if (filtros.ubicacion_id || filtros.ubicacion) {
            const ubicacionNombre = ubicaciones.find(u => u.id == filtros.ubicacion_id)?.nombre || filtros.ubicacion;
            partes.push(`en ${ubicacionNombre}`);
        }
        
        if (filtros.tipo_propiedad) {
            const tipoNombre = tiposConPropiedades.find(t => t.id == filtros.tipo_propiedad)?.nombre;
            if (tipoNombre) partes.push(tipoNombre);
        }
        
        return `${partes.join(' ')} | Inmobiliaria CIP`;
    }, [filtros, ubicaciones, tiposConPropiedades]);

    // Generar descripción SEO dinámica
    const descripcionSEO = useMemo(() => {
        const partes = ['Explora nuestras propiedades'];
        
        if (filtros.operacion) {
            partes.push(`en ${getOperacionLabelLowerById(filtros.operacion) || 'venta'}`);
        }
        
        if (filtros.ubicacion_id || filtros.ubicacion) {
            const ubicacionNombre = ubicaciones.find(u => u.id == filtros.ubicacion_id)?.nombre || filtros.ubicacion;
            partes.push(`en ${ubicacionNombre}`);
        }
        
        if (filtros.tipo_propiedad) {
            const tipoNombre = tiposConPropiedades.find(t => t.id == filtros.tipo_propiedad)?.nombre;
            if (tipoNombre) partes.push(`de tipo ${tipoNombre}`);
        }
        
        partes.push('en Carpintería, San Luis. Contacta con Inmobiliaria CIP para más información.');
        
        return partes.join(' ');
    }, [filtros, ubicaciones, tiposConPropiedades]);

    // Generar keywords SEO
    const keywordsSEO = useMemo(() => {
        const keywords = ['propiedades', 'inmobiliaria CIP'];
        
        if (filtros.ubicacion) {
            keywords.push(filtros.ubicacion);
        } else {
            keywords.push('Carpintería');
        }
        
        if (filtros.operacion) {
            keywords.push('venta alquiler');
        } else {
            keywords.push('propiedades');
        }
        
        keywords.push('San Luis');
        
        return keywords.join(', ');
    }, [filtros]);

    // Generar URL SEO
    const urlSEO = useMemo(() => {
        const baseUrl = 'https://inmobiliariacip.com.ar';
        return `${baseUrl}${location.pathname}${location.search}`;
    }, [location.pathname, location.search]);

    return {
        tituloSEO,
        descripcionSEO,
        keywordsSEO,
        urlSEO
    };
};

