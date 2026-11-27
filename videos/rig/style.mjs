// Shared drawing style for the Coach Kadur episodes (Israeli 2D sketch-cartoon look):
// bold ink outlines, flat colour + one cel-shade tone, big round eyes, open expressive mouths.
export const INK = '#151515';
export const LINE = 5;                  // main outline width (px at 1080p)
export const ink = (w = LINE) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/** Seeded random (deterministic renders). */
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** A 4-finger cartoon hand at the wrist (0,0), pointing down (+y). `open` spreads the fingers. */
export function hand(skin, shade, { open = 1, flip = false } = {}) {
  const f = (x, len, ang) => {
    const a = (ang * Math.PI) / 180;
    const ex = x + Math.sin(a) * len, ey = 34 + Math.cos(a) * len;
    return `<path d="M${x - 7} 34 L${(ex - 7).toFixed(1)} ${ey.toFixed(1)} Q${ex.toFixed(1)} ${(ey + 9).toFixed(1)} ${(ex + 7).toFixed(1)} ${ey.toFixed(1)} L${x + 7} 34 Z" fill="${skin}" ${ink(4)}/>`;
  };
  const s = open;
  const g = `
    ${f(-15, 30, -14 * s)}${f(-4, 36, -4 * s)}${f(7, 35, 5 * s)}${f(17, 27, 14 * s)}
    <path d="M-22 -2 Q-26 22 -20 40 Q0 50 22 40 Q28 20 22 -2 Z" fill="${skin}" ${ink(4)}/>
    <path d="M-20 24 Q-40 26 -44 12 Q-42 4 -30 8 L-20 12" fill="${skin}" ${ink(4)}/>
    <path d="M6 20 Q14 30 18 38" fill="none" stroke="${shade}" stroke-width="5" stroke-linecap="round"/>`;
  return flip ? `<g transform="scale(-1 1)">${g}</g>` : g;
}

/** Mouth shapes for lip-sync, centred on (0,0). Each is a full <g>; show one at a time. */
export function mouths(id, { w = 46 } = {}) {
  const h = w / 46;
  const open = (dx, top, bot, teeth = true, tongue = true) => `
    <path d="M${-dx} 0 Q0 ${top} ${dx} 0 Q${dx * 0.9} ${bot} 0 ${bot + 4} Q${-dx * 0.9} ${bot} ${-dx} 0 Z" fill="#6a1a1f" ${ink(4.5)}/>
    ${tongue ? `<path d="M${-dx * 0.55} ${bot * 0.82} Q0 ${bot * 0.45} ${dx * 0.55} ${bot * 0.82} Q0 ${bot + 2} ${-dx * 0.55} ${bot * 0.82} Z" fill="#ef7f88"/>` : ''}
    ${teeth ? `<path d="M${-dx * 0.86} 2 Q0 ${top + 6} ${dx * 0.86} 2 L${dx * 0.8} 11 Q0 ${top + 15} ${-dx * 0.8} 11 Z" fill="#fff"/>` : ''}`;
  const shapes = {
    smile: `<path d="M${-w * 0.8} -4 Q0 ${w * 0.7} ${w * 0.8} -4" fill="none" ${ink(5)}/><path d="M${-w * 0.85} -8 l-6 -4 M${w * 0.85} -8 l6 -4" ${ink(4)}/>`,
    a: open(w, 6 * h, 50 * h),      // big "AH" (laugh / shout)
    e: open(w * 0.95, 4 * h, 26 * h, true, false),
    o: `<ellipse cx="0" cy="16" rx="${w * 0.42}" ry="${w * 0.5}" fill="#6a1a1f" ${ink(4.5)}/><ellipse cx="0" cy="30" rx="${w * 0.25}" ry="${w * 0.16}" fill="#ef7f88"/>`,
    m: `<path d="M${-w * 0.55} 6 Q0 12 ${w * 0.55} 6" fill="none" ${ink(5)}/>`,
  };
  return Object.entries(shapes).map(([k, v]) => `<g id="${id}-${k}" class="${id}-shape" opacity="${k === 'smile' ? 1 : 0}">${v}</g>`).join('');
}
