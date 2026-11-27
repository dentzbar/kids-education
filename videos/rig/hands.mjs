import { INK, form, I } from './style.mjs';

// Hand shapes drawn at the wrist (0,0), the hand extending toward +y (away from the forearm).
// Thumb on the +x side. Mirrored arms mirror the hands too.
export function handShape(id, kind, skin, sh, hl = '#ffe2c7') {
  const knuckles = (y) => `<path d="M-14 ${y} v4 M-2 ${y + 2} v4 M10 ${y} v4" ${I(3)}/>`;
  switch (kind) {
    case 'fist':
      return form(`${id}-f`, 'M-24 0 Q-30 22 -24 44 Q-8 56 14 52 Q30 46 28 22 Q26 2 18 -4 Z', skin, { shade: sh, shadeD: 'M6 0 L40 0 L40 60 L6 60 Z', light: hl, lightD: 'M-22 6 Q-26 20 -22 34 L-18 34 Q-20 20 -16 8 Z', w: 5 })
        + `<path d="M-22 34 Q-4 42 18 36" ${I(3)}/>` + knuckles(42)
        + form(`${id}-ft`, 'M18 14 Q34 16 34 30 Q32 40 20 38 Z', skin, { shade: sh, shadeD: 'M24 20 L40 20 L40 44 L24 44 Z', w: 4.5 });
    case 'point':
      return form(`${id}-p`, 'M-24 0 Q-30 22 -24 44 Q-10 54 6 52 L6 96 Q12 104 20 96 L20 48 Q30 40 28 22 Q26 2 18 -4 Z', skin, { shade: sh, shadeD: 'M12 0 L40 0 L40 110 L12 110 Z', light: hl, lightD: 'M-22 6 Q-26 20 -22 34 L-18 34 Q-20 20 -16 8 Z', w: 5 })
        + `<path d="M-22 34 Q-10 42 4 40" ${I(3)}/><path d="M8 72 Q13 75 18 72" ${I(2.5)}/>`;
    case 'thumb':
      return form(`${id}-t`, 'M-26 -2 Q-32 20 -26 42 Q-10 52 12 48 Q28 42 26 20 Q24 0 16 -6 Z', skin, { shade: sh, shadeD: 'M4 -10 L40 -10 L40 60 L4 60 Z', light: hl, lightD: 'M-24 4 Q-28 18 -24 32 L-20 32 Q-22 18 -18 6 Z', w: 5 })
        + `<path d="M-24 14 Q-2 20 18 14 M-24 28 Q-2 34 18 28" ${I(3)}/>`
        + form(`${id}-tt`, 'M-6 44 Q-10 80 0 92 Q12 96 16 84 Q18 64 12 44 Z', skin, { shade: sh, shadeD: 'M6 40 L30 40 L30 100 L6 100 Z', w: 5 })
        + `<path d="M0 84 Q6 88 12 84" ${I(2.5)}/>`;
    default: { // open hand, fingers spread
      const d = 'M-20 -4 Q-30 10 -30 30 Q-34 52 -30 66 Q-27 74 -21 70 Q-18 60 -17 50 Q-16 70 -12 80 Q-7 86 -1 80 Q1 66 0 54 Q4 72 9 78 Q15 82 18 74 Q16 60 14 50 Q20 62 24 64 Q30 64 29 56 Q26 42 22 34 Q30 30 36 20 Q40 10 32 8 Q24 10 18 18 Q20 6 16 -4 Z';
      return form(`${id}-o`, d, skin, { shade: sh, shadeD: 'M0 30 Q20 30 40 10 L60 80 L0 90 Z', light: hl, lightD: 'M-26 6 Q-22 24 -26 40 L-30 40 L-30 6 Z', w: 5 })
        + `<path d="M-17 50 Q-16 44 -14 40 M0 54 Q0 46 2 42 M14 50 Q12 44 12 40" ${I(3)}/>`;
    }
  }
}

/** All hand shapes stacked; only `show` is visible (switch with opacity for animation). */
export function hands(id, skin, sh, show = 'open', hl) {
  return ['open', 'fist', 'point', 'thumb'].map((k) => `<g id="${id}-${k}" opacity="${k === show ? 1 : 0}">${handShape(`${id}-${k}`, k, skin, sh, hl)}</g>`).join('');
}
export { INK };
