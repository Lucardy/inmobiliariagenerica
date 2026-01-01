import React, { useMemo } from 'react';
import PropiedadCard from '../../UI/PropiedadCard/PropiedadCard';
import VirtualizedGrid from '../../UI/VirtualizedGrid/VirtualizedGrid';
import Skeleton, { SkeletonCard } from '../../UI/Skeleton/Skeleton';
import './PropiedadesLista.css';
import { useTiposPropiedad } from '../../../context/TiposPropiedadContext';

const PropiedadesLista = ({ propiedades, isLoading }) => {
    const { tipos } = useTiposPropiedad();
    const mapaTipos = useMemo(() => new Map(tipos.map(t => [t.id, t])), [tipos]);

    // Preparar propiedades con tipo_propiedad_nombre
    const propiedadesConTipo = useMemo(() => {
        return propiedades.map(propiedad => ({
            ...propiedad,
            tipo_propiedad_nombre: mapaTipos.get(propiedad.tipo_propiedad_id)?.nombre || propiedad.tipo_propiedad_nombre
        }));
    }, [propiedades, mapaTipos]);

    if (isLoading) {
        return (
            <div className="propiedades-lista">
                {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} className="inmo-propiedad-card-skeleton" />
                ))}
            </div>
        );
    }

    if (propiedadesConTipo.length === 0) {
        return null;
    }

    // Usar virtualización si hay más de 20 propiedades
    const useVirtualization = propiedadesConTipo.length > 20;

    // Función para renderizar cada propiedad
    const renderPropiedad = (propiedad) => (
        <PropiedadCard 
            key={propiedad.id} 
            propiedad={propiedad}
            isAuthenticated={false}
        />
    );

    if (useVirtualization) {
        return (
            <VirtualizedGrid
                items={propiedadesConTipo}
                renderItem={renderPropiedad}
                itemHeight={450}
                gap={32}
                className="propiedades-lista-virtualized"
                containerStyle={{ minHeight: '600px' }}
            />
        );
    }

    return (
        <div className="propiedades-lista">
            {propiedadesConTipo.map(propiedad => renderPropiedad(propiedad))}
        </div>
    );
};

export default PropiedadesLista; 