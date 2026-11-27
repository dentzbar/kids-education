import { Progress } from './Progress.js';
import { Speech } from './Speech.js';
import { Sound } from './Sound.js';
import { ContentFrame } from './frames/ContentFrame.js';
import { QuizFrame } from './frames/QuizFrame.js';
import { RewardFrame } from './frames/RewardFrame.js';
import { esc } from './Text.js';

/**
 * Runs one lesson: renders the current frame, the progress bar and the
 * Back / Next buttons. Each frame decides its own internal steps.
 */
export class LessonPlayer {
  /**
   * @param {HTMLElement} root    where frames render
   * @param {import('./Lesson.js').Lesson} lesson
   * @param {{ lessonKey:string, nav:HTMLElement, bar:HTMLElement, xp:HTMLElement, title:HTMLElement }} ui
   */
  constructor(root, lesson, ui) {
    this.root = root;
    this.lesson = lesson;
    this.ui = ui;
    this.index = 0;
    this.ctx = {
      player: this,
      lesson,
      lessonKey: ui.lessonKey,
      tierAtStart: Progress.examsPassed,
      rerender: () => this.render(),
      refreshNav: () => this.refreshNav(),
    };
    Sound.enabled = Progress.settings.sound !== false;
    ui.title.textContent = `${lesson.icon} ${lesson.title.he} · ${lesson.title.en}`;
    document.title = `${lesson.title.he} · ${lesson.title.en}`;
    this.backBtn = ui.nav.querySelector('.back');
    this.nextBtn = ui.nav.querySelector('.next');
    this.backBtn.onclick = () => this.back();
    this.nextBtn.onclick = () => this.next();
    document.addEventListener('keydown', (e) => {
      if (e.target.closest('input,textarea')) return;
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); if (!this.nextBtn.disabled) this.next(); }
      if (e.key === 'Backspace' || e.key === 'PageUp') { e.preventDefault(); this.back(); }
    });
    Progress.onChange(() => this.updateXp());
    this.updateXp();
    // ?f=<index> jumps to a frame (handy for parents/tests)
    const f = Number(new URLSearchParams(location.search).get('f'));
    if (f > 0 && f < lesson.frames.length) this.index = f;
    this.frame.enter(this.ctx);
    this.render();
  }

  get frame() { return this.lesson.frames[this.index]; }

  render() {
    Speech.stop();
    this.root.innerHTML = '';
    this.frame.render(this.root, this.ctx);
    this.refreshNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  refreshNav() {
    const f = this.frame;
    const before = this.lesson.frames.slice(0, this.index).reduce((a, x) => a + x.steps, 0);
    this.ui.bar.style.width = `${Math.round(((before + f.step + 1) / this.lesson.totalSteps) * 100)}%`;
    const isReward = f instanceof RewardFrame;
    this.nextBtn.hidden = isReward;
    this.nextBtn.disabled = !f.canAdvance();
    this.backBtn.disabled = this.index === 0 && f.step === 0;
    this.backBtn.hidden = f instanceof QuizFrame && !f.finished && f.step > 0;
    let label = 'הבא · Next';
    if (f instanceof ContentFrame && f.step === 0) label = '🇬🇧 English';
    if (f instanceof QuizFrame && f.step < f.questions.length && !f.answered[f.step]) label = 'בחר תשובה · Choose';
    if (f instanceof QuizFrame && f.step === f.steps - 2 && f.answered[f.step]) label = 'תוצאות · Results';
    this.nextBtn.innerHTML = `${esc(label)} <span aria-hidden="true">⬅</span>`;
  }

  next() {
    const f = this.frame;
    if (!f.canAdvance()) return;
    if (f.next()) { this.render(); return; }
    if (this.index < this.lesson.frames.length - 1) {
      f.leave();
      this.index++;
      this.frame.enter(this.ctx);
      this.render();
    }
  }

  back() {
    const f = this.frame;
    if (f.prev()) { this.render(); return; }
    if (this.index > 0) {
      f.leave();
      this.index--;
      const p = this.frame;
      p.enter(this.ctx);
      // land on the last step of the previous frame (a finished quiz shows its summary)
      if (p instanceof QuizFrame) p.step = p.finished ? p.steps - 1 : 0;
      else p.step = p.steps - 1;
      this.render();
    }
  }

  updateXp() { this.ui.xp.textContent = `⭐ ${Progress.data.xp} XP`; }
}
