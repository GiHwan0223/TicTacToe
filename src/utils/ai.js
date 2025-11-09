/**
 * AI Logic for TicTacToe Game
 * 
 * Three difficulty levels:
 * - Easy: Random moves
 * - Medium: Basic strategy
 * - Hard: Minimax algorithm
 */

import { getEmptyCells, checkWinner } from './gameLogic';

/**
 * Main AI function - selects move based on difficulty
 * @param {Array<Array<string|null>>} board - Game board
 * @param {string} difficulty - 'easy', 'medium', or 'hard'
 * @param {number} boardSize - Size of the board
 * @param {string} aiPlayer - AI player symbol ('X' or 'O')
 * @returns {{row: number, col: number}|null} Selected move or null
 */
export const getAIMove = (board, difficulty, boardSize, aiPlayer) => {
  switch (difficulty) {
    case 'easy':
      return getRandomMove(board);
    case 'medium':
      return getMediumMove(board, boardSize, aiPlayer);
    case 'hard':
      return getHardMove(board, boardSize, aiPlayer);
    default:
      return getRandomMove(board);
  }
};

/**
 * Easy AI - Random valid move
 * @param {Array<Array<string|null>>} board - Game board
 * @returns {{row: number, col: number}|null} Random empty cell or null
 */
export const getRandomMove = (board) => {
  const emptyCells = getEmptyCells(board);
  if (emptyCells.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex];
};

/**
 * Medium AI - Basic strategic moves
 * @param {Array<Array<string|null>>} board - Game board
 * @param {number} boardSize - Size of the board
 * @param {string} aiPlayer - AI player symbol
 * @returns {{row: number, col: number}|null} Strategic move or null
 */
export const getMediumMove = (board, boardSize, aiPlayer) => {
  const opponent = aiPlayer === 'X' ? 'O' : 'X';
  
  // 1. Check if AI can win in one move
  const winningMove = findWinningMove(board, boardSize, aiPlayer);
  if (winningMove) return winningMove;
  
  // 2. Block opponent's winning move
  const blockingMove = findWinningMove(board, boardSize, opponent);
  if (blockingMove) return blockingMove;
  
  // 3. Take center if available
  const center = Math.floor(boardSize / 2);
  if (board[center][center] === null) {
    return { row: center, col: center };
  }
  
  // 4. Take a corner
  const corners = getCorners(boardSize);
  const availableCorner = corners.find(({ row, col }) => board[row][col] === null);
  if (availableCorner) return availableCorner;
  
  // 5. Take any edge
  const edges = getEdges(boardSize);
  const availableEdge = edges.find(({ row, col }) => board[row][col] === null);
  if (availableEdge) return availableEdge;
  
  // 6. Take any available cell
  return getRandomMove(board);
};

/**
 * Hard AI - Minimax algorithm with alpha-beta pruning
 * @param {Array<Array<string|null>>} board - Game board
 * @param {number} boardSize - Size of the board
 * @param {string} aiPlayer - AI player symbol
 * @returns {{row: number, col: number}|null} Optimal move or null
 */
export const getHardMove = (board, boardSize, aiPlayer) => {
  const emptyCells = getEmptyCells(board);
  if (emptyCells.length === 0) return null;
  
  // For larger boards, use depth limit to improve performance
  const maxDepth = boardSize > 3 ? 4 : Infinity;
  
  let bestScore = -Infinity;
  let bestMove = null;
  
  for (const { row, col } of emptyCells) {
    // Try this move
    board[row][col] = aiPlayer;
    const score = minimax(board, boardSize, 0, false, aiPlayer, -Infinity, Infinity, maxDepth);
    board[row][col] = null; // Undo move
    
    if (score > bestScore) {
      bestScore = score;
      bestMove = { row, col };
    }
  }
  
  return bestMove;
};

/**
 * Minimax algorithm with alpha-beta pruning
 * @param {Array<Array<string|null>>} board - Game board
 * @param {number} boardSize - Size of the board
 * @param {number} depth - Current depth in game tree
 * @param {boolean} isMaximizing - True if maximizing player's turn
 * @param {string} aiPlayer - AI player symbol
 * @param {number} alpha - Alpha value for pruning
 * @param {number} beta - Beta value for pruning
 * @param {number} maxDepth - Maximum search depth
 * @returns {number} Score for this board state
 */
function minimax(board, boardSize, depth, isMaximizing, aiPlayer, alpha, beta, maxDepth) {
  const opponent = aiPlayer === 'X' ? 'O' : 'X';
  const winner = checkWinner(board, boardSize);
  
  // Terminal states
  if (winner) {
    return winner.winner === aiPlayer ? 10 - depth : depth - 10;
  }
  
  const emptyCells = getEmptyCells(board);
  if (emptyCells.length === 0) {
    return 0; // Draw
  }
  
  // Depth limit reached
  if (depth >= maxDepth) {
    return 0;
  }
  
  if (isMaximizing) {
    let maxScore = -Infinity;
    for (const { row, col } of emptyCells) {
      board[row][col] = aiPlayer;
      const score = minimax(board, boardSize, depth + 1, false, aiPlayer, alpha, beta, maxDepth);
      board[row][col] = null;
      maxScore = Math.max(maxScore, score);
      alpha = Math.max(alpha, score);
      if (beta <= alpha) break; // Beta cutoff
    }
    return maxScore;
  } else {
    let minScore = Infinity;
    for (const { row, col } of emptyCells) {
      board[row][col] = opponent;
      const score = minimax(board, boardSize, depth + 1, true, aiPlayer, alpha, beta, maxDepth);
      board[row][col] = null;
      minScore = Math.min(minScore, score);
      beta = Math.min(beta, score);
      if (beta <= alpha) break; // Alpha cutoff
    }
    return minScore;
  }
}

/**
 * Finds a winning move for the given player
 * @param {Array<Array<string|null>>} board - Game board
 * @param {number} boardSize - Size of the board
 * @param {string} player - Player symbol
 * @returns {{row: number, col: number}|null} Winning move or null
 */
function findWinningMove(board, boardSize, player) {
  const emptyCells = getEmptyCells(board);
  
  for (const { row, col } of emptyCells) {
    // Try this move
    board[row][col] = player;
    const winner = checkWinner(board, boardSize);
    board[row][col] = null; // Undo move
    
    if (winner && winner.winner === player) {
      return { row, col };
    }
  }
  
  return null;
}

/**
 * Gets corner positions for the board
 * @param {number} boardSize - Size of the board
 * @returns {Array<{row: number, col: number}>} Corner positions
 */
function getCorners(boardSize) {
  return [
    { row: 0, col: 0 },
    { row: 0, col: boardSize - 1 },
    { row: boardSize - 1, col: 0 },
    { row: boardSize - 1, col: boardSize - 1 }
  ];
}

/**
 * Gets edge positions for the board
 * @param {number} boardSize - Size of the board
 * @returns {Array<{row: number, col: number}>} Edge positions
 */
function getEdges(boardSize) {
  const edges = [];
  const center = Math.floor(boardSize / 2);
  
  // Top and bottom edges
  for (let col = 1; col < boardSize - 1; col++) {
    edges.push({ row: 0, col });
    edges.push({ row: boardSize - 1, col });
  }
  
  // Left and right edges
  for (let row = 1; row < boardSize - 1; row++) {
    edges.push({ row, col: 0 });
    edges.push({ row, col: boardSize - 1 });
  }
  
  return edges;
}