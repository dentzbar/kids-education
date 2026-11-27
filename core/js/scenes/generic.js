import { Scene, svgEl, tx } from './Scene.js';
import { WORLD, projectWorld } from './maps/world.js';
import { ISRAEL, projectIsrael } from './maps/israel.js';

/* All generic scenes use viewBox 0 0 160 100 unless noted. */

const BGS = {
  sky: ['#bfe6ff', '#e9f7ff'],
  grass: ['#5cc26f', '#3fae5a'],
  stadium: ['#1d3557', '#2c4a74'],
  night: ['#0b1d33', '#173a5e'],
  sand: ['#fff1c7', '#ffe39a'],
  paper: ['#ffffff', '#f3f7f4'],
};

function background(scene, svg, bg = 'sky') {
  const [a, b] = BGS[bg] || [bg, bg];
  const id = `g${Math.random().toString(36).slice(2, 8)}`;
  const defs = svgEl('defs', {}, svg);
  const lg = svgEl('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  svgEl('stop', { offset: 0, 'stop-color': a }, lg);
  svgEl('stop', { offset: 1, 'stop-color': b }, lg);
  const [x, y, w, h] = scene.viewBox.split(' ').map(Number);
  svgEl('rect', { x: x - 200, y: y - 200, width: w + 400, height: h + 400, fill: `url(#${id})` }, svg);
  if (bg === 'stadium' || bg === 'night') {
    for (let i = 0; i < 4; i++) {
      const g = svgEl('g', {}, svg);
      svgEl('circle', { cx: 15 + i * 43, cy: 10, r: 3, fill: '#fff8c4' }, g);
      svgEl('path', { d: `M${15 + i * 43 - 3} 10 L${i * 43 - 10} 100 L${i * 43 + 40} 100 Z`, fill: 'rgba(255,255,220,.06)' }, g);
    }
    svgEl('rect', { x: -10, y: 78, width: 180, height: 30, fill: '#3fae5a' }, svg);
  }
  if (bg === 'grass') svgEl('rect', { x: -10, y: 70, width: 180, height: 40, fill: 'rgba(0,0,0,.06)' }, svg);
}

/** Expand actor keyframe shorthand [t, x, y, {s,r,o}] → [t, {x,y,...}] */
function kf(list) { return list.map(([t, x, y, extra]) => [t, { ...(x != null ? { x } : {}), ...(y != null ? { y } : {}), ...(extra || {}) }]); }

/**
 * General-purpose stage with emoji / text actors moving around.
 * actors: [{ e:'⚽' | text:T, at:[x,y], size, k:[[t,x,y,{s,r,o}]], show:[t0,t1], color, bubble:true }]
 * sounds: [[t, 'whistle'|'kick'|'cheer'|'ding'|'fanfare']]
 * banners: [{ t, text:T, dur, color }]
 */
export class EmojiScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'sky');
    for (const a of this.opts.actors || []) {
      const g = svgEl('g', {}, svg);
      const label = a.text ? tx(a.text, lang) : a.e;
      if (a.bubble) this.bubble(g, label, { size: a.size || 6, fill: a.fill || '#fff', color: a.color || '#1b2a24' });
      else if (a.text) this.text(g, label, { 'font-size': a.size || 7, fill: a.color || '#1b2a24' });
      else this.emoji(g, a.e, a.size || 16, a.flip ? { transform: 'scale(-1 1)' } : {});
      const [x, y] = a.at || [80, 50];
      const frames = a.k ? kf(a.k) : [[0, { x, y }]];
      if (frames[0][0] > 0 || frames[0][1].x == null) frames.unshift([0, { x, y }]);
      if (a.show) {
        const [t0, t1 = Infinity] = a.show;
        const f = 0.25;
        frames.push([0, { o: t0 <= 0 ? 1 : 0 }]);
        if (t0 > 0) { frames.push([Math.max(0, t0 - f), { o: 0 }]); frames.push([t0, { o: 1 }]); }
        if (Number.isFinite(t1)) { frames.push([t1, { o: 1 }]); frames.push([t1 + f, { o: 0 }]); }
      }
      this.track(g, mergeFrames(frames));
    }
    for (const [t, s] of this.opts.sounds || []) this.at(t, s);
    for (const b of this.opts.banners || []) banner(this, svg, tx(b.text, lang), b.t, b.dur ?? 1.6, b.color);
  }
}

