import React from 'react';
import FormModal from '../../UI/Modal/FormModal';
import FiltrosPropiedades from '../Filtros/FiltrosPropiedades';
import { useTiposPropiedad } from '../../../context/TiposPropiedadContext';

/**
 * Componente para el modal de filtros del catálogo
 * @param {boolean} isOpen - Si el modal está abierto
 * @param {Function} onClose - Función para cerrar el modal
 * @param {Object} filtros - Filtros actuales
 * @param {Function} onFiltrosChange - Función para cambiar filtros
 * @param {Function} onLimpiarFiltros - Función para limpiar filtros
 * @param {boolean} isPropiedades - Si estamos en la página de propiedades
 * @param {boolean} isMobile - Si es móvil
 */
const CatalogoFiltrosModal = ({
    isOpen,
    onClose,
    filtros,
    onFiltrosChange,
    onLimpiarFiltros,
    isPropiedades,
    isMobile
}) => {
    const { tiposConPropiedades } = useTiposPropiedad();

    return (
        <FormModal 
            isOpen={isOpen} 
            onClose={onClose}
            title="Filtros de Propiedades"
            formType="lg"
        >
            {isPropiedades ? (
                <FiltrosPropiedades
                    filtros={filtros}
                    onFiltrosChange={onFiltrosChange}
                    onLimpiarFiltros={onLimpiarFiltros}
                    tipos={tiposConPropiedades}
                    isMobile={isMobile}
                    onClose={onClose}
                    isModal={true}
                />
            ) : (
                <div className="filtros-content">
                    <h3>Filtros de Propiedades</h3>
                    <p>Esta sección está en desarrollo</p>
                </div>
            )}
        </FormModal>
    );
};

export default CatalogoFiltrosModal;

