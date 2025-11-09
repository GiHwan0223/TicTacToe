/**
 * Undo Utilities
 * 
 * Functions for:
 * - Check if undo is possible
 * - Perform undo operation
 */

/**
 * Checks if undo operation is possible
 * @param {Array<{player: string, row: number, col: number}>} moveHistory - History of moves
 * @param {boolean} gameOver - Whether game is over
 * @returns {boolean} True if undo is possible
 */
export const canUndo = (moveHistory, gameOver = false) => {
  // Can't undo if game is over
  if (gameOver) return false;
  
  // Can't undo if no moves
  if (moveHistory.length === 0) return false;
  
  // Can't undo if only AI move exists (no player move to undo)
  if (moveHistory.length === 1 && moveHistory[0].player === 'O') {
    return false;
  }
  
  // Find last player move
  for (let i = moveHistory.length - 1; i >= 0; i--) {
    if (moveHistory[i].player === 'X') {
      return true;
    }
  }
  
  return false;
};

/**
 * Performs undo operation
 * Removes last player move and subsequent AI move (if exists)
 * @param {Array<{player: string, row: number, col: number}>} moveHistory - History of moves
 * @returns {{newHistory: Array, removedMoves: Array}} New history and removed moves
 */
export const performUndo = (moveHistory) => {
  if (moveHistory.length === 0) {
    return { newHistory: [], removedMoves: [] };
  }
  
  // Find last player move
  let lastPlayerMoveIndex = -1;
  for (let i = moveHistory.length - 1; i >= 0; i--) {
    if (moveHistory[i].player === 'X') {
      lastPlayerMoveIndex = i;
      break;
    }
  }
  
  // If no player move found, return original history
  if (lastPlayerMoveIndex === -1) {
    return { newHistory: [...moveHistory], removedMoves: [] };
  }
  
  // Remove player move and any subsequent AI move
  const newHistory = moveHistory.slice(0, lastPlayerMoveIndex);
  const removedMoves = moveHistory.slice(lastPlayerMoveIndex);
  
  return { newHistory, removedMoves };
};