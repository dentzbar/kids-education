import { esc } from './Text.js';
import { TIERS } from './items.js';

/**
 * The child's character: grows from a little kid (tier 0) to a star (tier 3+)
 * as stage exams are passed, and wears the items he has earned.
 */
export class Character {
  /**
   * @param {{name?:string, number?:number, skin?:string, hair?:string}} profile
   * @param {number} tier  0..5
   * @param {string[]} items  owned item ids
   */
  constructor(profile, tier = 0, items = []) {
    this.profile = profile || {};
    this.tier = Math.max(0, Math.min(TIERS.length - 1, tier));
    this.items = new Set(items);
  }

  static KITS = [
    { shirt: '#ff8a3d', trim: '#ffffff', shorts: '#2d3a8c', socks: '#ffffff' },  // kid: orange tee
    { shirt: '#2f80ed', trim: '#ffffff', shorts: '#ffffff', socks: '#2f80ed' },  // academy
    { shirt: '#e63946', trim: '#ffffff', shorts: '#1b1b1b', socks: '#e63946' },  // pro
    { shirt: '#ffffff', trim: '#0038b8', shorts: '#0038b8', socks: '#ffffff' },  // national (Israel)
    { shirt: '#0038b8', trim: '#ffffff', shorts: '#ffffff', socks: '#0038b8' },  // captain
    { shirt: '#1b1b1b', trim: '#f4b400', shorts: '#1b1b1b', socks: '#f4b400' },  // legend
  ];

  get tierName() { return TIERS[this.tier].name; }