/** Merge keyframes that share a time and sort them. */
function mergeFrames(frames) {
  const m = new Map();
  for (const [t, p] of frames) m.set(t, { ...(m.get(t) || {}), ...p });
  return [...m.entries()].sort((a, b) => a[0] - b[0]);
}

/** Big pop-up banner in the middle of the scene ("GOAL!") */
export function banner(scene, svg, str, t, dur = 1.6, color = '#ffb703') {
  const [vx, vy, vw, vh] = scene.viewBox.split(' ').map(Number);
  const size = vh * 0.13;
  const g = svgEl('g', {}, svg);
  const inner = svgEl('g', {}, g);
  const w = Math.max(str.length * size * 0.62 + size * 1.4, size * 3);
  svgEl('rect', { x: -w / 2, y: -size * 0.95, width: w, height: size * 1.9, rx: size * 0.5, fill: color, stroke: '#fff', 'stroke-width': size * 0.12 }, inner);
  scene.text(inner, str, { 'font-size': size, 'font-weight': 900, fill: '#1b1b1b' });
  const cx = vx + vw / 2, cy = vy + vh / 2;
  scene.track(g, [[0, { x: cx, y: cy, s: 0, o: 0 }], [t, { s: 0, o: 0 }], [t + 0.25, { s: 1.15, o: 1 }], [t + 0.4, { s: 1 }], [t + dur, { s: 1, o: 1 }], [t + dur + 0.3, { s: 0.6, o: 0 }]]);
}

/**
 * Two panels side by side: what is allowed (✓) and what is not (✗).
 * left/right: { e:'🤼', label:T, ok:true, e2:'⚽' (optional second emoji) }
 */
export class CompareScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'paper');
    const panels = [this.opts.left, this.opts.right];
    panels.forEach((p, i) => {
      const cx = 40 + i * 80;
      svgEl('rect', { x: cx - 36, y: 6, width: 72, height: 88, rx: 8, fill: p.ok ? '#e3f7ea' : '#fde7e9', stroke: p.ok ? '#2bb673' : '#e63946', 'stroke-width': 1.2 }, svg);
      const g = svgEl('g', {}, svg);
      this.emoji(g, p.e, 30);
      if (p.e2) this.emoji(g, p.e2, 14, { x: 16, y: 14 });
      this.track(g, [[0, { x: cx, y: 42, r: 0 }], [0.6 + i * 0.3, { r: -6 }], [1.2 + i * 0.3, { r: 6 }], [1.8 + i * 0.3, { r: 0 }]]);
      const lbl = svgEl('g', {}, svg);
      this.text(lbl, tx(p.label, lang), { 'font-size': p.size || 6.5, y: 0 });
      this.track(lbl, [[0, { x: cx, y: 76 }]]);
      const st = svgEl('g', {}, svg);
      svgEl('circle', { r: 9, fill: p.ok ? '#2bb673' : '#e63946' }, st);
      this.text(st, p.ok ? '✓' : '✗', { 'font-size': 12, fill: '#fff' });
      const t = 1 + i * 1.1;
      this.track(st, [[0, { x: cx + 24, y: 16, s: 0 }], [t, { s: 0 }], [t + 0.2, { s: 1.3 }], [t + 0.35, { s: 1 }]]);
      this.at(t, p.ok ? 'ding' : 'oops');
    });
  }
}

/**
 * A match clock. segments: [{ from, to, color, label:T }]  (minutes)
 * total: minutes the hand sweeps to (default last segment end).
 */
