import { Frame } from './Frame.js';
import { T, esc } from '../Text.js';
import { Speech } from '../Speech.js';
import { Sound } from '../Sound.js';
import { Progress } from '../Progress.js';
import { confetti } from '../ui.js';

/**
 * A quiz: several questions, one per step. The child can retry a wrong
 * answer; stars are based on how many were right on the first try.
 *
 * new QuizFrame({ id:'q1', title: T('חידון','Quiz'), questions:[...] })
 * Exams: new QuizFrame({ id:'exam', exam: true, examKey:'soccer/stage1', pass: 0.7, questions })
 */
export class QuizFrame extends Frame {
  constructor(opts) {
    super(opts);
    this.questions = opts.questions || [];
    this.title = opts.title ? T(opts.title) : opts.exam ? T('מבחן שלב', 'Stage exam') : T('חידון', 'Quiz time');
    this.reset();
  }
  reset() {
    this.step = 0;
    this.firstTry = new Array(this.questions.length).fill(null); // true / false
    this.answered = new Array(this.questions.length).fill(false);
    this.finished = false;
    this.result = null;
    // shuffle multiple-choice options (not true/false) so the right answer moves around
    this.order = this.questions.map((q) => {
      const idx = q.options().map((_, i) => i);
      if (q.constructor.name === 'TrueFalse') return idx;
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      return idx;
    });
  }
  get steps() { return this.questions.length + 1; } // + summary
  enter() { if (this.finished && !this.result?.passed && this.opts.exam) this.reset(); }
  texts() { return [this.title, ...this.questions.flatMap((q) => q.texts())]; }

  canAdvance() {
    if (this.step < this.questions.length) return this.answered[this.step];
    // summary: an exam must be passed to continue
    return !this.opts.exam || this.result?.passed;
  }

  next() {
    if (this.step < this.questions.length) { this.step++; return true; }
    return false;
  }
  prev() { return false; } // no going back inside a quiz

  render(root, ctx) {
    if (this.step >= this.questions.length) return this._summary(root, ctx);
    const q = this.questions[this.step];
    const el = document.createElement('section');
    el.className = 'stage';
    el.dir = 'rtl';
    const opts = this.order[this.step].map((i) => q.options()[i]);
    el.innerHTML = `
      <div class="quiz-head">
        <span class="lang-badge">${this.opts.exam ? '🎓' : '❓'} ${esc(this.title.he)} · ${esc(this.title.en)}</span>
        <span class="q-count" dir="ltr">${this.step + 1} / ${this.questions.length}</span>
        <button class="btn small secondary say" style="margin-inline-start:auto">🔊</button>
      </div>
      ${q.promptHtml()}
      <div class="options ${opts.length > 2 ? 'two' : 'two'}"></div>
      <div class="feedback" hidden></div>`;
    root.append(el);
    el.querySelector('.say').onclick = () => {
      Speech.speak(q.q.he, 'he', { onEnd: () => Speech.speak(q.q.en, 'en') });
    };
    const box = el.querySelector('.options');
    const fb = el.querySelector('.feedback');
    opts.forEach((o) => {
      const b = document.createElement('button');
      b.className = 'option';
      b.innerHTML = `${o.e ? `<span class="emo">${esc(o.e)}</span>` : ''}<span class="lbl"><span class="he">${esc(o.label.he)}</span><span class="en">${esc(o.label.en)}</span></span>`;
      if (this.answered[this.step] && o.correct) b.classList.add('correct');
      b.onclick = () => {
        if (this.answered[this.step]) return;
        if (o.correct) {
          b.classList.add('correct');
          if (this.firstTry[this.step] === null) this.firstTry[this.step] = true;
          this.answered[this.step] = true;
          Sound.ding();
          box.querySelectorAll('.option').forEach((x) => { x.disabled = true; });
          fb.hidden = false; fb.className = 'feedback ok';
          fb.innerHTML = `<b>🎉 ${esc(praise())}</b>${q.explain ? `<div dir="rtl">${esc(q.explain.he)}</div><div class="hint en" dir="ltr">${esc(q.explain.en)}</div>` : ''}`;
          ctx.refreshNav();
        } else {
          b.classList.add('wrong'); b.disabled = true;
          if (this.firstTry[this.step] === null) this.firstTry[this.step] = false;
          Sound.oops();
          fb.hidden = false; fb.className = 'feedback no';
          fb.innerHTML = `<b>🤔 נסה שוב!</b> <span class="hint en" style="border:0">Try again!</span>`;
        }
      };
      box.append(b);
    });
  }

  _summary(root, ctx) {
    if (!this.finished) {
      const right = this.firstTry.filter(Boolean).length;
      const ratio = this.questions.length ? right / this.questions.length : 1;
      const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : 1;
      const passed = !this.opts.exam || ratio >= (this.opts.pass ?? 0.7);
      this.result = { right, ratio, stars, passed };
      this.finished = true;
      if (passed) {
        const xp = right * (this.opts.exam ? 15 : 10) + 5 * (this.questions.length - right);
        const improved = Progress.recordQuiz(ctx.lessonKey, this.id || 'quiz', stars);
        if (improved) Progress.addXp(xp);
        this.result.xp = improved ? xp : 0;
        if (this.opts.exam && this.opts.examKey) this.result.firstPass = Progress.passExam(this.opts.examKey);
      }
    }
    const r = this.result;
    const el = document.createElement('section');
    el.className = 'stage reward';
    const starsHtml = [1, 2, 3].map((i) => `<span class="${i <= r.stars ? '' : 'off'}">⭐</span>`).join('');
    if (r.passed) {
      el.innerHTML = `
        <div class="stars">${starsHtml}</div>
        <h2 class="big-title" dir="rtl">${r.stars === 3 ? 'מושלם! אלוף!' : r.stars === 2 ? 'כל הכבוד!' : 'יופי, ממשיכים!'}</h2>
        <div class="hint en" dir="ltr" style="border:0">${r.stars === 3 ? 'Perfect! Champion!' : r.stars === 2 ? 'Great job!' : 'Nice, keep going!'}</div>
        <p dir="rtl">ענית נכון בפעם הראשונה על <b>${r.right}</b> מתוך <b>${this.questions.length}</b></p>
        ${r.xp ? `<p class="xp-chip">+${r.xp} XP</p>` : ''}`;
      Sound.fanfare();
      if (r.stars >= 2) confetti();
    } else {
      el.innerHTML = `
        <div class="item-big">💪</div>
        <h2 class="big-title" dir="rtl">כמעט! צריך ${Math.ceil((this.opts.pass ?? 0.7) * this.questions.length)} תשובות נכונות</h2>
        <div class="hint en" dir="ltr" style="border:0">Almost! Let's try the exam again.</div>
        <p dir="rtl">ענית נכון על ${r.right} מתוך ${this.questions.length}. אפשר לחזור לשיעורים ולנסות שוב.</p>
        <button class="btn accent retry">🔁 לנסות שוב · Try again</button>`;
      el.querySelector('.retry').onclick = () => { this.reset(); ctx.rerender(); };
    }
    root.append(el);
  }
}

const PRAISE = ['מעולה!', 'נכון!', 'אלוף!', 'בדיוק!', 'יפה מאוד!', 'גול!'];
function praise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }
