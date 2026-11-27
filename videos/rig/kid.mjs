import { ink, hand, mouths } from './style.mjs';

// The child's character as a cut-out puppet. viewBox 0 0 500 900, feet on y≈880.
// Pivots (svgOrigin) for animation:
export const KID_PIVOTS = {
  head: '250 350', armL: '180 400', armR: '180 400' /* mirrored group: same local pivot */, legL: '205 600', legR: '295 600', body: '250 880',
};

export const KID_KITS = [
  { name: 'kid',     shirt: '#ff8a3d', shade: '#e0661c', trim: '#ffffff', shorts: '#2d3a8c', shortsShade: '#1f2a6b', socks: '#ffffff', sockStripe: '#ff8a3d', boots: '#4b5563', number: '' },
  { name: 'academy', shirt: '#2f80ed', shade: '#1f62c4', trim: '#ffffff', shorts: '#ffffff', shortsShade: '#d7dde6', socks: '#2f80ed', sockStripe: '#ffffff', boots: '#151515', number: '10' },
  { name: 'pro',     shirt: '#e63946', shade: '#b8222f', trim: '#ffffff', shorts: '#151515', shortsShade: '#000000', socks: '#e63946', sockStripe: '#ffffff', boots: '#22d3ee', number: '10' },
  { name: 'star',    shirt: '#ffffff', shade: '#d9e3f2', trim: '#0038b8', shorts: '#0038b8', shortsShade: '#00287f', socks: '#ffffff', sockStripe: '#0038b8', boots: '#f4b400', number: '10' },
];

/**
 * @param {string} p  id prefix (unique per instance)
 * @param {number} tier 0..3
 * @param {{skin?:string, skinShade?:string, hair?:string, hairShade?:string}} look
 */
