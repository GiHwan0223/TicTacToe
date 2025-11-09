#!/bin/bash

# TicTacToe 프로젝트 폴더 구조 생성 스크립트
# 실행 위치: /Users/gihwan/Documents/Workspace/ClaudeCode/TicTacToe

PROJECT_ROOT="/Users/gihwan/Documents/Workspace/ClaudeCode/TicTacToe"

echo "🎮 Creating TicTacToe project structure..."

# 프로젝트 루트 디렉토리 생성
mkdir -p "$PROJECT_ROOT"
cd "$PROJECT_ROOT"

# docs 폴더 생성 (PRD는 이미 준비됨)
mkdir -p docs

# public 폴더 및 sounds 폴더 생성
mkdir -p public/sounds

# src 폴더 구조 생성
mkdir -p src/components
mkdir -p src/utils
mkdir -p src/styles/components

# 기본 파일들 생성
echo "📝 Creating base files..."

# .gitignore 생성
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Production
/build
/dist

# Misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor
.vscode/
.idea/
*.swp
*.swo
*~
EOF

# README.md 생성
cat > README.md << 'EOF'
# TicTacToe Game

A single-player TicTacToe web application with AI opponents.

## Features

- 🎮 Single-player mode with AI
- 🎯 3 difficulty levels (Easy, Medium, Hard)
- 📊 Statistics tracking and leaderboard
- ⏱️ Turn timer (3 minutes)
- 🎨 Multiple board sizes (3x3, 4x4, 5x5)
- 🔊 Sound effects with toggle
- ↩️ Undo functionality
- 🏆 Victory animations

## Tech Stack

