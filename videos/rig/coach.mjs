import { INK, mouths, form, O, I } from './style.mjs';
import { hands } from './hands.mjs';

// Coach Kadur (המאמן כדורי): loud, warm, very Israeli. viewBox 0 0 560 1000, feet on y≈980.
// Joints: #p-lean, #p-head, #p-armL/R, #p-foreL/R, #p-handL/R (right side mirrored), #p-browL/R, #p-sweat
export const C_SHOULDER = [196, 404], C_NECK = [280, 360];

export const COACH_POSES = {
  stand:   { armL: [8, -6, 0], armR: [8, -6, 0], handL: 'open', handR: 'open' },
  lecture: { lean: 4, tilt: 7, turn: -0.35, armL: [40, -92, 0], handL: 'fist', armR: [82, 92, 0], handR: 'point', mouth: 'e', browL: -16, browR: 4, sweat: true, look: [-6, -2] },
  shout:   { lean: 8, tilt: -4, turn: 0, armL: [70, -60, 0], handL: 'open', armR: [70, -60, 0], handR: 'open', mouth: 'a', browL: 10, browR: 10, sweat: true },
  proud:   { lean: -3, tilt: -6, turn: 0.3, armL: [40, -92, 0], handL: 'fist', armR: [40, -92, 0], handR: 'fist', mouth: 'grin', browL: -8, browR: -8 },
  whistle: { lean: 0, tilt: -3, turn: 0.2, armL: [12, -8, 0], handL: 'open', armR: [26, -150, 0], handR: 'fist', mouth: 'o', browL: -12, browR: -12 },
};

