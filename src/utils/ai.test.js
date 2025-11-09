/**
 * ai.test.js
 * TDD approach for AI logic
 */

import {
  getAIMove,
  getRandomMove,
  getMediumMove,
  getHardMove
} from './ai';

describe('getRandomMove - Easy AI', () => {
  test('returns a valid empty cell', () => {
    const board = [
      ['X', 'O', null],
      [null, 'X', null],
      ['O', null, null]
    ];
    const move = getRandomMove(board);
    expect(move).toHaveProperty('row');
    expect(move).toHaveProperty('col');
    expect(board[move.row][move.col]).toBeNull();
  });

  test('returns only available cell when board is almost full', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', null]
    ];
    const move = getRandomMove(board);
    expect(move).toEqual({ row: 2, col: 2 });
  });

  test('returns null when board is full', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', 'O']
    ];
    const move = getRandomMove(board);
    expect(move).toBeNull();
  });
});

describe('getMediumMove - Medium AI', () => {
  test('takes winning move when available', () => {
    const board = [
      ['O', 'O', null],
      ['X', 'X', null],
      [null, null, null]
    ];
    const move = getMediumMove(board, 3, 'O');
    expect(move).toEqual({ row: 0, col: 2 });
  });

  test('blocks opponent winning move', () => {
    const board = [
      ['X', 'X', null],
      ['O', null, null],
      [null, null, null]
    ];
    const move = getMediumMove(board, 3, 'O');
    expect(move).toEqual({ row: 0, col: 2 });
  });

  test('takes center if available and no urgent moves', () => {
    const board = [
      ['X', null, null],
      [null, null, null],
      [null, null, 'O']
    ];
    const move = getMediumMove(board, 3, 'O');
    expect(move).toEqual({ row: 1, col: 1 });
  });

  test('takes corner if center is taken', () => {
    const board = [
      [null, null, null],
      [null, 'X', null],
      [null, null, null]
    ];
    const move = getMediumMove(board, 3, 'O');
    const corners = [
      { row: 0, col: 0 },
      { row: 0, col: 2 },
      { row: 2, col: 0 },
      { row: 2, col: 2 }
    ];
    expect(corners).toContainEqual(move);
  });

  test('blocks vertical winning move', () => {
    const board = [
      ['X', 'O', null],
      ['X', null, null],
      [null, null, null]
    ];
    const move = getMediumMove(board, 3, 'O');
    expect(move).toEqual({ row: 2, col: 0 });
  });

  test('blocks diagonal winning move', () => {
    const board = [
      ['X', 'O', null],
      [null, 'X', null],
      [null, null, null]
    ];
    const move = getMediumMove(board, 3, 'O');
    expect(move).toEqual({ row: 2, col: 2 });
  });
});

describe('getHardMove - Hard AI (Minimax)', () => {
  test('takes winning move immediately', () => {
    const board = [
      ['O', 'O', null],
      ['X', 'X', null],
      [null, null, null]
    ];
    const move = getHardMove(board, 3, 'O');
    expect(move).toEqual({ row: 0, col: 2 });
  });

  test('blocks opponent winning move', () => {
    const board = [
      ['X', 'X', null],
      ['O', null, null],
      [null, null, null]
    ];
    const move = getHardMove(board, 3, 'O');
    expect(move).toEqual({ row: 0, col: 2 });
  });

  test('chooses center on empty board', () => {
    const board = [
      [null, null, null],
      [null, null, null],
      [null, null, null]
    ];
    const move = getHardMove(board, 3, 'X');
    // Optimal first move is center or corner
    const optimalMoves = [
      { row: 1, col: 1 }, // center
      { row: 0, col: 0 }, // corners
      { row: 0, col: 2 },
      { row: 2, col: 0 },
      { row: 2, col: 2 }
    ];
    expect(optimalMoves).toContainEqual(move);
  });

  test('makes optimal defensive move', () => {
    const board = [
      ['X', null, null],
      [null, 'O', null],
      [null, null, null]
    ];
    const move = getHardMove(board, 3, 'X');
    // Should make a strategic move (any corner is good)
    expect(move).toHaveProperty('row');
    expect(move).toHaveProperty('col');
    expect(board[move.row][move.col]).toBeNull();
  });

  test('returns null for full board', () => {
    const board = [
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['O', 'X', 'O']
    ];
    const move = getHardMove(board, 3, 'O');
    expect(move).toBeNull();
  });
});

describe('getAIMove - Main AI function', () => {
  const board = [
    ['X', null, null],
    [null, null, null],
    [null, null, null]
  ];

  test('calls getRandomMove for easy difficulty', () => {
    const move = getAIMove(board, 'easy', 3, 'O');
    expect(move).toHaveProperty('row');
    expect(move).toHaveProperty('col');
  });

  test('calls getMediumMove for medium difficulty', () => {
    const move = getAIMove(board, 'medium', 3, 'O');
    expect(move).toHaveProperty('row');
    expect(move).toHaveProperty('col');
  });

  test('calls getHardMove for hard difficulty', () => {
    const move = getAIMove(board, 'hard', 3, 'O');
    expect(move).toHaveProperty('row');
    expect(move).toHaveProperty('col');
  });

  test('defaults to easy for unknown difficulty', () => {
    const move = getAIMove(board, 'unknown', 3, 'O');
    expect(move).toHaveProperty('row');
    expect(move).toHaveProperty('col');
  });
});