# TicTacToe Game

A feature-rich single-player TicTacToe web application with AI opponents, built with React.

![TicTacToe Game](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎮 Features

### Core Gameplay
- **Single-player mode** with AI opponent
- **3 difficulty levels**:
  - **Easy**: Random moves
  - **Medium**: Strategic moves (win, block, center, corner)
  - **Hard**: Minimax algorithm with alpha-beta pruning (unbeatable)
- **Multiple board sizes**: 3×3, 4×4, 5×5
- **Turn timer**: 3-minute limit per turn with visual warning at 30 seconds
- **Undo functionality**: Undo your last move (removes both player and AI moves)

### Statistics & Progression
- **Persistent statistics**: Wins, losses, draws tracked in localStorage
- **Win rate calculation**: Percentage display with color-coded stats
- **Player name customization**: Set and save your display name

### UI/UX
- **Minimal design** with calm color palette
- **Victory animation**: "Victory!" message with fade effect
- **Winning line highlight**: Visual indication of winning cells
- **Sound effects**: 
  - Move sounds (player & AI)
  - Win/loss/draw sounds
  - Toggle on/off with settings
  - Fallback to Web Audio API beeps if sound files unavailable
- **Responsive controls**: Restart and forfeit options
- **Game state indicators**: Clear display of current turn and game status

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2.0
- **Styling**: Pure CSS with custom components
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Storage**: localStorage API for persistence
- **Testing**: Jest + React Testing Library
- **Build Tool**: Create React App
- **Audio**: Web Audio API + HTML5 Audio

## 📁 Project Structure

```
TicTacToe/
├── docs/
│   └── prd.md                      # Product Requirements Document
├── public/
│   ├── index.html
│   └── sounds/                     # Sound effect files (optional)
│       ├── move.mp3
│       ├── win.mp3
│       ├── loss.mp3
│       └── draw.mp3
├── src/
│   ├── components/
│   │   ├── Board.jsx               # Game board component
│   │   └── Cell.jsx                # Individual cell component
│   ├── utils/
│   │   ├── ai.js                   # AI logic (easy, medium, hard)
│   │   ├── ai.test.js              # AI unit tests
│   │   ├── gameLogic.js            # Core game logic
│   │   ├── gameLogic.test.js       # Game logic unit tests
│   │   ├── storage.js              # localStorage utilities
│   │   ├── undo.js                 # Undo functionality
│   │   ├── undo.test.js            # Undo unit tests
│   │   └── sound.js                # Sound effects manager
│   ├── styles/
│   │   ├── App.css                 # Main app styles
│   │   └── components/             # Component-specific styles
│   │       ├── Board.css
│   │       ├── Cell.css
│   │       ├── Settings.css
│   │       └── Stats.css
│   ├── App.jsx                     # Main application component
│   └── index.js                    # Entry point
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TicTacToe
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Add sound files:
   - Download sound effects from free sources like [Mixkit](https://mixkit.co/free-sound-effects/) or [Freesound](https://freesound.org/)
   - Place MP3 files in `public/sounds/`:
     - `move.mp3` - Click/tap sound
     - `win.mp3` - Victory sound
     - `loss.mp3` - Defeat sound
     - `draw.mp3` - Draw/tie sound
   - If sound files are not provided, the app will use Web Audio API beeps as fallback

### Development

Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Testing

Run all tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

### Build for Production

```bash
npm run build
```

The optimized build will be created in the `build/` folder.

## 🎯 How to Play

1. **Set your name**: Click the edit button next to "Player Name" to customize your display name
2. **Choose difficulty**: Select Easy, Medium, or Hard (can only change before starting a game)
3. **Select board size**: Choose 3×3, 4×4, or 5×5 (can only change before starting a game)
4. **Make your move**: Click any empty cell - you are X, AI is O
5. **Watch the timer**: You have 3 minutes per turn (timer turns red at 30 seconds)
6. **Use controls**:
   - **Undo**: Take back your last move (↩️ button)
   - **Restart**: Start a new game (🔄 button)
   - **Forfeit**: Give up and count as a loss (🏳️ button)
7. **Track your progress**: View your statistics including wins, losses, draws, and win rate

## 🧪 Testing Approach

This project was built using **Test-Driven Development (TDD)**:

### Tested Components

- **Game Logic** (`gameLogic.test.js`):
  - Board creation
  - Win detection (horizontal, vertical, diagonal)
  - Draw detection
  - Move validation
  - Empty cell detection

- **AI Logic** (`ai.test.js`):
  - Easy AI (random moves)
  - Medium AI (strategic moves)
  - Hard AI (minimax algorithm)
  - Edge cases and board states

- **Undo Functionality** (`undo.test.js`):
  - Undo availability checks
  - Move history management
  - Player-only undo restriction

### Test Coverage

All business logic and utility functions have comprehensive unit tests covering:
- Normal operation
- Edge cases
- Error handling
- Multiple board sizes (3×3, 4×4, 5×5)

## 🎨 Design Principles

- **Minimal UI**: Clean, uncluttered interface focusing on gameplay
- **Calm Color Palette**: Soft blues, grays, and earth tones for a relaxed experience
- **Responsive Feedback**: Hover effects, animations, and sound for satisfying interactions
- **Accessibility**: Semantic HTML, ARIA labels, and clear visual indicators
- **Performance**: Optimized AI with alpha-beta pruning for larger boards

## 🔧 Configuration

### localStorage Keys

The app uses the following localStorage keys:
- `tictactoe_player_name`: Player's display name
- `tictactoe_stats`: Game statistics (JSON)
- `tictactoe_sound`: Sound settings (boolean)

### Audio Configuration

Sound settings in `src/utils/sound.js`:
- Default volume: 50%
- Beep frequencies: 261-784 Hz
- Audio file location: `public/sounds/`

## 📊 Development Timeline

**Week 1** (Completed):
- ✅ Day 1-2: Core game implementation (board, cells, turn logic)
- ✅ Day 3-4: AI implementation with 3 difficulty levels (TDD)
- ✅ Day 5-6: Statistics, timer, undo, multiple board sizes
- ✅ Day 7: Sound effects, polish, and testing

## 🐛 Known Limitations

- Desktop-only (no mobile/tablet optimization)
- English only (no internationalization)
- Single-player only (no local multiplayer or online mode)
- Browser storage only (no cloud sync)

## 🔮 Future Enhancements

Potential features for future versions:
- Difficulty-specific statistics tracking
- Game history log and replay
- Custom board sizes (6×6, 7×7)
- Themes and skins
- Keyboard navigation
- Screen reader support
- Multiple language support
- Tournament mode

## 📝 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Acknowledgments

- AI algorithms based on classic game theory
- Sound effects from free sound libraries (if used)
- Built as a learning project demonstrating React, TDD, and game development

## 📞 Support

For issues or questions:
- Check the [PRD document](./docs/prd.md) for detailed requirements
- Review test files for usage examples
- Open an issue in the repository

---

**Made with ❤️ and React** | **Enjoy the game!** 🎮