/**
 * Traditional Bengali Wedding Audio Engine
 * ----------------------------------------
 * 1. If WEDDING_CONFIG.music.mp3Url is set, plays that MP3 seamlessly on loop.
 * 2. Otherwise, synthesizes a warm, expressive Raag Yaman / Bibaho Shehnai melody
 *    over a soft Tanpura drone and delicate temple bells using Web Audio API.
 * 3. Also provides soft interactive chimes for curtain opening, Shubhodrishti tap,
 *    and scroll unrolling.
 */

class WeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.htmlAudio = null;
    this.loopTimer = null;
    this.droneNodes = [];
    this.stepIndex = 0;

    // Raag Yaman inspired festive Bengali wedding Shehnai phrase (Hz)
    // Scale (C# / D# / F / G / G# / A# / C / C#)
    this.melody = [
      { f: 440.0, d: 0.7 },   // A4 (Pa)
      { f: 493.88, d: 0.45 }, // B4 (Dha)
      { f: 554.37, d: 0.9 },  // C#5 (Ni)
      { f: 587.33, d: 1.1 },  // D5 (Sa')
      { f: 554.37, d: 0.5 },  // C#5
      { f: 493.88, d: 0.5 },  // B4
      { f: 440.0, d: 0.95 },  // A4
      { f: 0, d: 0.25 },
      { f: 392.0, d: 0.45 },  // G4 (Ma tivra-like grace)
      { f: 440.0, d: 0.6 },   // A4
      { f: 493.88, d: 0.85 }, // B4
      { f: 440.0, d: 0.5 },   // A4
      { f: 369.99, d: 0.75 }, // F#4 (Ga)
      { f: 329.63, d: 0.65 }, // E4 (Re)
      { f: 293.66, d: 1.2 },  // D4 (Sa)
      { f: 0, d: 0.45 },
      { f: 329.63, d: 0.45 }, // E4
      { f: 369.99, d: 0.55 }, // F#4
      { f: 440.0, d: 0.9 },   // A4
      { f: 554.37, d: 0.6 },  // C#5
      { f: 587.33, d: 0.8 },  // D5
      { f: 659.25, d: 1.15 }, // E5
      { f: 587.33, d: 0.65 }, // D5
      { f: 554.37, d: 0.55 }, // C#5
      { f: 493.88, d: 0.75 }, // B4
      { f: 440.0, d: 1.25 },  // A4
      { f: 0, d: 0.6 }
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  start() {
    if (this.isPlaying) return true;
    const mp3Url = window.WEDDING_CONFIG?.music?.mp3Url?.trim();

    if (mp3Url) {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(mp3Url);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = 0.55;
      }
      this.htmlAudio.play().catch(() => {});
      this.isPlaying = true;
      return true;
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.isPlaying = true;
    this.startTanpuraDrone();
    this.scheduleNextNote();
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.stopTanpuraDrone();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  startTanpuraDrone() {
    this.stopTanpuraDrone();
    const ctx = this.ctx;
    if (!ctx) return;

    // Soft D3 + A3 tanpura fifth drone
    const freqs = [146.83, 220.0, 293.66];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.value = freq;

      filter.type = "lowpass";
      filter.frequency.value = 480;

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(idx === 2 ? 0.045 : 0.06, ctx.currentTime + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();

      this.droneNodes.push({ osc, gain });
    });
  }

  stopTanpuraDrone() {
    const ctx = this.ctx;
    this.droneNodes.forEach(({ osc, gain }) => {
      try {
        if (ctx) {
          gain.gain.cancelScheduledValues(ctx.currentTime);
          gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
          osc.stop(ctx.currentTime + 0.35);
        } else {
          osc.stop();
        }
      } catch (_) {}
    });
    this.droneNodes = [];
  }

  playShehnaiNote(freq, duration) {
    const ctx = this.ctx;
    if (!ctx || !freq) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const bandpass = ctx.createBiquadFilter();
    const lowpass = ctx.createBiquadFilter();
    const env = ctx.createGain();

    // Warm double-reed timbre using blended sawtooth + triangle with gentle vibrato
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq * 0.985, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.08); // Subtle meend glide
    osc2.frequency.setValueAtTime(freq, now);

    // Expressive vibrato
    lfo.frequency.value = 5.4;
    lfoGain.gain.value = 3.2;
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);

    // Nasal warm Shehnai formant filter
    bandpass.type = "peaking";
    bandpass.frequency.value = 1250;
    bandpass.Q.value = 2.6;
    bandpass.gain.value = 6;

    lowpass.type = "lowpass";
    lowpass.frequency.value = 2100;

    // Gentle swell envelope
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.16, now + 0.11);
    env.gain.setValueAtTime(0.135, now + Math.max(0.14, duration - 0.14));
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.06);

    osc1.connect(bandpass);
    osc2.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);

    const stopAt = now + duration + 0.1;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    lfo.stop(stopAt);
  }

  scheduleNextNote() {
    if (!this.isPlaying) return;
    const note = this.melody[this.stepIndex % this.melody.length];
    this.stepIndex += 1;

    if (note.f > 0) {
      this.playShehnaiNote(note.f, note.d * 0.94);
    }

    // Soft rhythmic ghungroo / manjira sparkle every 4th beat
    if (this.stepIndex % 4 === 1) {
      this.playSoftBell(1760, 0.025, 0.25);
    }

    this.loopTimer = setTimeout(() => this.scheduleNextNote(), note.d * 1000);
  }

  playSoftBell(freq = 1174.66, volume = 0.08, decay = 0.7) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2.0, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + decay + 0.05);
    osc2.stop(now + decay + 0.05);
  }

  playSparkleChime() {
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, i) => {
      setTimeout(() => this.playSoftBell(n, 0.065, 0.55), i * 65);
    });
  }
}

window.WeddingAudio = new WeddingAudioEngine();