  /** @returns {string} SVG markup */
  svg() {
    const t = this.tier;
    const k = Character.KITS[t];
    const has = (s) => this.items.has(s);
    const skin = this.profile.skin || '#f1c27d';
    const hair = this.profile.hair || '#3b2414';
    const num = esc(String(this.profile.number ?? 10).slice(0, 2));
    const name = esc((this.profile.name || '').slice(0, 10));
    const scale = [0.74, 0.84, 0.93, 1, 1, 1][t];
    const headR = [40, 37, 34, 33, 33, 33][t];
    const eyeR = [5.5, 5, 4.4, 4, 4, 4][t];
    const longSocks = t >= 1 || has('shinguards');
    const socks = longSocks ? k.socks : '#ffffff';
    const shoe = has('goldenboots') || t >= 5 ? '#f4b400' : (t >= 1 || has('boots')) ? (t >= 2 ? '#22d3ee' : '#111') : '#8a8f98';

    const hairPath = t >= 3
      ? `M${100 - headR} 70 Q${100 - headR} ${70 - headR - 10} 100 ${70 - headR - 6} Q${100 + headR} ${70 - headR - 10} ${100 + headR} 70 L${100 + headR - 6} 56 L${100 + 18} 46 L100 52 L${100 - 14} 44 L${100 - headR + 6} 58 Z`
      : `M${100 - headR} 72 Q${100 - headR - 2} ${70 - headR - 4} 100 ${70 - headR - 2} Q${100 + headR + 2} ${70 - headR - 4} ${100 + headR} 72 Q${100 + headR - 8} 50 100 52 Q${100 - headR + 8} 50 ${100 - headR} 72 Z`;

    const sparkles = t >= 3 ? `<g class="sparkles" fill="#f4b400">
        ${[[30, 60], [170, 50], [20, 170], [180, 150], [160, 250]].map(([x, y], i) =>
          `<path d="M${x} ${y - 8} L${x + 2} ${y - 2} L${x + 8} ${y} L${x + 2} ${y + 2} L${x} ${y + 8} L${x - 2} ${y + 2} L${x - 8} ${y} L${x - 2} ${y - 2} Z"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="${i * 0.4}s" repeatCount="indefinite"/></path>`).join('')}
      </g>` : '';

    return `<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="character">
      ${sparkles}
      <ellipse cx="100" cy="290" rx="${46 * scale}" ry="7" fill="rgba(0,0,0,.15)"/>
      <g transform="translate(100 290) scale(${scale}) translate(-100 -290)">
        <!-- legs -->
        <rect x="80" y="200" width="16" height="78" rx="7" fill="${skin}"/>
        <rect x="104" y="200" width="16" height="78" rx="7" fill="${skin}"/>
        <rect x="79" y="${longSocks ? 232 : 260}" width="18" height="${longSocks ? 44 : 16}" rx="6" fill="${socks}" stroke="rgba(0,0,0,.1)"/>
        <rect x="103" y="${longSocks ? 232 : 260}" width="18" height="${longSocks ? 44 : 16}" rx="6" fill="${socks}" stroke="rgba(0,0,0,.1)"/>
        ${longSocks ? `<rect x="79" y="236" width="18" height="4" fill="${k.trim}"/><rect x="103" y="236" width="18" height="4" fill="${k.trim}"/>` : ''}
        <!-- shoes -->
        <ellipse cx="86" cy="281" rx="14" ry="8" fill="${shoe}"/>
        <ellipse cx="114" cy="281" rx="14" ry="8" fill="${shoe}"/>
        ${t >= 1 || has('boots') ? `<path d="M76 285h20M104 285h20" stroke="rgba(255,255,255,.5)" stroke-width="2" stroke-dasharray="3 3"/>` : ''}
        <!-- shorts -->
        <path d="M74 170 H126 L128 214 H104 L100 196 L96 214 H72 Z" fill="${k.shorts}" stroke="rgba(0,0,0,.12)"/>
        <!-- arms -->
        <rect x="46" y="112" width="15" height="70" rx="7" fill="${skin}" transform="rotate(12 54 114)"/>
        <rect x="139" y="112" width="15" height="70" rx="7" fill="${skin}" transform="rotate(-12 146 114)"/>
        <path d="M60 106 L44 128 L58 136 L68 120 Z" fill="${k.shirt}" stroke="rgba(0,0,0,.12)"/>
        <path d="M140 106 L156 128 L142 136 L132 120 Z" fill="${k.shirt}" stroke="rgba(0,0,0,.12)"/>
        ${has('armband') || t >= 4 ? `<rect x="43" y="130" width="17" height="8" rx="2" fill="#f4b400" transform="rotate(30 52 134)"/><text x="50" y="137" font-size="7" font-weight="900" fill="#1b1b1b" transform="rotate(30 52 134)">C</text>` : ''}
        ${has('wristband') ? `<rect x="40" y="170" width="16" height="8" rx="3" fill="#ffb703" transform="rotate(12 48 174)"/>` : ''}
        <!-- torso -->
        <path d="M62 104 Q100 92 138 104 L132 176 H68 Z" fill="${k.shirt}" stroke="rgba(0,0,0,.12)"/>
        <path d="M88 99 Q100 112 112 99" fill="none" stroke="${k.trim}" stroke-width="5" stroke-linecap="round"/>
        ${t === 0
          ? `<circle cx="100" cy="140" r="15" fill="#fff" stroke="#222" stroke-width="2"/><path d="M100 129 l7 5 -3 8 h-8 l-3 -8 z" fill="#222"/>`
          : `${t >= 2 && name ? `<text x="100" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="${k.trim}" font-family="Rubik, sans-serif">${name}</text>` : ''}
             <text x="100" y="${t >= 2 && name ? 160 : 155}" text-anchor="middle" font-size="34" font-weight="900" fill="${k.trim}" font-family="Rubik, sans-serif">${num}</text>`}
        ${t === 3 || t === 4 ? `<path d="M64 112 H136" stroke="${k.trim}" stroke-width="3" opacity=".6"/>` : ''}
        ${has('scarf') ? `<path d="M80 100 Q100 116 120 100 L122 108 Q100 124 78 108 Z" fill="#e63946"/><rect x="112" y="106" width="10" height="34" fill="#e63946"/><path d="M112 118h10M112 128h10" stroke="#fff" stroke-width="3"/>` : ''}
        ${has('medal') ? `<path d="M90 100 L100 128 L110 100" fill="none" stroke="#2f80ed" stroke-width="4"/><circle cx="100" cy="132" r="8" fill="#f4b400" stroke="#c98f00" stroke-width="2"/>` : ''}
        <!-- neck + head -->
        <rect x="93" y="${70 + headR - 8}" width="14" height="18" fill="${skin}"/>
        <circle cx="100" cy="70" r="${headR}" fill="${skin}"/>
        <circle cx="${100 - headR}" cy="74" r="7" fill="${skin}"/>
        <circle cx="${100 + headR}" cy="74" r="7" fill="${skin}"/>
        <path d="${hairPath}" fill="${hair}"/>
        <circle cx="${100 - headR * 0.36}" cy="74" r="${eyeR}" fill="#1b1b1b"/>
        <circle cx="${100 + headR * 0.36}" cy="74" r="${eyeR}" fill="#1b1b1b"/>
        <circle cx="${100 - headR * 0.36 + 1.5}" cy="72.5" r="${eyeR * 0.35}" fill="#fff"/>
        <circle cx="${100 + headR * 0.36 + 1.5}" cy="72.5" r="${eyeR * 0.35}" fill="#fff"/>
        ${t >= 2 ? `<path d="M${100 - headR * 0.5} 63 l10 -2 M${100 + headR * 0.5} 63 l-10 -2" stroke="${hair}" stroke-width="3" stroke-linecap="round"/>` : ''}
        <circle cx="${100 - headR * 0.6}" cy="86" r="5" fill="#ff7b7b" opacity=".35"/>
        <circle cx="${100 + headR * 0.6}" cy="86" r="5" fill="#ff7b7b" opacity=".35"/>
        <path d="M${100 - 10} 88 Q100 ${t === 0 ? 100 : 97} ${100 + 10} 88" fill="none" stroke="#1b1b1b" stroke-width="3" stroke-linecap="round"/>
      </g>
      ${has('ball') ? `<g transform="translate(150 272)"><circle r="16" fill="#fff" stroke="#222" stroke-width="2"/><path d="M0 -8 l7.6 5.5 -2.9 9 h-9.4 l-2.9 -9 z" fill="#222"/><path d="M0 -8 V-16 M7.6 -2.5 L15 -5 M4.7 6.5 L9 13 M-4.7 6.5 L-9 13 M-7.6 -2.5 L-15 -5" stroke="#222" stroke-width="1.5"/></g>` : ''}
      ${has('trophy') ? `<g transform="translate(32 228)"><path d="M-14 0 H14 L10 26 H-10 Z" fill="#f4b400" stroke="#c98f00" stroke-width="2"/><path d="M-14 4 Q-26 6 -20 16 Q-16 20 -10 18 M14 4 Q26 6 20 16 Q16 20 10 18" fill="none" stroke="#c98f00" stroke-width="3"/><rect x="-4" y="26" width="8" height="12" fill="#c98f00"/><rect x="-13" y="38" width="26" height="8" rx="2" fill="#7a5a00"/><text x="0" y="17" text-anchor="middle" font-size="12">★</text></g>` : ''}
    </svg>`;
  }
}
