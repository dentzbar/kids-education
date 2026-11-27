import { Frame } from './Frame.js';
import { T, esc } from '../Text.js';
import { Speech } from '../Speech.js';

/**
 * Plays a local MP4 made with HyperFrames (see videos/). The video already
 * carries Hebrew and English titles, so it is a single step.
 *
 * new VideoFrame({ src: 'videos/out/soccer-01.mp4', poster: '...jpg', title: T('...','...') })
 */
export class VideoFrame extends Frame {
  texts() { return [this.opts.title].filter(Boolean); }
  render(root) {
    const o = this.opts;
    const el = document.createElement('section');
    el.className = 'stage';
    el.dir = 'rtl';
    const title = o.title ? T(o.title) : null;
    el.innerHTML = `
      <span class="lang-badge">🎬 סרטון · Video</span>
      ${title ? `<h2 class="big-title text-he">${esc(title.he)}</h2><div class="hint en" dir="ltr" style="border:0;margin-top:-10px">${esc(title.en)}</div>` : ''}
      <video class="lesson-video" controls playsinline preload="metadata" ${o.poster ? `poster="${esc(o.poster)}"` : ''} style="width:100%;border-radius:18px;background:#000;aspect-ratio:16/9">
        <source src="${esc(o.src)}" type="video/mp4">
      </video>
      <div class="hint he missing" hidden>הסרטון עוד לא מוכן. אפשר להמשיך לשיעור!</div>`;
    root.append(el);
    const v = el.querySelector('video');
    v.addEventListener('error', () => { el.querySelector('.missing').hidden = false; v.hidden = true; }, true);
    v.querySelector('source').addEventListener('error', () => { el.querySelector('.missing').hidden = false; v.hidden = true; });
    this.video = v;
  }
  leave() { Speech.stop(); try { this.video?.pause(); } catch { /* */ } }
}
