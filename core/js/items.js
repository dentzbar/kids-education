import { T } from './Text.js';

/**
 * Global catalog of collectible items. Lessons reference items by id in their
 * `reward`. `slot` items are drawn on the character; the rest sit on the shelf.
 */
export const ITEMS = {
  ball:        { emoji: '⚽', slot: 'ball',     name: T('כדור כדורגל', 'Soccer ball') },
  stopwatch:   { emoji: '⏱️', name: T('שעון עצר של שופט', "Referee's stopwatch") },
  shinguards:  { emoji: '🧦', slot: 'socks',    name: T('מגיני שוקיים וגרביים', 'Shin guards & socks') },
  fairplay:    { emoji: '🤝', name: T('תג משחק הוגן', 'Fair-play badge') },
  boots:       { emoji: '👟', slot: 'boots',    name: T('נעלי כדורגל', 'Soccer boots') },
  flag:        { emoji: '🚩', name: T('דגל של קוון', "Assistant referee's flag") },
  skillstar:   { emoji: '🌟', name: T('כוכב הכישרון', 'Skill star') },
  wristband:   { emoji: '💪', slot: 'wrist',    name: T('צמיד זיעה', 'Sweatband') },
  gloves:      { emoji: '🧤', name: T('כפפות שוער', "Goalkeeper's gloves") },
  armband:     { emoji: '©️', slot: 'armband',  name: T('סרט קפטן', 'Captain armband') },
  scarf:       { emoji: '🧣', slot: 'scarf',    name: T('צעיף אוהדים', 'Fan scarf') },
  medal:       { emoji: '🏅', slot: 'medal',    name: T('מדליית טורניר', 'Tournament medal') },
  ticket:      { emoji: '🎫', name: T('כרטיס למונדיאל', 'World Cup ticket') },
  israelflag:  { emoji: '🇮🇱', name: T('דגל ישראל', 'Israeli flag') },
  goldenboots: { emoji: '🥇', slot: 'goldboots', name: T('נעלי זהב', 'Golden boots') },
  trophy:      { emoji: '🏆', slot: 'trophy',   name: T('גביע הזהב', 'Golden trophy') },
};

/** Character tiers, unlocked by passing stage exams. */
export const TIERS = [
  { name: T('ילד שאוהב כדורגל', 'A kid who loves soccer') },
  { name: T('שחקן אקדמיה', 'Academy player') },
  { name: T('שחקן מקצוען', 'Pro player') },
  { name: T('כוכב-על', 'Superstar') },
  { name: T('קפטן הנבחרת', 'National team captain') },
  { name: T('אגדה', 'Legend') },
];