export class ClockScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'paper');
    const segs = this.opts.segments || [{ from: 0, to: 45, color: '#2f80ed' }, { from: 45, to: 90, color: '#2bb673' }];
    const total = this.opts.total || segs[segs.length - 1].to;
    const full = this.opts.full || Math.max(90, total);
    const cx = 52, cy = 50, R = 38;
    svgEl('circle', { cx, cy, r: R + 4, fill: '#fff', stroke: '#1b2a24', 'stroke-width': 2 }, svg);
    const arc = (a0, a1, r) => {
      const p = (a) => [cx + r * Math.sin(a * 2 * Math.PI), cy - r * Math.cos(a * 2 * Math.PI)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z`;
    };
    segs.forEach((s, i) => {
      const g = svgEl('g', {}, svg);
      svgEl('path', { d: arc(s.from / full, Math.min(0.9999, s.to / full), R), fill: s.color, opacity: 0.85 }, g);
      this.window(g, (s.from / total) * 4 + 0.05);
      if (s.label) {
        const lg = svgEl('g', {}, svg);
        const y = 20 + i * 16;
        svgEl('rect', { x: -2, y: -5, width: 6, height: 6, rx: 1.5, fill: s.color }, lg);
        this.text(lg, tx(s.label, lang), { 'font-size': 6, x: 7, 'text-anchor': lang === 'he' ? 'end' : 'start' });
        this.track(lg, [[0, { x: 102, y, o: 0 }], [(s.from / total) * 4 + 0.1, { o: 0 }], [(s.from / total) * 4 + 0.4, { o: 1 }]]);
      }
    });
    for (let m = 0; m < full; m += full / 12) {
      const a = (m / full) * 2 * Math.PI;
      svgEl('line', { x1: cx + (R + 1) * Math.sin(a), y1: cy - (R + 1) * Math.cos(a), x2: cx + (R + 4) * Math.sin(a), y2: cy - (R + 4) * Math.cos(a), stroke: '#1b2a24', 'stroke-width': 1 }, svg);
    }
    const hand = svgEl('g', {}, svg);
    svgEl('line', { x1: 0, y1: 0, x2: 0, y2: -R + 2, stroke: '#1b2a24', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, hand);
    svgEl('circle', { r: 3, fill: '#1b2a24' }, hand);
    this.track(hand, [[0, { x: cx, y: cy, r: 0 }], [4, { r: (total / full) * 360 }]]);
    const big = svgEl('g', {}, svg);
    this.text(big, `${total}'`, { 'font-size': 14, 'font-weight': 900, fill: '#e63946' });
    this.track(big, [[0, { x: cx, y: cy + 18, s: 0 }], [4, { s: 0 }], [4.3, { s: 1.2 }], [4.5, { s: 1 }]]);
    this.at(0, 'whistle');
    this.at(4, () => {});
    if (this.opts.whistleEnd !== false) this.at(4.1, 'whistle');
  }
}

/** Items pop in one by one while a counter goes up. { e:'🧍', count:11, cols:6, label:T } */
export class CountScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'grass');
    const n = this.opts.count || 11, cols = this.opts.cols || Math.min(n, 6);
    const rows = Math.ceil(n / cols);
    const step = Math.min(18, 110 / cols), size = step * 0.9;
    const items = this.opts.items; // optional per-item emoji
    const counter = svgEl('g', {}, svg);
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const x = 80 - ((Math.min(cols, n - r * cols) - 1) * step) / 2 + c * step;
      const y = 50 - ((rows - 1) * step) / 2 + r * step + (this.opts.label ? -6 : 0);
      const g = svgEl('g', {}, svg);
      this.emoji(g, items?.[i] || this.opts.e || '🧍', size);
      const t = 0.3 + i * (this.opts.speed || 0.35);
      this.track(g, [[0, { x, y, s: 0 }], [t, { s: 0 }], [t + 0.15, { s: 1.25 }], [t + 0.3, { s: 1 }]]);
      this.at(t, () => { counter.querySelector('text').textContent = String(i + 1); });
    }
    svgEl('circle', { r: 9, fill: '#ffb703' }, counter);
    this.text(counter, '0', { 'font-size': 10, 'font-weight': 900 });
    this.track(counter, [[0, { x: 148, y: 12 }]]);
    if (this.opts.label) {
      const l = svgEl('g', {}, svg);
      this.bubble(l, tx(this.opts.label, lang), { size: 6.5 });
      this.window(l, 0.3 + n * (this.opts.speed || 0.35) + 0.3);
      this.track(l, [[0, { x: 80, y: 90, o: 0 }], [0.3 + n * (this.opts.speed || 0.35), { o: 0 }], [0.6 + n * (this.opts.speed || 0.35), { o: 1 }]]);
    }
    this.at(0.3 + n * (this.opts.speed || 0.35), 'ding');
  }
}

