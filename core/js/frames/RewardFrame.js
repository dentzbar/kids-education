import { Frame } from './Frame.js';
import { T, esc } from '../Text.js';
import { Progress } from '../Progress.js';
import { Character } from '../Character.js';
import { ITEMS } from '../items.js';
import { Sound } from '../Sound.js';
import { confetti } from '../ui.js';

/**
 * Last frame of a lesson: gives the lesson's item + XP, marks the lesson done,
 * and shows the character (with a big "level up" if a stage exam was passed).
 * The Lesson adds this frame automatically.
 */
export class RewardFrame extends Frame {
  constructor(opts) { super(opts); this.given = false; }
  texts() { return [this.opts.message].filter(Boolean); }

  render(root, ctx) {
    const { reward = {}, message } = this.opts;
    if (!this.given) {
      this.given = true;
      this.newItem = Progress.giveItem(reward.item);
      const first = Progress.completeLesson(ctx.lessonKey);
      if (first && reward.xp) Progress.addXp(reward.xp);
      this.firstTime = first;
    }
    const tierNow = Progress.examsPassed;
    const levelUp = reward.levelUp && ctx.tierAtStart < tierNow;
    const item = ITEMS[reward.item];
    const ch = new Character(Progress.profile, tierNow, Progress.data.items);

    const el = document.createElement('section');
    el.className = 'stage reward';
    el.innerHTML = `
      ${levelUp ? `<div class="lang-badge" style="align-self:center;background:var(--accent);color:var(--accent-ink);font-size:1.1rem">⬆️ עלית שלב! · LEVEL UP!</div>` : ''}
      <h2 class="big-title" dir="rtl">${levelUp ? `עכשיו אתה ${esc(ch.tierName.he)}!` : 'סיימת את השיעור!'}</h2>
      <div class="hint en" dir="ltr" style="border:0">${levelUp ? `You are now: ${esc(ch.tierName.en)}!` : 'Lesson complete!'}</div>
      <div style="display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap">
        <div style="width:180px;aspect-ratio:2/3" class="char"></div>
        ${item ? `<div><div class="item-big">${item.emoji}</div>
          <div dir="rtl"><b>קיבלת: ${esc(item.name.he)}</b></div>
          <div class="hint en" dir="ltr" style="border:0">You got: ${esc(item.name.en)}</div></div>` : ''}
      </div>
      ${message ? `<p dir="rtl">${esc(T(message).he)}</p><p class="hint en" dir="ltr">${esc(T(message).en)}</p>` : ''}
      ${this.firstTime && reward.xp ? `<p class="xp-chip">+${reward.xp} XP</p>` : ''}
      <a class="btn accent" href="./index.html">🏠 למסך הבית · Home</a>`;
    root.append(el);
    el.querySelector('.char').innerHTML = ch.svg();
    confetti(levelUp ? 160 : 90);
    levelUp ? Sound.levelUp() : Sound.fanfare();
  }
}
