/**
 * Base class for one screen ("frame") of a lesson.
 *
 * A frame may have several internal steps (e.g. Hebrew pass → English pass).
 * The LessonPlayer calls:
 *   render(root, ctx)   draw the current step into `root`
 *   next()              advance an internal step; return false when the frame is finished
 *   canAdvance()        whether the Next button is enabled
 *   leave()             cleanup (stop animations / speech)
 *
 * ctx = { player, lesson, progress, lang, rerender(), refreshNav() }
 */
export class Frame {
  constructor(opts = {}) {
    this.opts = opts;
    this.id = opts.id || null;
    this.step = 0;
  }
  /** Number of internal steps; used for the progress bar. */
  get steps() { return 1; }
  enter(_ctx) { this.step = 0; }
  render(_root, _ctx) { throw new Error('Frame.render() not implemented'); }
  next() { if (this.step < this.steps - 1) { this.step++; return true; } return false; }
  prev() { if (this.step > 0) { this.step--; return true; } return false; }
  canAdvance() { return true; }
  leave() {}
  /** Every Text inside the frame (for validation). Subclasses add theirs. */
  texts() { return []; }
  get kind() { return this.constructor.name; }
}
