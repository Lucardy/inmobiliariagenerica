import React from 'react';
import { FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import './Ordenamiento.css';

const Ordenamiento = ({ ordenarPor, setOrdenarPor }) => {
    const opcionesOrdenamiento = [
        {
            value: 'fecha-desc',
            label: 'Más recientes',
            icon: <FaSortDown />
        },
        {
            value: 'fecha-asc',
            label: 'Más antiguos',
            icon: <FaSortUp />
        },
        {
            value: 'precio-asc',
            label: 'Precio menor',
            icon: <FaSortUp />
        },
        {
            value: 'precio-desc',
            label: 'Precio mayor',
            icon: <FaSortDown />
        },
        {
            value: 'metros-asc',
            label: 'Metros menor',
            icon: <FaSortUp />
        },
        {
            value: 'metros-desc',
            label: 'Metros mayor',
            icon: <FaSortDown />
        }
    ];

    const handleOrdenamientoChange = (e) => {
        setOrdenarPor(e.target.value);
    };

    return (
        <div className="ordenamiento">
            <label htmlFor="ordenar-por" className="ordenamiento-label">
                <FaSort /> Ordenar por:
            </label>
            <select
                id="ordenar-por"
                value={ordenarPor}
                onChange={handleOrdenamientoChange}
                className="ordenamiento-select"
            >
                {opcionesOrdenamiento.map(opcion => (
                    <option key={opcion.value} value={opcion.value}>
                        {opcion.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Ordenamiento;
