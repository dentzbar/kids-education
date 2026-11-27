import { ink, hand, mouths } from './style.mjs';

// Coach Kadur (המאמן כדורי): a big-hearted Israeli coach. viewBox 0 0 560 1000, feet on y≈980.
export const COACH_PIVOTS = { head: '280 360', armL: '190 410', armR: '190 410' /* mirrored group */, body: '280 980' };

export function coachSvg(p = 'coach') {
  const skin = '#e9b48a', sh = '#c98c63';
  const suit = '#1d4ed8', suitSh = '#163a9e', stripe = '#ffffff';
  const leg = (x, side) => `<g>
      <path d="M${x - 40} 700 L${x - 34} 930 L${x + 34} 930 L${x + 40} 700 Z" fill="${suit}" ${ink()}/>
      <path d="M${x + side * 30} 706 L${x + side * 26} 928" stroke="${stripe}" stroke-width="9"/>
      <g transform="translate(${x + side * 8} 950)"><path d="M-46 -22 Q-50 14 -40 22 H44 Q54 4 34 -6 Q12 -10 10 -22 Z" transform="scale(${side} 1)" fill="#f8fafc" ${ink()}/>
      <path d="M-30 -6 H6" stroke="#e63946" stroke-width="6" transform="scale(${side} 1)"/></g>
    </g>`;
  const armDraw = (id, extra = '') => `<g id="${id}">
      <path d="M206 388 Q150 392 136 450 L116 640 Q150 660 184 648 L200 480 Z" fill="${suit}" ${ink()}/>
      <path d="M150 420 Q134 540 126 640" fill="none" stroke="${stripe}" stroke-width="9"/>
      <path d="M190 470 Q186 560 178 640" fill="none" stroke="${suitSh}" stroke-width="10" stroke-linecap="round"/>
      <path d="M114 632 Q150 650 186 640 L184 664 Q150 676 114 658 Z" fill="${suitSh}" ${ink(4)}/>
      <g transform="translate(150 668) scale(1.45)">${hand(skin, sh)}</g>${extra}
    </g>`;
  const clip = `<g transform="translate(150 760) rotate(-8) scale(-1 1)"><rect x="-56" y="-76" width="112" height="150" rx="8" fill="#b07a43" ${ink(4)}/><rect x="-46" y="-60" width="92" height="124" fill="#fff"/><rect x="-22" y="-84" width="44" height="18" rx="4" fill="#9aa5b1" ${ink(3)}/>
        <path d="M-32 -36 H30 M-32 -16 H22 M-32 4 H30 M-32 24 H12" stroke="#94a3b8" stroke-width="5"/><circle cx="18" cy="40" r="10" fill="none" stroke="#e63946" stroke-width="4"/></g>`;
  return `
  <svg id="${p}" viewBox="0 0 560 1000" width="560" height="1000" overflow="visible">
    <ellipse cx="280" cy="982" rx="190" ry="24" fill="rgba(0,0,0,.22)"/>
    <g id="${p}-body">
      ${leg(225, -1)}${leg(335, 1)}
      <!-- jacket with a proud belly -->
      <path d="M180 392 Q280 360 380 392 Q420 470 414 560 Q420 660 380 714 Q280 742 180 714 Q140 660 146 560 Q140 470 180 392 Z" fill="${suit}" ${ink()}/>
      <path d="M330 384 Q380 392 396 420 Q420 520 414 600 Q408 680 380 714 Q350 724 330 726 Q372 620 330 384 Z" fill="${suitSh}"/>
      <path d="M280 372 V724" stroke="#c9d1d9" stroke-width="6"/><path d="M280 372 V724" ${ink(2.5)}/>
      <path d="M176 400 Q160 540 182 712 M384 400 Q400 540 378 712" fill="none" stroke="${stripe}" stroke-width="9"/>
      <path d="M232 380 L280 430 L328 380" fill="#ffffff" ${ink(4)}/>
      <!-- whistle on a cord -->
      <path d="M244 392 Q262 470 300 500 M316 392 Q312 450 300 500" fill="none" stroke="#e63946" stroke-width="5"/>
      <g transform="translate(300 512) rotate(-10)"><rect x="-26" y="-12" width="44" height="28" rx="13" fill="#d1d5db" ${ink(4)}/><rect x="10" y="-12" width="26" height="13" rx="4" fill="#d1d5db" ${ink(4)}/><circle cx="-8" cy="2" r="5" fill="#151515"/></g>
      ${armDraw(`${p}-armL`)}<g transform="translate(560 0) scale(-1 1)">${armDraw(`${p}-armR`, clip)}</g>
      <path d="M252 330 L252 384 Q280 396 308 384 L308 330 Z" fill="${skin}" ${ink()}/>
    </g>
    <g id="${p}-head">
      <g><ellipse cx="162" cy="250" rx="24" ry="34" fill="${skin}" ${ink()}/><ellipse cx="398" cy="250" rx="24" ry="34" fill="${skin}" ${ink()}/></g>
      <path d="M170 220 Q168 120 280 112 Q392 120 390 220 Q396 316 340 352 Q280 382 220 352 Q164 316 170 220 Z" fill="${skin}" ${ink()}/>
      <path d="M356 170 Q388 230 372 290 Q358 334 326 356 Q364 310 366 250 Q368 200 356 170 Z" fill="${sh}" opacity=".7"/>
      <!-- grey side hair -->
      <path d="M168 238 Q160 196 178 176 L186 236 Z M392 238 Q400 196 382 176 L374 236 Z" fill="#9ca3af" ${ink(4)}/>
      <!-- cap -->
      <path d="M168 188 Q170 92 280 88 Q390 92 392 188 Q280 160 168 188 Z" fill="#e63946" ${ink()}/>
      <path d="M392 188 Q440 186 470 204 Q430 214 384 204 Z" fill="#c1121f" ${ink()}/>
      <g transform="translate(280 134)"><circle r="22" fill="#fff" ${ink(4)}/><path d="M0 -10 l10 7 -4 12 h-12 l-4 -12 z" fill="#151515"/></g>
      <!-- bushy brows -->
      <g id="${p}-brows"><path d="M198 212 Q230 192 262 208" fill="none" stroke="#6b7280" stroke-width="15" stroke-linecap="round"/><path d="M298 208 Q330 192 362 212" fill="none" stroke="#6b7280" stroke-width="15" stroke-linecap="round"/></g>
      <g id="${p}-eyes">
        <ellipse cx="236" cy="246" rx="30" ry="33" fill="#fff" ${ink()}/><ellipse cx="324" cy="246" rx="30" ry="33" fill="#fff" ${ink()}/>
        <g id="${p}-pupils"><circle cx="240" cy="250" r="9" fill="#151515"/><circle cx="320" cy="250" r="9" fill="#151515"/></g>
        <g id="${p}-lids" opacity="0"><path d="M206 246 A30 33 0 0 1 266 246 Z" fill="${skin}" ${ink()}/><path d="M294 246 A30 33 0 0 1 354 246 Z" fill="${skin}" ${ink()}/></g>
      </g>
      <!-- big nose -->
      <path d="M276 250 Q252 300 268 312 Q284 322 300 306" fill="${skin}" ${ink(5)}/>
      <!-- mouth under the moustache -->
      <g id="${p}-mouth" transform="translate(280 336)">${mouths(`${p}-m`, { w: 40 })}</g>
      <!-- moustache -->
      <path d="M232 318 Q256 296 280 312 Q304 296 328 318 Q312 336 280 322 Q248 336 232 318 Z" fill="#4b5563" ${ink(4)}/>
    </g>
  </svg>`;
}
