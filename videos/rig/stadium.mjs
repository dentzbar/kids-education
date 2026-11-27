import { rng, INK } from './style.mjs';

// Detailed cartoon stadium, 1920 x 1080. Deterministic (seeded) so every render is identical.
// opts.goal: draw the far goal; opts.seed
export function stadiumSvg(id = 'stadium', opts = {}) {
  const R = rng(opts.seed || 7);
  const W = 1920, H = 1080;
  const curve = (x, depth) => depth * Math.pow((x - W / 2) / (W / 2), 2); // stands curve up at the sides
  const parts = [];

  // --- sky + clouds
  parts.push(`<defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6fd6"/><stop offset=".55" stop-color="#58a6f0"/><stop offset="1" stop-color="#a9d6ff"/></linearGradient>
    <linearGradient id="${id}-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#57c443"/><stop offset="1" stop-color="#2f9a2a"/></linearGradient>
    <filter id="${id}-dof" x="-2%" y="-5%" width="104%" height="110%"><feGaussianBlur stdDeviation="1.3"/></filter>
    <linearGradient id="${id}-sun" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d6" stop-opacity=".22"/><stop offset=".6" stop-color="#fff6d6" stop-opacity="0"/></linearGradient>
    <radialGradient id="${id}-light" cx=".3" cy=".75" r=".8"><stop offset="0" stop-color="#fff8d0" stop-opacity=".22"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-vig" cx=".5" cy=".5" r=".75"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>
    <linearGradient id="${id}-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6472"/><stop offset="1" stop-color="#2d333d"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${id}-sky)"/>`);
  const cloud = (cx, cy, s) => {
    let c = '';
    const puffs = [[-60, 10, 42], [-20, -14, 52], [30, -20, 58], [78, 4, 44], [20, 14, 50], [-48, 22, 36], [60, 22, 36]];
    for (const [dx, dy, r] of puffs) c += `<circle cx="${cx + dx * s}" cy="${cy + dy * s + 8 * s}" r="${r * s}" fill="#b9dcfb"/>`;
    for (const [dx, dy, r] of puffs) c += `<circle cx="${cx + dx * s}" cy="${cy + dy * s}" r="${r * s}" fill="#ffffff"/>`;
    return c;
  };
  parts.push(cloud(330, 60, 1.1), cloud(760, 30, 0.8), cloud(1500, 70, 1.25), cloud(1820, 20, 0.7));

  // --- roof ring with floodlights
  const roofY = 120;
  let roof = `<path d="M-20 ${roofY + curve(-20, -60)} ${Array.from({ length: 41 }, (_, i) => { const x = -20 + i * 49; return `L${x} ${roofY - curve(x, 60)}`; }).join(' ')} L1960 ${roofY + 70} ${Array.from({ length: 41 }, (_, i) => { const x = 1960 - i * 49; return `L${x} ${roofY + 70 - curve(x, 60)}`; }).join(' ')} Z" fill="url(#${id}-roof)" stroke="${INK}" stroke-width="3"/>`;
  for (let x = 60; x < W; x += 150) {
    const y = roofY + 8 - curve(x, 60);
    roof += `<g transform="translate(${x} ${y})"><rect x="-44" y="0" width="88" height="34" rx="4" fill="#2d333d" stroke="${INK}" stroke-width="2"/>`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) roof += `<rect x="${-40 + c * 14}" y="${4 + r * 15}" width="11" height="11" rx="2" fill="#fffbe6"/>`;
    roof += `</g>`;
  }
  parts.push(roof);
  // roof supports
  for (let x = 0; x < W; x += 240) parts.push(`<path d="M${x} ${roofY + 70 - curve(x, 60)} L${x + 20} ${215 - curve(x, 50)}" stroke="#3b424d" stroke-width="10"/>`);

  // --- stands: two tiers of seats + crowd
  const tier = (y0, y1, size, depth, rowColor) => {
    let s = '';
    // tier background (seats)
    const top = Array.from({ length: 41 }, (_, i) => { const x = i * 48; return `${x},${y0 - curve(x, depth)}`; });
    const bot = Array.from({ length: 41 }, (_, i) => { const x = 1920 - i * 48; return `${x},${y1 - curve(x, depth * 0.8)}`; });
    s += `<polygon points="${top.join(' ')} ${bot.join(' ')}" fill="${rowColor}"/>`;
    const rows = Math.floor((y1 - y0) / (size * 1.55));
    const shirts = ['#1d4ed8', '#2563eb', '#ffffff', '#f8fafc', '#facc15', '#ef4444', '#60a5fa', '#0f172a', '#22c55e', '#f97316', '#93c5fd'];
    const skins = ['#f2c49b', '#e0a878', '#c68653', '#8d5a3b', '#f6d2b0'];
    for (let r = 0; r < rows; r++) {
      const t = r / rows;
      const yy = y0 + (y1 - y0) * t + size * 0.9;
      for (let x = (r % 2) * size * 0.55; x < W; x += size * 1.12) {
        if (R() < 0.06) continue; // empty seat
        const y = yy - curve(x, depth * (1 - 0.2 * t)) + (R() - 0.5) * 2;
        const sh = shirts[Math.floor(R() * shirts.length)];
        const sk = skins[Math.floor(R() * skins.length)];
        const arms = R() < 0.12;
        s += `<rect x="${(x - size * 0.42).toFixed(1)}" y="${(y - size * 0.1).toFixed(1)}" width="${(size * 0.84).toFixed(1)}" height="${(size * 0.75).toFixed(1)}" rx="${(size * 0.25).toFixed(1)}" fill="${sh}"/>`;
        if (arms) s += `<path d="M${(x - size * 0.4).toFixed(1)} ${y.toFixed(1)} l-${(size * 0.2).toFixed(1)} -${(size * 0.6).toFixed(1)} M${(x + size * 0.4).toFixed(1)} ${y.toFixed(1)} l${(size * 0.2).toFixed(1)} -${(size * 0.6).toFixed(1)}" stroke="${sk}" stroke-width="${(size * 0.18).toFixed(1)}" stroke-linecap="round"/>`;
        s += `<circle cx="${x.toFixed(1)}" cy="${(y - size * 0.32).toFixed(1)}" r="${(size * 0.3).toFixed(1)}" fill="${sk}"/>`;
        const hc = ['#2b1a10', '#5a3418', '#111111', '#c9a15a', '#7a4a21'][Math.floor(R() * 5)];
        if (R() < 0.8) s += `<path d="M${(x - size * 0.3).toFixed(1)} ${(y - size * 0.34).toFixed(1)} A${(size * 0.3).toFixed(1)} ${(size * 0.3).toFixed(1)} 0 0 1 ${(x + size * 0.3).toFixed(1)} ${(y - size * 0.34).toFixed(1)} Z" fill="${hc}"/>`;
        if (R() < 0.05) s += `<rect x="${(x + size * 0.2).toFixed(1)}" y="${(y - size * 1.6).toFixed(1)}" width="${(size * 1.3).toFixed(1)}" height="${(size * 0.8).toFixed(1)}" fill="${R() < 0.5 ? '#ffffff' : '#1d4ed8'}" stroke="#0b1530" stroke-width="1"/>`;
      }
    }
    // aisles
    for (let x = 160; x < W; x += 320) s += `<path d="M${x} ${y0 - curve(x, depth)} L${x + (x - W / 2) * 0.05} ${y1 - curve(x, depth * 0.8)}" stroke="#cbd5e1" stroke-width="${size * 0.7}" opacity=".85"/>`;
    return s;
  };
  parts.push(`<g filter="url(#${id}-dof)">`);
  parts.push(tier(205, 345, 13, 45, '#3b5b9a'));
  parts.push(`<path d="M0 ${350 - curve(0, 36)} ${Array.from({ length: 41 }, (_, i) => { const x = i * 48; return `L${x} ${350 - curve(x, 36)}`; }).join(' ')} L1920 ${372 - curve(1920, 36)} ${Array.from({ length: 41 }, (_, i) => { const x = 1920 - i * 48; return `L${x} ${372 - curve(x, 36)}`; }).join(' ')} Z" fill="#1e40af" stroke="${INK}" stroke-width="2"/>`);
  parts.push(tier(372, 528, 17, 30, '#334e86'));
  // the roof throws shade over the upper tier; sunlight falls on the lower one
  parts.push(`<path d="M0 ${200 - curve(0, 45)} ${Array.from({ length: 41 }, (_, i) => { const x = i * 48; return `L${x} ${200 - curve(x, 45)}`; }).join(' ')} L1920 ${300 - curve(1920, 40)} ${Array.from({ length: 41 }, (_, i) => { const x = 1920 - i * 48; return `L${x} ${300 - curve(x, 40) + 20 * Math.sin(i / 3)}`; }).join(' ')} Z" fill="#0b1530" opacity=".38"/>`);
  parts.push(`<rect x="0" y="380" width="${W}" height="150" fill="url(#${id}-sun)"/>`);
  parts.push(`</g>`);

  // --- advertising boards + track
  parts.push(`<rect x="0" y="526" width="${W}" height="34" fill="#1d4ed8" stroke="${INK}" stroke-width="3"/>`);
  for (let x = 40; x < W; x += 420) parts.push(`<text x="${x}" y="551" font-family="Rubik" font-weight="900" font-size="22" fill="#ffffff" opacity=".9">כדורגל · KIDS EDUCATION</text>`);

  // --- grass with perspective mowing pattern
  const gy = 560;
  parts.push(`<rect x="0" y="${gy}" width="${W}" height="${H - gy}" fill="url(#${id}-grass)"/>`);
  // horizontal bands get taller toward the camera
  let y = gy, hgt = 14, k = 0;
  while (y < H) {
    if (k % 2 === 0) parts.push(`<rect x="0" y="${y.toFixed(1)}" width="${W}" height="${hgt.toFixed(1)}" fill="#000" opacity=".06"/>`);
    y += hgt; hgt *= 1.32; k++;
  }
  // stripes converging to a far vanishing point
  const vx = 960, vy = -1400;
  for (let i = -14; i <= 14; i += 2) {
    const x0 = 960 + i * 150, x1 = 960 + (i + 1) * 150;
    const at = (x, yy) => vx + (x - vx) * ((yy - vy) / (H - vy));
    parts.push(`<polygon points="${at(x0, gy).toFixed(1)},${gy} ${at(x1, gy).toFixed(1)},${gy} ${x1},${H} ${x0},${H}" fill="#ffffff" opacity=".07"/>`);
  }
  // grass texture flecks
  for (let i = 0; i < 900; i++) {
    const fx = R() * W, fy = gy + 20 + Math.pow(R(), 0.8) * (H - gy - 20);
    const l = 2 + (fy - gy) / 70;
    parts.push(`<path d="M${fx.toFixed(1)} ${fy.toFixed(1)} l${(R() - 0.5).toFixed(2)} -${l.toFixed(1)}" stroke="${R() < 0.5 ? '#2a8a24' : '#7ad35f'}" stroke-width="${(1 + (fy - gy) / 260).toFixed(1)}" opacity=".7"/>`);
  }
  // pitch lines in perspective
  parts.push(`<g fill="none" stroke="#ffffff" stroke-width="5" opacity=".92">
    <path d="M-40 ${gy + 52} Q960 ${gy + 18} 1960 ${gy + 52}"/>
    <path d="M-40 ${H - 110} L1960 ${H - 300}" stroke-width="9"/>
    <ellipse cx="1110" cy="${gy + 84}" rx="300" ry="34"/>
    <path d="M1110 ${gy + 34} L1210 ${H}" stroke-width="6"/>
  </g>`);
  if (opts.goal !== false) {
    parts.push(`<g transform="translate(1480 ${gy - 92})"><path d="M0 96 V0 H190 V96" fill="none" stroke="#fff" stroke-width="7"/>
      <g stroke="#fff" stroke-width="1.6" opacity=".75">${Array.from({ length: 12 }, (_, i) => `<line x1="${8 + i * 16}" y1="4" x2="${14 + i * 15.5}" y2="96"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<line x1="4" y1="${12 + i * 15}" x2="186" y2="${12 + i * 15}"/>`).join('')}</g></g>`);
  }
  parts.push(`<rect x="0" y="${gy}" width="${W}" height="${H - gy}" fill="url(#${id}-light)"/>`);
  parts.push(`<rect width="${W}" height="${H}" fill="url(#${id}-vig)"/>`);
  return `<svg id="${id}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">${parts.join('')}</svg>`;
}
