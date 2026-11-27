// Subtle, synthesized audio feedback using browser Web Audio API
// Zero external audio files required

class SoundEffects {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.1) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio playback fails gracefully if audio context is blocked
    }
  }

  // Tactile click
  click() {
    this.playTone(800, 'sine', 0.05, 0.04);
  }

  // Correct active recall answer
  correct() {
    try {
      this.init();
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        setTimeout(() => {
          this.playTone(freq, 'triangle', 0.18, 0.08);
        }, idx * 70);
      });
    } catch {
      // Fallback
    }
  }

  // Incorrect active recall answer
  incorrect() {
    try {
      this.init();
      if (!this.ctx || !this.enabled) return;
      this.playTone(280, 'sawtooth', 0.2, 0.06);
    } catch {
      // Fallback
    }
  }

  // Focus Timer complete
  timerDone() {
    try {
      this.init();
      if (!this.ctx || !this.enabled) return;
      // Linear/Vercel-style celebratory chime: D5 -> G5 -> A5 -> D6
      const notes = [587.33, 783.99, 880.0, 1174.66];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.playTone(freq, 'sine', 0.4, 0.12);
        }, i * 110);
      });
    } catch {
      // Fallback
    }
  }

  // Topic Mastered (+25%) level up sound
  levelUp() {
    try {
      this.init();
      if (!this.ctx || !this.enabled) return;
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.playTone(freq, 'triangle', 0.3, 0.1);
        }, i * 90);
      });
    } catch {
      // Fallback
    }
  }
}

export const sounds = new SoundEffects();
