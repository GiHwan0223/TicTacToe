/**
 * localStorage Utilities
 * 
 * Functions for:
 * - Save/load player data
 * - Save/load statistics
 * - Save/load settings
 */

const STORAGE_KEYS = {
  PLAYER: 'tictactoe_player',
  STATS: 'tictactoe_stats',
  SETTINGS: 'tictactoe_settings',
  LEADERBOARD: 'tictactoe_leaderboard'
};

export const savePlayer = (playerData) => {
  localStorage.setItem(STORAGE_KEYS.PLAYER, JSON.stringify(playerData));
};

export const loadPlayer = () => {
  const data = localStorage.getItem(STORAGE_KEYS.PLAYER);
  return data ? JSON.parse(data) : null;
};

export const saveStats = (stats) => {
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
};

export const loadStats = () => {
  const data = localStorage.getItem(STORAGE_KEYS.STATS);
  return data ? JSON.parse(data) : { wins: 0, losses: 0, draws: 0, winRate: 0 };
};

export const saveSettings = (settings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

export const loadSettings = () => {
  const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return data ? JSON.parse(data) : { soundEnabled: true };
};

export const saveLeaderboard = (leaderboard) => {
  localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(leaderboard));
};

export const loadLeaderboard = () => {
  const data = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
  return data ? JSON.parse(data) : [];
};
