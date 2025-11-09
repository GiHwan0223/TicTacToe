/**
 * Game Logic Utilities
 * 
 * Functions for:
 * - Win detection
 * - Draw detection
 * - Move validation
 * - Board initialization
 */

/**
 * Creates an empty board of given size
 * @param {number} size - Board dimension (3, 4, or 5)
 * @returns {Array<Array<null>>} Empty board
 */
export const createBoard = (size) => {
  return Array(size).fill(null).map(() => Array(size).fill(null));
};

/**
 * Checks if there's a winner on the board
 * @param {Array<Array<string|null>>} board - Game board
 * @param {number} boardSize - Size of the board
 * @returns {{winner: string, line: Array<Array<number>>}|null} Winner info or null
 */
export const checkWinner = (board, boardSize) => {
  // Check rows
  for (let row = 0; row < boardSize; row++) {
    if (board[row][0] && board[row].every(cell => cell === board[row][0])) {
      const line = Array.from({ length: boardSize }, (_, i) => [row, i]);
      return { winner: board[row][0], line };
    }
  }

  // Check columns
  for (let col = 0; col < boardSize; col++) {
    const firstCell = board[0][col];
    if (firstCell && board.every(row => row[col] === firstCell)) {
      const line = Array.from({ length: boardSize }, (_, i) => [i, col]);
      return { winner: firstCell, line };
    }
  }

  // Check main diagonal (top-left to bottom-right)
  const mainDiagFirstCell = board[0][0];
  if (mainDiagFirstCell && 
      board.every((row, i) => row[i] === mainDiagFirstCell)) {
    const line = Array.from({ length: boardSize }, (_, i) => [i, i]);
    return { winner: mainDiagFirstCell, line };
  }

  // Check anti-diagonal (top-right to bottom-left)
  const antiDiagFirstCell = board[0][boardSize - 1];
  if (antiDiagFirstCell && 
      board.every((row, i) => row[boardSize - 1 - i] === antiDiagFirstCell)) {
    const line = Array.from({ length: boardSize }, (_, i) => [i, boardSize - 1 - i]);
    return { winner: antiDiagFirstCell, line };
  }

  return null;
};

/**
 * Checks if the game is a draw (board full, no winner)
 * @param {Array<Array<string|null>>} board - Game board
 * @returns {boolean} True if draw
 */
export const checkDraw = (board) => {
  return board.every(row => row.every(cell => cell !== null));
};

/**
 * Validates if a move is legal
 * @param {Array<Array<string|null>>} board - Game board
 * @param {number} row - Row index
 * @param {number} col - Column index
 * @returns {boolean} True if move is valid
 */
export const isValidMove = (board, row, col) => {
  // Check bounds
  if (row < 0 || row >= board.length || col < 0 || col >= board[0].length) {
    return false;
  }
  // Check if cell is empty
  return board[row][col] === null;
};

/**
 * Gets all empty cells on the board
 * @param {Array<Array<string|null>>} board - Game board
 * @returns {Array<{row: number, col: number}>} Array of empty cell positions
 */
export const getEmptyCells = (board) => {
  const emptyCells = [];
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] === null) {
        emptyCells.push({ row, col });
      }
    }
  }
  return emptyCells;
};