import { Scene, svgEl, tx } from './Scene.js';
import { banner } from './generic.js';

/**
 * Soccer scenes. Pitch coordinates are in METERS: x 0..105 (left goal → right goal),
 * y 0..68 (top touchline → bottom touchline). Real Law-1 measurements.
 */
export const PITCH = { L: 105, W: 68, box: 16.5, boxW: 40.32, six: 5.5, sixW: 18.32, spot: 11, circle: 9.15, goalW: 7.32 };

export const COLORS = {
  a: '#2f80ed', b: '#e63946', 'gk-a': '#ffb703', 'gk-b': '#9b5de5', ref: '#1b1b1b', ar: '#1b1b1b',
};

const VIEWS = {
  full: '-5 -6 115 80',
  right: '45 4 66 44',     // right penalty area
  left: '-6 4 66 44',
  center: '22 8 61 52',
  rightHalf: '48 -4 62 76',
  leftHalf: '-5 -4 62 76',
};

function drawPitch(svg, { stripes = true } = {}) {
  const { L, W, box, boxW, six, sixW, spot, circle, goalW } = PITCH;
  svgEl('rect', { x: -200, y: -200, width: 600, height: 500, fill: '#369c4f' }, svg);
  if (stripes) for (let i = 0; i < 12; i++) svgEl('rect', { x: i * (L / 12), y: -10, width: L / 24, height: W + 20, fill: '#3fae5a' }, svg);
  const st = { fill: 'none', stroke: '#ffffff', 'stroke-width': 0.35, opacity: 0.95 };
  const g = svgEl('g', st, svg);
  svgEl('rect', { x: 0, y: 0, width: L, height: W }, g);
  svgEl('line', { x1: L / 2, y1: 0, x2: L / 2, y2: W }, g);
  svgEl('circle', { cx: L / 2, cy: W / 2, r: circle }, g);
  svgEl('circle', { cx: L / 2, cy: W / 2, r: 0.4, fill: '#fff' }, g);
  for (const side of [0, 1]) {
    const x = side ? L : 0, d = side ? -1 : 1;
    svgEl('rect', { x: side ? L - box : 0, y: (W - boxW) / 2, width: box, height: boxW }, g);
    svgEl('rect', { x: side ? L - six : 0, y: (W - sixW) / 2, width: six, height: sixW }, g);
    svgEl('circle', { cx: x + d * spot, cy: W / 2, r: 0.4, fill: '#fff' }, g);
    // penalty arc: part of circle r=9.15 around the spot outside the box
    const dx = box - spot, dy = Math.sqrt(circle * circle - dx * dx);
    svgEl('path', { d: `M${x + d * box} ${W / 2 - dy} A${circle} ${circle} 0 0 ${side ? 0 : 1} ${x + d * box} ${W / 2 + dy}` }, g);
    // goal
    svgEl('rect', { x: side ? L : -2, y: (W - goalW) / 2, width: 2, height: goalW, fill: 'rgba(255,255,255,.35)', 'stroke-width': 0.5 }, g);
    for (const cy of [0, W]) svgEl('path', { d: `M${x} ${cy + (cy ? -1 : 1)} A1 1 0 0 ${(side ^ (cy ? 1 : 0)) ? 1 : 0} ${x + d} ${cy}` }, g);
  }
}

/** Draw a player/ref/ball token centered on 0,0 inside parent group. */
export function token(scene, parent, a, lang) {
  const type = a.type || 'a';
  if (type === 'ball') {
    svgEl('circle', { r: 2.1, fill: 'rgba(0,0,0,.2)', cx: 0.4, cy: 0.5 }, parent);
    svgEl('circle', { r: 1.8, fill: '#fff', stroke: '#222', 'stroke-width': 0.3 }, parent);
    svgEl('path', { d: 'M0 -0.85 l0.8 0.58 -0.31 0.95 h-0.98 l-0.31 -0.95 z', fill: '#222' }, parent);
    return;
  }
  if (type === 'cone') { svgEl('path', { d: 'M0 -1.6 L1.2 1.2 H-1.2 Z', fill: '#ff8a3d', stroke: '#fff', 'stroke-width': 0.2 }, parent); return; }
  if (type === 'emoji') { scene.emoji(parent, a.e, a.size || 5); return; }
  const color = a.color || COLORS[type] || COLORS.a;
  const r = a.r || 2.9;
  svgEl('circle', { r: r + 0.4, cx: 0.4, cy: 0.6, fill: 'rgba(0,0,0,.22)' }, parent);
  svgEl('circle', { r, fill: color, stroke: '#fff', 'stroke-width': 0.45 }, parent);
  if (type === 'ref' || type === 'ar') {
    svgEl('rect', { x: -r * 0.7, y: -0.3, width: r * 1.4, height: 0.6, fill: '#ffb703' }, parent);
    if (type === 'ar') {
      const f = svgEl('g', { transform: 'translate(1.8 -2.4)' }, parent);
      svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 3, stroke: '#333', 'stroke-width': 0.3 }, f);
      svgEl('rect', { x: 0, y: 0, width: 1.8, height: 1.2, fill: '#ffb703', stroke: '#e63946', 'stroke-width': 0.2 }, f);
    }
  } else if (a.num != null) {
    scene.text(parent, String(a.num), { 'font-size': r * 1.05, fill: type.startsWith('gk') ? '#1b1b1b' : '#fff', 'font-weight': 900 });
  }
  if (a.label) {
    const lb = svgEl('g', { transform: `translate(0 ${-r - 2.8})` }, parent);
    scene.bubble(lb, tx(a.label, lang), { size: 3, pad: 1 });
  }
}

