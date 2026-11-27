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
export function mouths(id, { w = 46 } = {}, show = 'smile') {
  const open = (dx, top, bot, teeth = true, tongue = true) => {
    const d = `M${-dx} 0 Q0 ${top} ${dx} 0 Q${dx * 0.92} ${bot} 0 ${bot + 4} Q${-dx * 0.92} ${bot} ${-dx} 0 Z`;
    return `<clipPath id="${id}-c${dx}${bot}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="#5a1218"/>
    <g clip-path="url(#${id}-c${dx}${bot})">
      <path d="M${-dx} ${bot * 0.35} Q0 ${bot * 0.2} ${dx} ${bot * 0.35} L${dx} ${bot + 10} L${-dx} ${bot + 10} Z" fill="#3a0a0f"/>
      ${tongue ? `<ellipse cx="0" cy="${bot + 2}" rx="${dx * 0.62}" ry="${bot * 0.42}" fill="#ef7f88"/><path d="M0 ${bot * 0.72} Q2 ${bot * 0.9} 0 ${bot}" stroke="#c9505c" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}
      ${teeth ? `<path d="M${-dx} -4 Q0 ${top - 4} ${dx} -4 L${dx} 12 Q0 ${top + 16} ${-dx} 12 Z" fill="#ffffff"/><path d="M${-dx} 9 Q0 ${top + 13} ${dx} 9 L${dx} 14 Q0 ${top + 18} ${-dx} 14 Z" fill="#d9dee6"/>` : ''}
    </g>
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M${-dx - 4} -6 Q${-dx - 10} 0 ${-dx - 6} 6 M${dx + 4} -6 Q${dx + 10} 0 ${dx + 6} 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <path d="M${-dx * 0.4} ${bot + 14} Q0 ${bot + 19} ${dx * 0.4} ${bot + 14}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
  };
  const shapes = {
    smile: `<path d="M${-w * 0.8} -4 Q0 ${w * 0.75} ${w * 0.8} -4" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${-w * 0.88} -10 Q${-w * 0.98} -4 ${-w * 0.9} 2 M${w * 0.88} -10 Q${w * 0.98} -4 ${w * 0.9} 2" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
    a: open(w, 6, 50),
    e: open(w * 0.95, 4, 26, true, false),
    o: `<ellipse cx="0" cy="16" rx="${w * 0.42}" ry="${w * 0.5}" fill="#5a1218" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="30" rx="${w * 0.25}" ry="${w * 0.16}" fill="#ef7f88"/>`,
    m: `<path d="M${-w * 0.55} 6 Q0 12 ${w * 0.55} 6" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    grin: (() => {
      const d = `M${-w * 1.1} -12 Q0 6 ${w * 1.1} -12 Q${w * 0.9} 54 0 58 Q${-w * 0.9} 54 ${-w * 1.1} -12 Z`;
      return `<clipPath id="${id}-cg"><path d="${d}"/></clipPath><path d="${d}" fill="#5a1218"/>
        <g clip-path="url(#${id}-cg)"><ellipse cx="0" cy="58" rx="${w * 0.7}" ry="24" fill="#ef7f88"/>
          <path d="M${-w * 1.2} -16 Q0 4 ${w * 1.2} -16 L${w * 1.2} 14 Q0 30 ${-w * 1.2} 14 Z" fill="#fff"/>
          <rect x="${w * 0.1}" y="0" width="${w * 0.3}" height="26" fill="#5a1218"/>
          <path d="M${-w * 1.2} 10 Q0 26 ${w * 1.2} 10 L${w * 1.2} 16 Q0 32 ${-w * 1.2} 16 Z" fill="#d9dee6"/></g>
        <path d="${d}" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M${-w * 1.16} -18 Q${-w * 1.3} -10 ${-w * 1.18} -2 M${w * 1.16} -18 Q${w * 1.3} -10 ${w * 1.18} -2" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    })(),
    smirk: `<path d="M${-w * 0.7} 6 Q${w * 0.1} 16 ${w * 0.85} -14" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${w * 0.78} -22 Q${w * 0.98} -16 ${w * 0.9} -6" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
  };
  return Object.entries(shapes).map(([k, v]) => `<g id="${id}-${k}" class="${id}-shape" opacity="${k === show ? 1 : 0}">${v}</g>`).join('');
}

export const O = (w = 7) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const I = (w = 3.5) => `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
/** A filled form with a cel shade + highlight clipped inside it, then its contour on top. */
export function form(id, d, base, { shade, shadeD, light, lightD, w = 7, extra = '' } = {}) {
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${base}"/>
    <g clip-path="url(#${id})">${shade ? `<path d="${shadeD}" fill="${shade}"/>` : ''}${light ? `<path d="${lightD}" fill="${light}"/>` : ''}${extra}</g>
    <path d="${d}" fill="none" ${O(w)}/>`;
}
