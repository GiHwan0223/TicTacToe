import React from 'react';
import '../styles/components/Cell.css';

const Cell = ({ value, onClick, isWinningCell, disabled }) => {
  return (
    <button 
      className={`cell ${isWinningCell ? 'winning-cell' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={value ? `Cell filled with ${value}` : 'Empty cell'}
    >
      {value}
    </button>
  );
};

export default Cell;