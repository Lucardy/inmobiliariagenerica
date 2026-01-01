import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import './VirtualizedGrid.css';

/**
 * Componente de grid virtualizado para renderizar listas grandes eficientemente
 * Solo renderiza los elementos visibles en el viewport
 * 
 * @param {Array} items - Array de items a renderizar
 * @param {Function} renderItem - Función para renderizar cada item
 * @param {number} columnCount - Número de columnas en el grid (default: calculado automáticamente)
 * @param {number} itemHeight - Altura estimada de cada item (default: 400)
 * @param {number} gap - Espacio entre items (default: 2rem = 32px)
 * @param {string} className - Clases CSS adicionales
 * @param {Object} containerStyle - Estilos adicionales para el contenedor
 */
const VirtualizedGrid = ({
    items = [],
    renderItem,
    columnCount = null,
    itemHeight = 400,
    gap = 32,
    className = '',
    containerStyle = {},
    overscan = 5 // Número de items adicionales a renderizar fuera del viewport
}) => {
    const parentRef = useRef(null);
    
    // Calcular número de columnas basado en el ancho del contenedor
    const [columns, setColumns] = React.useState(() => {
        if (columnCount) return columnCount;
        
        // Calcular columnas basado en el ancho de la ventana
        if (typeof window !== 'undefined') {
            const width = window.innerWidth;
            if (width < 480) return 1;
            if (width < 768) return 2;
            if (width < 1024) return 3;
            return 4;
        }
        return 3;
    });

    // Actualizar columnas cuando cambia el tamaño de la ventana o del contenedor
    React.useEffect(() => {
        if (columnCount) return; // Si se especifica columnCount, no calcular automáticamente

        const updateColumns = () => {
            if (!parentRef.current) {
                // Si no hay contenedor, usar el ancho de la ventana
                const width = window.innerWidth;
                if (width < 480) setColumns(1);
                else if (width < 768) setColumns(2);
                else if (width < 1024) setColumns(3);
                else setColumns(4);
                return;
            }
            
            const width = parentRef.current.offsetWidth;
            let newColumns = 4;
            
            if (width < 480) {
                newColumns = 1;
            } else if (width < 768) {
                newColumns = 2;
            } else if (width < 1024) {
                newColumns = 3;
            } else {
                newColumns = 4;
            }
            
            setColumns(newColumns);
        };

        // Ejecutar una vez al montar
        const timeoutId = setTimeout(updateColumns, 0);

        // Usar ResizeObserver para detectar cambios en el tamaño del contenedor
        let resizeObserver = null;
        if (parentRef.current) {
            resizeObserver = new ResizeObserver(updateColumns);
            resizeObserver.observe(parentRef.current);
        }
        
        // También escuchar cambios en el tamaño de la ventana
        window.addEventListener('resize', updateColumns);
        
        return () => {
            clearTimeout(timeoutId);
            if (resizeObserver) {
                resizeObserver.disconnect();
            }
            window.removeEventListener('resize', updateColumns);
        };
    }, [columnCount]);

    // Calcular número de filas
    const rowCount = Math.ceil(items.length / columns);

    // Crear virtualizador de filas
    const rowVirtualizer = useVirtualizer({
        count: rowCount,
        getScrollElement: () => parentRef.current,
        estimateSize: () => itemHeight + gap,
        overscan,
    });

    // No necesitamos calcular columnWidth ya que usamos grid con 1fr

    if (items.length === 0) {
        return null;
    }

    return (
        <div
            ref={parentRef}
            className={`virtualized-grid-container ${className}`}
            style={{
                height: '100%',
                overflow: 'auto',
                ...containerStyle
            }}
        >
            <div
                style={{
                    height: `${rowVirtualizer.getTotalSize()}px`,
                    width: '100%',
                    position: 'relative',
                }}
            >
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                    const startIndex = virtualRow.index * columns;
                    const endIndex = Math.min(startIndex + columns, items.length);
                    const rowItems = items.slice(startIndex, endIndex);

                    return (
                        <div
                            key={virtualRow.key}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: `${virtualRow.size}px`,
                                transform: `translateY(${virtualRow.start}px)`,
                                display: 'grid',
                                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                                gap: `${gap}px`,
                                padding: `${gap / 2}px 0`,
                                boxSizing: 'border-box',
                            }}
                        >
                            {rowItems.map((item, colIndex) => {
                                const index = startIndex + colIndex;
                                return (
                                    <div
                                        key={item.id || index}
                                        style={{
                                            width: '100%',
                                            minHeight: `${itemHeight}px`,
                                            boxSizing: 'border-box',
                                        }}
                                    >
                                        {renderItem(item, index)}
                                    </div>
                                );
                            })}
                            {/* Rellenar columnas vacías en la última fila */}
                            {rowItems.length < columns && Array.from({ length: columns - rowItems.length }).map((_, i) => (
                                <div key={`empty-${i}`} style={{ width: '100%' }} />
                            ))}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default VirtualizedGrid;

