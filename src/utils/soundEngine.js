/**
 * Sound Engine with Web Audio API Synthesis + Custom File Support
 * --------------------------------------------------------------
 * Plays custom audio files if provided in birthdayConfig.js,
 * and gracefully synthesizes delicate music-box chimes & melodies
 * when no external MP3 files are present—preventing missing-media errors.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.musicAudio = null;
    this.musicInterval = null;
    this.isMusicPlaying = false;
    this.isMusicMuted = false;
    this.isSfxMuted = false;
    this.melodyStep = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.35, type = 'sine', volume = 0.08, delay = 0) {
    if (this.isSfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  playMusicNote(freq, duration = 0.55, volume = 0.045) {
    if (this.isMusicMuted || !this.isMusicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(volume * 0.2, now);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.6);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  playSfx(kind, customPath = '') {
    if (this.isSfxMuted) return;

    if (customPath) {
      try {
        const audio = new Audio(customPath);
        audio.volume = 0.45;
        audio.play().catch(() => this.playSynthSfx(kind));
        return;
      } catch {
        // fallback to synthesized SFX
      }
    }
    this.playSynthSfx(kind);
  }

  playSynthSfx(kind) {
    switch (kind) {
      case 'envelope': {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((f, idx) => this.playTone(f, 0.45, 'sine', 0.075, idx * 0.08));
        break;
      }
      case 'chime': {
        this.playTone(880, 0.3, 'sine', 0.06, 0);
        this.playTone(1174.66, 0.4, 'sine', 0.055, 0.07);
        break;
      }
      case 'celebration': {
        const chord = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
        chord.forEach((f, idx) => this.playTone(f, 0.55, 'triangle', 0.065, idx * 0.055));
        break;
      }
      case 'blow': {
        // Gentle whoosh + chime
        const ctx = this.ensureContext();
        if (ctx) {
          const bufferSize = ctx.sampleRate * 0.35;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
          }
          const noise = ctx.createBufferSource();
          noise.buffer = buffer;

          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = 700;

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

          noise.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          noise.start();
        }
        this.playTone(783.99, 0.4, 'sine', 0.05, 0.15);
        break;
      }
      default:
        this.playTone(659.25, 0.25, 'sine', 0.05, 0);
    }
  }

  startMusic(customPath = '') {
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;

    if (customPath) {
      try {
        this.musicAudio = new Audio(customPath);
        this.musicAudio.loop = true;
        this.musicAudio.volume = this.isMusicMuted ? 0 : 0.35;
        this.musicAudio.play().catch(() => {
          this.musicAudio = null;
          this.startSynthMusicBox();
        });
        return;
      } catch {
        this.musicAudio = null;
      }
    }
    this.startSynthMusicBox();
  }

  startSynthMusicBox() {
    if (this.musicInterval) clearInterval(this.musicInterval);
    // Gentle romantic music-box arpeggio + Happy Birthday motif
    const melody = [
      392.0, 392.0, 440.0, 392.0, 523.25, 493.88, 0,
      392.0, 392.0, 440.0, 392.0, 587.33, 523.25, 0,
      392.0, 392.0, 783.99, 659.25, 523.25, 493.88, 440.0, 0,
      698.46, 698.46, 659.25, 523.25, 587.33, 523.25, 0,
    ];

    this.musicStep = 0;
    this.musicInterval = setInterval(() => {
      if (!this.isMusicPlaying || this.isMusicMuted) return;
      const freq = melody[this.musicStep % melody.length];
      if (freq > 0) {
        this.playMusicNote(freq, 0.72, 0.042);
      }
      this.musicStep += 1;
    }, 460);
  }

  pauseMusic() {
    this.isMusicPlaying = false;
    if (this.musicAudio) {
      this.musicAudio.pause();
    }
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  toggleMusic(customPath = '') {
    if (this.isMusicPlaying) {
      this.pauseMusic();
      return false;
    }
    this.startMusic(customPath);
    return true;
  }

  setMusicMuted(muted) {
    this.isMusicMuted = muted;
    if (this.musicAudio) {
      this.musicAudio.volume = muted ? 0 : 0.35;
    }
  }

  setSfxMuted(muted) {
    this.isSfxMuted = muted;
  }

  dispose() {
    this.pauseMusic();
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const soundEngine = new SoundEngine();