export function kidSvg(p, tier = 0, look = {}) {
  const k = KID_KITS[tier];
  const skin = look.skin || '#f2c49b', sh = look.skinShade || '#d79c72';
  const hair = look.hair || '#5a3418', hairSh = look.hairShade || '#3b200d';
  const studs = [0, 1, 2].map((i) => `<rect x="${-14 + i * 12}" y="16" width="6" height="7" rx="2" fill="#151515"/>`).join('');
  const leg = (side) => {
    const x = side < 0 ? 205 : 295;
    return `<g id="${p}-leg${side < 0 ? 'L' : 'R'}">
      <path d="M${x - 24} 690 L${x - 20} 790 L${x + 20} 790 L${x + 24} 690 Z" fill="${skin}" ${ink()}/>
      <path d="M${x + 6} 700 L${x + 10} 785" stroke="${sh}" stroke-width="8" stroke-linecap="round"/>
      <path d="M${x - 22} 770 L${x - 22} 848 L${x + 22} 848 L${x + 22} 770 Z" fill="${k.socks}" ${ink()}/>
      <path d="M${x - 22} 784 H${x + 22} M${x - 22} 796 H${x + 22}" stroke="${k.sockStripe}" stroke-width="7"/>
      <g transform="translate(${x + side * 6} 858)">
        <path d="M-30 -14 Q-32 10 -24 16 H${side < 0 ? 24 : 40} Q${side < 0 ? 28 : 44} 4 ${side < 0 ? 18 : 30} -2 Q8 -6 6 -16 Z" transform="scale(${side} 1)" fill="${k.boots}" ${ink()}/>
        <g transform="scale(${side} 1)">${studs}</g>
        <path d="M-18 -8 L4 -8" stroke="#ffffff" stroke-width="4" opacity=".55" transform="scale(${side} 1)"/>
      </g>
    </g>`;
  };
  // Left arm drawn once; the right arm is the same drawing mirrored around x=250.
  const armDraw = (id) => `<g id="${id}">
      <path d="M150 474 Q134 540 138 598 L176 600 Q178 540 190 478 Z" fill="${skin}" ${ink()}/>
      <path d="M160 500 Q152 548 156 590" fill="none" stroke="${sh}" stroke-width="7" stroke-linecap="round"/>
      <path d="M196 368 Q150 372 136 408 L124 474 Q160 492 196 480 L204 420 Z" fill="${k.shirt}" ${ink()}/>
      <path d="M126 462 Q160 478 196 470" fill="none" stroke="${k.trim}" stroke-width="9" stroke-linecap="round"/>
      <path d="M140 420 Q150 440 146 460" fill="none" stroke="${k.shade}" stroke-width="6" stroke-linecap="round"/>
      <g transform="translate(157 600) scale(1.3)">${hand(skin, sh)}</g>
    </g>`;
  const arms = `${armDraw(`${p}-armL`)}<g transform="translate(500 0) scale(-1 1)">${armDraw(`${p}-armR`)}</g>`;
  return `
  <svg id="${p}" viewBox="0 0 500 900" width="500" height="900" overflow="visible">
    <ellipse cx="250" cy="884" rx="150" ry="20" fill="rgba(0,0,0,.22)"/>
    <g id="${p}-body">
      ${leg(-1)}${leg(1)}
      <!-- shorts -->
      <path d="M158 592 L342 592 L356 706 L264 712 L250 668 L236 712 L144 706 Z" fill="${k.shorts}" ${ink()}/>
      <path d="M300 600 L346 600 L356 704 L310 708 Z" fill="${k.shortsShade}" opacity=".8"/>
      <path d="M150 640 L146 700 M350 640 L354 700" stroke="${k.trim}" stroke-width="8" stroke-linecap="round"/>
      <!-- shirt -->
      <path d="M176 366 Q250 348 324 366 L348 420 L340 604 Q250 616 160 604 L152 420 Z" fill="${k.shirt}" ${ink()}/>
      <path d="M290 366 Q322 372 332 374 L350 410 L340 604 Q312 610 290 610 Q312 500 290 366 Z" fill="${k.shade}"/>
      <path d="M215 362 Q250 400 285 362" fill="none" stroke="${k.trim}" stroke-width="10" stroke-linecap="round"/>
      <path d="M215 362 Q250 400 285 362" fill="none" ${ink(3)}/>
      <path d="M195 470 Q205 520 196 560 M300 450 Q296 500 306 540" fill="none" stroke="${k.shade}" stroke-width="5" stroke-linecap="round"/>
      ${k.number
        ? `<text x="250" y="520" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="96" fill="${k.trim}" stroke="${'#151515'}" stroke-width="3" paint-order="stroke">${k.number}</text>`
        : `<g transform="translate(250 480)"><circle r="40" fill="#fff" ${ink(4)}/><path d="M0 -18 l17 12 -6 20 h-22 l-6 -20 z" fill="#151515"/><path d="M0 -18 V-40 M17 -6 L38 -12 M11 14 L24 32 M-11 14 L-24 32 M-17 -6 L-38 -12" stroke="#151515" stroke-width="4"/></g>`}
      ${arms}
      <!-- neck -->
      <path d="M226 322 L226 368 Q250 380 274 368 L274 322 Z" fill="${skin}" ${ink()}/>
      <path d="M226 340 Q250 356 274 340 L274 330 L226 330 Z" fill="${sh}"/>
    </g>
    <g id="${p}-head">
      <!-- ears -->
      <g><ellipse cx="146" cy="226" rx="22" ry="30" fill="${skin}" ${ink()}/><path d="M142 212 Q132 226 144 240" fill="none" stroke="${sh}" stroke-width="5" stroke-linecap="round"/></g>
      <g><ellipse cx="354" cy="226" rx="22" ry="30" fill="${skin}" ${ink()}/><path d="M358 212 Q368 226 356 240" fill="none" stroke="${sh}" stroke-width="5" stroke-linecap="round"/></g>
      <!-- face -->
      <path d="M152 196 Q150 116 250 104 Q350 116 348 196 Q352 292 296 334 Q250 356 204 334 Q148 292 152 196 Z" fill="${skin}" ${ink()}/>
      <path d="M318 150 Q346 200 334 262 Q320 310 288 334 Q322 296 324 240 Q328 190 318 150 Z" fill="${sh}" opacity=".7"/>
      <!-- hair -->
      <path d="M138 214 Q118 150 160 112 Q168 66 216 76 Q232 40 270 60 Q304 38 324 78 Q372 82 364 132 Q388 168 362 214 Q354 176 334 158 Q308 170 282 146 Q256 172 226 150 Q198 174 172 154 Q152 176 138 214 Z" fill="${hair}" ${ink()}/>
      <path d="M180 120 Q210 96 236 108 M262 92 Q292 84 316 104" fill="none" stroke="${hairSh}" stroke-width="7" stroke-linecap="round"/>
      <!-- brows -->
      <g id="${p}-brows">
        <path d="M176 172 Q206 154 236 168" fill="none" stroke="${hairSh}" stroke-width="11" stroke-linecap="round"/>
        <path d="M264 168 Q294 154 324 172" fill="none" stroke="${hairSh}" stroke-width="11" stroke-linecap="round"/>
      </g>
      <!-- eyes -->
      <g id="${p}-eyes">
        <circle cx="208" cy="214" r="37" fill="#fff" ${ink()}/><circle cx="292" cy="214" r="37" fill="#fff" ${ink()}/>
        <g id="${p}-pupils"><circle cx="213" cy="219" r="11" fill="#151515"/><circle cx="287" cy="219" r="11" fill="#151515"/>
          <circle cx="216" cy="215" r="3.5" fill="#fff"/><circle cx="290" cy="215" r="3.5" fill="#fff"/></g>
        <g id="${p}-lids" opacity="0"><path d="M171 214 A37 37 0 0 1 245 214 Z" fill="${skin}" ${ink()}/><path d="M255 214 A37 37 0 0 1 329 214 Z" fill="${skin}" ${ink()}/></g>
      </g>
      <!-- nose -->
      <path d="M252 236 Q266 258 250 266" fill="none" ${ink(4.5)}/>
      <!-- mouth -->
      <g id="${p}-mouth" transform="translate(250 284)">${mouths(`${p}-m`, { w: 44 })}</g>
    </g>
  </svg>`;
}
