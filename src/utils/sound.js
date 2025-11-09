console.log('sound.js module loaded');

/**
 * Sound Utilities
 * 
 * Provides sound effects using Web Audio API and HTML5 Audio
 */

// Audio context for Web Audio API
let audioContext = null;

/**
 * Initialize audio context (call on user interaction)
 */
const initAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

/**
 * Play a beep sound with given frequency
 * @param {number} frequency - Frequency in Hz
 * @param {number} duration - Duration in milliseconds
 * @param {number} volume - Volume (0-1)
 */
const playBeep = (frequency, duration, volume = 0.3) => {
  try {
    const ctx = initAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration / 1000);
  } catch (error) {
    console.warn('Audio playback failed:', error);
  }
};

/**
 * Play move sound (short click)
 */
export const playMoveSound = () => {
  console.log('playMoveSound called');
  playBeep(800, 50, 0.2);
};

/**
 * Play win sound (ascending melody)
 */
export const playWinSound = () => {
  console.log('playWinSound called');
  playBeep(523, 150, 0.3); // C5
  setTimeout(() => playBeep(659, 150, 0.3), 150); // E5
  setTimeout(() => playBeep(784, 300, 0.3), 300); // G5
};

/**
 * Play loss sound (descending tones)
 */
export const playLossSound = () => {
  console.log('playLossSound called');
  playBeep(440, 200, 0.3); // A4
  setTimeout(() => playBeep(349, 200, 0.3), 200); // F4
  setTimeout(() => playBeep(261, 300, 0.3), 400); // C4
};

/**
 * Play draw sound (neutral tone)
 */
export const playDrawSound = () => {
  console.log('playDrawSound called');
  playBeep(523, 150, 0.2); // C5
  setTimeout(() => playBeep(523, 150, 0.2), 200); // C5
};

/**
 * Audio file player (if you have audio files)
 */
class AudioPlayer {
  constructor() {
    console.log('AudioPlayer constructor called');
    this.sounds = {};
    this.loadSounds();
  }

  loadSounds() {
    console.log('Loading sounds...');
    const soundFiles = {
      move: '/sounds/move.mp3',
      win: '/sounds/win.mp3',
      loss: '/sounds/loss.mp3',
      draw: '/sounds/draw.mp3'
    };

    Object.keys(soundFiles).forEach(key => {
      const audio = new Audio();
      audio.src = soundFiles[key];
      audio.preload = 'auto';
      audio.volume = 0.5;
      
      audio.addEventListener('canplaythrough', () => {
        console.log(`Sound loaded: ${key}`);
      });
      
      audio.addEventListener('error', (e) => {
        console.warn(`Failed to load sound: ${key}`, e);
      });
      
      this.sounds[key] = audio;
    });
  }

  play(soundName) {
    const sound = this.sounds[soundName];
    console.log(`AudioPlayer.play called with: ${soundName}`);
    
    if (sound) {
      console.log(`Found sound, readyState: ${sound.readyState}`);
      sound.currentTime = 0;
      
      const playPromise = sound.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log(`Successfully playing: ${soundName}`);
          })
          .catch(err => {
            console.warn(`Failed to play sound: ${soundName}`, err);
          });
      }
    } else {
      console.warn(`Sound not found: ${soundName}`);
    }
  }
}

// Create singleton instance
let audioPlayer = null;

/**
 * Get audio player instance
 */
const getAudioPlayer = () => {
  if (!audioPlayer) {
    console.log('Creating new AudioPlayer instance');
    audioPlayer = new AudioPlayer();
  }
  return audioPlayer;
};

/**
 * Main sound player
 */
export const playSound = (type) => {
  console.log(`=== playSound called with type: ${type} ===`);
  
  try {
    const player = getAudioPlayer();
    const sound = player.sounds[type];
    
    if (sound) {
      console.log(`Found audio file for ${type}, attempting to play...`);
      player.play(type);
    } else {
      console.log(`No audio file for ${type}, using beep fallback`);
      switch (type) {
        case 'move':
          playMoveSound();
          break;
        case 'win':
          playWinSound();
          break;
        case 'loss':
          playLossSound();
          break;
        case 'draw':
          playDrawSound();
          break;
        default:
          console.warn(`Unknown sound type: ${type}`);
      }
    }
  } catch (error) {
    console.error('Sound playback error:', error);
  }
};