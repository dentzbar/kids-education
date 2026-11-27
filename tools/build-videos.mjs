// Builds HyperFrames compositions for the "Coach Kadur" episodes.
//
//   node tools/build-videos.mjs            # all episodes in videos/episodes/
//   node tools/build-videos.mjs 1 2        # only these
//
// Input:  videos/episodes/soccer-NN.mjs   (the episode script: lines, board diagrams, actions)
// Output: videos/soccer-NN/index.html     (a normal HyperFrames project, editable in Studio)
// Then:   cd videos/soccer-NN && npx hyperframes check && npx hyperframes render -o ../out/soccer-NN.mp4
//
// Voice: if videos/assets/voice/soccer-NN/<beat>.mp3 exists (HeyGen TTS), it is placed on the
// beat and the beat is stretched to fit it (the voice is the clock).
import { readdirSync, writeFileSync, existsSync, mkdirSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const VID = join(ROOT, 'videos');
const W = 1920, H = 1080, FPS = 30;

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const r2 = (n) => Math.round(n * 100) / 100;
const words = (s) => String(s || '').replace(/\*\*/g, '').trim().split(/\s+/).filter(Boolean).length;
/** "**key** word" → spans, the **key** word in the accent colour */
function richWords(s, cls) {
  // one span per whitespace-separated word; **…** marks accent text (may sit inside a word, e.g. "**גול**!")
  let accent = false;
  return String(s).trim().split(/\s+/).map((w) => {
    let inner = '', any = false;
    for (const part of w.split(/(\*\*)/)) {
      if (part === '**') { accent = !accent; continue; }
      if (!part) continue;
      inner += accent ? `<span class="key">${esc(part)}</span>` : esc(part);
      any = any || accent;
    }
    return `<span class="${cls}">${inner}</span>`;
  }).join(' ');
}
function audioDuration(file) {
  try {
    return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim());
  } catch { return 0; }
}

