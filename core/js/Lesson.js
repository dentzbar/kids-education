import { T } from './Text.js';
import { RewardFrame } from './frames/RewardFrame.js';
import { VideoFrame } from './frames/VideoFrame.js';

/**
 * A lesson = ordered frames + a reward. The reward frame is added automatically,
 * and if `video` is given a VideoFrame (HyperFrames MP4) is put first.
 *
 * export default new Lesson({
 *   id: 'soccer-01', title: T('...','...'), icon: '⚽',
 *   video: { src: 'videos/out/soccer-01.mp4', poster: 'videos/out/soccer-01.jpg' },
 *   frames: [ new ContentFrame(...), new QuizFrame(...), ... ],
 *   reward: { item: 'ball', xp: 50, levelUp: false },
 *   outro: T('...','...'),
 * })
 */
export class Lesson {
  constructor(opts) {
    this.id = opts.id;
    this.title = T(opts.title);
    this.icon = opts.icon || '📘';
    this.reward = opts.reward || {};
    const frames = [...opts.frames];
    if (opts.video) frames.unshift(new VideoFrame({ title: opts.video.title || this.title, ...opts.video }));
    frames.push(new RewardFrame({ reward: this.reward, message: opts.outro }));
    this.frames = frames;
  }
  get totalSteps() { return this.frames.reduce((a, f) => a + f.steps, 0); }
  texts() { return [this.title, ...this.frames.flatMap((f) => f.texts())]; }
}

/**
 * A course = stages of lessons (manifest only, lessons load lazily).
 * new Course({ id:'soccer', title:T(..), stages:[{ title:T, sub:T, tierName, lessons:[{ n:1, dir:'01-x', title:T, icon, exam }] }] })
 */
export class Course {
  constructor(opts) {
    Object.assign(this, opts);
    this.title = T(opts.title);
    this.lessons = this.stages.flatMap((s, si) => s.lessons.map((l) => ({ ...l, stage: si, title: T(l.title) })));
  }
  lesson(n) { return this.lessons.find((l) => l.n === Number(n)); }
  key(n) { return `${this.id}/${n}`; }
  /** Path from the site root to the lesson module. */
  modulePath(n) { return `lessons/${this.id}/${this.lesson(n).dir}/lesson.js`; }
}
