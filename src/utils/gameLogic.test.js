/**
 * gameLogic.test.js
 * TDD approach for game logic
 */

import {
  createBoard,
  checkWinner,
  checkDraw,
  isValidMove,
  getEmptyCells
} from './gameLogic';

describe('createBoard', () => {
  test('creates 3x3 empty board', () => {
    const board = createBoard(3);
    expect(board).toHaveLength(3);
    expect(board[0]).toHaveLength(3);
    expect(board.every(row => row.every(cell => cell === null))).toBe(true);
  });

  test('creates 4x4 empty board', () => {
    const board = createBoard(4);
    expect(board).toHaveLength(4);
    expect(board[0]).toHaveLength(4);
  });

  test('creates 5x5 empty board', () => {
    const board = createBoard(5);
    expect(board).toHaveLength(5);
    expect(board[0]).toHaveLength(5);
  });
});

describe('checkWinner - 3x3 board', () => {
  test('detects horizontal win on row 0', () => {
    const board = [
      ['X', 'X', 'X'],
      ['O', 'O', null],
      [null, null, null]
    ];
    const result = checkWinner(board, 3);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('X');
    expect(result.line).toEqual([[0, 0], [0, 1], [0, 2]]);
  });

  test('detects horizontal win on row 1', () => {
    const board = [
      ['X', 'O', null],
      ['O', 'O', 'O'],
      ['X', null, null]
    ];
    const result = checkWinner(board, 3);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('O');
    expect(result.line).toEqual([[1, 0], [1, 1], [1, 2]]);
  });

  test('detects vertical win on column 0', () => {
    const board = [
      ['X', 'O', null],
      ['X', 'O', null],
      ['X', null, null]
    ];
    const result = checkWinner(board, 3);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('X');
    expect(result.line).toEqual([[0, 0], [1, 0], [2, 0]]);
  });

  test('detects diagonal win (top-left to bottom-right)', () => {
    const board = [
      ['X', 'O', null],
      ['O', 'X', null],
      [null, null, 'X']
    ];
    const result = checkWinner(board, 3);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('X');
    expect(result.line).toEqual([[0, 0], [1, 1], [2, 2]]);
  });

  test('detects diagonal win (top-right to bottom-left)', () => {
    const board = [
      ['X', 'O', 'O'],
      ['X', 'O', null],
      ['O', null, 'X']
    ];
    const result = checkWinner(board, 3);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('O');
    expect(result.line).toEqual([[0, 2], [1, 1], [2, 0]]);
  });

  test('returns null when no winner', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', null]
    ];
    const result = checkWinner(board, 3);
    expect(result).toBeNull();
  });
});

describe('checkWinner - 4x4 board', () => {
  test('detects horizontal win with 4 in a row', () => {
    const board = [
      ['X', 'X', 'X', 'X'],
      ['O', 'O', 'O', null],
      [null, null, null, null],
      [null, null, null, null]
    ];
    const result = checkWinner(board, 4);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('X');
    expect(result.line).toHaveLength(4);
  });

  test('detects vertical win with 4 in a row', () => {
    const board = [
      ['O', 'X', null, null],
      ['O', 'X', null, null],
      ['O', null, null, null],
      ['O', null, null, null]
    ];
    const result = checkWinner(board, 4);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('O');
  });

  test('detects diagonal win with 4 in a row', () => {
    const board = [
      ['X', 'O', null, null],
      ['O', 'X', null, null],
      [null, null, 'X', null],
      [null, null, null, 'X']
    ];
    const result = checkWinner(board, 4);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('X');
  });
});

describe('checkWinner - 5x5 board', () => {
  test('detects horizontal win with 5 in a row', () => {
    const board = [
      ['O', 'O', 'O', 'O', 'O'],
      ['X', 'X', 'X', 'X', null],
      [null, null, null, null, null],
      [null, null, null, null, null],
      [null, null, null, null, null]
    ];
    const result = checkWinner(board, 5);
    expect(result).not.toBeNull();
    expect(result.winner).toBe('O');
    expect(result.line).toHaveLength(5);
  });
});

describe('checkDraw', () => {
  test('returns true when board is full with no winner', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', 'O']
    ];
    expect(checkDraw(board)).toBe(true);
  });

  test('returns false when board has empty cells', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', null]
    ];
    expect(checkDraw(board)).toBe(false);
  });

  test('returns false when board is empty', () => {
    const board = [
      [null, null, null],
      [null, null, null],
      [null, null, null]
    ];
    expect(checkDraw(board)).toBe(false);
  });
});

describe('isValidMove', () => {
  test('returns true for empty cell', () => {
    const board = [
      ['X', 'O', null],
      [null, null, null],
      [null, null, null]
    ];
    expect(isValidMove(board, 0, 2)).toBe(true);
    expect(isValidMove(board, 1, 1)).toBe(true);
  });

  test('returns false for occupied cell', () => {
    const board = [
      ['X', 'O', null],
      [null, null, null],
      [null, null, null]
    ];
    expect(isValidMove(board, 0, 0)).toBe(false);
    expect(isValidMove(board, 0, 1)).toBe(false);
  });

  test('returns false for out of bounds', () => {
    const board = [
      ['X', 'O', null],
      [null, null, null],
      [null, null, null]
    ];
    expect(isValidMove(board, -1, 0)).toBe(false);
    expect(isValidMove(board, 0, 3)).toBe(false);
    expect(isValidMove(board, 3, 0)).toBe(false);
  });
});

describe('getEmptyCells', () => {
  test('returns all cells for empty board', () => {
    const board = [
      [null, null, null],
      [null, null, null],
      [null, null, null]
    ];
    const emptyCells = getEmptyCells(board);
    expect(emptyCells).toHaveLength(9);
  });

  test('returns correct empty cells', () => {
    const board = [
      ['X', 'O', null],
      [null, 'X', null],
      ['O', null, null]
    ];
    const emptyCells = getEmptyCells(board);
    expect(emptyCells).toHaveLength(5);
    expect(emptyCells).toContainEqual({ row: 0, col: 2 });
    expect(emptyCells).toContainEqual({ row: 1, col: 0 });
    expect(emptyCells).toContainEqual({ row: 1, col: 2 });
  });

  test('returns empty array for full board', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', 'O']
    ];
    const emptyCells = getEmptyCells(board);
    expect(emptyCells).toHaveLength(0);
  });
});