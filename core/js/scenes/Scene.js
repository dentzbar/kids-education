import { Sound } from '../Sound.js';
import { esc } from '../Text.js';

export const SVGNS = 'http://www.w3.org/2000/svg';

/** Create an SVG element: svgEl('circle', {r: 3, fill: 'red'}, parent) */
export function svgEl(tag, attrs = {}, parent) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) el.setAttribute(k, v);
  parent?.append(el);
  return el;
}

/** Text in the current language: accepts a Text, a {he,en} object or a string. */
export function tx(t, lang) {
  if (t == null) return '';
  if (typeof t === 'string') return t;
  return lang === 'en' ? t.en : t.he;
}

/**
 * Base class for every animated scene.
 *
 * Subclasses implement `build(svg, lang)` and call `this.track(el, keyframes)`
 * and `this.at(time, fn)` to describe the animation. Times are in seconds.
 *
 * keyframes: [[t, {x, y, s, r, o}], ...]  (x/y translate, s scale, r rotate deg, o opacity)
 * Missing props carry over from the previous keyframe. Elements should be drawn
 * centered on (0,0) so rotate/scale happen around their middle.
 */
export class Scene {
  /** @param {object} opts  scene options; `loop` (default true), `viewBox`, `bg` */
  constructor(opts = {}) {
    this.opts = { loop: true, ...opts };
    this.tracks = [];
    this.events = [];
    this.timers = [];
    this.anims = [];
    this.minDuration = 0;
  }

  /** Subclasses override. */
  build(_svg, _lang) {}

  /** The default viewBox for this scene type. */
  get viewBox() { return this.opts.viewBox || '0 0 160 100'; }

  mount(container, lang = 'he') {
    this.unmount();
    this.lang = lang;
    this.tracks = []; this.events = [];
    this.container = container;
    const svg = svgEl('svg', { viewBox: this.viewBox, preserveAspectRatio: this.opts.fit || 'xMidYMid meet', role: 'img' });
    if (this.opts.alt) svg.setAttribute('aria-label', tx(this.opts.alt, lang));
    container.append(svg);
    this.svg = svg;
    this.build(svg, lang);
    // Put every tracked element at its first keyframe so the still frame is right.
    for (const tr of this.tracks) Object.assign(tr.el.style, this._css(tr.frames[0]));
    return this;
  }

  unmount() { this.stop(); this.svg?.remove(); this.svg = null; }

  track(el, frames) {
    // normalise: carry values forward
    const norm = [];
    let prev = { x: 0, y: 0, s: 1, r: 0, o: 1 };
    for (const [t, p] of [...frames].sort((a, b) => a[0] - b[0])) {
      prev = { ...prev, ...p, t };
      norm.push(prev);
    }
    this.tracks.push({ el, frames: norm });
    return el;
  }

  /** Show an element only between t0 and t1 (fades). */
  window(el, t0, t1 = Infinity, base = {}) {
    const f = 0.25;
    const frames = [[0, { ...base, o: t0 <= 0 ? 1 : 0 }]];
    if (t0 > 0) { frames.push([Math.max(0, t0 - f), { o: 0 }]); frames.push([t0, { o: 1 }]); }
    if (Number.isFinite(t1)) { frames.push([t1, { o: 1 }]); frames.push([t1 + f, { o: 0 }]); }
    return this.track(el, frames);
  }

  /** Run fn at time t (seconds). Sound helpers: this.at(1, 'whistle'). */
  at(t, fn) { this.events.push({ t, fn }); }

  get duration() {
    let d = this.minDuration;
    for (const tr of this.tracks) for (const f of tr.frames) if (Number.isFinite(f.t)) d = Math.max(d, f.t);
    for (const e of this.events) d = Math.max(d, e.t);
    return d + (this.opts.hold ?? 1.2);
  }

  _css(f) {
    return {
      transform: `translate(${f.x}px, ${f.y}px) rotate(${f.r}deg) scale(${f.s})`,
      opacity: String(f.o),
    };
  }

  play({ silent = false } = {}) {
    this.stop();
    if (!this.svg) return;
    const D = this.duration;
    const ms = D * 1000;
    for (const tr of this.tracks) {
      const kf = tr.frames.map((f) => ({ ...this._css(f), offset: Math.min(1, f.t / D) }));
      if (kf[0].offset > 0) kf.unshift({ ...this._css(tr.frames[0]), offset: 0 });
      if (kf[kf.length - 1].offset < 1) kf.push({ ...this._css(tr.frames[tr.frames.length - 1]), offset: 1 });
      try {
        this.anims.push(tr.el.animate(kf, { duration: ms, fill: 'both', easing: 'linear' }));
      } catch { /* old browser: stays at the still frame */ }
    }
    for (const e of this.events) {
      this.timers.push(setTimeout(() => {
        if (typeof e.fn === 'string') { if (!silent) Sound[e.fn]?.(); } else e.fn({ silent });
      }, e.t * 1000));
    }
    if (this.opts.loop) this.timers.push(setTimeout(() => this.play({ silent: true }), ms + 1500));
  }

  stop() {
    this.timers.forEach(clearTimeout); this.timers = [];
    this.anims.forEach((a) => { try { a.cancel(); } catch { /* */ } }); this.anims = [];
  }

  // ---------- small drawing helpers shared by subclasses ----------
  text(parent, str, attrs = {}) {
    const el = svgEl('text', { 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-family': 'Rubik, sans-serif', 'font-weight': 700, fill: '#1b2a24', ...attrs }, parent);
    el.textContent = str;
    if (!attrs.direction && /[֐-׿]/.test(str)) el.setAttribute('direction', 'rtl');
    return el;
  }
  emoji(parent, e, size = 10, attrs = {}) {
    return this.text(parent, e, { 'font-size': size, 'font-weight': 400, ...attrs });
  }
  /** A rounded label bubble centered on (0,0). */
  bubble(parent, str, { size = 5, fill = '#ffffff', color = '#1b2a24', pad = 2 } = {}) {
    const g = svgEl('g', {}, parent);
    const w = Math.max(str.length * size * 0.58 + pad * 2, size * 2);
    svgEl('rect', { x: -w / 2, y: -size * 0.85, width: w, height: size * 1.7, rx: size * 0.6, fill, stroke: 'rgba(0,0,0,.15)', 'stroke-width': size * 0.06 }, g);
    this.text(g, str, { 'font-size': size, fill: color });
    return g;
  }
}

export { esc };
