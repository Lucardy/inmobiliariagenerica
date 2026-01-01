import React, { useState, useEffect, useRef } from 'react';
import { FaChevronDown, FaSearch, FaTimes } from 'react-icons/fa';
import './SearchableSelect.css';

const SearchableSelect = ({
    options = [],
    value = '',
    onChange,
    placeholder = 'Seleccionar...',
    searchPlaceholder = 'Buscar...',
    icon: Icon,
    disabled = false,
    className = '',
    maxHeight = '500px',
    optionLabel = 'nombre',
    optionValue = 'id',
    optionIcon,
    optionSubtitle,
    optionDescription,
    showSearch = true,
    allowClear = true,
    loading = false,
    error = false,
    onFocus,
    onBlur,
    label = '',
    required = false
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [inputValue, setInputValue] = useState('');
    const containerRef = useRef(null);
    const inputRef = useRef(null);
    const dropdownRef = useRef(null);

    // Encontrar la opción seleccionada (comparar como string y número para mayor compatibilidad)
    const selectedOption = options.find(opt => {
        const optValue = opt[optionValue];
        const val = value;
        // Comparar como string y número para mayor compatibilidad
        return String(optValue) === String(val) || Number(optValue) === Number(val) || optValue == val;
    });

    // Filtrar opciones basado en el término de búsqueda
    const filteredOptions = options.filter(option => {
        if (!searchTerm) return true;
        
        // Convertir todos los campos a string y luego a minúsculas de forma segura
        const label = String(option[optionLabel] || '').toLowerCase();
        const subtitle = optionSubtitle ? String(option[optionSubtitle] || '').toLowerCase() : '';
        const description = optionDescription ? String(option[optionDescription] || '').toLowerCase() : '';
        const search = searchTerm.toLowerCase();
        
        return label.includes(search) || 
               subtitle.includes(search) || 
               description.includes(search);
    });

    // Actualizar inputValue cuando cambia value o cuando se cargan las opciones
    useEffect(() => {
        if (selectedOption) {
            setInputValue(selectedOption[optionLabel] || '');
        } else if (value && options.length > 0) {
            // Si hay un valor pero no se encontró la opción, intentar buscar de nuevo
            // Esto puede pasar si las opciones se cargan después del valor
            const foundOption = options.find(opt => {
                const optValue = opt[optionValue];
                const val = value;
                // Comparar como string y número para mayor compatibilidad
                return String(optValue) === String(val) || Number(optValue) === Number(val);
            });
            if (foundOption) {
                setInputValue(foundOption[optionLabel] || '');
            } else {
                setInputValue('');
            }
        } else {
            setInputValue('');
        }
    }, [value, selectedOption, optionLabel, options, optionValue]);

    // Manejar clicks fuera del componente
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchTerm('');
                setFocusedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Scroll al elemento enfocado
    useEffect(() => {
        if (focusedIndex >= 0 && dropdownRef.current) {
            const focusedElement = dropdownRef.current.children[focusedIndex];
            if (focusedElement) {
                focusedElement.scrollIntoView({ block: 'nearest' });
            }
        }
    }, [focusedIndex]);

    const handleToggle = () => {
        if (disabled) return;
        
        if (!isOpen) {
            setIsOpen(true);
            setSearchTerm('');
            setFocusedIndex(-1);
            setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.focus();
                }
            }, 100);
            onFocus?.();
        } else {
            setIsOpen(false);
            onBlur?.();
        }
    };

    const handleOptionSelect = (option) => {
        onChange(option[optionValue]);
        setIsOpen(false);
        setSearchTerm('');
        setFocusedIndex(-1);
        onBlur?.();
    };

    const handleClear = (e) => {
        e.stopPropagation();
        onChange('');
        setInputValue('');
        setSearchTerm('');
        setIsOpen(false);
        onBlur?.();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setIsOpen(false);
            setSearchTerm('');
            setFocusedIndex(-1);
            onBlur?.();
            return;
        }

        if (!isOpen) return;

        // Si el input de búsqueda está enfocado, permitir que la barra espaciadora se escriba normalmente
        // Solo manejar teclas especiales para navegación
        if (e.target === inputRef.current) {
            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setFocusedIndex(prev => 
                        prev < filteredOptions.length - 1 ? prev + 1 : 0
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setFocusedIndex(prev => 
                        prev > 0 ? prev - 1 : filteredOptions.length - 1
                    );
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (focusedIndex >= 0 && filteredOptions[focusedIndex]) {
                        handleOptionSelect(filteredOptions[focusedIndex]);
                    }
                    break;
                case ' ': // Barra espaciadora - permitir que se escriba normalmente en el input
                    // No hacer preventDefault, dejar que el input maneje el espacio
                    break;
                default:
                    // Para cualquier otra tecla, permitir que se escriba normalmente
                    break;
            }
        } else {
            // Si el evento viene del trigger (no del input), manejar navegación
            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setFocusedIndex(prev => 
                        prev < filteredOptions.length - 1 ? prev + 1 : 0
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setFocusedIndex(prev => 
                        prev > 0 ? prev - 1 : filteredOptions.length - 1
                    );
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (focusedIndex >= 0 && filteredOptions[focusedIndex]) {
                        handleOptionSelect(filteredOptions[focusedIndex]);
                    }
                    break;
                default:
                    break;
            }
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setFocusedIndex(-1);
    };

    const renderOption = (option, index) => {
        const isFocused = index === focusedIndex;
        const isSelected = option[optionValue] == value;
        
        // Obtener valores de forma segura
        const labelValue = option[optionLabel];
        const subtitleValue = optionSubtitle ? option[optionSubtitle] : null;
        const descriptionValue = optionDescription ? option[optionDescription] : null;
        
        return (
            <div
                key={option[optionValue] || index}
                className={`searchable-option ${isFocused ? 'focused' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => handleOptionSelect(option)}
                onMouseEnter={() => setFocusedIndex(index)}
                role="option"
                aria-selected={isSelected}
                id={`${listboxId}-option-${index}`}
                tabIndex={-1}
            >
                {optionIcon && (
                    <div className="option-icon" aria-hidden="true">
                        {typeof optionIcon === 'function' ? optionIcon(option) : optionIcon}
                    </div>
                )}
                
                <div className="option-content">
                    <div className="option-label">
                        {labelValue || ''}
                    </div>
                    {subtitleValue !== undefined && subtitleValue !== null && subtitleValue !== '' && (
                        <div className="option-subtitle">
                            {subtitleValue}
                        </div>
                    )}
                    {descriptionValue !== undefined && descriptionValue !== null && descriptionValue !== '' && (
                        <div className="option-description">
                            {descriptionValue}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    // Generar ID único para el componente
    const selectId = React.useMemo(() => `searchable-select-${Date.now()}`, []);
    const labelId = label ? `${selectId}-label` : null;
    const dropdownId = `${selectId}-dropdown`;
    const listboxId = `${selectId}-listbox`;

    return (
        <div 
            ref={containerRef}
            className={`searchable-select ${className} ${isOpen ? 'open' : ''} ${disabled ? 'disabled' : ''} ${error ? 'error' : ''}`}
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={isOpen ? listboxId : undefined}
            aria-labelledby={labelId || undefined}
            aria-required={required || undefined}
            aria-invalid={error || undefined}
        >
            {/* Label */}
            {label && (
                <label id={labelId} className="searchable-select-label" htmlFor={selectId}>
                    {label}
                    {required && <span className="required" aria-label="requerido"> *</span>}
                </label>
            )}
            
            <div 
                id={selectId}
                className="searchable-trigger"
                onClick={handleToggle}
                onKeyDown={(e) => {
                    if (disabled) return;
                    // Solo manejar teclas en el trigger si el input NO está enfocado
                    // Si el input está enfocado, dejar que handleKeyDown del input maneje todo
                    if (inputRef.current && document.activeElement === inputRef.current) {
                        return; // El input manejará el evento
                    }
                    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        handleToggle();
                    }
                }}
                tabIndex={disabled ? -1 : 0}
                role="button"
                aria-label={label ? `${label} selector` : 'Selector desplegable'}
            >
                {Icon && (
                    <div className="trigger-icon" aria-hidden="true">
                        <Icon />
                    </div>
                )}
                
                <div className="trigger-content">
                    {isOpen && showSearch ? (
                        <input
                            ref={inputRef}
                            type="text"
                            className="search-input"
                            placeholder={searchPlaceholder}
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onKeyDown={handleKeyDown}
                            autoComplete="off"
                            aria-label={searchPlaceholder}
                            aria-controls={listboxId}
                            aria-autocomplete="list"
                        />
                    ) : (
                        <span className={`trigger-text ${!inputValue ? 'placeholder' : ''}`}>
                            {inputValue || placeholder}
                        </span>
                    )}
                </div>

                <div className="trigger-actions">
                    {allowClear && value && !isOpen && (
                        <button
                            className="clear-button"
                            onClick={handleClear}
                            type="button"
                            aria-label="Limpiar selección"
                        >
                            <FaTimes aria-hidden="true" />
                        </button>
                    )}
                    
                    <div className={`chevron ${isOpen ? 'up' : ''}`} aria-hidden="true">
                        {loading ? (
                            <div className="loading-spinner" aria-label="Cargando opciones"></div>
                        ) : (
                            <FaChevronDown />
                        )}
                    </div>
                </div>
            </div>

            {isOpen && (
                <div 
                    ref={dropdownRef}
                    className="searchable-dropdown"
                    id={dropdownId}
                    role="listbox"
                    aria-labelledby={labelId || undefined}
                >
                    <div 
                        id={listboxId}
                        className="searchable-dropdown-content"
                        style={{ maxHeight }}
                        role="listbox"
                    >
                        {loading ? (
                            <div className="loading-options">
                                <div className="loading-spinner"></div>
                                <span>Cargando...</span>
                            </div>
                        ) : filteredOptions.length === 0 ? (
                            <div className="no-options" role="status" aria-live="polite">
                                {searchTerm ? 'No se encontraron resultados' : 'No hay opciones disponibles'}
                            </div>
                        ) : (
                            filteredOptions.map((option, index) => renderOption(option, index))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchableSelect;