// ---------------------------------------------------------------- icons (drawn SVG, centred on 0,0, ~100 px)
const ICON = {
  ball: `<circle r="46" fill="#fff" stroke="#1b2a24" stroke-width="5"/><path d="M0 -20 L19 -6 L12 16 L-12 16 L-19 -6 Z" fill="#1b2a24"/><path d="M0 -20 V-46 M19 -6 L43 -15 M12 16 L27 38 M-12 16 L-27 38 M-19 -6 L-43 -15" stroke="#1b2a24" stroke-width="5"/>`,
  whistle: `<rect x="-44" y="-18" width="60" height="40" rx="18" fill="#c9d1d9" stroke="#1b2a24" stroke-width="5"/><rect x="10" y="-18" width="38" height="18" rx="4" fill="#c9d1d9" stroke="#1b2a24" stroke-width="5"/><circle cx="-18" cy="2" r="8" fill="#1b2a24"/>`,
  cardY: `<rect x="-30" y="-44" width="60" height="88" rx="8" fill="#ffd60a" stroke="#1b2a24" stroke-width="5" transform="rotate(8)"/>`,
  cardR: `<rect x="-30" y="-44" width="60" height="88" rx="8" fill="#e63946" stroke="#1b2a24" stroke-width="5" transform="rotate(8)"/>`,
  flag: `<line x1="-30" y1="-44" x2="-30" y2="48" stroke="#1b2a24" stroke-width="7" stroke-linecap="round"/><path d="M-30 -44 H38 V2 H-30 Z" fill="#ffb703" stroke="#1b2a24" stroke-width="5"/><path d="M-30 -44 L38 2 M38 -44 L-30 2" stroke="#e63946" stroke-width="6"/>`,
  clock: `<circle r="46" fill="#fff" stroke="#1b2a24" stroke-width="6"/><path d="M0 0 V-30 M0 0 L22 10" stroke="#1b2a24" stroke-width="7" stroke-linecap="round"/><rect x="-10" y="-62" width="20" height="12" rx="3" fill="#1b2a24"/>`,
  stopwatch: `<circle r="44" cy="6" fill="#fff" stroke="#1b2a24" stroke-width="6"/><path d="M0 6 V-22" stroke="#e63946" stroke-width="7" stroke-linecap="round"/><rect x="-10" y="-56" width="20" height="14" rx="3" fill="#1b2a24"/>`,
  goal: `<path d="M-56 40 V-36 H56 V40" fill="none" stroke="#1b2a24" stroke-width="7"/><path d="M-50 -30 H50 M-50 -10 H50 M-50 10 H50 M-50 30 H50 M-30 -36 V40 M-10 -36 V40 M10 -36 V40 M30 -36 V40" stroke="#9aa5b1" stroke-width="2.5"/>`,
  glove: `<path d="M-30 44 V-6 Q-44 -20 -36 -30 Q-28 -36 -20 -24 V-40 Q-20 -50 -10 -50 Q0 -50 0 -40 V-46 Q0 -56 10 -56 Q20 -56 20 -46 V-38 Q22 -46 30 -44 Q38 -42 36 -32 V24 Q36 44 16 44 Z" fill="#2bb673" stroke="#1b2a24" stroke-width="5"/><rect x="-32" y="26" width="70" height="20" rx="6" fill="#ffb703" stroke="#1b2a24" stroke-width="5"/>`,
  trophy: `<path d="M-30 -44 H30 L24 6 Q0 26 -24 6 Z" fill="#f4b400" stroke="#1b2a24" stroke-width="5"/><path d="M-30 -36 Q-52 -34 -44 -14 Q-38 -4 -24 -6 M30 -36 Q52 -34 44 -14 Q38 -4 24 -6" fill="none" stroke="#1b2a24" stroke-width="5"/><rect x="-8" y="18" width="16" height="16" fill="#c98f00"/><rect x="-26" y="32" width="52" height="16" rx="4" fill="#7a5a00" stroke="#1b2a24" stroke-width="4"/>`,
  boot: `<path d="M-40 -30 H4 V2 Q30 4 44 16 Q50 30 36 32 H-40 Z" fill="#1b2a24"/><path d="M-30 34 v8 M-10 34 v8 M10 34 v8 M30 34 v8" stroke="#1b2a24" stroke-width="7"/><path d="M-30 -14 H0 M-30 -2 H0" stroke="#ffb703" stroke-width="5"/>`,
  socks: `<path d="M-22 -48 H14 V18 Q40 18 42 34 Q42 46 26 46 H-22 Z" fill="#fff" stroke="#1b2a24" stroke-width="5"/><rect x="-22" y="-36" width="36" height="9" fill="#2f80ed"/><rect x="-22" y="-20" width="36" height="9" fill="#2f80ed"/>`,
  badge: `<circle r="40" fill="#2bb673" stroke="#1b2a24" stroke-width="5"/><path d="M-20 0 L-6 14 L22 -14" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26 34 L-36 60 L-16 52 L-8 70 L0 40 M26 34 L36 60 L16 52 L8 70 L0 40" fill="#e63946" stroke="#1b2a24" stroke-width="4"/>`,
  star: `<path d="M0 -48 L14 -14 L50 -12 L22 10 L32 46 L0 26 L-32 46 L-22 10 L-50 -12 L-14 -14 Z" fill="#ffb703" stroke="#1b2a24" stroke-width="5" stroke-linejoin="round"/>`,
  wristband: `<ellipse rx="44" ry="26" fill="#ffb703" stroke="#1b2a24" stroke-width="5"/><ellipse rx="26" ry="12" fill="#8fd3ff" stroke="#1b2a24" stroke-width="4"/>`,
  armband: `<rect x="-48" y="-24" width="96" height="48" rx="10" fill="#f4b400" stroke="#1b2a24" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="44" fill="#1b2a24">C</text>`,
  scarf: `<path d="M-50 -20 Q0 10 50 -20 L54 0 Q0 30 -54 0 Z" fill="#e63946" stroke="#1b2a24" stroke-width="4"/><rect x="18" y="0" width="24" height="54" fill="#e63946" stroke="#1b2a24" stroke-width="4"/><path d="M18 18 H42 M18 34 H42" stroke="#fff" stroke-width="6"/>`,
  medal: `<path d="M-20 -50 L0 -6 L20 -50" fill="none" stroke="#2f80ed" stroke-width="10"/><circle cy="18" r="30" fill="#f4b400" stroke="#1b2a24" stroke-width="5"/><path d="M0 4 L5 14 L16 15 L8 22 L10 33 L0 27 L-10 33 L-8 22 L-16 15 L-5 14 Z" fill="#fff"/>`,
  ticket: `<path d="M-56 -30 H56 V-10 Q46 0 56 10 V30 H-56 V10 Q-46 0 -56 -10 Z" fill="#ffb703" stroke="#1b2a24" stroke-width="5"/><path d="M20 -30 V30" stroke="#1b2a24" stroke-width="4" stroke-dasharray="6 6"/><circle cx="-18" r="12" fill="#fff" stroke="#1b2a24" stroke-width="4"/>`,
  israel: `<rect x="-56" y="-38" width="112" height="76" rx="4" fill="#fff" stroke="#1b2a24" stroke-width="4"/><rect x="-56" y="-30" width="112" height="10" fill="#0038b8"/><rect x="-56" y="20" width="112" height="10" fill="#0038b8"/><path d="M0 -16 L14 8 H-14 Z M0 16 L14 -8 H-14 Z" fill="none" stroke="#0038b8" stroke-width="4"/>`,
  shirt: `<path d="M-24 -46 Q0 -36 24 -46 L54 -26 L42 -4 L30 -12 V48 H-30 V-12 L-42 -4 L-54 -26 Z" fill="#2f80ed" stroke="#1b2a24" stroke-width="5"/>`,
  check: `<circle r="44" fill="#2bb673"/><path d="M-20 0 L-6 16 L24 -16" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: `<circle r="44" fill="#e63946"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`,
  hand: `<path d="M-24 44 V-4 L-36 -24 Q-40 -34 -30 -36 L-20 -20 V-44 Q-20 -52 -12 -52 Q-4 -52 -4 -44 V-20 V-50 Q-4 -58 4 -58 Q12 -58 12 -50 V-20 V-44 Q12 -52 20 -52 Q28 -52 28 -44 V-14 V-34 Q28 -40 34 -40 Q40 -40 40 -34 V16 Q40 44 16 44 Z" fill="#f1c27d" stroke="#1b2a24" stroke-width="5"/>`,
  foot: `<path d="M-40 -6 Q-40 -40 -10 -40 Q20 -40 30 -16 Q48 -10 48 10 Q48 30 20 30 H-30 Q-40 30 -40 16 Z" fill="#1b2a24"/>`,
  tv: `<rect x="-60" y="-42" width="120" height="78" rx="8" fill="#1b2a24"/><rect x="-50" y="-34" width="100" height="62" rx="4" fill="#3fae5a"/><text y="8" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="30" fill="#fff">VAR</text><path d="M-20 36 L-30 52 M20 36 L30 52" stroke="#1b2a24" stroke-width="6"/>`,
  map: `<path d="M-56 -36 L-20 -46 L20 -36 L56 -46 V38 L20 48 L-20 38 L-56 48 Z" fill="#9fd3f5" stroke="#1b2a24" stroke-width="5"/><path d="M-36 -20 Q-20 -30 -4 -14 Q10 0 -6 14 Q-24 24 -36 8 Z M14 -10 Q30 -24 44 -8 Q48 14 30 20 Q16 16 14 -10" fill="#7ccf8a" stroke="#1b2a24" stroke-width="3"/>`,
  people: `<circle cx="-24" cy="-20" r="16" fill="#2f80ed"/><rect x="-42" y="0" width="36" height="44" rx="14" fill="#2f80ed"/><circle cx="24" cy="-20" r="16" fill="#e63946"/><rect x="6" y="0" width="36" height="44" rx="14" fill="#e63946"/>`,
};
const icon = (name, x, y, s = 1, id = '') => `<g ${id ? `id="${id}"` : ''} transform="translate(${x} ${y}) scale(${s})">${ICON[name] || ICON.ball}</g>`;

// ---------------------------------------------------------------- the kid (matches core/js/Character.js), 300 x 520, feet at y 505
const KITS = [
  { shirt: '#ff8a3d', trim: '#ffffff', shorts: '#2d3a8c', socks: '#ffffff', boots: '#8a8f98' },
  { shirt: '#2f80ed', trim: '#ffffff', shorts: '#ffffff', socks: '#2f80ed', boots: '#1b1b1b' },
  { shirt: '#e63946', trim: '#ffffff', shorts: '#1b1b1b', socks: '#e63946', boots: '#22d3ee' },
  { shirt: '#ffffff', trim: '#0038b8', shorts: '#0038b8', socks: '#ffffff', boots: '#f4b400' },
];
function kidSvg(tier, p) {
  const k = KITS[tier];
  const skin = '#f1c27d', hair = '#3b2414';
  const headR = [66, 62, 58, 56][tier];
  const long = tier >= 1;
  return `
  <svg id="${p}" viewBox="0 0 300 520" width="300" height="520" overflow="visible">
    <ellipse cx="150" cy="510" rx="80" ry="12" fill="rgba(0,0,0,.18)"/>
    <g id="${p}-legL"><rect x="112" y="300" width="28" height="190" rx="13" fill="${skin}"/><rect x="110" y="${long ? 380 : 450}" width="32" height="${long ? 108 : 38}" rx="10" fill="${k.socks}" stroke="rgba(0,0,0,.15)" stroke-width="2"/><ellipse cx="122" cy="494" rx="30" ry="15" fill="${k.boots}"/></g>
    <g id="${p}-legR"><rect x="160" y="300" width="28" height="190" rx="13" fill="${skin}"/><rect x="158" y="${long ? 380 : 450}" width="32" height="${long ? 108 : 38}" rx="10" fill="${k.socks}" stroke="rgba(0,0,0,.15)" stroke-width="2"/><ellipse cx="178" cy="494" rx="30" ry="15" fill="${k.boots}"/></g>
    <path d="M100 270 H200 L204 350 H160 L150 320 L140 350 H96 Z" fill="${k.shorts}" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
    <g id="${p}-armL"><rect x="62" y="186" width="26" height="128" rx="13" fill="${skin}"/><path d="M60 180 H92 V230 H60 Z" fill="${k.shirt}" stroke="rgba(0,0,0,.12)" stroke-width="2"/></g>
    <g id="${p}-armR"><rect x="212" y="186" width="26" height="128" rx="13" fill="${skin}"/><path d="M208 180 H240 V230 H208 Z" fill="${k.shirt}" stroke="rgba(0,0,0,.12)" stroke-width="2"/></g>
    <path d="M86 178 Q150 160 214 178 L206 288 H94 Z" fill="${k.shirt}" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
    <path d="M128 172 Q150 192 172 172" fill="none" stroke="${k.trim}" stroke-width="8" stroke-linecap="round"/>
    ${tier === 0
      ? `<circle cx="150" cy="230" r="24" fill="#fff" stroke="#222" stroke-width="3"/><path d="M150 213 l11 8 -4 13 h-14 l-4 -13 z" fill="#222"/>`
      : `<text x="150" y="258" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="64" fill="${k.trim}">10</text>`}
    <g id="${p}-head">
      <rect x="138" y="${110 + headR - 14}" width="24" height="30" fill="${skin}"/>
      <circle cx="150" cy="110" r="${headR}" fill="${skin}"/>
      <circle cx="${150 - headR}" cy="116" r="12" fill="${skin}"/><circle cx="${150 + headR}" cy="116" r="12" fill="${skin}"/>
      <path d="M${150 - headR} 112 Q${150 - headR - 4} ${110 - headR - 8} 150 ${110 - headR - 4} Q${150 + headR + 4} ${110 - headR - 8} ${150 + headR} 112 Q${150 + headR - 14} 78 150 82 Q${150 - headR + 14} 78 ${150 - headR} 112 Z" fill="${hair}"/>
      <g id="${p}-eyes"><circle cx="${150 - headR * 0.36}" cy="118" r="${[10, 9, 8, 8][tier]}" fill="#1b1b1b"/><circle cx="${150 + headR * 0.36}" cy="118" r="${[10, 9, 8, 8][tier]}" fill="#1b1b1b"/>
      <circle cx="${150 - headR * 0.36 + 3}" cy="115" r="3" fill="#fff"/><circle cx="${150 + headR * 0.36 + 3}" cy="115" r="3" fill="#fff"/></g>
      <circle cx="${150 - headR * 0.6}" cy="140" r="9" fill="#ff7b7b" opacity=".35"/><circle cx="${150 + headR * 0.6}" cy="140" r="9" fill="#ff7b7b" opacity=".35"/>
      <path d="M134 142 Q150 160 166 142" fill="none" stroke="#1b1b1b" stroke-width="5" stroke-linecap="round"/>
    </g>
  </svg>`;
}

// ---------------------------------------------------------------- Coach Kadur, 340 x 400, feet at y 392
const KADUR = `
  <svg id="kadur" viewBox="0 0 340 400" width="340" height="400" overflow="visible">
    <ellipse cx="170" cy="392" rx="90" ry="12" fill="rgba(0,0,0,.18)"/>
    <g id="kadur-legs"><rect x="122" y="300" width="18" height="70" rx="8" fill="#1b2a24"/><rect x="200" y="300" width="18" height="70" rx="8" fill="#1b2a24"/>
      <ellipse cx="124" cy="378" rx="28" ry="14" fill="#1b2a24"/><ellipse cx="216" cy="378" rx="28" ry="14" fill="#1b2a24"/></g>
    <g id="kadur-armL"><path d="M58 210 Q20 230 16 270" fill="none" stroke="#1b2a24" stroke-width="14" stroke-linecap="round"/><circle cx="16" cy="276" r="20" fill="#fff" stroke="#1b2a24" stroke-width="5"/></g>
    <g id="kadur-armR"><path d="M282 210 Q320 230 324 270" fill="none" stroke="#1b2a24" stroke-width="14" stroke-linecap="round"/><circle cx="324" cy="276" r="20" fill="#fff" stroke="#1b2a24" stroke-width="5"/></g>
    <g id="kadur-body">
      <circle cx="170" cy="200" r="125" fill="#ffffff" stroke="#1b2a24" stroke-width="8"/>
      <path d="M170 262 l26 19 -10 31 h-32 l-10 -31 z" fill="#1b2a24"/>
      <path d="M68 170 l28 -6 10 26 -18 20 -26 -10 z M272 170 l-28 -6 -10 26 18 20 26 -10 z" fill="#1b2a24"/>
      <path d="M170 262 V230 M196 281 L230 270 M144 281 L110 270" stroke="#1b2a24" stroke-width="5"/>
      <g id="kadur-eyes">
        <ellipse cx="132" cy="176" rx="30" ry="36" fill="#fff" stroke="#1b2a24" stroke-width="6"/><ellipse cx="208" cy="176" rx="30" ry="36" fill="#fff" stroke="#1b2a24" stroke-width="6"/>
        <g id="kadur-pupils"><circle cx="140" cy="182" r="14" fill="#1b2a24"/><circle cx="216" cy="182" r="14" fill="#1b2a24"/><circle cx="145" cy="176" r="5" fill="#fff"/><circle cx="221" cy="176" r="5" fill="#fff"/></g>
      </g>
      <path id="kadur-brows" d="M100 128 Q130 112 158 128 M182 128 Q210 112 240 128" fill="none" stroke="#1b2a24" stroke-width="9" stroke-linecap="round"/>
      <g id="kadur-mouth"><path d="M138 232 Q170 270 202 232 Z" fill="#7a1f2b" stroke="#1b2a24" stroke-width="6" stroke-linejoin="round"/><path d="M152 248 Q170 258 188 248" fill="none" stroke="#ff7b8a" stroke-width="8" stroke-linecap="round"/></g>
      <path d="M100 98 Q170 40 240 98 L250 112 Q170 84 90 112 Z" fill="#e63946" stroke="#1b2a24" stroke-width="6" stroke-linejoin="round"/>
      <path d="M232 104 Q290 104 300 120 Q260 124 236 116 Z" fill="#c1121f" stroke="#1b2a24" stroke-width="5"/>
      <path d="M118 300 Q170 330 222 300" fill="none" stroke="#1b2a24" stroke-width="3"/>
      <g transform="translate(206 318) rotate(-12)"><rect x="-22" y="-10" width="40" height="24" rx="11" fill="#c9d1d9" stroke="#1b2a24" stroke-width="4"/><rect x="12" y="-10" width="22" height="11" rx="3" fill="#c9d1d9" stroke="#1b2a24" stroke-width="4"/></g>
    </g>
  </svg>`;

// ---------------------------------------------------------------- board diagrams (viewBox 0 0 760 520)
const BW = 760, BH = 520;
function pitchDiagram(spec, id) {
  // top-down pitch in meters scaled into the board
  const s = 6.6, ox = (BW - 105 * s) / 2, oy = (BH - 68 * s) / 2;
  const X = (m) => r2(ox + m * s), Y = (m) => r2(oy + m * s);
  const L = `fill="none" stroke="#fff" stroke-width="4"`;
  let g = `<rect x="${X(-3)}" y="${Y(-3)}" width="${111 * s}" height="${74 * s}" rx="14" fill="#3fae5a"/>`;
  for (let i = 0; i < 8; i++) g += `<rect x="${X(i * 13.125)}" y="${Y(0)}" width="${6.56 * s}" height="${68 * s}" fill="#369c4f"/>`;
  g += `<rect x="${X(0)}" y="${Y(0)}" width="${105 * s}" height="${68 * s}" ${L}/><line x1="${X(52.5)}" y1="${Y(0)}" x2="${X(52.5)}" y2="${Y(68)}" stroke="#fff" stroke-width="4"/>
    <circle cx="${X(52.5)}" cy="${Y(34)}" r="${9.15 * s}" ${L}/>
    <rect x="${X(0)}" y="${Y(13.84)}" width="${16.5 * s}" height="${40.32 * s}" ${L}/><rect x="${X(88.5)}" y="${Y(13.84)}" width="${16.5 * s}" height="${40.32 * s}" ${L}/>
    <rect x="${X(0)}" y="${Y(24.84)}" width="${5.5 * s}" height="${18.32 * s}" ${L}/><rect x="${X(99.5)}" y="${Y(24.84)}" width="${5.5 * s}" height="${18.32 * s}" ${L}/>
    <rect x="${X(-2)}" y="${Y(30.34)}" width="${2 * s}" height="${7.32 * s}" fill="#fff"/><rect x="${X(105)}" y="${Y(30.34)}" width="${2 * s}" height="${7.32 * s}" fill="#fff"/>`;
  const parts = [];
  (spec.zones || []).forEach((z, i) => {
    const c = z.color || '#ffb703';
    let shape = '';
    if (z.rect) shape = `<rect x="${X(z.rect[0])}" y="${Y(z.rect[1])}" width="${z.rect[2] * s}" height="${z.rect[3] * s}" rx="6" fill="${c}" fill-opacity=".55" stroke="${c}" stroke-width="5"/>`;
    if (z.circle) shape = `<circle cx="${X(z.circle[0])}" cy="${Y(z.circle[1])}" r="${z.circle[2] * s}" fill="${c}" fill-opacity=".55" stroke="${c}" stroke-width="5"/>`;
    parts.push(`<g id="${id}-z${i}">${shape}</g>`);
  });
  (spec.tokens || []).forEach((t, i) => {
    const col = { a: '#2f80ed', b: '#e63946', gk: '#ffb703', ref: '#1b2a24' }[t.t || 'a'];
    parts.push(`<g id="${id}-t${i}" transform="translate(${X(t.x)} ${Y(t.y)})"><circle r="26" fill="${col}" stroke="#fff" stroke-width="4"/>${t.num != null ? `<text y="10" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="28" fill="#fff">${t.num}</text>` : ''}</g>`);
  });
  if (spec.ball) parts.push(`<g id="${id}-ball" transform="translate(${X(spec.ball[0])} ${Y(spec.ball[1])}) scale(.3)">${ICON.ball}</g>`);
  (spec.arrows || []).forEach((a, i) => {
    const [x0, y0] = [X(a[0]), Y(a[1])], [x1, y1] = [X(a[2]), Y(a[3])];
    const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    parts.push(`<g id="${id}-a${i}"><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#ffffff" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/><path d="M0 0 L-22 -12 L-22 12 Z" fill="#fff" transform="translate(${x1} ${y1}) rotate(${r2(ang)})"/></g>`);
  });
  return { svg: g + parts.join(''), items: parts.map((_, i) => i) };
}
function clockDiagram(spec, id) {
  const segs = spec.segs; const full = spec.full || 90;
  const cx = 380, cy = 260, R = 190;
  let g = `<circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="#fff" stroke="#1b2a24" stroke-width="10"/>`;
  const C = 2 * Math.PI * (R / 2);
  segs.forEach(([a, b, col], i) => {
    const len = ((b - a) / full) * C, off = (a / full) * C;
    g += `<circle id="${id}-s${i}" cx="${cx}" cy="${cy}" r="${R / 2}" fill="none" stroke="${col}" stroke-width="${R}" stroke-dasharray="${r2(len)} ${r2(C)}" stroke-dashoffset="${r2(-off)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  });
  for (let m = 0; m < 12; m++) { const a = m / 12 * 2 * Math.PI; g += `<line x1="${r2(cx + (R + 2) * Math.sin(a))}" y1="${r2(cy - (R + 2) * Math.cos(a))}" x2="${r2(cx + (R + 14) * Math.sin(a))}" y2="${r2(cy - (R + 14) * Math.cos(a))}" stroke="#1b2a24" stroke-width="6"/>`; }
  g += `<g id="${id}-hand"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - R + 10}" stroke="#1b2a24" stroke-width="12" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="16" fill="#1b2a24"/></g>`;
  (spec.labels || []).forEach((l, i) => { g += `<g id="${id}-l${i}"><text x="${l.x}" y="${l.y}" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="54" fill="#1b2a24" stroke="#fff" stroke-width="10" paint-order="stroke">${esc(l.text)}</text></g>`; });
  return { svg: g, segs: segs.length, labels: (spec.labels || []).length, total: spec.total || full, full, cx, cy };
}
function boardContent(b, id) {
  // returns { svg, anim(tl, t) -> string of GSAP lines }
  if (b.pitch) {
    const d = pitchDiagram(b.pitch, id);
    const lines = [];
    const sel = [...(b.pitch.zones || []).map((_, i) => `#${id}-z${i}`), ...(b.pitch.tokens || []).map((_, i) => `#${id}-t${i}`), ...(b.pitch.ball ? [`#${id}-ball`] : []), ...(b.pitch.arrows || []).map((_, i) => `#${id}-a${i}`)];
    sel.forEach((s, i) => lines.push(`tl.fromTo("${s}", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" }, T + ${r2(0.5 + i * 0.15)});`));
    (b.pitch.moves || []).forEach((m) => lines.push(`tl.fromTo("#${id}-${m.what}", { x: 0, y: 0 }, { x: ${m.dx * 6.6}, y: ${m.dy * 6.6}, duration: ${m.dur || 0.8}, ease: "power2.inOut" }, T + ${m.at});`));
    return { svg: d.svg, lines };
  }
  if (b.clock) {
    const d = clockDiagram(b.clock, id);
    const lines = [];
    for (let i = 0; i < d.segs; i++) lines.push(`tl.fromTo("#${id}-s${i}", { opacity: 0 }, { opacity: 1, duration: 0.3 }, T + ${r2(0.4 + i * 1.0)});`);
    lines.push(`tl.fromTo("#${id}-hand", { rotation: 0, svgOrigin: "${d.cx} ${d.cy}" }, { rotation: ${r2((d.total / d.full) * 360)}, svgOrigin: "${d.cx} ${d.cy}", duration: ${r2(Math.max(1.6, d.segs * 1.0))}, ease: "none" }, T + 0.4);`);
    for (let i = 0; i < d.labels; i++) lines.push(`tl.fromTo("#${id}-l${i}", { opacity: 0, scale: 0.6, svgOrigin: "380 260" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" }, T + ${r2(0.8 + i * 1.0)});`);
    return { svg: d.svg, lines };
  }
  if (b.icons) {
    const n = b.icons.length;
    const gap = BW / (n + 1);
    let svg = '';
    const lines = [];
    b.icons.forEach((ic, i) => {
      const name = typeof ic === 'string' ? ic : ic.icon;
      const label = typeof ic === 'string' ? '' : ic.label;
      const x = r2(gap * (i + 1)), y = label ? 220 : 260;
      const s = n <= 2 ? 2.1 : n === 3 ? 1.7 : 1.3;
      svg += `<g id="${id}-i${i}">${icon(name, x, y, s)}${label ? `<text x="${x}" y="${y + 70 * s}" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="${n <= 2 ? 52 : 40}" fill="#1b2a24">${esc(label)}</text>` : ''}</g>`;
      lines.push(`tl.fromTo("#${id}-i${i}", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.7)" }, T + ${r2(0.5 + i * 0.35)});`);
    });
    return { svg, lines };
  }
  if (b.compare) {
    let svg = `<line x1="380" y1="40" x2="380" y2="480" stroke="#c9d1d9" stroke-width="6" stroke-dasharray="16 12"/>`;
    const lines = [];
    b.compare.forEach((c, i) => {
      const x = i ? 570 : 190;
      svg += `<g id="${id}-c${i}">${icon(c.icon, x, 220, 2)}<text x="${x}" y="420" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="44" fill="#1b2a24">${esc(c.label || '')}</text></g>`;
      svg += `<g id="${id}-m${i}">${icon(c.ok ? 'check' : 'cross', x + 110, 90, 1)}</g>`;
      lines.push(`tl.fromTo("#${id}-c${i}", { opacity: 0 }, { opacity: 1, duration: 0.3 }, T + ${r2(0.4 + i * 0.9)});`);
      lines.push(`tl.fromTo("#${id}-m${i}", { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, T + ${r2(0.9 + i * 0.9)});`);
    });
    return { svg, lines };
  }
  if (b.text) {
    const svg = `<g id="${id}-txt"><text x="380" y="${b.sub ? 270 : 320}" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="${b.size || 230}" fill="${b.color || '#1b2a24'}">${esc(b.text)}</text>${b.sub ? `<text x="380" y="420" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="64" fill="#4d6158">${esc(b.sub)}</text>` : ''}</g>`;
    return { svg, lines: [`tl.fromTo("#${id}-txt", { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, T + 0.4);`] };
  }
  if (b.svg) return { svg: b.svg, lines: b.lines || [] }; // escape hatch for custom diagrams
  return { svg: '', lines: [] };
}

// ---------------------------------------------------------------- stadium set (world, 3 screens)
function worldSvg() {
  const WW = W * 3;
  let crowd = '';
  const cols = ['#ffb703', '#e63946', '#ffffff', '#2f80ed', '#ff8a3d'];
  for (let x = 10; x < WW; x += 34) for (let row = 0; row < 4; row++) {
    const c = cols[(x * 7 + row * 13) % cols.length];
    crowd += `<circle cx="${x + (row % 2) * 17}" cy="${372 + row * 34}" r="11" fill="${c}"/>`;
  }
  let stripes = '';
  for (let x = 0; x < WW; x += 320) stripes += `<rect x="${x}" y="530" width="160" height="550" fill="#369c4f"/>`;
  return `
  <svg viewBox="0 0 ${WW} ${H}" width="${WW}" height="${H}" data-layout-ignore>
    <rect width="${WW}" height="${H}" fill="#8fd3ff"/>
    <g fill="#ffffff"><path d="M260 150 q40 -60 100 -30 q50 -40 100 10 q50 0 40 40 h-260 q-20 -20 20 -20z"/><path d="M1500 110 q40 -50 90 -20 q40 -30 80 10 q40 0 30 34 h-220 q-10 -24 20 -24z"/><path d="M3300 160 q40 -60 100 -30 q50 -40 100 10 q50 0 40 40 h-260 q-20 -20 20 -20z"/><path d="M4700 100 q40 -50 90 -20 q40 -30 80 10 q40 0 30 34 h-220 q-10 -24 20 -24z"/></g>
    <rect x="0" y="342" width="${WW}" height="160" fill="#2c4a74"/>${crowd}
    <rect x="0" y="496" width="${WW}" height="34" fill="#1d3557"/>
    <g font-family="Rubik" font-weight="900" font-size="26" fill="#ffb703">${[300, 1300, 2300, 3300, 4300, 5300].map((x) => `<text x="${x}" y="522">KIDS · EDUCATION · כדורגל</text>`).join('')}</g>
    <rect x="0" y="530" width="${WW}" height="550" fill="#3fae5a"/>${stripes}
    <rect x="0" y="610" width="${WW}" height="10" fill="#fff" opacity=".9"/>
    <!-- bench area -->
    <g transform="translate(120 650)"><rect x="0" y="0" width="520" height="120" rx="18" fill="#cfd8e3" stroke="#1b2a24" stroke-width="6"/><rect x="20" y="60" width="480" height="60" fill="#e63946"/><rect x="20" y="120" width="20" height="50" fill="#1b2a24"/><rect x="480" y="120" width="20" height="50" fill="#1b2a24"/></g>
    <!-- center circle (side view = flattened ellipse) -->
    <ellipse cx="${W * 1.5}" cy="800" rx="520" ry="130" fill="none" stroke="#fff" stroke-width="10" opacity=".9"/>
    <rect x="${W * 1.5 - 5}" y="610" width="10" height="470" fill="#fff" opacity=".9"/>
    <ellipse cx="${W * 1.5}" cy="800" rx="18" ry="7" fill="#fff"/>
    <!-- goal (side/front view) -->
    <g transform="translate(${W * 2 + 1100} 380)">
      <path d="M0 400 V0 H560 V400" fill="none" stroke="#ffffff" stroke-width="22" stroke-linejoin="round"/>
      <g stroke="#ffffff" stroke-width="3" opacity=".7">${Array.from({ length: 14 }, (_, i) => `<line x1="${20 + i * 40}" y1="10" x2="${40 + i * 38}" y2="400"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<line x1="10" y1="${30 + i * 44}" x2="550" y2="${30 + i * 44}"/>`).join('')}</g>
      <path d="M-200 400 H760" stroke="#fff" stroke-width="10"/>
    </g>
  </svg>`;
}
const STOPS = { bench: 0, center: -W, goal: -2 * W };

// ---------------------------------------------------------------- one episode
async function buildEpisode(file) {
  const ep = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
  const id = `soccer-${String(ep.n).padStart(2, '0')}`;
  const voiceDir = join(VID, 'assets', 'voice', id);
  const tier = ep.tier ?? 0;
  const els = [];     // timed HTML elements
  const tl = [];      // GSAP lines
  const audio = [];   // <audio> elements
  const sfx = (name, t, vol = 0.7, max = 2.5) => {
    const f = `assets/sfx/${name}.mp3`;
    if (!existsSync(join(VID, f))) return;
    const d = Math.min(max, audioDuration(join(VID, f)) || 1);
    audio.push(`<audio id="sfx-${audio.length}" class="clip" src="${f}" data-start="${r2(t)}" data-duration="${r2(d)}" data-track-index="${7 + (audio.length % 2)}" data-volume="${vol}"></audio>`);
  };
  let t = 0;
  let stop = 'center';
  let boardOn = false;

  const caption = (key, he, en, start, dur, extraCls = '') => {
    els.push(`<div id="cap-${key}" class="clip cap ${extraCls}" data-start="${r2(start)}" data-duration="${r2(dur)}" data-track-index="4">
      <div class="he" dir="rtl">${richWords(he, `w he-w cap-${key}-w`)}</div>
      ${en ? `<div class="en" dir="ltr"><span class="en-line cap-${key}-en">${esc(en.replace(/\*\*/g, ''))}</span></div>` : ''}
    </div>`);
    tl.push(`tl.fromTo(".cap-${key}-w", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.14, stagger: 0.07, ease: "power2.out" }, ${r2(start + 0.15)});`);
    if (en) tl.push(`tl.fromTo(".cap-${key}-en", { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power2.out" }, ${r2(start + 0.15 + words(he) * 0.07 + 0.2)});`);
    tl.push(`tl.to("#cap-${key} > div", { opacity: 0, filter: "blur(6px)", duration: 0.18, ease: "power3.in" }, ${r2(start + dur - 0.22)});`);
  };
  const talk = (start, dur) => {
    const n = Math.max(2, Math.floor(dur * 5));
    tl.push(`tl.fromTo("#kadur-mouth", { scaleY: 1, svgOrigin: "170 232" }, { scaleY: 0.35, svgOrigin: "170 232", duration: 0.1, repeat: ${n * 2 - 1}, yoyo: true, ease: "sine.inOut" }, ${r2(start)});`);
  };
  const camera = (to, at) => {
    if (to === stop) return 0;
    tl.push(`tl.to("#world", { x: ${STOPS[to]}, duration: 1.1, ease: "power2.inOut" }, ${r2(at)});`);
    // characters jog while the world travels
    tl.push(`tl.fromTo("#kid-wrap", { y: 0 }, { y: -18, duration: 0.18, repeat: 5, yoyo: true, ease: "sine.inOut" }, ${r2(at)});`);
    tl.push(`tl.fromTo("#kid-legL", { rotation: -22, svgOrigin: "126 300" }, { rotation: 22, svgOrigin: "126 300", duration: 0.18, repeat: 5, yoyo: true, ease: "sine.inOut" }, ${r2(at)});`);
    tl.push(`tl.fromTo("#kid-legR", { rotation: 22, svgOrigin: "174 300" }, { rotation: -22, svgOrigin: "174 300", duration: 0.18, repeat: 5, yoyo: true, ease: "sine.inOut" }, ${r2(at)});`);
    tl.push(`tl.fromTo("#kadur-wrap", { y: 0 }, { y: -40, duration: 0.27, repeat: 3, yoyo: true, ease: "power1.out" }, ${r2(at)});`);
    sfx(`whoosh-${(Object.keys(STOPS).indexOf(to) % 2) + 1}`, at + 0.1, 0.45);
    stop = to;
    return 1.1;
  };
  const board = (on, at) => {
    if (on === boardOn) return;
    tl.push(on
      ? `tl.fromTo("#board-wrap", { x: 900, rotation: 8 }, { x: 0, rotation: 0, duration: 0.6, ease: "expo.out" }, ${r2(at)});`
      : `tl.to("#board-wrap", { x: 900, rotation: 8, duration: 0.35, ease: "power3.in" }, ${r2(at)});`);
    if (on) sfx('whoosh-1', at, 0.4);
    boardOn = on;
  };
  const kidAction = (a, at, dur) => {
    switch (a) {
      case 'kick':
        tl.push(`tl.fromTo("#kid-legR", { rotation: 0, svgOrigin: "174 300" }, { rotation: 38, svgOrigin: "174 300", duration: 0.25, ease: "power2.in" }, ${r2(at + 0.3)});`);
        tl.push(`tl.to("#kid-legR", { rotation: -55, svgOrigin: "174 300", duration: 0.14, ease: "power3.in" }, ${r2(at + 0.55)});`);
        tl.push(`tl.to("#kid-legR", { rotation: 0, svgOrigin: "174 300", duration: 0.4, ease: "power2.out" }, ${r2(at + 0.9)});`);
        tl.push(`tl.fromTo("#prop-ball", { x: 0, y: 0, rotation: 0 }, { x: 1500, y: -380, rotation: 720, duration: 0.7, ease: "power2.out" }, ${r2(at + 0.66)});`);
        tl.push(`tl.fromTo("#prop-ball", { x: -260, y: 0, rotation: 0 }, { x: 0, y: 0, rotation: 360, duration: 0.6, ease: "power2.out", immediateRender: false }, ${r2(at + dur - 0.7)});`);
        sfx('kick', at + 0.68, 0.8);
        break;
      case 'juggle':
        tl.push(`tl.fromTo("#prop-ball", { y: 0 }, { y: -170, duration: 0.32, repeat: ${Math.max(1, Math.floor((dur - 0.8) / 0.32)) | 1}, yoyo: true, ease: "power2.out" }, ${r2(at + 0.3)});`);
        tl.push(`tl.fromTo("#kid-legR", { rotation: 0, svgOrigin: "174 300" }, { rotation: -24, svgOrigin: "174 300", duration: 0.16, repeat: ${Math.max(1, Math.floor((dur - 0.8) / 0.32)) | 1}, yoyo: true, ease: "sine.inOut" }, ${r2(at + 0.3)});`);
        break;
      case 'cheer':
        tl.push(`tl.fromTo("#kid-wrap", { y: 0 }, { y: -120, duration: 0.3, repeat: 3, yoyo: true, ease: "power2.out" }, ${r2(at + 0.3)});`);
        tl.push(`tl.fromTo("#kid-armL", { rotation: 0, svgOrigin: "75 190" }, { rotation: 150, svgOrigin: "75 190", duration: 0.3, ease: "back.out(2)" }, ${r2(at + 0.3)});`);
        tl.push(`tl.fromTo("#kid-armR", { rotation: 0, svgOrigin: "225 190" }, { rotation: -150, svgOrigin: "225 190", duration: 0.3, ease: "back.out(2)" }, ${r2(at + 0.36)});`);
        tl.push(`tl.to("#kid-armL", { rotation: 0, svgOrigin: "75 190", duration: 0.4 }, ${r2(at + dur - 0.6)});`);
        tl.push(`tl.to("#kid-armR", { rotation: 0, svgOrigin: "225 190", duration: 0.4 }, ${r2(at + dur - 0.55)});`);
        break;
      case 'point':
        tl.push(`tl.fromTo("#kid-armR", { rotation: 0, svgOrigin: "225 190" }, { rotation: -115, svgOrigin: "225 190", duration: 0.4, ease: "back.out(1.6)" }, ${r2(at + 0.3)});`);
        tl.push(`tl.to("#kid-armR", { rotation: 0, svgOrigin: "225 190", duration: 0.35 }, ${r2(at + dur - 0.5)});`);
        break;
      case 'throw':
        tl.push(`tl.fromTo("#kid-armL", { rotation: 0, svgOrigin: "75 190" }, { rotation: 170, svgOrigin: "75 190", duration: 0.4, ease: "power2.out" }, ${r2(at + 0.3)});`);
        tl.push(`tl.fromTo("#kid-armR", { rotation: 0, svgOrigin: "225 190" }, { rotation: -170, svgOrigin: "225 190", duration: 0.4, ease: "power2.out" }, ${r2(at + 0.3)});`);
        tl.push(`tl.fromTo("#prop-ball", { x: 0, y: 0 }, { x: -230, y: -560, duration: 0.4, ease: "power2.out" }, ${r2(at + 0.3)});`);
        tl.push(`tl.to("#prop-ball", { x: 1400, y: -520, duration: 0.6, ease: "power2.in" }, ${r2(at + 1.0)});`);
        tl.push(`tl.to("#kid-armL", { rotation: 60, svgOrigin: "75 190", duration: 0.2, ease: "power3.in" }, ${r2(at + 1.0)});`);
        tl.push(`tl.to("#kid-armR", { rotation: -60, svgOrigin: "225 190", duration: 0.2, ease: "power3.in" }, ${r2(at + 1.0)});`);
        tl.push(`tl.to("#kid-armL", { rotation: 0, svgOrigin: "75 190", duration: 0.4 }, ${r2(at + dur - 0.7)});`);
        tl.push(`tl.to("#kid-armR", { rotation: 0, svgOrigin: "225 190", duration: 0.4 }, ${r2(at + dur - 0.7)});`);
        tl.push(`tl.fromTo("#prop-ball", { x: -260, y: 0 }, { x: 0, y: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, ${r2(at + dur - 0.6)});`);
        break;
      case 'dive':
        tl.push(`tl.fromTo("#kid-wrap", { x: 0, y: 0, rotation: 0 }, { x: 140, y: -80, rotation: 70, duration: 0.35, ease: "power2.out" }, ${r2(at + 0.4)});`);
        tl.push(`tl.to("#kid-wrap", { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "power2.inOut" }, ${r2(at + 1.6)});`);
        break;
      default: // idle: blink + tiny weight shift
        tl.push(`tl.fromTo("#kid-eyes", { scaleY: 1, svgOrigin: "150 118" }, { scaleY: 0.1, svgOrigin: "150 118", duration: 0.07, repeat: 1, yoyo: true }, ${r2(at + Math.min(dur - 0.3, 1.6))});`);
    }
  };

  // ---- intro (0 – 3 s): kid juggles, Kadur bounces in, title lands
  const intro = 3.2;
  els.push(`<div id="title" class="clip title-card" data-start="0" data-duration="${intro}" data-track-index="4">
    <div class="ep" dir="rtl"><span class="ep-num">פרק ${ep.n}</span> <span class="ep-he">${esc(ep.title.he)}</span></div>
    <div class="ep-en" dir="ltr">Episode ${ep.n} · ${esc(ep.title.en)}</div></div>`);
  tl.push(`tl.fromTo("#title .ep", { scale: 0.94 }, { scale: 1, duration: 0.6, ease: "back.out(1.7)" }, 0);`);
  
  tl.push(`tl.to("#title > div", { opacity: 0, filter: "blur(6px)", duration: 0.2, ease: "power3.in" }, ${intro - 0.25});`);
  tl.push(`tl.fromTo("#kadur-wrap", { x: 420, y: -160 }, { x: 0, y: 0, duration: 0.8, ease: "bounce.out" }, 0);`);
  tl.push(`tl.fromTo("#prop-ball", { y: 0 }, { y: -160, duration: 0.3, repeat: 5, yoyo: true, ease: "power2.out" }, 0);`);
  sfx('pop', 0.55, 0.6);
  sfx('whistle', 0.9, 0.6);
  t = intro;

  // ---- teaching beats
  ep.beats.forEach((b, i) => {
    const key = `b${i}`;
    const voice = join(voiceDir, `${key}.mp3`);
    const vlen = existsSync(voice) ? audioDuration(voice) : 0;
    const nWords = words(b.he) + words(b.en);
    const move = b.stop && b.stop !== stop ? 1.1 : 0;
    let dur = Math.min(9, Math.max(4.5, 1.6 + 0.3 * nWords));
    if (vlen) dur = Math.max(dur, vlen + 0.9);
    dur += move;
    const wantsBoard = !!b.board;
    if (!wantsBoard) board(false, t);
    const mv = camera(b.stop || stop, t + (boardOn ? 0.2 : 0));
    const start = t + mv;
    if (wantsBoard) {
      board(true, start);
      const c = boardContent(b.board, `bd${i}`);
      els.push(`<div id="bd${i}" class="clip board-content" data-start="${r2(start)}" data-duration="${r2(dur - mv)}" data-track-index="3">
        <svg viewBox="0 0 ${BW} ${BH}" width="${BW}" height="${BH}">${c.svg}</svg></div>`);
      tl.push(`{ const T = ${r2(start)};\n  ${c.lines.join('\n  ')}\n}`);
      tl.push(`tl.fromTo("#kadur-pupils", { x: 0 }, { x: 10, duration: 0.3 }, ${r2(start + 0.2)});`);
      tl.push(`tl.fromTo("#kadur-armR", { rotation: 0, svgOrigin: "282 210" }, { rotation: -55, svgOrigin: "282 210", duration: 0.4, ease: "back.out(1.6)" }, ${r2(start + 0.3)});`);
      tl.push(`tl.to("#kadur-armR", { rotation: 0, svgOrigin: "282 210", duration: 0.3 }, ${r2(t + dur - 0.4)});`);
      sfx('pop', start + 0.5, 0.45);
    }
    if (b.big) {
      els.push(`<div id="big${i}" class="clip big" data-start="${r2(start)}" data-duration="${r2(dur - mv)}" data-track-index="3"><span>${esc(b.big)}</span></div>`);
      tl.push(`tl.fromTo("#big${i} span", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.8)" }, ${r2(start + 0.3)});`);
      tl.push(`tl.to("#big${i} span", { opacity: 0, scale: 1.3, duration: 0.2, ease: "power3.in" }, ${r2(t + dur - 0.25)});`);
      sfx('pop', start + 0.35, 0.5);
    }
    caption(key, b.he, b.en, start, dur - mv);
    talk(start + 0.2, vlen || Math.min(dur - mv - 0.6, 0.3 * words(b.he) + 1));
    if (vlen) audio.push(`<audio id="vo-${key}" class="clip" src="assets/voice/${id}/${key}.mp3" data-start="${r2(start + 0.15)}" data-duration="${r2(vlen)}" data-track-index="6" data-volume="1"></audio>`);
    kidAction(b.kid || 'idle', start, dur - mv);
    (b.sfx || []).forEach(([name, at]) => sfx(name, start + at));
    t += dur;
  });

  // ---- English corner: 3 words, big, slow
  board(false, t);
  camera('bench', t);
  t += 1.1;
  const ecStart = t;
  const wordsDur = 2.9;
  els.push(`<div id="ec-head" class="clip ec-head" data-start="${r2(t)}" data-duration="${r2(1.4 + ep.words.length * wordsDur)}" data-track-index="4"><span dir="ltr">English corner</span> <span dir="rtl">· פינת האנגלית</span></div>`);
  tl.push(`tl.fromTo("#ec-head span", { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.4, ease: "expo.out", stagger: 0.1 }, ${r2(t + 0.1)});`);
  t += 1.4;
  ep.words.forEach((w, i) => {
    const key = `w${i}`;
    const voice = join(voiceDir, `${key}.mp3`);
    const vlen = existsSync(voice) ? audioDuration(voice) : 0;
    const d = Math.max(wordsDur, vlen + 1);
    els.push(`<div id="ec${i}" class="clip ec-word" data-start="${r2(t)}" data-duration="${r2(d)}" data-track-index="3">
      <div class="ec-icon"><svg viewBox="-70 -70 140 140" width="220" height="220">${ICON[w.icon] || ICON.ball}</svg></div>
      <div class="ec-en" dir="ltr">${esc(w.en)}</div><div class="ec-he" dir="rtl">${esc(w.he)}</div></div>`);
    tl.push(`tl.fromTo("#ec${i} .ec-icon", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" }, ${r2(t + 0.1)});`);
    tl.push(`tl.fromTo("#ec${i} .ec-en", { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.2 }, ${r2(t + 0.35)});`);
    tl.push(`tl.fromTo("#ec${i} .ec-he", { opacity: 0 }, { opacity: 1, duration: 0.2 }, ${r2(t + 0.9)});`);
    tl.push(`tl.to("#ec${i} > div", { opacity: 0, duration: 0.18, ease: "power3.in" }, ${r2(t + d - 0.22)});`);
    if (vlen) audio.push(`<audio id="vo-${key}" class="clip" src="assets/voice/${id}/${key}.mp3" data-start="${r2(t + 0.35)}" data-duration="${r2(vlen)}" data-track-index="6" data-volume="1"></audio>`);
    talk(t + 0.35, vlen || 1.2);
    sfx('pop', t + 0.12, 0.4);
    t += d;
  });
  tl.push(`tl.to("#ec-head span", { opacity: 0, duration: 0.2 }, ${r2(t - 0.25)});`);
  void ecStart;

  // ---- reward (and level-up)
  camera('center', t);
  t += 1.1;
  const rw = ep.reward;
  const rDur = ep.levelUp ? 6 : 4.6;
  els.push(`<div id="reward" class="clip reward" data-start="${r2(t)}" data-duration="${r2(rDur)}" data-track-index="5">
      <div class="r-icon"><svg viewBox="-70 -70 140 140" width="260" height="260">${ICON[rw.icon] || ICON.star}</svg></div></div>`);
  caption('rw', rw.he, rw.en, t, rDur, 'cap-low');
  tl.push(`tl.fromTo("#reward .r-icon", { opacity: 0, y: -500, rotation: -30 }, { opacity: 1, y: 0, rotation: 0, duration: 0.8, ease: "bounce.out" }, ${r2(t + 0.2)});`);
  tl.push(`tl.to("#reward .r-icon", { x: -900, y: 160, scale: 0.5, duration: 0.6, ease: "power2.inOut" }, ${r2(t + 2.0)});`);
  sfx('riser', t, 0.5);
  sfx('impact', t + 0.95, 0.6);
  sfx('sparkle', t + 2.5, 0.6);
  kidAction('cheer', t + 2.2, 2.2);
  if (ep.levelUp) {
    // the kid transforms into the next tier
    tl.push(`tl.fromTo("#kid-next", { opacity: 0 }, { opacity: 1, duration: 0.25 }, ${r2(t + 3.2)});`);
    tl.push(`tl.to("#kid", { opacity: 0, duration: 0.25 }, ${r2(t + 3.2)});`);
    tl.push(`tl.fromTo("#flash", { opacity: 0 }, { opacity: 0.9, duration: 0.12, repeat: 1, yoyo: true }, ${r2(t + 3.1)});`);
    tl.push(`tl.fromTo("#kid-wrap", { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.12, duration: 0.5, ease: "back.out(2)" }, ${r2(t + 3.2)});`);
    sfx('sparkle', t + 3.2, 0.8);
  }
  t += rDur;

  // ---- outro
  const outro = 3.4;
  caption('out', ep.outro?.he || 'נתראה בחידון!', ep.outro?.en || 'See you in the quiz!', t, outro);
  tl.push(`tl.fromTo("#kadur-wrap", { rotation: 0 }, { rotation: -10, duration: 0.2, repeat: 3, yoyo: true }, ${r2(t + 0.3)});`);
  t += outro;
  const total = r2(t);

  // ---- assemble
  const html = `<!doctype html>
<!-- Generated by tools/build-videos.mjs from videos/episodes/${id}.mjs. Edit the episode script and rebuild. -->
<html lang="he">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=${W}, height=${H}" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
  @font-face { font-family: "Rubik"; src: url("assets/fonts/rubik-hebrew.woff2") format("woff2"); font-weight: 300 900; unicode-range: U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F; }
  @font-face { font-family: "Rubik"; src: url("assets/fonts/rubik-latin.woff2") format("woff2"); font-weight: 300 900; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
  :root { --ink: #1b2a24; --accent: #ffb703; --sky: #8fd3ff; --grass: #3fae5a; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: var(--sky); font-family: "Rubik", sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: var(--sky); }
  #world { position: absolute; left: 0; top: 0; width: ${W * 3}px; height: ${H}px; }
  #kid-wrap { position: absolute; left: 250px; top: 470px; width: 300px; height: 520px; }
  #kid-wrap svg { position: absolute; left: 0; top: 0; }
  #kid-next { opacity: 0; }
  #prop-ball { position: absolute; left: 560px; top: 905px; width: 90px; height: 90px; }
  #kadur-wrap { position: absolute; left: 640px; top: 600px; width: 340px; height: 400px; }
  #board-wrap { position: absolute; left: 1040px; top: 290px; width: 820px; height: 760px; }
  .easel { position: absolute; inset: 0; }
  .board-content { position: absolute; left: 1070px; top: 320px; width: 760px; height: 520px; }
  .cap { position: absolute; left: 120px; right: 120px; top: 40px; text-align: center; }
  
  .cap .he { font-size: 80px; font-weight: 900; color: var(--ink); line-height: 1.12; paint-order: stroke; -webkit-text-stroke: 14px #fff; }
  .cap .he .key { color: #c2410c; }
  .cap .en { margin-top: 10px; font-size: 52px; font-weight: 700; color: var(--ink); paint-order: stroke; -webkit-text-stroke: 10px #fff; }
  .title-card { position: absolute; left: 140px; right: 140px; top: 60px; text-align: center; }
  .title-card .ep { font-size: 110px; font-weight: 900; color: var(--ink); paint-order: stroke; -webkit-text-stroke: 16px #fff; }
  .title-card .ep-num { color: #c2410c; }
  .title-card .ep-en { margin-top: 10px; font-size: 58px; font-weight: 700; color: var(--ink); paint-order: stroke; -webkit-text-stroke: 10px #fff; }
  .big { position: absolute; left: 1060px; top: 280px; width: 780px; height: 600px; display: flex; align-items: center; justify-content: center; }
  .big span { font-size: 330px; font-weight: 900; color: var(--accent); paint-order: stroke; -webkit-text-stroke: 26px var(--ink); }
  .ec-head { position: absolute; left: 0; right: 0; top: 60px; text-align: center; font-size: 76px; font-weight: 900; color: var(--ink); paint-order: stroke; -webkit-text-stroke: 14px #fff; }
  .ec-word { position: absolute; left: 1000px; top: 230px; width: 820px; height: 700px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; }
  .ec-en { font-size: 150px; font-weight: 900; color: var(--ink); letter-spacing: .04em; paint-order: stroke; -webkit-text-stroke: 20px #fff; }
  .ec-he { font-size: 76px; font-weight: 700; color: #4d6158; paint-order: stroke; -webkit-text-stroke: 12px #fff; }
  .reward { position: absolute; left: 1100px; top: 360px; width: 520px; height: 420px; display: flex; align-items: center; justify-content: center; }
  #flash { position: absolute; inset: 0; background: #fff7d6; opacity: 0; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="${W}" data-height="${H}">
  <div id="world">${worldSvg()}</div>
  <div id="board-wrap"><svg class="easel" viewBox="0 0 820 760" width="820" height="760">
    <path d="M120 560 L60 760 M700 560 L760 760 M410 560 V760" stroke="#b07a43" stroke-width="26" stroke-linecap="round"/>
    <rect x="0" y="0" width="820" height="590" rx="26" fill="#b07a43"/><rect x="22" y="22" width="776" height="546" rx="14" fill="#ffffff"/>
    <rect x="300" y="575" width="220" height="22" rx="8" fill="#8a5a2b"/></svg></div>
  <div id="kid-wrap">${kidSvg(tier, 'kid')}${ep.levelUp ? `<div id="kid-next" style="position:absolute;inset:0;background:transparent">${kidSvg(Math.min(3, tier + 1), 'kidn')}</div>` : ''}</div>
  <svg id="prop-ball" viewBox="-50 -50 100 100" width="90" height="90">${ICON.ball}</svg>
  <div id="kadur-wrap">${KADUR}</div>
  <div id="flash"></div>
  ${els.join('\n  ')}
  ${audio.join('\n  ')}
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  tl.set("#world", { x: ${STOPS.center} }, 0);
  tl.set("#board-wrap", { x: 900, rotation: 8 }, 0);
  tl.set(["#kadur-wrap", "#prop-ball", "#kid-wrap", "#kadur-pupils"], { x: 0, y: 0, rotation: 0, scale: 1 }, 0);
  tl.set("#kadur-mouth", { scaleY: 1, svgOrigin: "170 232" }, 0);
  tl.set("#kadur-armR", { rotation: 0, svgOrigin: "282 210" }, 0);
  tl.set("#kid-legL", { rotation: 0, svgOrigin: "126 300" }, 0);
  tl.set("#kid-legR", { rotation: 0, svgOrigin: "174 300" }, 0);
  tl.set("#kid-armL", { rotation: 0, svgOrigin: "75 190" }, 0);
  tl.set("#kid-armR", { rotation: 0, svgOrigin: "225 190" }, 0);
  ${tl.join('\n  ')}
  window.__timelines["main"] = tl;
  tl.seek(0);
</script>
</body>
</html>
`;
  // each episode is its own HyperFrames project sharing videos/assets through a symlink
  const pdir = join(VID, id);
  if (!existsSync(pdir)) mkdirSync(pdir, { recursive: true });
  if (!existsSync(join(pdir, 'assets'))) symlinkSync('../assets', join(pdir, 'assets'));
  writeFileSync(join(pdir, 'hyperframes.json'), JSON.stringify({ $schema: 'https://hyperframes.heygen.com/schema/hyperframes.json', paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' }, media: { autoProxy: true }, authoringSkill: 'hyperframes' }, null, 2) + '\n');
  writeFileSync(join(pdir, 'meta.json'), JSON.stringify({ id, name: `Coach Kadur ${ep.n}: ${ep.title.en}` }, null, 2) + '\n');
  writeFileSync(join(pdir, 'index.html'), html);
  console.log(`${id}/index.html  ${total}s  ${ep.beats.length} beats  ${audio.filter((a) => a.includes('vo-')).length} voice clips`);
  return { id, total };
}

// ---------------------------------------------------------------- main
const want = process.argv.slice(2).map(Number);
const dir = join(VID, 'episodes');
if (!existsSync(join(VID, 'out'))) mkdirSync(join(VID, 'out'), { recursive: true });
for (const f of readdirSync(dir).filter((f) => /^soccer-\d+\.mjs$/.test(f)).sort()) {
  const n = Number(f.match(/\d+/)[0]);
  if (want.length && !want.includes(n)) continue;
  await buildEpisode(join(dir, f));
}
