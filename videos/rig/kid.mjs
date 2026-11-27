import { INK, mouths, form, O, I } from './style.mjs';
import { hands } from './hands.mjs';

// The child's character: a jointed cut-out puppet in the Israeli sketch-cartoon style.
// viewBox 0 0 500 900, feet on y≈880. Light from the upper left.
// Joint ids (rotate with GSAP; right-side parts live in a mirrored group, so the same
// angle on L and R gives a symmetric pose):
//   #p-lean (whole body, origin 250 880) · #p-head (origin 250 350) · #p-face (x shift = head turn)
//   #p-armL/#p-armR (shoulder) · #p-foreL/#p-foreR (elbow) · #p-handL/#p-handR (wrist)
//   #p-legL/#p-legR (hip) · #p-shinL/#p-shinR (knee)
export const KID_KITS = [
  { name: 'kid',     shirt: '#ff8a3d', shade: '#d9601b', light: '#ffb27a', trim: '#ffffff', shorts: '#2d3a8c', shortsShade: '#1b2566', socks: '#ffffff', sockShade: '#d5dbe4', sockStripe: '#ff8a3d', boots: '#3f4652', bootsLight: '#6b7482', number: '' },
  { name: 'academy', shirt: '#2f80ed', shade: '#1c5bbf', light: '#6aa6f5', trim: '#ffffff', shorts: '#ffffff', shortsShade: '#cfd8e6', socks: '#2f80ed', sockShade: '#1c5bbf', sockStripe: '#ffffff', boots: '#151515', bootsLight: '#4b5563', number: '10' },
  { name: 'pro',     shirt: '#e63946', shade: '#b11f2c', light: '#f27983', trim: '#ffffff', shorts: '#1b1b1f', shortsShade: '#000000', socks: '#e63946', sockShade: '#b11f2c', sockStripe: '#ffffff', boots: '#16b8d8', bootsLight: '#7fe3f5', number: '10' },
  { name: 'star',    shirt: '#ffffff', shade: '#cfdbee', light: '#ffffff', trim: '#0038b8', shorts: '#0038b8', shortsShade: '#00267c', socks: '#ffffff', sockShade: '#cfdbee', sockStripe: '#0038b8', boots: '#f4b400', bootsLight: '#ffe07a', number: '10' },
];

export const SHOULDER = [186, 392], HIP = [205, 600], NECK = [250, 350];

/** Named poses: arm = [shoulder, elbow, wrist] degrees (+ lifts the arm outward), leg = [hip, knee]. */
export const KID_POSES = {
  stand:   { armL: [6, -4, 0], armR: [6, -4, 0], handL: 'open', handR: 'open' },
  cheeky:  { lean: -3, tilt: -8, turn: 0.35, armL: [38, -88, 0], handL: 'fist', armR: [108, 62, 0], handR: 'thumb', legL: [-2, 0], legR: [10, 14], mouth: 'grin', browL: -10, browR: 6, wink: 'R' },
  cheer:   { lean: 0, tilt: 6, turn: -0.1, armL: [160, -10, 0], armR: [160, -10, 0], handL: 'fist', handR: 'fist', legL: [6, 0], legR: [-6, 0], mouth: 'a', browL: -14, browR: -14 },
  point:   { lean: 4, tilt: -4, turn: 0.4, armL: [8, -6, 0], handL: 'open', armR: [100, -10, 0], handR: 'point', mouth: 'e', browL: -6, browR: -12 },
  think:   { lean: -2, tilt: 10, turn: -0.3, armL: [20, -130, 30], handL: 'fist', armR: [30, -40, 0], handR: 'open', mouth: 'smirk', browL: 8, browR: -14, look: [10, -8] },
  kickBack:{ lean: -8, tilt: -6, armL: [60, -30, 0], armR: [40, -30, 0], handL: 'open', handR: 'open', legR: [-40, 70], mouth: 'e', browL: -10, browR: -10 },
};

