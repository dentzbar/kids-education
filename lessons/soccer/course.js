import { Course } from '../../core/js/Lesson.js';
import { T } from '../../core/js/Text.js';

/** The soccer course: 15 lessons in 3 stages. Lessons 5, 10, 15 end with a stage exam. */
export default new Course({
  id: 'soccer',
  icon: '⚽',
  title: T('מסע הכדורגל: מילד לכוכב', 'The Soccer Journey: from Kid to Star'),
  stages: [
    {
      title: T('שלב 1: חוקי המשחק', 'Stage 1: The Laws of the Game'),
      sub: T('לומדים איך משחקים: המגרש, הזמן, העבירות והכרטיסים', 'How the game works: pitch, time, fouls and cards'),
      color: '#2f80ed',
      lessons: [
        { n: 1, dir: '01-game-and-pitch', icon: '🏟️', title: T('המשחק והמגרש', 'The Game & the Pitch') },
        { n: 2, dir: '02-time-and-referees', icon: '⏱️', title: T('הזמן והשופטים', 'Time & Referees') },
        { n: 3, dir: '03-in-and-out', icon: '↩️', title: T('הכדור בפנים ובחוץ', 'Ball In & Out') },
        { n: 4, dir: '04-fouls', icon: '🤼', title: T('עבירה או לא?', 'Foul or Not?') },
        { n: 5, dir: '05-cards-and-penalties', icon: '🟨', title: T('כרטיסים ופנדלים', 'Cards & Penalties'), exam: true },
      ],
    },
    {
      title: T('שלב 2: כישורים וטקטיקה', 'Stage 2: Skills & Tactics'),
      sub: T('נבדל, שליטה בכדור, חטיפת כדור, שוער וטקטיקה', 'Offside, ball skills, winning the ball, goalkeeping, tactics'),
      color: '#e63946',
      lessons: [
        { n: 6, dir: '06-offside', icon: '🚩', title: T('נבדל', 'Offside') },
        { n: 7, dir: '07-ball-mastery', icon: '🎯', title: T('שליטה בכדור', 'Ball Mastery') },
        { n: 8, dir: '08-winning-the-ball', icon: '🦶', title: T('איך חוטפים כדור', 'Winning the Ball') },
        { n: 9, dir: '09-goalkeeper', icon: '🧤', title: T('השוער', 'The Goalkeeper') },
        { n: 10, dir: '10-team-and-tactics', icon: '📋', title: T('קבוצה וטקטיקה', 'Team & Tactics'), exam: true },
      ],
    },
    {
      title: T('שלב 3: עולם הכדורגל', 'Stage 3: The World of Soccer'),
      sub: T('ליגות, טורנירים, המונדיאל, הכדורגל בישראל והכוכבים', 'Leagues, tournaments, the World Cup, Israeli soccer and the stars'),
      color: '#f4b400',
      lessons: [
        { n: 11, dir: '11-world-leagues', icon: '🌍', title: T('ליגות בעולם', 'Leagues Around the World') },
        { n: 12, dir: '12-tournaments', icon: '🏆', title: T('טורנירים גדולים', 'Big Tournaments') },
        { n: 13, dir: '13-world-cup-2026', icon: '🇺🇸', title: T('מונדיאל 2026', 'World Cup 2026') },
        { n: 14, dir: '14-israeli-soccer', icon: '🇮🇱', title: T('הכדורגל בישראל', 'Soccer in Israel') },
        { n: 15, dir: '15-stars-and-legends', icon: '🌟', title: T('כוכבים ואגדות', 'Stars & Legends'), exam: true },
      ],
    },
  ],
});
