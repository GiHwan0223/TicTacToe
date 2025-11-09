import React from 'react';
import Cell from './Cell';
import '../styles/components/Board.css';

const Board = ({ 
  board, 
  onCellClick, 
  winningLine, 
  disabled,
  boardSize = 3 
}) => {
  const isWinningCell = (row, col) => {
    if (!winningLine) return false;
    return winningLine.some(([r, c]) => r === row && c === col);
  };

  return (
    <div className={`board board-${boardSize}x${boardSize}`}>
      {board.map((row, rowIndex) => (
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            value={cell}
            onClick={() => onCellClick(rowIndex, colIndex)}
            isWinningCell={isWinningCell(rowIndex, colIndex)}
            disabled={disabled}
          />
        ))
      ))}
    </div>
  );
};

export default Board;