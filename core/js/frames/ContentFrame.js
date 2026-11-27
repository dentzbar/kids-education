import { Frame } from './Frame.js';
import { T, esc, rich } from '../Text.js';
import { Speech, wordSpans } from '../Speech.js';
import { Progress } from '../Progress.js';

/**
 * A teaching frame: a title, a short text, and an animated scene and/or a
 * YouTube clip. It is shown twice: first in Hebrew (RTL), then in English
 * (LTR, big, read slowly with word highlighting, Hebrew kept as a hint).
 *
 * new ContentFrame({
 *   title: T('המגרש', 'The pitch'),
 *   text:  T('...', '...'),
 *   scene: new PitchScene({...}),          // optional
 *   video: { id: 'YouTubeId', start: 0, end: 60, title: T(...), checked: false }, // optional
 *   updated: '2026-11',                    // optional "facts as of" note
 * })
 */
export class ContentFrame extends Frame {
  get steps() { return 2; }
  get lang() { return this.step === 0 ? 'he' : 'en'; }

  texts() {
    const t = [this.opts.title, this.opts.text].filter(Boolean);
    if (this.opts.video?.title) t.push(this.opts.video.title);
    return t;
  }

  render(root, ctx) {
    const lang = this.lang;
    const o = this.opts;
    const el = document.createElement('section');
    el.className = 'stage';
    el.dir = lang === 'he' ? 'rtl' : 'ltr';
    const title = o.title ? `<h2 class="big-title text-${lang}">${esc(o.title.get(lang))}</h2>` : '';
    el.innerHTML = `
      <span class="lang-badge">${lang === 'he' ? '🇮🇱 עברית' : '🇬🇧 English'}</span>
      ${title}
      ${o.scene ? `<div class="scene"><button class="btn round secondary scene-replay" title="replay" aria-label="replay">🔁</button></div>` : ''}
      <div class="text-${lang} body"></div>
      <div class="say-row">
        <button class="btn small secondary say">🔊 ${lang === 'he' ? 'הקראה' : 'Read to me'}</button>
        ${lang === 'en' ? `<button class="btn small secondary say-slow">🐢 Slower</button>` : ''}
      </div>
      ${lang === 'en' ? `<div class="hint he" dir="rtl">${rich(o.text.he)}</div>` : ''}
      ${o.video ? this._videoHtml(lang) : ''}
      ${o.updated ? `<div class="hint ${lang}">${lang === 'he' ? 'מעודכן ל' : 'Updated: '}${esc(o.updated)}</div>` : ''}
    `;
    root.append(el);

    const body = el.querySelector('.body');
    const text = o.text.get(lang);
    let spans = null;
    if (lang === 'en') spans = wordSpans(body, text);
    else body.innerHTML = rich(text);

    const say = (rate) => {
      const full = (o.title ? o.title.get(lang) + '. ' : '');
      const offset = full.length;
      const plain = spans ? spans.plain : text.replace(/\*\*/g, '');
      Speech.speak(full + plain, lang, {
        rate,
        onWord: (i) => spans?.highlight(i - offset),
        onEnd: () => spans?.clear(),
      });
    };
    el.querySelector('.say').onclick = () => say();
    el.querySelector('.say-slow')?.addEventListener('click', () => say(0.55));

    if (o.scene) {
      const box = el.querySelector('.scene');
      o.scene.mount(box, lang);
      // replay button must stay on top of the svg
      box.append(box.querySelector('.scene-replay'));
      box.querySelector('.scene-replay').onclick = () => o.scene.play();
      requestAnimationFrame(() => o.scene.play({ silent: lang === 'en' }));
    }
    el.querySelector('.video-open')?.addEventListener('click', (e) => {
      const slot = e.target.closest('.video-slot');
      const v = o.video;
      const params = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1' });
      if (v.start) params.set('start', v.start);
      if (v.end) params.set('end', v.end);
      slot.querySelector('.video-frame').innerHTML =
        `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?${params}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen title="video"></iframe>`;
      e.target.remove();
    });

    const auto = lang === 'en' ? Progress.settings.autoReadEn : Progress.settings.autoReadHe;
    if (auto) setTimeout(() => say(), 500);
  }

  _videoHtml(lang) {
    const v = this.opts.video;
    const t = v.title ? esc(v.title.get(lang)) : '';
    return `<div class="video-slot">
      <button class="btn accent video-open">🎬 ${lang === 'he' ? 'סרטון' : 'Video'}${t ? ': ' + t : ''}</button>
      <div class="video-frame"></div>
      ${v.checked ? '' : `<div class="note">${lang === 'he' ? 'להורים: כדאי לצפות בסרטון לפני הילד.' : 'Parents: please preview this video first.'}</div>`}
    </div>`;
  }

  leave() { Speech.stop(); this.opts.scene?.unmount(); }
}

export { T };