export function coachSvg(p = 'coach', pose = 'stand') {
  const P = { lean: 0, tilt: 0, turn: 0, armL: [8, -6, 0], armR: [8, -6, 0], handL: 'open', handR: 'open', mouth: 'smile', browL: 0, browR: 0, sweat: false, look: [0, 0], ...(typeof pose === 'string' ? COACH_POSES[pose] : pose) };
  const skin = '#e8b18a', sh = '#c4865d', hl = '#f6cfa9', stub = '#b98a6c';
  const suit = '#1d4ed8', suitSh = '#14378f', suitHl = '#4f7bea', stripe = '#ffffff';
  const fx = P.turn * 22;

  const legDraw = (id) => `<g>
      ${form(`${id}-tr`, 'M180 700 L186 934 L258 934 L268 700 Z', suit, { shade: suitSh, shadeD: 'M236 690 L246 940 L280 940 L280 690 Z' })}
      <path d="M194 708 L198 930" stroke="${stripe}" stroke-width="9"/>
      <path d="M212 780 Q226 790 242 784 M206 860 Q222 868 240 862" ${I(3)}/>
      <g transform="translate(214 952)">
        ${form(`${id}-sh`, 'M-50 -22 Q-56 12 -44 22 L50 22 Q60 8 42 -4 Q18 -8 14 -22 Z', '#f8fafc', { shade: '#cbd5e1', shadeD: 'M-60 10 L60 10 L60 40 L-60 40 Z', w: 6 })}
        <path d="M-34 -6 H8 M-32 4 H12" stroke="#e63946" stroke-width="5"/><path d="M-4 -18 L6 -8 M-12 -16 L-2 -6" stroke="${INK}" stroke-width="3"/>
      </g></g>`;

  const armDraw = (id, side) => {
    const [a, b, c] = P[`arm${side}`];
    return `<g id="${p}-arm${side}" transform="translate(${C_SHOULDER[0]} ${C_SHOULDER[1]}) rotate(${a})">
      <g id="${p}-fore${side}" transform="translate(0 122) rotate(${b})">
        ${form(`${id}-fa`, 'M-26 -10 Q-30 60 -24 124 L22 124 Q28 60 24 -10 Z', suit, { shade: suitSh, shadeD: 'M6 -20 L40 -20 L40 130 L6 130 Z', light: suitHl, lightD: 'M-22 0 Q-26 50 -22 100 L-16 100 Q-20 50 -16 2 Z' })}
        <path d="M-24 0 Q-28 60 -22 118" fill="none" stroke="${stripe}" stroke-width="8"/>
        ${form(`${id}-cf`, 'M-26 112 Q0 122 24 112 L24 134 Q0 142 -26 134 Z', suitSh, { w: 5 })}
        <g id="${p}-hand${side}" transform="translate(0 138) rotate(${c}) scale(1.35)">${hands(`${p}-h${side}`, skin, sh, P[`hand${side}`], hl)}</g>
      </g>
      ${form(`${id}-ua`, 'M-40 -24 Q-44 60 -30 128 Q0 138 28 128 Q38 50 30 -26 Z', suit, { shade: suitSh, shadeD: 'M8 -30 L50 -30 L50 140 L8 140 Z', light: suitHl, lightD: 'M-34 -6 Q-38 40 -30 90 L-24 90 Q-30 40 -26 -4 Z' })}
      <path d="M-36 -8 Q-38 60 -28 124" fill="none" stroke="${stripe}" stroke-width="9"/>
      <path d="M-20 96 Q-4 106 14 98" ${I(3)}/>
    </g>`;
  };

  let svg = `
  <svg id="${p}" viewBox="0 0 560 1000" width="560" height="1000" overflow="visible">
    <defs><filter id="${p}-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
    <ellipse cx="280" cy="984" rx="210" ry="26" fill="rgba(0,0,0,.28)" filter="url(#${p}-soft)"/>
    <g id="${p}-lean" transform="rotate(${P.lean} 280 980)">
      <g transform="translate(-14 0)">${legDraw(`${p}-legL`)}</g><g transform="translate(574 0) scale(-1 1)">${legDraw(`${p}-legR`)}</g>
      ${form(`${p}-jk`, 'M176 390 Q280 358 384 390 Q436 470 432 570 Q440 676 386 720 Q280 750 174 720 Q120 676 128 570 Q124 470 176 390 Z', suit, {
        shade: suitSh, shadeD: 'M330 380 Q390 392 410 430 Q444 530 432 620 Q420 700 386 720 L330 744 Q384 620 330 380 Z M120 660 Q280 730 440 660 L440 770 L120 770 Z',
        light: suitHl, lightD: 'M186 410 Q150 490 158 610 L172 610 Q166 500 198 414 Z',
      })}
      <path d="M210 520 Q280 556 350 520" ${I(3)}/>
      <path d="M280 372 V732" stroke="#c9d1d9" stroke-width="7"/><path d="M280 372 V732" ${I(2.5)}/>
      <path d="M200 610 Q236 636 270 626 M290 626 Q324 636 360 610" ${I(3)}/>
      ${form(`${p}-col`, 'M226 378 L280 434 L334 378 L312 366 L280 404 L248 366 Z', '#ffffff', { w: 4 })}
      <path d="M246 392 Q262 470 300 502 M314 392 Q312 450 300 502" fill="none" stroke="#e63946" stroke-width="5"/>
      <g transform="translate(300 514) rotate(-10)">${form(`${p}-wh`, 'M-26 -12 H18 Q24 -12 24 0 V4 Q24 16 12 16 H-14 Q-28 16 -28 2 Q-28 -12 -26 -12 Z', '#d1d5db', { light: '#ffffff', lightD: 'M-22 -8 H10 V-4 H-22 Z', w: 4 })}<circle cx="-8" cy="2" r="5" fill="${INK}"/></g>
      ${armDraw(`${p}-aL`, 'L')}<g transform="translate(560 0) scale(-1 1)">${armDraw(`${p}-aR`, 'R')}</g>
      ${form(`${p}-nk`, 'M250 330 L250 386 Q280 400 310 386 L310 330 Z', skin, { shade: sh, shadeD: 'M240 320 H320 V368 Q280 382 240 368 Z', w: 6 })}
      <g id="${p}-head" transform="rotate(${P.tilt} ${C_NECK[0]} ${C_NECK[1]})">
        ${form(`${p}-earL`, `M${174 + fx * 0.6} 222 Q${138 + fx * 0.6} 216 ${138 + fx * 0.6} 252 Q${140 + fx * 0.6} 290 ${178 + fx * 0.6} 284 Z`, skin, { shade: sh, shadeD: 'M120 266 H200 V300 H120 Z', w: 6 })}
        ${form(`${p}-earR`, `M${386 + fx * 0.6} 222 Q${422 + fx * 0.6} 216 ${422 + fx * 0.6} 252 Q${420 + fx * 0.6} 290 ${382 + fx * 0.6} 284 Z`, skin, { shade: sh, shadeD: 'M360 200 H440 V300 H360 Z', w: 6 })}
        ${form(`${p}-face`, 'M170 220 Q168 118 280 110 Q392 118 390 220 Q396 318 340 356 Q280 388 220 356 Q164 318 170 220 Z', skin, {
          shade: sh, shadeD: `M${350 + fx} 160 Q${394 + fx} 230 ${376 + fx} 300 Q${360 + fx} 344 310 368 L420 380 L420 120 Z M200 336 Q280 380 360 336 L360 400 L200 400 Z`,
          light: hl, lightD: 'M196 170 Q184 210 192 250 Q200 220 212 190 Z',
          extra: Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI; const r = 70 + (i % 3) * 6; return `<circle cx="${(280 + Math.cos(a) * r * 1.05).toFixed(1)}" cy="${(326 + Math.sin(a) * r * 0.5).toFixed(1)}" r="1.8" fill="${stub}"/>`; }).join(''),
        })}
        <g id="${p}-face-feat" transform="translate(${fx} 0)">
          <path d="M200 300 Q214 318 232 322 M360 300 Q346 318 328 322" ${I(3)}/>
          <g id="${p}-browL" transform="translate(0 ${P.browL}) rotate(${P.browL * 0.5} 230 206)"><path d="M194 216 Q222 184 266 202 Q262 216 254 214 Q226 206 202 228 Z" fill="#6b7280" ${O(3)}/></g>
          <g id="${p}-browR" transform="translate(0 ${P.browR}) rotate(${-P.browR * 0.5} 330 206)"><path d="M366 216 Q338 184 294 202 Q298 216 306 214 Q334 206 358 228 Z" fill="#6b7280" ${O(3)}/></g>
          ${[['L', 236], ['R', 324]].map(([s, cx]) => `<g id="${p}-eye${s}"><g id="${p}-eye${s}-open">
            <ellipse cx="${cx}" cy="250" rx="30" ry="32" fill="#fff"/>
            <g class="${p}-pupil"><circle cx="${cx + 4}" cy="254" r="13" fill="#4b3621"/><circle cx="${cx + 4}" cy="255" r="6.5" fill="${INK}"/><circle cx="${cx + 8}" cy="249" r="4" fill="#fff"/></g>
            <path d="M${cx - 31} 252 Q${cx - 28} 214 ${cx} 216 Q${cx + 28} 214 ${cx + 31} 252" fill="none" ${O(7)}/>
            <path d="M${cx - 31} 252 Q${cx - 26} 284 ${cx} 284 Q${cx + 26} 284 ${cx + 31} 252" fill="none" ${O(4)}/>
            <path d="M${cx - 22} 294 Q${cx} 302 ${cx + 22} 294" ${I(3)}/></g>
            <g id="${p}-eye${s}-shut" opacity="0"><path d="M${cx - 28} 254 Q${cx} 236 ${cx + 28} 254" fill="none" ${O(7)}/></g></g>`).join('')}
          ${form(`${p}-nose`, 'M272 250 Q244 302 262 318 Q282 332 304 314 Q314 298 296 282 Q286 264 286 250 Z', skin, { shade: sh, shadeD: 'M290 252 Q320 302 300 332 L330 332 L330 252 Z', light: hl, lightD: 'M266 292 Q262 302 268 308 L274 302 Z', w: 5.5 })}
          <path d="M268 316 Q274 322 280 318" ${I(3)}/>
          <g id="${p}-mouth" transform="translate(280 352) scale(1.15)">${mouths(`${p}-m`, { w: 42 }, P.mouth)}</g>
          ${form(`${p}-mus`, 'M224 330 Q250 300 280 318 Q310 300 336 330 Q328 348 306 342 Q292 336 280 330 Q268 336 254 342 Q232 348 224 330 Z', '#4b5563', { shade: '#374151', shadeD: 'M280 300 L340 300 L340 360 L280 360 Z', light: '#7b8494', lightD: 'M234 324 Q250 310 268 314 Q250 318 242 328 Z', w: 5 })}
        </g>
        ${form(`${p}-hairL`, 'M172 244 Q160 200 180 174 L192 244 Z', '#9ca3af', { w: 4 })}${form(`${p}-hairR`, 'M388 244 Q400 200 380 174 L368 244 Z', '#9ca3af', { w: 4 })}
        ${form(`${p}-cap`, 'M164 190 Q166 86 280 82 Q394 86 396 190 Q280 158 164 190 Z', '#e63946', { shade: '#b8222f', shadeD: 'M320 78 Q404 100 404 200 L330 180 Q350 120 320 78 Z', light: '#f47a83', lightD: 'M200 120 Q230 94 270 90 Q236 110 214 136 Z' })}
        ${form(`${p}-bill`, 'M394 186 Q450 178 482 202 Q440 218 386 206 Z', '#c1121f', { w: 6 })}
        <g transform="translate(276 128)"><circle r="23" fill="#fff" ${O(4)}/><path d="M0 -10 l10 7 -4 12 h-12 l-4 -12 z" fill="${INK}"/></g>
        <g transform="translate(272 166) rotate(-3)">
          ${form(`${p}-sgL`, 'M-80 -14 Q-80 18 -48 18 Q-18 18 -16 -14 Z', '#1f2937', { light: '#6b7f99', lightD: 'M-72 -10 L-60 -10 L-70 8 Z', w: 5 })}
          ${form(`${p}-sgR`, 'M16 -14 Q18 18 48 18 Q80 18 80 -14 Z', '#1f2937', { light: '#6b7f99', lightD: 'M24 -10 L36 -10 L26 8 Z', w: 5 })}
          <path d="M-16 -10 Q0 -18 16 -10" fill="none" ${O(5)}/>
        </g>
        ${P.sweat ? `<g id="${p}-sweat" transform="translate(${392 + fx} 176) rotate(14)">${form(`${p}-sw`, 'M0 -22 Q16 4 12 14 Q6 24 -4 20 Q-14 14 -10 2 Z', '#9fd8ff', { light: '#ffffff', lightD: 'M-4 0 Q-6 8 -2 12 L0 4 Z', w: 4 })}</g>` : ''}
      </g>
    </g>
  </svg>`;
  if (P.look[0] || P.look[1]) svg = svg.replaceAll(`class="${p}-pupil"`, `class="${p}-pupil" transform="translate(${P.look[0]} ${P.look[1]})"`);
  return svg;
}
