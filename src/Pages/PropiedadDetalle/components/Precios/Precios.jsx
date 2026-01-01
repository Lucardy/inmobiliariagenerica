import React from 'react';
import { 
    FaMoneyBillWave, 
    FaClock, 
    FaBuilding 
} from 'react-icons/fa';
import './Precios.css';

const Precios = ({ 
    propiedad, 
    formatearPrecio, 
    formatearOperacion 
}) => {
    const tieneOferta = propiedad.precio_oferta && propiedad.precio_oferta > 0 && propiedad.precio_oferta < propiedad.precio;

    return (
        <div className="propiedad-detalle-precios">
            <div className="precio-header">
                <span className="operacion">
                    <FaMoneyBillWave />
                    {formatearOperacion(propiedad.operacion, propiedad.operacion_nombre)}
                </span>
            </div>
            
            <div className="precio-principal">
                {tieneOferta ? (
                    <>
                        <span className="precio-con-oferta">{formatearPrecio(propiedad.precio, propiedad.moneda)}</span>
                        <span className="precio-oferta-destacado">{formatearPrecio(propiedad.precio_oferta, propiedad.moneda)}</span>
                    </>
                ) : (
                    <span className="precio">{formatearPrecio(propiedad.precio, propiedad.moneda)}</span>
                )}
            </div>
            
            {tieneOferta && (
                <div className="precio-oferta-info">
                    <FaClock />
                    <span>Precio de oferta disponible</span>
                </div>
            )}
            
            {propiedad.expensas && (
                <div className="expensas">
                    <FaBuilding />
                    Expensas: {formatearPrecio(propiedad.expensas, propiedad.moneda)}
                </div>
            )}
        </div>
    );
};

export default Precios;
