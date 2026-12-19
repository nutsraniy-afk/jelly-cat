// =============================================================================
// JELLY CATS 3D (v2.0) — Procedural Cozy Audio & Lo-Fi Kalimba Engine
// =============================================================================
// Pure Web Audio API — zero external MP3/OGG files required.

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.musicGain = null;
    this.muted = false;
    this.musicEnabled = true;
    this.musicTimer = null;
    this.musicStep = 0;

    // Gentle pentatonic lo-fi marimba / kalimba progression (Fmaj9 -> Em7 -> Dm9 -> Cmaj9)
    this.chords = [
      [349.23, 440.0, 523.25, 659.25, 783.99],
      [329.63, 392.0, 493.88, 587.33, 739.99],
      [293.66, 349.23, 440.0, 523.25, 659.25],
      [261.63, 329.63, 392.0, 493.88, 587.33]
    ];
    this.melodyPattern = [0, 2, 4, 3, 1, 4, 2, 0, 3, 2, 1, 4, 0, 3, 2, 1];
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.85;
      this.masterGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.85;
      this.sfxGain.connect(this.masterGain);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? 0.22 : 0;
      this.musicGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

setMuted(m) {
  this.muted = !!m;
  if (this.masterGain && this.ctx) {
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime, 0.04);
  }
  if (this.muted) {
    this.stopMusic();
  } else if (this.musicEnabled && !this.musicTimer) {
    this.startMusic();
  }
}
    }
  }

  setMusicEnabled(on) {
    this.musicEnabled = !!on;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.musicEnabled ? 0.22 : 0, this.ctx.currentTime, 0.12);
    }
    if (this.musicEnabled && !this.muted) {
      this.startMusic();
    } else if (!this.musicEnabled) {
      this.stopMusic();
    }
  }

  startMusic() {
    if (this.musicTimer || !this.musicEnabled || this.muted) return;
    const playStep = () => {
      if (!this.musicEnabled || this.muted) return;
      const ctx = this.ctx;
      if (!ctx || ctx.state !== 'running') return;

      const t = ctx.currentTime;
      const bar = Math.floor(this.musicStep / 8) % this.chords.length;
      const chord = this.chords[bar];
      const idx = this.melodyPattern[this.musicStep % this.melodyPattern.length];
      const freq = chord[idx % chord.length];

      // Soft warm kalimba/marimba pluck
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const hGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      harm.type = 'triangle';
      harm.frequency.setValueAtTime(freq * 2, t);
      hGain.gain.setValueAtTime(0.16, t);
      hGain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, t);
      filter.frequency.exponentialRampToValueAtTime(520, t + 0.45);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.72);

      osc.connect(filter);
      harm.connect(hGain);
      hGain.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      osc.start(t);
      harm.start(t);
      osc.stop(t + 0.76);
      harm.stop(t + 0.76);

      // Warm bass root on beat 0 of each bar
      if (this.musicStep % 8 === 0) {
        const bass = ctx.createOscillator();
        const bGain = ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(chord[0] * 0.5, t);
        bGain.gain.setValueAtTime(0.0001, t);
        bGain.gain.linearRampToValueAtTime(0.20, t + 0.06);
        bGain.gain.exponentialRampToValueAtTime(0.001, t + 2.2);
        bass.connect(bGain);
        bGain.connect(this.musicGain);
        bass.start(t);
        bass.stop(t + 2.3);
      }

      // Soft cozy brush tick on off-beats
      if (this.musicStep % 4 === 2) {
        const bufferSize = Math.floor(ctx.sampleRate * 0.035);
        const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        const noise = ctx.createBufferSource();
        noise.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(2400, t);
        hp.Q.setValueAtTime(1.2, t);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.035, t);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
        noise.connect(hp);
        hp.connect(nGain);
        nGain.connect(this.musicGain);
        noise.start(t);
      }

      this.musicStep++;
    };
    this.musicTimer = setInterval(playStep, 430);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  playPickup() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(260, t);
    osc.frequency.exponentialRampToValueAtTime(560, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(480, t + 0.12);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.22, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  playRotate() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(410, t);
    osc.frequency.exponentialRampToValueAtTime(610, t + 0.055);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.09);
  }

  playDropValid() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Juicy 3D jelly plop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(125, t + 0.055);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.13);
    osc.frequency.exponentialRampToValueAtTime(295, t + 0.18);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.28, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.21);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.22);

    // Subtle sparkle chime
    const ch = ctx.createOscillator();
    const cg = ctx.createGain();
    ch.type = 'triangle';
    ch.frequency.setValueAtTime(587.33, t + 0.03);
    ch.frequency.exponentialRampToValueAtTime(880, t + 0.12);
    cg.gain.setValueAtTime(0.001, t + 0.03);
    cg.gain.linearRampToValueAtTime(0.075, t + 0.045);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    ch.connect(cg);
    cg.connect(this.sfxGain);
    ch.start(t + 0.03);
    ch.stop(t + 0.23);
  }

  playDropInvalid() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filt = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(175, t);
    osc.frequency.exponentialRampToValueAtTime(78, t + 0.14);
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(320, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.28, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

    osc.connect(filt);
    filt.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  playBoop() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Cute soft cat squeak + cozy purr harmonic
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const base = 520 + Math.random() * 140;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.38, t + 0.055);
    osc.frequency.exponentialRampToValueAtTime(base * 0.96, t + 0.14);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.17);

    this.playPurr();
  }

  playPurr() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const carrier = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const main = ctx.createGain();
    const filt = ctx.createBiquadFilter();

    carrier.type = 'triangle';
    carrier.frequency.setValueAtTime(116, t);
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(25, t);
    lfoGain.gain.setValueAtTime(0.06, t);
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(280, t);

    main.gain.setValueAtTime(0.001, t);
    main.gain.linearRampToValueAtTime(0.11, t + 0.06);
    main.gain.exponentialRampToValueAtTime(0.001, t + 0.34);

    lfo.connect(lfoGain);
    lfoGain.connect(main.gain);
    carrier.connect(filt);
    filt.connect(main);
    main.connect(this.sfxGain);

    carrier.start(t);
    lfo.start(t);
    carrier.stop(t + 0.36);
    lfo.stop(t + 0.36);
  }

  playHint() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    [659.25, 880, 1046.5].forEach((freq, i) => {
      const s = t + i * 0.065;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, s);
      g.gain.setValueAtTime(0.001, s);
      g.gain.linearRampToValueAtTime(0.12, s + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.34);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(s);
      osc.stop(s + 0.36);
    });
  }

  playUnlock() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    [523.25, 783.99, 1046.5].forEach((f, i) => {
      const s = t + i * 0.055;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, s);
      g.gain.setValueAtTime(0.001, s);
      g.gain.linearRampToValueAtTime(0.10, s + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.25);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(s);
      osc.stop(s + 0.28);
    });
  }

  playWin() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const arp = [523.25, 659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98];
    arp.forEach((freq, i) => {
      const s = t + i * 0.08;
      const osc = ctx.createOscillator();
      const ov = ctx.createOscillator();
      const g = ctx.createGain();
      const ovg = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, s);
      ov.type = 'triangle';
      ov.frequency.setValueAtTime(freq * 2, s);
      ovg.gain.setValueAtTime(0.16, s);
      g.gain.setValueAtTime(0.001, s);
      g.gain.linearRampToValueAtTime(0.16, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.85);
      osc.connect(g);
      ov.connect(ovg);
      ovg.connect(g);
      g.connect(this.sfxGain);
      osc.start(s);
      ov.start(s);
      osc.stop(s + 0.88);
      ov.stop(s + 0.88);
    });

    // Warm purr chord bed
    [261.63, 329.63, 392.0, 493.88].forEach((freq) => {
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + 0.14);
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(640, t + 0.14);
      g.gain.setValueAtTime(0.001, t + 0.14);
      g.gain.linearRampToValueAtTime(0.075, t + 0.4);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
      osc.connect(filt);
      filt.connect(g);
      g.connect(this.sfxGain);
      osc.start(t + 0.14);
      osc.stop(t + 1.85);
    });
  }
}