- React
- CSS
- localStorage

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm start
```

### Build for Production

```bash
npm run build
```

## Project Structure

```
TicTacToe/
├── docs/              # Documentation
├── public/            # Static files
│   └── sounds/        # Sound effects
├── src/
│   ├── components/    # React components
│   ├── utils/         # Utility functions
│   └── styles/        # CSS files
└── README.md
```

## Development Timeline

- **Week 1**: Core game and AI implementation
- See [PRD](./docs/prd.md) for detailed requirements

## License

MIT
EOF

# package.json 생성
cat > package.json << 'EOF'
{
  "name": "tictactoe-game",
  "version": "1.0.0",
  "description": "Single-player TicTacToe game with AI",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
EOF

# public/index.html 생성
cat > public/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta
      name="description"
      content="TicTacToe game with AI opponents"
    />
    <title>TicTacToe Game</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
EOF

# src/index.js 생성
cat > src/index.js << 'EOF'
import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/App.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
EOF

# src/App.jsx 생성
cat > src/App.jsx << 'EOF'
import React from 'react';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>TicTacToe Game</h1>
      </header>
      <main className="app-main">
        <p>Game will be implemented here</p>
      </main>
    </div>
  );
}

export default App;
EOF

# Component 파일들 생성
cat > src/components/Board.jsx << 'EOF'
import React from 'react';

const Board = () => {
  return (
    <div className="board">
      {/* Board implementation */}
    </div>
  );
};

export default Board;
EOF

cat > src/components/Cell.jsx << 'EOF'
import React from 'react';

const Cell = ({ value, onClick }) => {
  return (
    <button className="cell" onClick={onClick}>
      {value}
    </button>
  );
};

export default Cell;
EOF

cat > src/components/Controls.jsx << 'EOF'
import React from 'react';

const Controls = () => {
  return (
    <div className="controls">
      {/* Control buttons */}
    </div>
  );
};

export default Controls;
EOF

cat > src/components/Stats.jsx << 'EOF'
import React from 'react';

const Stats = () => {
  return (
    <div className="stats">
      {/* Player statistics */}
    </div>
  );
};

export default Stats;
EOF

cat > src/components/Leaderboard.jsx << 'EOF'
import React from 'react';

const Leaderboard = () => {
  return (
    <div className="leaderboard">
      {/* Leaderboard display */}
    </div>
  );
};

export default Leaderboard;
EOF

cat > src/components/Settings.jsx << 'EOF'
import React from 'react';

const Settings = () => {
  return (
    <div className="settings">
      {/* Game settings */}
    </div>
  );
};

export default Settings;
EOF

# Utility 파일들 생성
cat > src/utils/ai.js << 'EOF'
/**
 * AI Logic for TicTacToe Game
 * 
 * Three difficulty levels:
 * - Easy: Random moves
 * - Medium: Basic strategy
 * - Hard: Minimax algorithm
 */

export const getAIMove = (board, difficulty, boardSize) => {
  switch (difficulty) {
    case 'easy':
      return getRandomMove(board);
    case 'medium':
      return getMediumMove(board, boardSize);
    case 'hard':
      return getHardMove(board, boardSize);
    default:
      return getRandomMove(board);
  }
};

const getRandomMove = (board) => {
  // Implementation here
  return { row: 0, col: 0 };
};

const getMediumMove = (board, boardSize) => {
  // Implementation here
  return { row: 0, col: 0 };
};

const getHardMove = (board, boardSize) => {
  // Minimax implementation here
  return { row: 0, col: 0 };
};
EOF

cat > src/utils/gameLogic.js << 'EOF'
/**
 * Game Logic Utilities
 * 
 * Functions for:
 * - Win detection
 * - Draw detection
 * - Move validation
 * - Board initialization
 */

export const createBoard = (size) => {
  return Array(size).fill(null).map(() => Array(size).fill(null));
};

export const checkWinner = (board, boardSize) => {
  // Implementation here
  return null;
};

export const checkDraw = (board) => {
  // Implementation here
  return false;
};

export const isValidMove = (board, row, col) => {
  return board[row][col] === null;
};
EOF

cat > src/utils/storage.js << 'EOF'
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
EOF

# CSS 파일들 생성
cat > src/styles/App.css << 'EOF'
/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f5f5f5;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
}

.app-header {
  margin-bottom: 2rem;
}

.app-header h1 {
  font-size: 2.5rem;
  color: #333;
  text-align: center;
}

.app-main {
  width: 100%;
  max-width: 1200px;
}

/* Component-specific styles will be added in components folder */
EOF

cat > src/styles/components/Board.css << 'EOF'
/* Board styles */
.board {
  display: grid;
  gap: 0.5rem;
  margin: 2rem auto;
  width: fit-content;
}

.board-3x3 {
  grid-template-columns: repeat(3, 100px);
  grid-template-rows: repeat(3, 100px);
}

.board-4x4 {
  grid-template-columns: repeat(4, 80px);
  grid-template-rows: repeat(4, 80px);
}

.board-5x5 {
  grid-template-columns: repeat(5, 70px);
  grid-template-rows: repeat(5, 70px);
}
EOF

cat > src/styles/components/Cell.css << 'EOF'
/* Cell styles */
.cell {
  background-color: #fff;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cell:hover:not(:disabled) {
  background-color: #f0f0f0;
  border-color: #999;
  transform: scale(1.05);
}

.cell:disabled {
  cursor: not-allowed;
}
EOF

cat > src/styles/components/Controls.css << 'EOF'
/* Controls styles */
.controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}

.controls button {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.controls button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
EOF

cat > src/styles/components/Stats.css << 'EOF'
/* Stats styles */
.stats {
  background-color: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}
EOF

cat > src/styles/components/Leaderboard.css << 'EOF'
/* Leaderboard styles */
.leaderboard {
  background-color: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.leaderboard table {
  width: 100%;
  border-collapse: collapse;
}

.leaderboard th,
.leaderboard td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}
EOF

cat > src/styles/components/Settings.css << 'EOF'
/* Settings styles */
.settings {
  background-color: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}
EOF

# Sound placeholder 파일 생성 안내
cat > public/sounds/README.md << 'EOF'
# Sound Files

Place your sound effect files here:

- `move.mp3` - Sound when a move is made
- `win.mp3` - Sound when player wins
- `loss.mp3` - Sound when player loses
- `draw.mp3` - Sound when game is a draw

You can find free sound effects at:
- https://freesound.org
- https://zapsplat.com
- https://mixkit.co/free-sound-effects/

Make sure the files are in MP3 format for best browser compatibility.
EOF

echo "✅ Project structure created successfully!"
echo ""
echo "📂 Structure:"
tree -L 3 -I 'node_modules' "$PROJECT_ROOT" 2>/dev/null || find "$PROJECT_ROOT" -maxdepth 3 -print | sed 's|[^/]*/| |g'
echo ""
echo "🚀 Next steps:"
echo "1. cd $PROJECT_ROOT"
echo "2. npm install"
echo "3. npm start"
echo ""
echo "📝 Don't forget to add sound files to public/sounds/"