function frames(a) {
  const [x, y] = a.at || (a.k ? [a.k[0][1], a.k[0][2]] : [52.5, 34]);
  const fr = [[0, { x, y }]];
  for (const [t, kx, ky, extra] of a.k || []) fr.push([t, { ...(kx != null ? { x: kx } : {}), ...(ky != null ? { y: ky } : {}), ...(extra || {}) }]);
  if (a.show) {
    const [t0, t1 = Infinity] = a.show;
    fr.push([0, { o: t0 <= 0 ? 1 : 0 }]);
    if (t0 > 0) { fr.push([Math.max(0, t0 - 0.2), { o: 0 }]); fr.push([t0, { o: 1 }]); }
    if (Number.isFinite(t1)) { fr.push([t1, { o: 1 }]); fr.push([t1 + 0.2, { o: 0 }]); }
  }
  const m = new Map();
  for (const [t, p] of fr) m.set(t, { ...(m.get(t) || {}), ...p });
  return [...m.entries()].sort((p, q) => p[0] - q[0]);
}

/**
 * The workhorse soccer scene.
 * {
 *   view: 'full'|'right'|'left'|'center'|'rightHalf'|'leftHalf' | 'x y w h',
 *   actors: [{ type:'a'|'b'|'gk-a'|'gk-b'|'ref'|'ar'|'ball'|'cone'|'emoji', num, e, label:T,
 *              at:[x,y], k:[[t,x,y,{s,r,o}]], show:[t0,t1] }],
 *   zones:  [{ rect:[x,y,w,h] | circle:[cx,cy,r], color, show:[t0,t1], label:T }],
 *   arrows: [{ from:[x,y], to:[x,y], show:[t0,t1], color, dash:true }],
 *   lines:  [{ x, color, show:[t0,t1], label:T }]   // vertical line, e.g. offside line
 *   fx:     [{ t, sound }, { t, banner:T, color, dur }, { t, card:'yellow'|'red'|'both' }],
 * }
 */