function eye(p, s, cx, r, iris) {
  return `<g id="${p}-eye${s}">
    <g id="${p}-eye${s}-open">
      <clipPath id="${p}-ec${s}"><ellipse cx="${cx}" cy="214" rx="${r * 0.92}" ry="${r}"/></clipPath>
      <ellipse cx="${cx}" cy="214" rx="${r * 0.92}" ry="${r}" fill="#ffffff"/>
      <g clip-path="url(#${p}-ec${s})"><path d="M${cx - 40} 160 H${cx + 40} V${214 - r * 0.45} Q${cx} ${214 - r * 0.7} ${cx - 40} ${214 - r * 0.45} Z" fill="#d9dee6"/>
        <g class="${p}-pupil"><circle cx="${cx + 6}" cy="220" r="${r * 0.44}" fill="${iris}"/><circle cx="${cx + 6}" cy="220" r="${r * 0.44}" fill="none" stroke="${INK}" stroke-width="2.5"/><circle cx="${cx + 6}" cy="221" r="${r * 0.22}" fill="${INK}"/><circle cx="${cx + 11}" cy="213" r="${r * 0.13}" fill="#fff"/><circle cx="${cx + 2}" cy="227" r="${r * 0.06}" fill="#fff"/></g>
      </g>
      <path d="M${cx - r * 0.95} 216 Q${cx - r * 0.92} ${214 - r * 1.08} ${cx} ${214 - r * 1.04} Q${cx + r * 0.92} ${214 - r * 1.08} ${cx + r * 0.95} 216" fill="none" ${O(7.5)}/>
      <path d="M${cx - r * 0.9} 220 Q${cx - r * 0.7} ${214 + r * 1.02} ${cx} ${214 + r} Q${cx + r * 0.7} ${214 + r * 1.02} ${cx + r * 0.9} 220" fill="none" ${O(3.5)}/>
      <path d="M${s === 'R' ? cx + r * 0.85 : cx - r * 0.85} ${214 - r * 0.7} l${s === 'R' ? 12 : -12} -9" ${I(4)}/>
    </g>
    <g id="${p}-eye${s}-shut" opacity="0"><path d="M${cx - r * 0.9} 218 Q${cx} ${200 - r * 0.2} ${cx + r * 0.9} 218" fill="none" ${O(7)}/><path d="M${cx - r * 0.6} 232 Q${cx} 236 ${cx + r * 0.6} 232" ${I(3)}/></g>
  </g>`;
}

