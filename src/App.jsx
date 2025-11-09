import React, { useState, useEffect, useRef } from 'react';
import Board from './components/Board';
import { createBoard, checkWinner, checkDraw } from './utils/gameLogic';
import { getAIMove } from './utils/ai';
import { canUndo, performUndo } from './utils/undo';
import { playSound } from './utils/sound';
import * as SoundModule from './utils/sound';
import './styles/App.css';

// Inline Settings Component
const Settings = ({ 
  playerName, 
  onPlayerNameChange, 
  boardSize, 
  onBoardSizeChange, 
  difficulty, 
  onDifficultyChange,
  soundEnabled,
  onSoundToggle,
  disabled
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(playerName);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (tempName.trim()) {
      onPlayerNameChange(tempName.trim());
      setIsEditingName(false);
    }
  };

  return (
    <div className="settings">
      <div className="settings-section">
        <label>Player Name:</label>
        {isEditingName ? (
          <form onSubmit={handleNameSubmit} className="name-form">
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              maxLength={20}
              autoFocus
            />
            <button type="submit">✓</button>
            <button type="button" onClick={() => setIsEditingName(false)}>✗</button>
          </form>
        ) : (
          <div className="name-display">
            <span>{playerName}</span>
            <button onClick={() => setIsEditingName(true)}>✏️</button>
          </div>
        )}
      </div>

      <div className="settings-section">
        <label>Board Size:</label>
        <div className="button-group">
          <button 
            className={boardSize === 3 ? 'active' : ''}
            onClick={() => onBoardSizeChange(3)}
            disabled={disabled}
          >
            3×3
          </button>
          <button 
            className={boardSize === 4 ? 'active' : ''}
            onClick={() => onBoardSizeChange(4)}
            disabled={disabled}
          >
            4×4
          </button>
          <button 
            className={boardSize === 5 ? 'active' : ''}
            onClick={() => onBoardSizeChange(5)}
            disabled={disabled}
          >
            5×5
          </button>
        </div>
      </div>

      <div className="settings-section">
        <label>Difficulty:</label>
        <div className="button-group">
          <button 
            className={difficulty === 'easy' ? 'active' : ''}
            onClick={() => onDifficultyChange('easy')}
            disabled={disabled}
          >
            Easy
          </button>
          <button 
            className={difficulty === 'medium' ? 'active' : ''}
            onClick={() => onDifficultyChange('medium')}
            disabled={disabled}
          >
            Medium
          </button>
          <button 
            className={difficulty === 'hard' ? 'active' : ''}
            onClick={() => onDifficultyChange('hard')}
            disabled={disabled}
          >
            Hard
          </button>
        </div>
      </div>

      <div className="settings-section">
        <label>Sound:</label>
        <button 
          className={`toggle-button ${soundEnabled ? 'active' : ''}`}
          onClick={onSoundToggle}
        >
          {soundEnabled ? '🔊 On' : '🔇 Off'}
        </button>
      </div>
    </div>
  );
};

// Inline Stats Component
const Stats = ({ stats, playerName }) => {
  const totalGames = stats.wins + stats.losses + stats.draws;

  return (
    <div className="stats">
      <h3>📊 {playerName}'s Statistics</h3>
      <div className="stats-grid">
        <div className="stat-item stat-wins">
          <div className="stat-label">Wins</div>
          <div className="stat-value">{stats.wins}</div>
        </div>
        <div className="stat-item stat-losses">
          <div className="stat-label">Losses</div>
          <div className="stat-value">{stats.losses}</div>
        </div>
        <div className="stat-item stat-draws">
          <div className="stat-label">Draws</div>
          <div className="stat-value">{stats.draws}</div>
        </div>
        <div className="stat-item stat-total">
          <div className="stat-label">Total Games</div>
          <div className="stat-value">{totalGames}</div>
        </div>
      </div>
      <div className="win-rate">
        <span className="win-rate-label">Win Rate:</span>
        <span className="win-rate-value">{stats.winRate}%</span>
      </div>
    </div>
  );
};

