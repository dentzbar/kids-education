/**
 * Saved progress for the child: profile, XP, items, finished lessons, passed exams.
 * Stored in this browser's localStorage. Every access is wrapped in try/catch so
 * the app still works (without saving) in private mode or when storage is blocked.
 */
const KEY = 'kids-education:v1';

const DEFAULT = () => ({
  v: 1,
  profile: { name: '', number: 10, skin: '#f1c27d', hair: '#3b2414' },
  xp: 0,
  items: [],
  lessons: {},      // "soccer/1": { done, stars, quizzes: { [quizId]: stars } }
  exams: {},        // "soccer/stage1": true
  settings: { autoReadEn: true, autoReadHe: false, sound: true },
  unlockAll: false,
});

class ProgressStore {
  constructor() { this.data = this._load(); this.listeners = new Set(); }

  _load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return DEFAULT();
      const d = JSON.parse(raw);
      const base = DEFAULT();
      return { ...base, ...d, profile: { ...base.profile, ...d.profile }, settings: { ...base.settings, ...d.settings } };
    } catch { return DEFAULT(); }
  }
  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* storage unavailable */ }
    this.listeners.forEach((fn) => fn(this.data));
  }
  onChange(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }

  get profile() { return this.data.profile; }
  setProfile(patch) { Object.assign(this.data.profile, patch); this.save(); }
  get settings() { return this.data.settings; }
  setSetting(k, v) { this.data.settings[k] = v; this.save(); }

  addXp(n) { this.data.xp += Math.max(0, Math.round(n)); this.save(); }
  hasItem(id) { return this.data.items.includes(id); }
  giveItem(id) { if (id && !this.hasItem(id)) { this.data.items.push(id); this.save(); return true; } return false; }

  lesson(key) { return this.data.lessons[key] || { done: false, stars: 0, quizzes: {} }; }
  /** Record quiz stars; returns true if this improved the best score. */
  recordQuiz(lessonKey, quizId, stars) {
    const l = this.data.lessons[lessonKey] ||= { done: false, stars: 0, quizzes: {} };
    const prev = l.quizzes[quizId] || 0;
    if (stars > prev) { l.quizzes[quizId] = stars; this.save(); return true; }
    return false;
  }
  completeLesson(lessonKey) {
    const l = this.data.lessons[lessonKey] ||= { done: false, stars: 0, quizzes: {} };
    const qs = Object.values(l.quizzes);
    l.stars = qs.length ? Math.round(qs.reduce((a, b) => a + b, 0) / qs.length) : 3;
    const first = !l.done;
    l.done = true;
    this.save();
    return first;
  }
  passExam(examKey) { const first = !this.data.exams[examKey]; this.data.exams[examKey] = true; this.save(); return first; }
  examPassed(examKey) { return !!this.data.exams[examKey]; }
  get examsPassed() { return Object.values(this.data.exams).filter(Boolean).length; }

  setUnlockAll(v) { this.data.unlockAll = !!v; this.save(); }
  reset() { const keepProfile = this.data.profile; this.data = DEFAULT(); this.data.profile = keepProfile; this.save(); }
}

export const Progress = new ProgressStore();