/** Storyboard: big emoji + caption, one after another. steps: [{ e, label:T, dur }] */
export class StepsScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'sky');
    let t = 0;
    const steps = this.opts.steps || [];
    const n = steps.length;
    // little dots showing which step we're on
    steps.forEach((s, i) => {
      const dur = s.dur || 2.2;
      const g = svgEl('g', {}, svg);
      this.emoji(g, s.e, s.size || 38);
      if (s.e2) this.emoji(g, s.e2, 18, { x: 24, y: -14 });
      const cap = svgEl('g', {}, g);
      this.bubble(cap, tx(s.label, lang), { size: 6.5 });
      cap.setAttribute('transform', 'translate(0 34)');
      const last = i === n - 1;
      const frames = [[0, { x: 80, y: 42, o: 0, s: 0.6 }], [t, { o: 0, s: 0.6 }], [t + 0.3, { o: 1, s: 1 }], [t + dur, { o: 1, s: 1 }]];
      if (!last) frames.push([t + dur + 0.3, { o: 0, s: 0.8 }]);
      this.track(g, frames);
      const dot = svgEl('circle', { r: 2, fill: '#1b2a24' }, svg);
      this.track(dot, [[0, { x: 80 - ((n - 1) * 7) / 2 + i * 7, y: 6, o: 0.25 }], [t, { o: 0.25 }], [t + 0.2, { o: 1 }], ...(last ? [] : [[t + dur + 0.3, { o: 0.25 }]])]);
      if (s.sound) this.at(t + 0.2, s.sound);
      t += dur + 0.3;
    });
  }
}

/**
 * World or Israel map with highlighted countries and pins.
 * { map:'world'|'israel', highlight:{ 'Spain':'#e63946' }, pins:[{ lon, lat, e, label:T, t, side }],
 *   focus:[lon0, lat0, lon1, lat1] (zoom box, world only) }
 */
