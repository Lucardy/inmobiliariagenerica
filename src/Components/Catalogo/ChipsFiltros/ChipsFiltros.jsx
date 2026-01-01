import React from 'react';
import Chips from '../../UI/Chips/Chips';

/**
 * Componente para mostrar los chips de filtros activos
 * @param {Array} chips - Array de chips a mostrar
 * @param {Function} onRemove - Función para remover un chip
 */
const ChipsFiltros = ({ chips, onRemove }) => {
    if (!chips || chips.length === 0) {
        return null;
    }

    return <Chips items={chips} onRemove={onRemove} />;
};

export default ChipsFiltros;

