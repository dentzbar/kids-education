import { T, esc } from '../Text.js';

/**
 * Base class for a quiz question. Every question has a bilingual prompt,
 * an optional emoji/picture, and an `explain` text shown after answering.
 */
export class Question {
  constructor({ q, e, explain, id } = {}) {
    this.q = T(q);
    this.e = e || '';
    this.explain = explain ? T(explain) : null;
    this.id = id;
  }
  /** Options shown as buttons: [{ label:Text, e?:string, correct:boolean }] */
  options() { return []; }
  texts() { return [this.q, this.explain, ...this.options().map((o) => o.label)].filter(Boolean); }
  problems(where) {
    const p = [];
    const opts = this.options();
    if (opts.length < 2) p.push(`${where}: needs at least 2 options`);
    if (opts.filter((o) => o.correct).length !== 1) p.push(`${where}: needs exactly 1 correct option`);
    return p;
  }
  /** HTML for the prompt. */
  promptHtml() {
    return `${this.e ? `<div class="q-emoji" style="font-size:3.4rem;text-align:center">${esc(this.e)}</div>` : ''}
      <div class="text-he" dir="rtl"><b>${esc(this.q.he)}</b></div>
      <div class="hint en" dir="ltr">${esc(this.q.en)}</div>`;
  }
}

/**
 * Multiple choice. `options: [T|[he,en]|{he,en,e}]`, `answer`: index of the correct one.
 * new MultipleChoice({ q: T('?','?'), options: [T('א','a'), T('ב','b')], answer: 0, explain: T(...) })
 */
export class MultipleChoice extends Question {
  constructor(opts) {
    super(opts);
    this._options = opts.options.map((o, i) => {
      const label = Array.isArray(o) ? T(o[0], o[1]) : T(o);
      return { label, e: o.e || '', correct: i === opts.answer };
    });
  }
  options() { return this._options; }
}

/** True / false with friendly icons. new TrueFalse({ q, answer: true, explain }) */
export class TrueFalse extends Question {
  constructor(opts) { super(opts); this.answer = !!opts.answer; }
  options() {
    return [
      { label: T('נכון', 'True'), e: '👍', correct: this.answer === true },
      { label: T('לא נכון', 'False'), e: '👎', correct: this.answer === false },
    ];
  }
}

/** Pick the right picture: options are emoji with labels. new PickPicture({ q, options:[{e:'🟨', he, en}], answer }) */
export class PickPicture extends MultipleChoice {}