export class MapScene extends Scene {
  get viewBox() {
    if (this.opts.map === 'israel') return `-40 0 ${ISRAEL.width + 80} ${ISRAEL.height}`;
    if (this.opts.focus) {
      const [lo0, la0, lo1, la1] = this.opts.focus;
      const [x0, y0] = projectWorld(lo0, la0), [x1, y1] = projectWorld(lo1, la1);
      let w = x1 - x0, h = y1 - y0;
      if (w / h < 1.6) { const nw = h * 1.6; return `${x0 - (nw - w) / 2} ${y0} ${nw} ${h}`; }
      const nh = w / 1.6; return `${x0} ${y0 - (nh - h) / 2} ${w} ${nh}`;
    }
    return `0 0 ${WORLD.width} ${WORLD.height}`;
  }
  build(svg, lang) {
    const isr = this.opts.map === 'israel';
    const data = isr ? ISRAEL : WORLD;
    const proj = isr ? projectIsrael : projectWorld;
    const [, , vw] = this.viewBox.split(' ').map(Number);
    const u = vw / 160; // one "scene unit" in map coordinates
    svgEl('rect', { x: -5000, y: -5000, width: 10000, height: 10000, fill: '#9fd3f5' }, svg);
    const hl = this.opts.highlight || {};
    for (const [name, d] of Object.entries(data.countries)) {
      const color = hl[name] || (isr ? (name === 'Israel' ? '#7ccf8a' : name === 'Palestine' ? '#cfe8c8' : '#eadfc8') : '#e8e2cf');
      const p = svgEl('path', { d, fill: color, stroke: '#ffffff', 'stroke-width': u * 0.25, 'stroke-linejoin': 'round' }, svg);
      if (hl[name]) {
        const g = svgEl('g', {}, svg); g.append(p);
        this.track(g, [[0, { o: 0.4 }], [0.6, { o: 1 }]]);
      }
    }
    if (isr) {
      // Sea labels help orientation
      this.text(svg, lang === 'en' ? 'Mediterranean Sea' : 'הים התיכון', { x: 70, y: 330, 'font-size': u * 4.2, fill: '#3b78a8', transform: 'rotate(-70 70 330)', 'font-weight': 500 });
    }
    (this.opts.pins || []).forEach((pin, i) => {
      const [x, y] = proj(pin.lon, pin.lat);
      const g = svgEl('g', {}, svg);
      const s = (pin.size || 1) * u;
      svgEl('circle', { r: 2.2 * s, fill: pin.color || '#e63946', stroke: '#fff', 'stroke-width': 0.6 * s }, g);
      if (pin.e) this.emoji(g, pin.e, 7 * s, { y: -6 * s });
      if (pin.label) {
        const side = pin.side || (isr ? 1 : 0); // 1 = label to the right, -1 left, 0 below
        const lbl = tx(pin.label, lang);
        if (side === 0) this.text(g, lbl, { y: 5.5 * s, 'font-size': 4.2 * s, stroke: '#fff', 'stroke-width': 1.1 * s, 'paint-order': 'stroke' });
        else this.text(g, lbl, { x: side * 4 * s, 'text-anchor': side > 0 ? 'start' : 'end', 'font-size': 4.2 * s, stroke: '#fff', 'stroke-width': 1.1 * s, 'paint-order': 'stroke', direction: 'ltr' });
      }
      const t = pin.t ?? 0.4 + i * 0.35;
      this.track(g, [[0, { x, y, s: 0 }], [t, { s: 0 }], [t + 0.2, { s: 1.3 }], [t + 0.35, { s: 1 }]]);
    });
  }
}

/**
 * Knockout bracket. rounds: [[ 'teamA','teamB',... ], [winners...], ...]
 * Each entry is a string (e.g. '🇪🇸 Spain') or {he,en}. Last round is the champion.
 */
export class BracketScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'night');
    const rounds = this.opts.rounds;
    const R = rounds.length;
    const colW = 150 / R;
    rounds.forEach((teams, r) => {
      const n = teams.length;
      const gap = 90 / n;
      const t = 0.4 + r * 1.3;
      teams.forEach((team, i) => {
        const x = 5 + r * colW + colW / 2;
        const y = 8 + gap * i + gap / 2;
        const g = svgEl('g', {}, svg);
        const champ = r === R - 1;
        const w = colW - 4, h = Math.min(10, gap * 0.8);
        svgEl('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 2, fill: champ ? '#ffb703' : '#ffffff' }, g);
        this.text(g, tx(team, lang), { 'font-size': Math.min(5, h * 0.55), direction: 'ltr' });
        this.track(g, [[0, { x, y, o: 0 }], [t + i * 0.08, { o: 0 }], [t + i * 0.08 + 0.3, { o: 1 }]]);
      });
      if (r === R - 1) { this.at(t + 0.3, 'fanfare'); }
    });
  }
}

