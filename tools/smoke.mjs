// Smoke test: serves the site, opens the hub and every lesson, clicks through
// every frame (answering quizzes by trying options), and fails on console errors.
//
//   node tools/smoke.mjs                 # all lessons that exist
//   node tools/smoke.mjs 1 2             # only lessons 1 and 2
//   SHOTS=1 node tools/smoke.mjs 1       # also save screenshots to screenshots/
//   WRONG=1 ...                          # answer wrong first (tests retry / exam fail paths)
import { createServer } from 'node:http';
import { readFile, mkdir, access } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = process.cwd();
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.mp4': 'video/mp4', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };

const server = createServer(async (req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  try {
    const body = await readFile(join(ROOT, p));
    res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const { default: course } = await import(join(ROOT, 'lessons/soccer/course.js'));
const wanted = process.argv.slice(2).map(Number);
const lessons = [];
for (const l of course.lessons) {
  if (wanted.length && !wanted.includes(l.n)) continue;
  try { await access(join(ROOT, 'lessons/soccer', l.dir, 'lesson.js')); lessons.push(l); } catch { /* not written yet */ }
}

const shots = !!process.env.SHOTS;
if (shots) await mkdir('screenshots', { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
const errors = [];
const page = await ctx.newPage();
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|fonts\.g|ERR_|net::/.test(m.text())) errors.push(`console: ${m.text()}`); });
page.on('dialog', (d) => d.accept());

await page.goto(`${base}/index.html`);
await page.waitForSelector('.tile');
await page.evaluate(() => { try { localStorage.setItem('kids-education:v1', JSON.stringify({ profile: { name: 'Test', number: 7 }, unlockAll: true, settings: { autoReadEn: false, sound: false } })); } catch {} });
await page.reload();
if (shots) await page.screenshot({ path: 'screenshots/hub.png', fullPage: true });

let total = 0;
const known = new Map(); // question text -> right answer text (so exam retries pass)
for (const l of lessons) {
  await page.goto(`${base}/player.html?course=soccer&lesson=${l.n}`);
  await page.waitForSelector('.stage');
  let guard = 0, frames = 0;
  while (guard++ < 400) {
    await page.waitForTimeout(shots ? 700 : 60);
    if (await page.$('.option:not([disabled])') && !(await page.$('.option.correct'))) {
      // answer: use a remembered right answer, otherwise try each option until one turns green
      const qText = await page.$eval('.stage .text-he', (e) => e.textContent).catch(() => '');
      let opts = await page.$$('.option:not([disabled])');
      if (process.env.WRONG && !known.has(qText)) opts = opts.reverse();
      if (known.has(qText)) {
        const want = known.get(qText);
        for (const o of opts) if ((await o.textContent()) === want) { opts = [o, ...opts.filter((x) => x !== o)]; break; }
      }
      for (const o of opts) {
        await o.click();
        await page.waitForTimeout(40);
        const ok = await page.$('.option.correct');
        if (ok) { known.set(qText, await ok.textContent()); break; }
      }
    }
    const retry = await page.$('.retry');
    if (retry) { await retry.click(); continue; }
    const next = await page.$('.nav .next:not([hidden])');
    if (!next) break; // reward frame
    if (await next.isDisabled()) { errors.push(`lesson ${l.n}: stuck on disabled Next at step ${guard}`); break; }
    if (shots && frames < 40) await page.screenshot({ path: `screenshots/l${String(l.n).padStart(2, '0')}-${String(frames).padStart(2, '0')}.png` });
    frames++;
    await next.click();
  }
  const done = await page.$('.reward .item-big, .reward .char');
  if (!done) errors.push(`lesson ${l.n}: did not reach the reward frame`);
  if (shots) await page.screenshot({ path: `screenshots/l${String(l.n).padStart(2, '0')}-reward.png` });
  console.log(`lesson ${l.n} ✓ ${frames} steps`);
  total += frames;
}
const state = await page.evaluate(() => JSON.parse(localStorage.getItem('kids-education:v1')));
console.log(`XP ${state.xp}, items ${state.items.join(',')}, exams ${Object.keys(state.exams).join(',') || '-'}`);
await browser.close();
server.close();
if (errors.length) { console.error('\nERRORS:\n' + [...new Set(errors)].join('\n')); process.exit(1); }
console.log(`OK — ${lessons.length} lessons, ${total} steps, no errors`);
