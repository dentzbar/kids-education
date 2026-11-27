/**
 * Bilingual text. Every piece of text a child sees is a Text with both
 * Hebrew (`he`) and English (`en`). Lessons create them with T(he, en).
 */
export class Text {
  /** @param {string} he  Hebrew  @param {string} en English */
  constructor(he, en) {
    this.he = he;
    this.en = en;
  }
  get(lang) { return lang === 'en' ? this.en : this.he; }
  /** Returns a list of problems (empty if valid). Used by tools/validate.mjs. */
  problems(where = '') {
    const p = [];
    if (!this.he || !String(this.he).trim()) p.push(`${where}: missing Hebrew`);
    if (!this.en || !String(this.en).trim()) p.push(`${where}: missing English`);
    if (this.he && /[a-z]{4,}/i.test(this.he.replace(/VAR|FIFA|UEFA|[A-Z]{2,}/g, ''))) {
      // A long Latin word inside Hebrew text is usually a copy/paste mistake.
      p.push(`${where}: Hebrew text contains Latin words → "${this.he}"`);
    }
    if (this.en && /[֐-׿]/.test(this.en)) p.push(`${where}: English text contains Hebrew → "${this.en}"`);
    return p;
  }
}

/** Shorthand: T('שלום', 'Hello') or T({he, en}). */
export function T(he, en) {
  if (he instanceof Text) return he;
  if (he && typeof he === 'object') return new Text(he.he, he.en);
  return new Text(he, en);
}

/** Escape a string for safe insertion into HTML. */
export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Allow very small markup in lesson text: **bold** only. */
export function rich(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