/** League table. { title:T, cols:['#','Team','Pts'], rows:[[1,'Team',30]], highlight:[0] } */
export class TableScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'paper');
    const rows = this.opts.rows;
    const rh = Math.min(10, 80 / (rows.length + 1));
    const cols = this.opts.cols || [];
    const widths = this.opts.widths || [14, 100, 26];
    const rtl = lang === 'he' && !this.opts.ltr;
    const xs = []; let acc = 10;
    widths.forEach((w) => { xs.push(acc + w / 2); acc += w; });
    const X = (i) => (rtl ? 160 - xs[i] : xs[i]);
    if (this.opts.title) this.text(svg, tx(this.opts.title, lang), { x: 80, y: 7, 'font-size': 6.5 });
    const head = svgEl('g', {}, svg);
    svgEl('rect', { x: 8, y: 13, width: 144, height: rh, rx: 2, fill: '#1f9d55' }, head);
    cols.forEach((c, i) => this.text(head, tx(c, lang), { x: X(i), y: 13 + rh / 2, 'font-size': rh * 0.5, fill: '#fff' }));
    rows.forEach((row, ri) => {
      const g = svgEl('g', {}, svg);
      const y = 13 + rh * (ri + 1);
      const hi = (this.opts.highlight || []).includes(ri);
      svgEl('rect', { x: 8, y, width: 144, height: rh, fill: hi ? '#fff3c4' : ri % 2 ? '#f3f7f4' : '#ffffff' }, g);
      row.forEach((cell, ci) => this.text(g, tx(cell, lang), { x: X(ci), y: y + rh / 2, 'font-size': rh * 0.5, 'font-weight': ci === 1 ? 500 : 700 }));
      const t = 0.3 + ri * 0.18;
      this.track(g, [[0, { x: 0, y: 0, o: 0 }], [t, { o: 0 }], [t + 0.25, { o: 1 }]]);
    });
  }
}

/** Trading card for a player/legend. { name:T, flag:'🇦🇷', e:'🐐', color, lines:[T,...], number } */
export class TradingCardScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'stadium');
    const g = svgEl('g', {}, svg);
    const c = this.opts.color || '#f4b400';
    svgEl('rect', { x: -32, y: -44, width: 64, height: 88, rx: 7, fill: c, stroke: '#fff', 'stroke-width': 2 }, g);
    svgEl('rect', { x: -27, y: -39, width: 54, height: 44, rx: 5, fill: 'rgba(255,255,255,.35)' }, g);
    this.emoji(g, this.opts.e || '⚽', 30, { y: -18 });
    if (this.opts.flag) this.emoji(g, this.opts.flag, 10, { x: -19, y: -32 });
    if (this.opts.number != null) this.text(g, String(this.opts.number), { x: 19, y: -32, 'font-size': 9, 'font-weight': 900, fill: '#1b1b1b' });
    this.text(g, tx(this.opts.name, lang), { y: 12, 'font-size': 7.5, 'font-weight': 900, fill: '#1b1b1b' });
    (this.opts.lines || []).slice(0, 3).forEach((l, i) => this.text(g, tx(l, lang), { y: 22 + i * 7, 'font-size': 4.6, 'font-weight': 500, fill: '#1b1b1b' }));
    this.track(g, [[0, { x: 80, y: 50, s: 0.2, r: -200, o: 0 }], [0.8, { s: 1, r: 0, o: 1 }], [2.5, { s: 1.04 }], [3.2, { s: 1 }]]);
    this.at(0.8, 'fanfare');
  }
}

/** Podium with 1st/2nd/3rd. places: [{ e, label:T }, {..}, {..}] (1st, 2nd, 3rd) */
export class PodiumScene extends Scene {
  build(svg, lang) {
    background(this, svg, this.opts.bg || 'stadium');
    const pos = [[80, 52, 34, '#f4b400', '1'], [44, 62, 24, '#c0c7d0', '2'], [116, 68, 18, '#cd7f32', '3']];
    (this.opts.places || []).forEach((p, i) => {
      const [x, top, h, col, n] = pos[i];
      svgEl('rect', { x: x - 17, y: top + 12, width: 34, height: 100 - top, fill: col }, svg);
      this.text(svg, n, { x, y: top + 22, 'font-size': 10, 'font-weight': 900, fill: '#fff' });
      const g = svgEl('g', {}, svg);
      this.emoji(g, p.e, 20);
      const lbl = svgEl('g', {}, g); this.bubble(lbl, tx(p.label, lang), { size: 5 }); lbl.setAttribute('transform', 'translate(0 -16)');
      const t = 0.4 + (2 - i) * 0.7;
      this.track(g, [[0, { x, y: top - 4, o: 0, s: 0.4 }], [t, { o: 0, s: 0.4 }], [t + 0.3, { o: 1, s: 1 }]]);
      this.at(t, i === 0 ? 'fanfare' : 'ding');
    });
  }
}
