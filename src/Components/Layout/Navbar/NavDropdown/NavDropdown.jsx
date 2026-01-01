import React from 'react';
import DropdownMenu from '../../../UI/DropdownMenu/DropdownMenu';

/**
 * Componente para dropdowns del navbar
 * Maneja tanto la versión desktop (con DropdownMenu) como mobile (con dropdown nativo)
 */
const NavDropdown = ({
    label,
    items,
    onItemClick,
    onTriggerClick,
    openDropdown,
    dropdownName,
    onToggleDropdown
}) => {
    return (
        <li className="nav-item">
            {/* Desktop Dropdown */}
            <div className="desktop-dropdown">
                <DropdownMenu
                    trigger={
                        <button 
                            className="nav-link" 
                            onClick={onTriggerClick}
                        >
                            {label}
                        </button>
                    }
                    items={items}
                    onItemClick={onItemClick}
                    className="navbar-dropdown"
                    align="left"
                    showArrow={true}
                />
            </div>
            
            {/* Mobile Dropdown */}
            <div className="mobile-dropdown">
                <button 
                    className={`nav-link dropdown-trigger ${openDropdown === dropdownName ? 'open' : ''}`}
                    onClick={() => onToggleDropdown(dropdownName)}
                >
                    {label}
                    <span className="dropdown-arrow">▼</span>
                </button>
                <div className={`dropdown-content ${openDropdown === dropdownName ? 'open' : ''}`}>
                    {items.map(item => (
                        <div 
                            key={item.id}
                            className="dropdown-item"
                            onClick={() => onItemClick(item)}
                        >
                            {item.label}
                        </div>
                    ))}
                </div>
            </div>
        </li>
    );
};

export default NavDropdown;

