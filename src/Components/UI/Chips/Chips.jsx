import React from 'react';
import './Chips.css';

export const Chip = ({ label, onRemove }) => (
  <span className="chip">
    <span className="label">{label}</span>
    {onRemove && (
      <button 
        className="remove" 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onRemove();
        }} 
        aria-label={`Quitar ${label}`}
        type="button"
      >
        ×
      </button>
    )}
  </span>
);

const Chips = ({ items = [], onRemove }) => {
  if (!items.length) return null;
  return (
    <div className="chips">
      {items.map((it) => (
        <Chip key={it.id || it.value} label={it.label} onRemove={onRemove ? () => onRemove(it.id) : undefined} />
      ))}
    </div>
  );
};

export default Chips;


