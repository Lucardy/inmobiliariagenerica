import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import './DropdownMenu.css';

const DropdownMenu = ({ 
    trigger, 
    items = [], 
    onItemClick, 
    className = '',
    align = 'left',
    showArrow = true
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleMouseEnter = () => {
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        setIsOpen(false);
    };

    const handleTriggerClick = () => {
        setIsOpen(!isOpen);
    };

    const handleItemClick = (item) => {
        if (onItemClick) {
            onItemClick(item);
        }
        setIsOpen(false);
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
            setIsOpen(false);
        }
    };

    return (
        <div 
            className={`dropdown-menu ${className}`}
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onKeyDown={handleKeyDown}
            tabIndex={0}
        >
            <div 
                className="dropdown-trigger"
                onClick={handleTriggerClick}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                {trigger}
                {showArrow && (
                    <FaChevronDown 
                        className={`dropdown-arrow ${isOpen ? 'open' : ''}`} 
                        aria-hidden="true"
                    />
                )}
            </div>
            
            <div className={`dropdown-content ${align} ${isOpen ? 'show' : ''}`}>
                {items.map((item, index) => (
                    <div
                        key={item.id || index}
                        className="dropdown-item"
                        onClick={() => handleItemClick(item)}
                        onKeyDown={(e) => e.key === 'Enter' && handleItemClick(item)}
                        tabIndex={0}
                        role="button"
                        aria-label={item.label || item.nombre}
                    >
                        {item.icon && <span className="item-icon">{item.icon}</span>}
                        <span className="item-text">{item.label || item.nombre}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DropdownMenu;
