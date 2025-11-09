/**
 * undo.test.js
 * TDD approach for Undo functionality
 */

import { canUndo, performUndo } from './undo';

describe('canUndo', () => {
  test('returns false when move history is empty', () => {
    const moveHistory = [];
    expect(canUndo(moveHistory)).toBe(false);
  });

  test('returns false when only AI move exists', () => {
    const moveHistory = [
      { player: 'O', row: 1, col: 1 }
    ];
    expect(canUndo(moveHistory)).toBe(false);
  });

  test('returns true when player move exists', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 }
    ];
    expect(canUndo(moveHistory)).toBe(true);
  });

  test('returns true when both player and AI moves exist', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 },
      { player: 'O', row: 1, col: 1 }
    ];
    expect(canUndo(moveHistory)).toBe(true);
  });

  test('returns false after game is over', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 },
      { player: 'O', row: 1, col: 1 }
    ];
    const gameOver = true;
    expect(canUndo(moveHistory, gameOver)).toBe(false);
  });
});

describe('performUndo', () => {
  test('removes last player move from history', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 }
    ];
    const result = performUndo(moveHistory);
    expect(result.newHistory).toHaveLength(0);
    expect(result.removedMoves).toHaveLength(1);
    expect(result.removedMoves[0]).toEqual({ player: 'X', row: 0, col: 0 });
  });

  test('removes both player and AI moves', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 },
      { player: 'O', row: 1, col: 1 }
    ];
    const result = performUndo(moveHistory);
    expect(result.newHistory).toHaveLength(0);
    expect(result.removedMoves).toHaveLength(2);
  });

  test('keeps other moves when undoing', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 },
      { player: 'O', row: 1, col: 1 },
      { player: 'X', row: 2, col: 2 },
      { player: 'O', row: 0, col: 1 }
    ];
    const result = performUndo(moveHistory);
    expect(result.newHistory).toHaveLength(2);
    expect(result.newHistory[0]).toEqual({ player: 'X', row: 0, col: 0 });
    expect(result.newHistory[1]).toEqual({ player: 'O', row: 1, col: 1 });
  });

  test('returns empty arrays when history is empty', () => {
    const moveHistory = [];
    const result = performUndo(moveHistory);
    expect(result.newHistory).toHaveLength(0);
    expect(result.removedMoves).toHaveLength(0);
  });

  test('only removes player move when no AI move follows', () => {
    const moveHistory = [
      { player: 'X', row: 0, col: 0 },
      { player: 'O', row: 1, col: 1 },
      { player: 'X', row: 2, col: 2 }
    ];
    const result = performUndo(moveHistory);
    expect(result.newHistory).toHaveLength(2);
    expect(result.removedMoves).toHaveLength(1);
    expect(result.removedMoves[0]).toEqual({ player: 'X', row: 2, col: 2 });
  });
});