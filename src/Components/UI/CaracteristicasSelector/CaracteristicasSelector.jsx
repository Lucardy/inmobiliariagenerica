import React, { useState, useEffect } from 'react';
import { useCaracteristicas } from '../../../context/CaracteristicasContext';
import { 
    FaCheck, 
    FaTimes, 
    FaPlus, 
    FaMinus,
    FaRulerCombined,
    FaCheckCircle,
    FaFont,
    FaCog,
    FaHome,
    FaShieldAlt,
    FaTree,
    FaEllipsisH,
    FaStar
} from 'react-icons/fa';
import './CaracteristicasSelector.css';

const CaracteristicasSelector = ({ 
    caracteristicasSeleccionadas = [], 
    onCaracteristicasChange,
    className = '',
    disabled = false 
}) => {
    const { caracteristicas, loading, caracteristicasPorCategoria } = useCaracteristicas();
    const [caracteristicasSeleccionadasState, setCaracteristicasSeleccionadasState] = useState(caracteristicasSeleccionadas);
    const [categoriaActiva, setCategoriaActiva] = useState(null);

    // Iconos por categoría - Actualizados para coincidir con propiedadUtils.js
    const iconosCategoria = {
        'Ambientes': FaHome,
        'Superficies': FaRulerCombined,
        'Servicios': FaCog,
        'Comodidades': FaStar,
        'Exteriores': FaTree,
        'Seguridad': FaShieldAlt,
        'Terreno': FaTree,
        'Otros': FaEllipsisH
    };

    // Iconos por tipo
    const iconosTipo = {
        'numero': FaRulerCombined,
        'booleano': FaCheckCircle,
        'texto': FaFont
    };

    useEffect(() => {
        setCaracteristicasSeleccionadasState(caracteristicasSeleccionadas);
    }, [caracteristicasSeleccionadas]);

    const handleCaracteristicaChange = (caracteristica, valor) => {
        const nuevasCaracteristicas = [...caracteristicasSeleccionadasState];
        const index = nuevasCaracteristicas.findIndex(c => c.caracteristica_id === caracteristica.id);

        if (index >= 0) {
            // Actualizar valor existente
            nuevasCaracteristicas[index].valor = valor;
        } else {
            // Agregar nueva característica
            nuevasCaracteristicas.push({
                caracteristica_id: caracteristica.id,
                nombre: caracteristica.nombre,
                tipo: caracteristica.tipo,
                unidad: caracteristica.unidad,
                valor: valor
            });
        }

        setCaracteristicasSeleccionadasState(nuevasCaracteristicas);
        onCaracteristicasChange(nuevasCaracteristicas);
    };

    const handleCaracteristicaRemove = (caracteristicaId) => {
        const nuevasCaracteristicas = caracteristicasSeleccionadasState.filter(
            c => c.caracteristica_id !== caracteristicaId
        );
        setCaracteristicasSeleccionadasState(nuevasCaracteristicas);
        onCaracteristicasChange(nuevasCaracteristicas);
    };

    const obtenerValorCaracteristica = (caracteristicaId) => {
        const caract = caracteristicasSeleccionadasState.find(c => c.caracteristica_id === caracteristicaId);
        return caract ? caract.valor : '';
    };

    const renderInputCaracteristica = (caracteristica) => {
        const valor = obtenerValorCaracteristica(caracteristica.id);

        switch (caracteristica.tipo) {
            case 'numero':
                return (
                    <div className="caracteristica-input-numero">
                        <input
                            type="number"
                            value={valor}
                            onChange={(e) => handleCaracteristicaChange(caracteristica, e.target.value)}
                            placeholder="0"
                            min="0"
                            step="0.01"
                            disabled={disabled}
                        />
                        {caracteristica.unidad && (
                            <span className="unidad">{caracteristica.unidad}</span>
                        )}
                    </div>
                );

            case 'booleano':
                return (
                    <div className="caracteristica-input-booleano">
                        <label className="checkbox-container">
                            <input
                                type="checkbox"
                                checked={valor === '1' || valor === true}
                                onChange={(e) => handleCaracteristicaChange(caracteristica, e.target.checked ? '1' : '0')}
                                disabled={disabled}
                            />
                            <span className="checkmark">
                                <FaCheck />
                            </span>
                        </label>
                    </div>
                );

            case 'texto':
                // Placeholder personalizado según la característica
                let placeholder = "Ingrese valor";
                if (caracteristica.nombre.toLowerCase().includes('orientacion') || 
                    caracteristica.nombre.toLowerCase().includes('orientación')) {
                    placeholder = "Orientación del terreno";
                } else if (caracteristica.nombre.toLowerCase().includes('estado')) {
                    placeholder = "Estado de la propiedad";
                }
                
                return (
                    <div className="caracteristica-input-texto">
                        <input
                            type="text"
                            value={valor}
                            onChange={(e) => handleCaracteristicaChange(caracteristica, e.target.value)}
                            placeholder={placeholder}
                            disabled={disabled}
                        />
                    </div>
                );

            default:
                return null;
        }
    };

    const renderCaracteristica = (caracteristica) => {
        const valor = obtenerValorCaracteristica(caracteristica.id);
        const IconoTipo = iconosTipo[caracteristica.tipo] || FaEllipsisH;
        const estaSeleccionada = valor !== '' && valor !== '0';

        return (
            <div 
                key={caracteristica.id} 
                className={`caracteristica-item ${estaSeleccionada ? 'seleccionada' : ''}`}
            >
                <div className="caracteristica-header">
                    <div className="caracteristica-info">
                        <IconoTipo className="icono-tipo" />
                        <span className="caracteristica-nombre">{caracteristica.nombre}</span>
                        {caracteristica.descripcion && (
                            <span className="caracteristica-descripcion" title={caracteristica.descripcion}>
                                <FaEllipsisH />
                            </span>
                        )}
                    </div>
                    {estaSeleccionada && (
                        <button
                            type="button"
                            className="btn-remover-caracteristica"
                            onClick={() => handleCaracteristicaRemove(caracteristica.id)}
                            disabled={disabled}
                        >
                            <FaTimes />
                        </button>
                    )}
                </div>
                
                <div className="caracteristica-input">
                    {renderInputCaracteristica(caracteristica)}
                </div>
            </div>
        );
    };

    const renderCategoria = (nombreCategoria, caracteristicas) => {
        const IconoCategoria = iconosCategoria[nombreCategoria] || FaEllipsisH;
        const caracteristicasEnCategoria = caracteristicas.filter(caract => 
            caracteristicasSeleccionadasState.some(c => c.caracteristica_id === caract.id)
        );

        return (
            <div key={nombreCategoria} className="categoria-caracteristicas">
                <div 
                    className="categoria-header"
                    onClick={() => setCategoriaActiva(categoriaActiva === nombreCategoria ? null : nombreCategoria)}
                >
                    <div className="categoria-info">
                        <IconoCategoria className="icono-categoria" />
                        <span className="categoria-nombre">{nombreCategoria}</span>
                        {caracteristicasEnCategoria.length > 0 && (
                            <span className="contador-seleccionadas">
                                {caracteristicasEnCategoria.length}
                            </span>
                        )}
                    </div>
                    <div className="categoria-toggle">
                        {categoriaActiva === nombreCategoria ? <FaMinus /> : <FaPlus />}
                    </div>
                </div>
                
                {categoriaActiva === nombreCategoria && (
                    <div className="caracteristicas-lista">
                        {caracteristicas.map(renderCaracteristica)}
                    </div>
                )}
            </div>
        );
    };

    if (loading) {
        return (
            <div className="caracteristicas-selector-loading">
                <div className="spinner"></div>
                <p>Cargando características...</p>
            </div>
        );
    }

    if (!caracteristicas || caracteristicas.length === 0) {
        return (
            <div className="caracteristicas-selector-empty">
                <p>No hay características disponibles para seleccionar.</p>
            </div>
        );
    }

    // Agrupar características por categoría usando la misma lógica que propiedadUtils.js
    const caracteristicasAgrupadas = {};
    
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
            if (!caracteristicasAgrupadas['Ambientes']) caracteristicasAgrupadas['Ambientes'] = [];
            caracteristicasAgrupadas['Ambientes'].push(caract);
        }
        // SUPERFICIES - Todas las medidas y dimensiones
        else if (nombre.includes('sup') || nombre.includes('metros') || nombre.includes('superficie') ||
                 nombre.includes('dimension') || nombre.includes('altura') || nombre.includes('largo') ||
                 nombre.includes('ancho') || nombre.includes('profundidad') || nombre.includes('area') ||
                 nombre.includes('área') || nombre.includes('tamaño') || nombre.includes('tamano') ||
                 nombre.includes('frente') || nombre.includes('fondo') || nombre.includes('orientación') || 
                 nombre.includes('orientacion')) {
            if (!caracteristicasAgrupadas['Superficies']) caracteristicasAgrupadas['Superficies'] = [];
            caracteristicasAgrupadas['Superficies'].push(caract);
        }
        // SERVICIOS - Infraestructura esencial
        else if (nombre.includes('agua') || nombre.includes('electricidad') || nombre.includes('gas') || 
                 nombre.includes('luz') || nombre.includes('alumbrado') || nombre.includes('aire') || 
                 nombre.includes('calefaccion') || nombre.includes('ascensor') || nombre.includes('expensa') ||
                 nombre.includes('cloaca') || nombre.includes('desagüe') || nombre.includes('desague') ||
                 nombre.includes('pozo') || nombre.includes('cisterna') || nombre.includes('tanque') ||
                 nombre.includes('calefacción') || nombre.includes('calefaccion') || nombre.includes('alumbrado publico')) {
            if (!caracteristicasAgrupadas['Servicios']) caracteristicasAgrupadas['Servicios'] = [];
            caracteristicasAgrupadas['Servicios'].push(caract);
        }
        // COMODIDADES - Elementos que mejoran la calidad de vida
        else if (nombre.includes('aire acondicionado') || nombre.includes('aireacondicionado') || 
                 nombre.includes('calefacción') || nombre.includes('calefaccion') || nombre.includes('ventilador') ||
                 nombre.includes('ventilación') || nombre.includes('ventilacion') || nombre.includes('extractor') ||
                 nombre.includes('calefón') || nombre.includes('calefon') || nombre.includes('termotanque') ||
                 nombre.includes('caldera') || nombre.includes('estufa') ||
                 nombre.includes('horno') || nombre.includes('microondas') || nombre.includes('heladera') ||
                 nombre.includes('lavarropas') || nombre.includes('secarropas') || nombre.includes('tv') ||
                 nombre.includes('internet') || nombre.includes('wifi') || nombre.includes('cable') ||
                 nombre.includes('telefono') || nombre.includes('teléfono') || nombre.includes('portero') ||
                 nombre.includes('intercomunicador') || nombre.includes('lavavajillas') || nombre.includes('lavavajilla')) {
            if (!caracteristicasAgrupadas['Comodidades']) caracteristicasAgrupadas['Comodidades'] = [];
            caracteristicasAgrupadas['Comodidades'].push(caract);
        }
        // EXTERIORES - Espacios y vistas al aire libre
        else if (nombre.includes('balcon') || nombre.includes('balcón') || nombre.includes('terraza') || 
                 nombre.includes('jardin') || nombre.includes('jardín') || nombre.includes('piscina') || 
                 nombre.includes('parrilla') || nombre.includes('vista') || nombre.includes('patio') || 
                 nombre.includes('deck') || nombre.includes('quincho') || nombre.includes('galpón') || 
                 nombre.includes('galpon') || nombre.includes('cochera') || nombre.includes('garage') ||
                 nombre.includes('playroom') || nombre.includes('solarium') || nombre.includes('azotea')) {
            if (!caracteristicasAgrupadas['Exteriores']) caracteristicasAgrupadas['Exteriores'] = [];
            caracteristicasAgrupadas['Exteriores'].push(caract);
        }
        // SEGURIDAD - Elementos de protección
        else if (nombre.includes('seguridad') || nombre.includes('alarma') || nombre.includes('cámara') ||
                 nombre.includes('camara') || nombre.includes('vigilancia') || nombre.includes('portero') || 
                 nombre.includes('intercomunicador') || nombre.includes('rejas') || nombre.includes('cerco') || 
                 nombre.includes('candado') || nombre.includes('llave') || 
                 nombre.includes('control') || nombre.includes('portero electrico') || nombre.includes('portero eléctrico') ||
                 nombre.includes('24hs') || nombre.includes('24 hs') || nombre.includes('24 horas')) {
            if (!caracteristicasAgrupadas['Seguridad']) caracteristicasAgrupadas['Seguridad'] = [];
            caracteristicasAgrupadas['Seguridad'].push(caract);
        }
        // TERRENO - Características del lote
        else if (nombre.includes('arboleda') || nombre.includes('desmalezado') || nombre.includes('alambrado') || 
                 nombre.includes('lote') || nombre.includes('terreno') || nombre.includes('esquina') || 
                 nombre.includes('medianera') || nombre.includes('pendiente') || nombre.includes('nivel') || 
                 nombre.includes('lateral')) {
            if (!caracteristicasAgrupadas['Terreno']) caracteristicasAgrupadas['Terreno'] = [];
            caracteristicasAgrupadas['Terreno'].push(caract);
        }
        // OTROS - Características que no encajan en las categorías anteriores
        else if (nombre.includes('ano de construccion') || nombre.includes('año de construccion') || 
                 nombre.includes('construccion') || nombre.includes('construcción') || 
                 nombre.includes('estado') || nombre.includes('orientacion') || nombre.includes('orientación')) {
            if (!caracteristicasAgrupadas['Otros']) caracteristicasAgrupadas['Otros'] = [];
            caracteristicasAgrupadas['Otros'].push(caract);
        }
        // CATCH-ALL para cualquier característica que no encaje en las categorías anteriores
        else {
            if (!caracteristicasAgrupadas['Otros']) caracteristicasAgrupadas['Otros'] = [];
            caracteristicasAgrupadas['Otros'].push(caract);
        }
    });

    // Ordenar categorías por prioridad
    const ordenCategorias = ['Ambientes', 'Superficies', 'Servicios', 'Comodidades', 'Exteriores', 'Seguridad', 'Terreno', 'Otros'];

    return (
        <div className={`caracteristicas-selector ${className}`}>
            <div className="caracteristicas-selector-header">
                <h4>Selecciona las características de tu propiedad</h4>
                <p>Marca las características que tenga tu propiedad para que los compradores puedan encontrarla fácilmente</p>
            </div>
            
            <div className="categorias-container">
                {ordenCategorias.map(categoria => {
                    if (caracteristicasAgrupadas[categoria] && caracteristicasAgrupadas[categoria].length > 0) {
                        return renderCategoria(categoria, caracteristicasAgrupadas[categoria]);
                    }
                    return null;
                })}
            </div>
        </div>
    );
};

export default CaracteristicasSelector;
