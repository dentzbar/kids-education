/**
 * Read-aloud with the browser's built-in voices (Web Speech API).
 * Hebrew is read at normal speed; English slowly, with word highlighting.
 * Everything degrades silently if the device has no voice for a language.
 */
const LANG = { he: 'he-IL', en: 'en-US' };

class SpeechService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    if (this.synth) {
      const load = () => { this.voices = this.synth.getVoices(); };
      load();
      this.synth.addEventListener?.('voiceschanged', load);
    }
  }
  get supported() { return !!this.synth; }
  hasVoice(lang) {
    const code = LANG[lang];
    return this.voices.some((v) => v.lang?.replace('_', '-').toLowerCase().startsWith(code.slice(0, 2)));
  }
  voiceFor(lang) {
    const code = LANG[lang];
    const vs = this.voices.filter((v) => v.lang?.replace('_', '-').toLowerCase().startsWith(code.slice(0, 2)));
    // Prefer local, natural-sounding voices.
    return vs.find((v) => /natural|google|siri|samantha|carmit/i.test(v.name)) || vs.find((v) => v.localService) || vs[0] || null;
  }
  stop() { try { this.synth?.cancel(); } catch { /* ignore */ } }
  /**
   * Speak text.
   * @param {string} text
   * @param {'he'|'en'} lang
   * @param {{rate?:number, onWord?:(charIndex:number)=>void, onEnd?:()=>void}} opts
   */
  speak(text, lang, opts = {}) {
    if (!this.synth) { opts.onEnd?.(); return; }
    this.stop();
    const u = new SpeechSynthesisUtterance(text.replace(/\*\*/g, ''));
    u.lang = LANG[lang];
    const v = this.voiceFor(lang);
    if (v) u.voice = v;
    u.rate = opts.rate ?? (lang === 'en' ? 0.72 : 0.95);
    u.pitch = 1.05;
    u.onboundary = (e) => { if (e.name === 'word' || e.name === undefined) opts.onWord?.(e.charIndex); };
    u.onend = () => opts.onEnd?.();
    u.onerror = () => opts.onEnd?.();
    try { this.synth.speak(u); } catch { opts.onEnd?.(); }
  }
}

export const Speech = new SpeechService();

/**
 * Render English text as word spans and return a function that highlights
 * the word at a given character index (for speech boundary events).
 * `text` may contain **bold** markers; indexes refer to the plain text
 * returned in `.plain` (speak that, so the indexes line up).
 */
export function wordSpans(el, text) {
  // strip ** markers, remember which characters are bold
  let plain = '';
  const bold = [];
  let on = false;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '*' && text[i + 1] === '*') { on = !on; i++; continue; }
    plain += text[i]; bold.push(on);
  }
  el.innerHTML = '';
  const re = /\S+/g;
  let m;
  const words = [];
  let last = 0;
  while ((m = re.exec(plain))) {
    if (m.index > last) el.append(document.createTextNode(plain.slice(last, m.index)));
    const span = document.createElement('span');
    span.className = 'w';
    if (bold[m.index] || bold[m.index + m[0].length - 1]) { const b = document.createElement('b'); b.textContent = m[0]; span.append(b); }
    else span.textContent = m[0];
    el.append(span);
    words.push({ start: m.index, end: m.index + m[0].length, span });
    last = m.index + m[0].length;
  }
  if (last < plain.length) el.append(document.createTextNode(plain.slice(last)));
  return {
    plain,
    highlight(charIndex) {
      words.forEach((w) => w.span.classList.toggle('on', charIndex >= w.start && charIndex < w.end + 1));
    },
    clear() { words.forEach((w) => w.span.classList.remove('on')); },
    words,
  };
}