function App() {
  // Game settings
  const [boardSize, setBoardSize] = useState(3);
  const [difficulty, setDifficulty] = useState('medium');
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Game state
  const [board, setBoard] = useState(createBoard(3));
  const [currentPlayer, setCurrentPlayer] = useState('X'); // X = Player, O = AI
  const [winningLine, setWinningLine] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameResult, setGameResult] = useState(null); // 'win', 'loss', 'draw'
  const [showVictory, setShowVictory] = useState(false);
  
  // Timer state
  const [timeRemaining, setTimeRemaining] = useState(180); // 3 minutes = 180 seconds
  const [timerActive, setTimerActive] = useState(true);
  
  // Move history for undo
  const [moveHistory, setMoveHistory] = useState([]);
  
  // Stats
  const [stats, setStats] = useState({
    wins: 0,
    losses: 0,
    draws: 0,
    winRate: 0
  });
  
  // Player info
  const [playerName, setPlayerName] = useState('Player');
  
  // Ref to prevent AI from making moves during processing
  const isProcessing = useRef(false);

  // Load stats from localStorage on mount
  useEffect(() => {
    const savedStats = localStorage.getItem('tictactoe_stats');
    const savedName = localStorage.getItem('tictactoe_player_name');
    const savedSound = localStorage.getItem('tictactoe_sound');
    
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
    if (savedName) {
      setPlayerName(savedName);
    }
    if (savedSound !== null) {
      setSoundEnabled(JSON.parse(savedSound));
    }
  }, []);

  // Timer effect
  useEffect(() => {
    if (!timerActive || gameOver) return;
    
    if (timeRemaining <= 0) {
      handleTimeout();
      return;
    }
    
    const timer = setInterval(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timerActive, timeRemaining, gameOver]);

  // AI move effect - FIXED
  useEffect(() => {
    if (currentPlayer === 'O' && !gameOver && !isProcessing.current) {
      isProcessing.current = true;
      setTimerActive(false);
      
      const aiMoveTimeout = setTimeout(() => {
        makeAIMove();
        isProcessing.current = false;
      }, 500);
      
      return () => {
        clearTimeout(aiMoveTimeout);
        isProcessing.current = false;
      };
    }
  }, [currentPlayer, gameOver]);

  const handleCellClick = (row, col) => {

    console.log('Cell clicked!');
    console.log('soundEnabled:', soundEnabled);
    console.log('SoundModule:', SoundModule); // check module
    console.log('playSound function:', playSound); // check function
    console.log('typeof playSound:', typeof playSound); // check type

    if (gameOver || board[row][col] !== null || currentPlayer !== 'X' || isProcessing.current) return;

    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = 'X';
    setBoard(newBoard);
    
    // Add to move history
    setMoveHistory(prev => [...prev, { player: 'X', row, col }]);

    console.log('About to play sound');
    if (soundEnabled) {
      console.log('Calling playSound directly');
      try {
        playSound('move');
      } catch (e) {
        console.error('Error calling playSound:', e);
      }
    }

    checkGameEnd(newBoard, 'X');
  };

  const makeAIMove = () => {
    const aiMove = getAIMove(board, difficulty, boardSize, 'O');
    if (!aiMove) {
      isProcessing.current = false;
      return;
    }

    const newBoard = board.map(r => [...r]);
    newBoard[aiMove.row][aiMove.col] = 'O';
    setBoard(newBoard);
    
    // Add to move history
    setMoveHistory(prev => [...prev, { player: 'O', row: aiMove.row, col: aiMove.col }]);
    
    if (soundEnabled) playSound('move');

    checkGameEnd(newBoard, 'O');
  };

  const checkGameEnd = (currentBoard, player) => {
    // Check for winner
    const winner = checkWinner(currentBoard, boardSize);
    if (winner) {
      setWinningLine(winner.line);
      setGameOver(true);
      setTimerActive(false);
      
      if (winner.winner === 'X') {
        setGameResult('win');
        setShowVictory(true);
        updateStats('win');
        if (soundEnabled) playSound('win');
        
        // Hide victory message after 3 seconds
        setTimeout(() => setShowVictory(false), 3000);
      } else {
        setGameResult('loss');
        updateStats('loss');
        if (soundEnabled) playSound('loss');
      }
      return;
    }

    // Check for draw
    if (checkDraw(currentBoard)) {
      setGameOver(true);
      setTimerActive(false);
      setGameResult('draw');
      updateStats('draw');
      if (soundEnabled) playSound('draw');
      return;
    }

    // Continue game
    setCurrentPlayer(player === 'X' ? 'O' : 'X');
    
    // Reset timer for player's turn
    if (player === 'O') {
      setTimeRemaining(180);
      setTimerActive(true);
    }
  };

  const handleTimeout = () => {
    setGameOver(true);
    setTimerActive(false);
    setGameResult('loss');
    updateStats('loss');
    if (soundEnabled) playSound('loss');
  };

  const updateStats = (result) => {
    const newStats = { ...stats };
    
    if (result === 'win') newStats.wins++;
    else if (result === 'loss') newStats.losses++;
    else if (result === 'draw') newStats.draws++;
    
    const totalGames = newStats.wins + newStats.losses + newStats.draws;
    newStats.winRate = totalGames > 0 ? ((newStats.wins / totalGames) * 100).toFixed(1) : 0;
    
    setStats(newStats);
    localStorage.setItem('tictactoe_stats', JSON.stringify(newStats));
  };

  const handleRestart = () => {
    isProcessing.current = false;
    setBoard(createBoard(boardSize));
    setCurrentPlayer('X');
    setWinningLine(null);
    setGameOver(false);
    setGameResult(null);
    setShowVictory(false);
    setTimeRemaining(180);
    setTimerActive(true);
    setMoveHistory([]);
  };

  const handleForfeit = () => {
    if (gameOver) return;
    setGameOver(true);
    setTimerActive(false);
    setGameResult('loss');
    updateStats('loss');
    if (soundEnabled) playSound('loss');
  };

  const handleBoardSizeChange = (size) => {
    isProcessing.current = false;
    setBoardSize(size);
    setBoard(createBoard(size));
    setCurrentPlayer('X');
    setWinningLine(null);
    setGameOver(false);
    setGameResult(null);
    setShowVictory(false);
    setTimeRemaining(180);
    setTimerActive(true);
    setMoveHistory([]);
  };

  const handleUndo = () => {
    if (!canUndo(moveHistory, gameOver) || isProcessing.current) return;
    
    const { newHistory, removedMoves } = performUndo(moveHistory);
    
    // Recreate board from remaining history
    const newBoard = createBoard(boardSize);
    newHistory.forEach(move => {
      newBoard[move.row][move.col] = move.player;
    });
    
    setBoard(newBoard);
    setMoveHistory(newHistory);
    setCurrentPlayer('X');
    setWinningLine(null);
    
    // Reset timer
    setTimeRemaining(180);
    setTimerActive(true);
    
    if (soundEnabled) playSound('move');
  };

  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
  };

  const handlePlayerNameChange = (name) => {
    setPlayerName(name);
    localStorage.setItem('tictactoe_player_name', name);
  };

  const handleSoundToggle = () => {
    const newSoundEnabled = !soundEnabled;
    setSoundEnabled(newSoundEnabled);
    localStorage.setItem('tictactoe_sound', JSON.stringify(newSoundEnabled));
    
    // Play a test sound when enabling
    if (newSoundEnabled) {
      playSound('move');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusMessage = () => {
    if (gameOver) {
      if (gameResult === 'win') return '🎉 You Win!';
      if (gameResult === 'loss') return '😔 You Lose';
      if (gameResult === 'draw') return '🤝 Draw';
    }
    return currentPlayer === 'X' ? '🎮 Your Turn' : '🤖 AI Thinking...';
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>TicTacToe Game</h1>
      </header>

      <main className="app-main">
        {/* Settings */}
        <Settings
          playerName={playerName}
          onPlayerNameChange={handlePlayerNameChange}
          boardSize={boardSize}
          onBoardSizeChange={handleBoardSizeChange}
          difficulty={difficulty}
          onDifficultyChange={handleDifficultyChange}
          soundEnabled={soundEnabled}
          onSoundToggle={handleSoundToggle}
          disabled={!gameOver && (board.some(row => row.some(cell => cell !== null)))}
        />

        {/* Stats */}
        <Stats stats={stats} playerName={playerName} />

        {/* Game Status */}
        <div className="game-status">
          <h2>{getStatusMessage()}</h2>
          {currentPlayer === 'X' && !gameOver && (
            <div className="timer">
              <span className={timeRemaining < 30 ? 'timer-warning' : ''}>
                ⏱️ {formatTime(timeRemaining)}
              </span>
            </div>
          )}
        </div>

        {/* Victory Message */}
        {showVictory && (
          <div className="victory-message">
            <h1>Victory!</h1>
          </div>
        )}

        {/* Board */}
        <Board
          board={board}
          onCellClick={handleCellClick}
          winningLine={winningLine}
          disabled={gameOver || currentPlayer !== 'X'}
          boardSize={boardSize}
        />

        {/* Controls */}
        <div className="game-controls">
          <button onClick={handleRestart} className="btn-restart">
            🔄 Restart Game
          </button>
          <button 
            onClick={handleUndo} 
            className="btn-undo"
            disabled={!canUndo(moveHistory, gameOver)}
          >
            ↩️ Undo
          </button>
          <button 
            onClick={handleForfeit} 
            className="btn-forfeit"
            disabled={gameOver}
          >
            🏳️ Forfeit
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;