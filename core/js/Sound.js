/**
 * Tiny synthesized sound effects (no audio files): ding, oops, whistle, cheer, kick.
 */
class SoundService {
  constructor() { this.ctx = null; this.enabled = true; }
  _ctx() {
    if (!this.enabled) return null;
    try {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    } catch { return null; }
  }
  _tone(freq, dur, { type = 'sine', vol = 0.15, at = 0, slide = 0 } = {}) {
    const c = this._ctx(); if (!c) return;
    const t = c.currentTime + at;
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.linearRampToValueAtTime(freq + slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  _noise(dur, { vol = 0.2, at = 0, filter = 1200 } = {}) {
    const c = this._ctx(); if (!c) return;
    const t = c.currentTime + at;
    const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = filter;
    const g = c.createGain(); g.gain.value = vol;
    s.connect(f).connect(g).connect(c.destination); s.start(t);
  }
  ding() { this._tone(880, 0.15, { type: 'triangle' }); this._tone(1320, 0.25, { type: 'triangle', at: 0.1 }); }
  oops() { this._tone(330, 0.18, { type: 'square', vol: 0.06 }); this._tone(247, 0.25, { type: 'square', vol: 0.06, at: 0.15 }); }
  whistle(long = false) {
    const d = long ? 0.9 : 0.35;
    for (let i = 0; i < 3; i++) this._tone(2600 + i * 40, d, { type: 'sine', vol: 0.05, at: 0 });
    this._tone(2650, d, { type: 'triangle', vol: 0.04, slide: 60 });
  }
  kick() { this._noise(0.12, { vol: 0.5, filter: 300 }); this._tone(120, 0.1, { type: 'sine', vol: 0.3, slide: -60 }); }
  cheer() { this._noise(1.4, { vol: 0.25, filter: 900 }); this._noise(1.2, { vol: 0.15, filter: 2000, at: 0.1 }); }
  fanfare() { [523, 659, 784, 1046].forEach((f, i) => this._tone(f, 0.3, { type: 'triangle', at: i * 0.14, vol: 0.12 })); }
  levelUp() { [392, 523, 659, 784, 1046, 1318].forEach((f, i) => this._tone(f, 0.25, { type: 'square', at: i * 0.1, vol: 0.05 })); }
}
export const Sound = new SoundService();
