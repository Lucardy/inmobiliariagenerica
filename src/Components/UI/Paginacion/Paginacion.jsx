import React from 'react';
import { FaChevronLeft, FaChevronRight, FaAngleDoubleLeft, FaAngleDoubleRight } from 'react-icons/fa';
import './Paginacion.css';

const Paginacion = ({ paginaActual, totalPaginas, onCambiarPagina }) => {
    const maxPaginasVisibles = 5;
    
    // Calcular el rango de páginas a mostrar
    const getRangoPaginas = () => {
        const mitad = Math.floor(maxPaginasVisibles / 2);
        let inicio = Math.max(1, paginaActual - mitad);
        let fin = Math.min(totalPaginas, inicio + maxPaginasVisibles - 1);
        
        // Ajustar si estamos cerca del final
        if (fin - inicio < maxPaginasVisibles - 1) {
            inicio = Math.max(1, fin - maxPaginasVisibles + 1);
        }
        
        return { inicio, fin };
    };

    const { inicio, fin } = getRangoPaginas();
    const paginas = [];
    
    for (let i = inicio; i <= fin; i++) {
        paginas.push(i);
    }

    const handleCambiarPagina = (nuevaPagina) => {
        if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
            onCambiarPagina(nuevaPagina);
        }
    };

    if (totalPaginas <= 1) {
        return null;
    }

    return (
        <div className="paginacion">
            <div className="paginacion-info">
                Página {paginaActual} de {totalPaginas}
            </div>
            
            <div className="paginacion-controles">
                {/* Primera página */}
                <button
                    className={`paginacion-btn ${paginaActual === 1 ? 'disabled' : ''}`}
                    onClick={() => handleCambiarPagina(1)}
                    disabled={paginaActual === 1}
                    title="Primera página"
                >
                    <FaAngleDoubleLeft />
                </button>

                {/* Página anterior */}
                <button
                    className={`paginacion-btn ${paginaActual === 1 ? 'disabled' : ''}`}
                    onClick={() => handleCambiarPagina(paginaActual - 1)}
                    disabled={paginaActual === 1}
                    title="Página anterior"
                >
                    <FaChevronLeft />
                </button>

                {/* Páginas numeradas */}
                {inicio > 1 && (
                    <>
                        <button
                            className="paginacion-btn"
                            onClick={() => handleCambiarPagina(1)}
                        >
                            1
                        </button>
                        {inicio > 2 && (
                            <span className="paginacion-ellipsis">...</span>
                        )}
                    </>
                )}

                {paginas.map(pagina => (
                    <button
                        key={pagina}
                        className={`paginacion-btn ${pagina === paginaActual ? 'activa' : ''}`}
                        onClick={() => handleCambiarPagina(pagina)}
                    >
                        {pagina}
                    </button>
                ))}

                {fin < totalPaginas && (
                    <>
                        {fin < totalPaginas - 1 && (
                            <span className="paginacion-ellipsis">...</span>
                        )}
                        <button
                            className="paginacion-btn"
                            onClick={() => handleCambiarPagina(totalPaginas)}
                        >
                            {totalPaginas}
                        </button>
                    </>
                )}

                {/* Página siguiente */}
                <button
                    className={`paginacion-btn ${paginaActual === totalPaginas ? 'disabled' : ''}`}
                    onClick={() => handleCambiarPagina(paginaActual + 1)}
                    disabled={paginaActual === totalPaginas}
                    title="Página siguiente"
                >
                    <FaChevronRight />
                </button>

                {/* Última página */}
                <button
                    className={`paginacion-btn ${paginaActual === totalPaginas ? 'disabled' : ''}`}
                    onClick={() => handleCambiarPagina(totalPaginas)}
                    disabled={paginaActual === totalPaginas}
                    title="Última página"
                >
                    <FaAngleDoubleRight />
                </button>
            </div>
        </div>
    );
};

export default Paginacion;