export class PitchScene extends Scene {
  get viewBox() { const v = this.opts.view || 'full'; return VIEWS[v] || v; }
  build(svg, lang) {
    drawPitch(svg, this.opts);
    for (const z of this.opts.zones || []) {
      const g = svgEl('g', {}, svg);
      const st = { fill: z.color || 'rgba(255,183,3,.45)', stroke: z.stroke || '#ffb703', 'stroke-width': 0.5 };
      if (z.rect) { const [x, y, w, h] = z.rect; svgEl('rect', { x, y, width: w, height: h, rx: 0.5, ...st }, g); }
      if (z.circle) { const [cx, cy, r] = z.circle; svgEl('circle', { cx, cy, r, ...st }, g); }
      if (z.label) {
        const c = z.rect ? [z.rect[0] + z.rect[2] / 2, z.rect[1] + (z.labelTop ? -2.5 : z.rect[3] / 2)] : [z.circle[0], z.circle[1]];
        const lb = svgEl('g', { transform: `translate(${c[0]} ${c[1]})` }, g);
        this.bubble(lb, tx(z.label, lang), { size: z.size || 4.4, pad: 1.2 });
      }
      this.track(g, frames({ at: [0, 0], show: z.show || [0.2] }));
    }
    for (const l of this.opts.lines || []) {
      const g = svgEl('g', {}, svg);
      svgEl('line', { x1: l.x, x2: l.x, y1: -2, y2: PITCH.W + 2, stroke: l.color || '#ffb703', 'stroke-width': 0.6, 'stroke-dasharray': '1.5 1' }, g);
      if (l.label) { const lb = svgEl('g', { transform: `translate(${l.x} -2.5)` }, g); this.bubble(lb, tx(l.label, lang), { size: 3.8, pad: 1, fill: l.color || '#ffb703' }); }
      this.track(g, frames({ at: [0, 0], show: l.show || [0] }));
    }
    for (const ar of this.opts.arrows || []) {
      const g = svgEl('g', {}, svg);
      const [x0, y0] = ar.from, [x1, y1] = ar.to;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const c = ar.color || '#ffffff';
      svgEl('line', { x1: x0, y1: y0, x2: x1 - Math.cos(ang) * 1.2, y2: y1 - Math.sin(ang) * 1.2, stroke: c, 'stroke-width': 0.6, 'stroke-dasharray': ar.dash === false ? null : '1.4 0.9', 'stroke-linecap': 'round' }, g);
      svgEl('path', { d: `M0 0 L-2 -1.1 L-2 1.1 Z`, fill: c, transform: `translate(${x1} ${y1}) rotate(${(ang * 180) / Math.PI})` }, g);
      this.track(g, frames({ at: [0, 0], show: ar.show || [0.2] }));
    }
    for (const a of this.opts.actors || []) {
      const g = svgEl('g', {}, svg);
      token(this, g, a, lang);
      this.track(g, frames(a));
    }
    for (const f of this.opts.fx || []) {
      if (f.sound) this.at(f.t, f.sound);
      if (f.banner) { banner(this, svg, tx(f.banner, lang), f.t, f.dur ?? 1.6, f.color); }
      if (f.card) cardPopup(this, svg, f.card, f.t, f.dur ?? 1.8);
    }
  }
}

/** A big referee card popping up in the corner of any scene. */
export function cardPopup(scene, svg, color, t, dur = 1.8) {
  const [vx, vy, vw, vh] = scene.viewBox.split(' ').map(Number);
  const u = vh / 100;
  const g = svgEl('g', {}, svg);
  const draw = (c, dx, rot) => {
    const cg = svgEl('g', { transform: `translate(${dx * u} 0) rotate(${rot})` }, g);
    svgEl('rect', { x: -8 * u, y: -11 * u, width: 16 * u, height: 22 * u, rx: 1.5 * u, fill: c === 'red' ? '#e63946' : '#ffd60a', stroke: '#fff', 'stroke-width': 1 * u }, cg);
  };
  if (color === 'both') { draw('yellow', -6, -10); draw('red', 6, 10); } else draw(color, 0, 8);
  scene.track(g, [[0, { x: vx + vw * 0.82, y: vy + vh * 0.3, s: 0, o: 0 }], [t, { s: 0, o: 0 }], [t + 0.25, { s: 1.2, o: 1 }], [t + 0.4, { s: 1 }], [t + dur, { o: 1 }], [t + dur + 0.3, { o: 0 }]]);
  scene.at(t, 'whistle');
}

/** Positions for a formation string like '4-3-3' on the LEFT half (team attacking right). */
export function formationPositions(formation = '4-4-2') {
  const lines = formation.split('-').map(Number);
  const pos = [[4, 34]];
  const xs = lines.length === 3 ? [18, 32, 46] : lines.length === 4 ? [16, 27, 37, 47] : lines.map((_, i) => 16 + (i * 32) / (lines.length - 1));
  lines.forEach((n, i) => {
    for (let j = 0; j < n; j++) pos.push([xs[i], (68 / (n + 1)) * (j + 1)]);
  });
  return pos;
}

/** Shows a team forming up into a formation. { formation:'4-3-3', label:T, team:'a', mirror:false } */
export class FormationScene extends Scene {
  get viewBox() { return this.opts.view ? (VIEWS[this.opts.view] || this.opts.view) : VIEWS.full; }
  build(svg, lang) {
    drawPitch(svg);
    const pos = formationPositions(this.opts.formation);
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    pos.forEach(([x, y], i) => {
      const g = svgEl('g', {}, svg);
      token(this, g, { type: i === 0 ? 'gk-a' : (this.opts.team || 'a'), num: nums[i] }, lang);
      const t = 0.3 + i * 0.12;
      this.track(g, [[0, { x: 52.5, y: 34, o: 0 }], [t, { x: 52.5, y: 34, o: 0 }], [t + 0.1, { o: 1 }], [t + 1.2, { x, y }]]);
    });
    if (this.opts.label) banner(this, svg, tx(this.opts.label, lang), 2.8, 2.2, '#ffffff');
  }
}