export function kidSvg(p, tier = 0, look = {}, pose = 'stand') {
  const P = { lean: 0, tilt: 0, turn: 0, armL: [6, -4, 0], armR: [6, -4, 0], handL: 'open', handR: 'open', legL: [0, 0], legR: [0, 0], mouth: 'smile', browL: 0, browR: 0, wink: null, look: [0, 0], ...(typeof pose === 'string' ? KID_POSES[pose] : pose) };
  const k = KID_KITS[tier];
  const skin = look.skin || '#f3c6a0', sh = look.skinShade || '#d69a72', hl = '#ffe2c7';
  const hair = look.hair || '#5a3418', hairSh = look.hairShade || '#3a1f0c', hairHl = look.hairLight || '#8a5a33';
  const iris = look.eyes || '#6b4423';
  const turn = P.turn; // -1..1 (positive: looks toward screen right)

  // ---------- leg in local coords: hip at (0,0), knee at (0,150)
  const legDraw = (id, side) => `<g id="${p}-leg${side}" transform="translate(${HIP[0]} ${HIP[1]}) rotate(${P[`leg${side}`][0]})">
      ${form(`${id}-th`, 'M-28 0 L-25 152 L25 152 L28 0 Z', skin, { shade: sh, shadeD: 'M6 0 L40 0 L40 160 L6 160 Z' })}
      <g id="${p}-shin${side}" transform="translate(0 150) rotate(${P[`leg${side}`][1]})">
        ${form(`${id}-sk`, 'M-24 -8 Q-27 24 -22 44 L22 44 Q27 24 24 -8 Z', skin, { shade: sh, shadeD: 'M6 -10 L40 -10 L40 50 L6 50 Z' })}
        <path d="M-12 -2 Q-4 4 6 0" ${I(3)}/>
        ${side === 'L' ? `<g transform="translate(-4 6) rotate(-12)"><rect x="-16" y="-7" width="32" height="14" rx="5" fill="#f5d0a6" ${O(3)}/><rect x="-5" y="-5" width="10" height="10" rx="2" fill="#e8b98a"/></g>` : ''}
        ${form(`${id}-sock`, 'M-24 22 L-25 100 L23 100 L22 22 Z', k.socks, { shade: k.sockShade, shadeD: 'M4 10 L40 10 L40 110 L4 110 Z' })}
        <path d="M-24 36 H22 M-24 48 H22" stroke="${k.sockStripe}" stroke-width="7"/>
        <path d="M-14 60 V96 M-2 62 V96 M10 62 V96" stroke="${k.sockShade}" stroke-width="2.5"/>
        <g transform="translate(-2 108)">
          ${form(`${id}-boot`, 'M-30 -14 Q-36 8 -28 18 L36 18 Q44 14 40 4 Q30 -4 14 -6 Q8 -10 6 -16 Z', k.boots, { shade: '#000', shadeD: 'M-40 8 L50 8 L50 30 L-40 30 Z', light: k.bootsLight, lightD: 'M-26 -10 Q-10 -12 6 -12 L4 -6 Q-10 -6 -26 -4 Z', w: 6 })}
          <path d="M-6 -12 L6 -2 M-12 -10 L2 0" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
          ${[-20, -6, 8, 22].map((x) => `<rect x="${x}" y="18" width="7" height="8" rx="2" fill="${INK}"/>`).join('')}
        </g>
      </g>
    </g>`;

  // ---------- arm in local coords: shoulder (0,0), elbow (0,88), wrist (0,92) of forearm
  const armDraw = (id, side) => {
    const [a, b, c] = P[`arm${side}`];
    return `<g id="${p}-arm${side}" transform="translate(${SHOULDER[0]} ${SHOULDER[1]}) rotate(${a})">
      ${form(`${id}-ua`, 'M-17 0 L-15 92 L15 92 L17 0 Z', skin, { shade: sh, shadeD: 'M4 0 L30 0 L30 100 L4 100 Z' })}
      <g id="${p}-fore${side}" transform="translate(0 86) rotate(${b})">
        ${form(`${id}-fa`, 'M-16 -8 Q-19 48 -14 94 L14 94 Q19 48 16 -8 Z', skin, { shade: sh, shadeD: 'M4 -10 L30 -10 L30 100 L4 100 Z', light: hl, lightD: 'M-12 0 Q-15 40 -12 80 L-8 80 Q-10 40 -8 2 Z' })}
        <path d="M-8 -2 Q0 4 8 -2" ${I(3)}/>
        <g id="${p}-hand${side}" transform="translate(0 92) rotate(${c})">${hands(`${p}-h${side}`, skin, sh, P[`hand${side}`], hl)}</g>
      </g>
      ${form(`${id}-sl`, 'M-34 -22 Q-38 24 -28 60 Q0 70 28 60 Q34 20 26 -24 Z', k.shirt, { shade: k.shade, shadeD: 'M8 -30 L40 -30 L40 70 L8 70 Z M-40 48 L40 48 L40 70 L-40 70 Z', light: k.light, lightD: 'M-28 -10 Q-32 20 -26 44 L-20 44 Q-24 20 -20 -8 Z' })}
      <path d="M-28 56 Q0 66 28 56" fill="none" stroke="${k.trim}" stroke-width="9" stroke-linecap="round"/>
    </g>`;
  };

  const number = k.number
    ? `<text x="250" y="525" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="100" fill="${k.trim}" stroke="${INK}" stroke-width="4" paint-order="stroke">${k.number}</text>`
    : `<g transform="translate(250 482)"><circle r="40" fill="#fff" ${O(4)}/><path d="M0 -18 l17 12 -6 20 h-22 l-6 -20 z" fill="${INK}"/><path d="M0 -18 V-40 M17 -6 L38 -12 M11 14 L24 32 M-11 14 L-24 32 M-17 -6 L-38 -12" stroke="${INK}" stroke-width="4"/><path d="M16 -30 A36 36 0 0 1 36 4" fill="none" stroke="#d6dbe3" stroke-width="6"/></g>`;

  // head turn: features slide toward the turn, the far eye shrinks a little
  const fx = turn * 22;
  const rL = 36 * (1 - turn * 0.1), rR = 36 * (1 + turn * 0.1);
  const mouthShape = P.mouth;

  const svg = `
  <svg id="${p}" viewBox="0 0 500 900" width="500" height="900" overflow="visible">
    <defs><filter id="${p}-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs>
    <ellipse cx="250" cy="884" rx="160" ry="22" fill="rgba(0,0,0,.28)" filter="url(#${p}-soft)"/>
    <g id="${p}-lean" transform="rotate(${P.lean} 250 880)">
      ${legDraw(`${p}-lL`, 'L')}<g transform="translate(500 0) scale(-1 1)">${legDraw(`${p}-lR`, 'R')}</g>
      ${form(`${p}-sh`, 'M156 590 L344 590 L358 706 L266 714 L250 664 L234 714 L142 706 Z', k.shorts, { shade: k.shortsShade, shadeD: 'M290 580 L370 580 L370 720 L290 720 Z M140 690 L360 690 L360 730 L140 730 Z' })}
      <path d="M156 604 H344" stroke="${k.shortsShade}" stroke-width="6"/>
      <path d="M150 630 L146 702 M350 630 L354 702" stroke="${k.trim}" stroke-width="8" stroke-linecap="round"/>
      <path d="M200 650 Q208 680 200 700 M296 648 Q290 676 298 700" ${I(3)}/>
      ${form(`${p}-shirt`, 'M178 364 Q250 346 322 364 L346 420 L340 606 Q250 620 160 606 L154 420 Z', k.shirt, {
        shade: k.shade, shadeD: 'M290 350 Q330 360 360 400 L360 640 L290 640 Q318 520 290 350 Z M140 560 Q250 590 360 560 L360 640 L140 640 Z',
        light: k.light, lightD: 'M180 372 Q166 420 168 520 L182 520 Q182 430 196 376 Z',
      })}
      <path d="M212 360 Q250 402 288 360" fill="none" stroke="${k.trim}" stroke-width="11" stroke-linecap="round"/>
      <path d="M212 360 Q250 402 288 360" ${I(3.5)}/>
      <path d="M196 450 Q206 500 196 560 M304 440 Q296 486 308 534" ${I(3)}/>
      ${number}
      ${armDraw(`${p}-aL`, 'L')}<g transform="translate(500 0) scale(-1 1)">${armDraw(`${p}-aR`, 'R')}</g>
      ${form(`${p}-nk`, 'M224 318 L226 368 Q250 380 274 368 L276 318 Z', skin, { shade: sh, shadeD: 'M210 300 L290 300 L290 352 Q250 366 210 352 Z', w: 6 })}
      <g id="${p}-head" transform="rotate(${P.tilt} ${NECK[0]} ${NECK[1]})">
        ${form(`${p}-earL`, `M${156 + fx * 0.6} 196 Q${124 + fx * 0.6} 194 ${124 + fx * 0.6} 228 Q${126 + fx * 0.6} 262 ${160 + fx * 0.6} 258 Z`, skin, { shade: sh, shadeD: 'M100 240 L190 240 L190 270 L100 270 Z', w: 6 })}
        ${form(`${p}-earR`, `M${344 + fx * 0.6} 196 Q${376 + fx * 0.6} 194 ${376 + fx * 0.6} 228 Q${374 + fx * 0.6} 262 ${340 + fx * 0.6} 258 Z`, skin, { shade: sh, shadeD: 'M320 180 L400 180 L400 280 L320 280 Z', w: 6 })}
        ${form(`${p}-face`, 'M154 190 Q152 112 250 102 Q348 112 346 190 Q350 290 298 332 Q250 358 202 332 Q150 290 154 190 Z', skin, {
          shade: sh, shadeD: `M${312 + fx} 120 Q${356 + fx} 196 ${340 + fx} 270 Q${320 + fx} 330 270 352 L380 360 L380 100 Z M190 320 Q250 350 310 320 L310 380 L190 380 Z`,
          light: hl, lightD: 'M178 150 Q168 190 176 230 Q184 200 196 168 Z',
        })}
        <g id="${p}-face-feat" transform="translate(${fx} 0)">
          <!-- freckles -->
          ${[[214, 258], [224, 266], [204, 266], [276, 258], [286, 266], [296, 258]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#b8734a" opacity=".7"/>`).join('')}
          <ellipse cx="190" cy="270" rx="18" ry="9" fill="#f08c8c" opacity=".3"/><ellipse cx="310" cy="270" rx="18" ry="9" fill="#f08c8c" opacity=".3"/>
          <g id="${p}-browL" transform="translate(0 ${P.browL}) rotate(${P.browL * 0.6} 206 170)"><path d="M172 178 Q198 152 238 162 Q236 172 230 172 Q204 166 178 184 Z" fill="${hairSh}" ${O(2)}/></g>
          <g id="${p}-browR" transform="translate(0 ${P.browR}) rotate(${-P.browR * 0.6} 294 170)"><path d="M328 178 Q302 152 262 162 Q264 172 270 172 Q296 166 322 184 Z" fill="${hairSh}" ${O(2)}/></g>
          <g id="${p}-pupils" transform="translate(${P.look[0]} ${P.look[1]})"></g>
          ${eye(p, 'L', 208, rL, iris)}${eye(p, 'R', 292, rR, iris)}
          <path d="M${244} 236 Q${232} 262 ${248} 270 Q${258} 274 ${266} 264" fill="none" ${O(4.5)}/>
          <path d="M262 246 Q272 258 264 266 Z" fill="${sh}"/><circle cx="254" cy="266" r="2.5" fill="${INK}"/>
          <g id="${p}-mouth" transform="translate(250 292)">${mouths(`${p}-m`, { w: 46 }, mouthShape)}</g>
        </g>
        ${form(`${p}-hair`, 'M140 212 Q114 148 158 108 Q162 62 214 70 Q228 32 272 52 Q310 30 330 72 Q378 74 370 128 Q394 166 364 214 Q358 178 338 160 Q326 176 304 172 Q314 152 300 140 Q280 160 256 150 Q262 132 248 124 Q226 152 196 150 Q200 136 190 128 Q170 150 156 170 Q146 186 140 212 Z', hair, {
          shade: hairSh, shadeD: 'M300 60 Q360 70 380 130 L380 220 L330 160 Q340 110 300 90 Z M130 170 L180 150 L150 220 L130 220 Z',
          light: hairHl, lightD: 'M176 92 Q206 70 236 78 Q212 86 192 104 Z M246 62 Q276 48 300 62 Q276 64 258 76 Z',
        })}
        <path d="M214 76 Q206 100 212 120 M270 56 Q262 84 272 110 M320 80 Q318 108 334 128" ${I(3)}/>
        <!-- cowlick -->
        ${form(`${p}-cow`, 'M262 58 Q256 22 282 8 Q274 30 290 44 Q280 46 272 58 Z', hair, { light: hairHl, lightD: 'M266 40 Q268 22 280 14 Q272 30 272 44 Z', w: 5 })}
      </g>
    </g>
  </svg>`;
  // wink / eyes shut + pupils look direction applied statically for stills
  return applyFace(svg, p, P);
}

function applyFace(svg, p, P) {
  let s = svg;
  if (P.wink === 'L' || P.wink === 'both') s = s.replace(`id="${p}-eyeL-open"`, `id="${p}-eyeL-open" opacity="0"`).replace(`id="${p}-eyeL-shut" opacity="0"`, `id="${p}-eyeL-shut" opacity="1"`);
  if (P.wink === 'R' || P.wink === 'both') s = s.replace(`id="${p}-eyeR-open"`, `id="${p}-eyeR-open" opacity="0"`).replace(`id="${p}-eyeR-shut" opacity="0"`, `id="${p}-eyeR-shut" opacity="1"`);
  if (P.look[0] || P.look[1]) s = s.replaceAll(`class="${p}-pupil"`, `class="${p}-pupil" transform="translate(${P.look[0]} ${P.look[1]})"`);
  return s;
}
