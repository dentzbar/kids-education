import { Lesson, T, Content, Quiz, MC, TF, Pitch, Formation, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-10',
  icon: '📋',
  title: T('קבוצה וטקטיקה', 'Team & Tactics'),
  video: soccerVideo(10, T('המאמן כדורי מציג: קבוצה וטקטיקה', 'Coach Kadur presents: Team & Tactics')),
  reward: { item: 'armband', xp: 120, levelUp: true },
  outro: T('סיימת את שלב 2! עכשיו אתה שחקן מקצוען. בשלב 3 נצא לעולם: ליגות, טורנירים והכוכבים הגדולים.', 'You finished Stage 2! Now you are a pro player. In Stage 3 we go out into the world: leagues, tournaments and the great stars.'),
  frames: [
    new Content({
      title: T('מה זה מערך?', 'What is a formation?'),
      text: T(
        '**מערך** אומר איך 10 השחקנים (בלי השוער) מסודרים על המגרש. סופרים מאחורה קדימה: **4-4-2** זה 4 מגנים, 4 קשרים ו-2 חלוצים.',
        'A **formation** tells how the 10 outfield players (not the goalkeeper) are arranged on the pitch. We count from back to front: **4-4-2** means 4 defenders, 4 midfielders and 2 forwards.',
      ),
      scene: new Formation({ formation: '4-4-2', label: T('4-4-2', '4-4-2') }),
    }),
    new Content({
      title: T('המערך 4-3-3', 'The 4-3-3'),
      text: T(
        'מערך פופולרי אחר הוא **4-3-3**: 4 מגנים, 3 קשרים ו-**3 חלוצים** — שני כנפיים מהירים בצדדים וחלוץ באמצע. זה מערך של קבוצות שאוהבות **להתקיף**.',
        'Another popular formation is **4-3-3**: 4 defenders, 3 midfielders and **3 forwards**, two fast wingers on the sides and a striker in the middle. Teams that love to **attack** use it.',
      ),
      scene: new Formation({ formation: '4-3-3', label: T('4-3-3', '4-3-3') }),
    }),
    new Content({
      title: T('רוחב ועומק', 'Width and depth'),
      text: T(
        'בהתקפה הקבוצה **נפתחת**: שחקנים רצים לצדדים (רוחב) ולמעלה (עומק), כדי שיהיה מקום למסירות. בהגנה הקבוצה **נסגרת**: כולם מתקרבים, כדי שלא יהיה ליריב מקום.',
        'In attack the team **spreads out**: players go wide (width) and forward (depth), so there is space for passes. In defense the team **closes up**: everyone moves closer, so the opponents have no space.',
      ),
      scene: new Pitch({
        actors: [[18, 12], [16, 27], [16, 41], [18, 56], [32, 20], [30, 34], [32, 48], [46, 14], [48, 34], [46, 54]].map(([x, y], i) => ({
          type: 'a', num: [2, 4, 5, 3, 8, 6, 10, 7, 9, 11][i],
          k: [[0, 30 + (x - 30) * 0.45, 34 + (y - 34) * 0.45], [1.2, 30 + (x - 30) * 0.45, 34 + (y - 34) * 0.45], [2.6, x + 20, 34 + (y - 34) * 1.25]],
        })),
        fx: [{ t: 0.2, banner: T('הגנה: נסגרים', 'Defend: close up'), color: '#2f80ed', dur: 1 }, { t: 2.7, banner: T('התקפה: נפתחים!', 'Attack: spread out!'), color: '#ffb703', dur: 1.2 }],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('ב-4-4-2, כמה חלוצים יש?', 'In a 4-4-2, how many forwards are there?'), e: '📋',
          options: [T('2', '2'), T('4', '4'), T('3', '3')], answer: 0 }),
        new MC({ q: T('איזה מערך מתאים לקבוצה שאוהבת להתקיף עם 3 חלוצים?', 'Which formation suits an attacking team with 3 forwards?'), e: '⚔️',
          options: [T('4-3-3', '4-3-3'), T('5-4-1', '5-4-1'), T('4-4-2', '4-4-2')], answer: 0 }),
        new MC({ q: T('מה הקבוצה עושה בהתקפה?', 'What does the team do in attack?'), e: '↔️',
          options: [T('נפתחת לרוחב ולעומק', 'Spreads out wide and deep'), T('כולם עומדים ביחד', 'Everyone bunches together'), T('כולם חוזרים לשער', 'Everyone goes back to goal')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('הקפטן', 'The captain'),
      text: T(
        'לכל קבוצה יש **קפטן** עם **סרט על הזרוע**. הוא מנהיג את החברים, מעודד אותם, מדבר עם השופט בכבוד, ובוחר צד בהטלת המטבע לפני המשחק.',
        'Every team has a **captain** with an **armband**. He leads his teammates, encourages them, talks respectfully with the referee, and calls the coin toss before the match.',
      ),
      scene: new Steps({
        steps: [
          { e: '©️', label: T('סרט קפטן', 'Captain armband') },
          { e: '🪙', label: T('הטלת מטבע', 'Coin toss') },
          { e: '📣', label: T('מעודד את הקבוצה', 'Encourages the team'), sound: 'cheer' },
        ],
      }),
    }),
    new Content({
      title: T('חילופים', 'Substitutions'),
      text: T(
        'המאמן יכול להחליף שחקנים עייפים או פצועים. בכדורגל המקצועני מותר עד **5 חילופים** במשחק. השחקן שיצא **לא חוזר** למשחק. השופט הרביעי מרים שלט עם המספרים.',
        'The coach can replace tired or injured players. In professional soccer up to **5 substitutions** are allowed per match. A player who comes off **does not come back**. The fourth official holds up a board with the numbers.',
      ),
      scene: new Emoji({
        bg: 'stadium',
        actors: [
          { e: '🧑‍⚖️', at: [80, 60], size: 26 },
          { text: T('9 ⬇ 14 ⬆', '9 ⬇ 14 ⬆'), at: [80, 30], size: 12, bubble: true, fill: '#1b1b1b', color: '#2bff5e', show: [0.6] },
          { e: '🏃', size: 20, k: [[0, 40, 62], [2, 10, 62]], flip: true },
          { e: '🏃', size: 20, k: [[0.8, 150, 62], [2.6, 120, 62]] },
        ],
        sounds: [[0.6, 'ding']],
      }),
    }),
    new Content({
      title: T('משחק הוגן', 'Fair play'),
      text: T(
        'קבוצה אלופה משחקת **הוגן**: עוזרת ליריב שנפל לקום, מוציאה את הכדור החוצה כששחקן פצוע, ולוחצת ידיים בסוף — גם אחרי הפסד. **מנצחים בכבוד, מפסידים בכבוד.**',
        'A champion team plays **fair**: it helps a fallen opponent up, kicks the ball out when a player is injured, and shakes hands at the end, even after a loss. **Win with respect, lose with respect.**',
      ),
      scene: new Compare({
        left: { e: '🤝', ok: true, label: T('לחיצת יד בסוף', 'Handshake at the end') },
        right: { e: '😤', ok: false, label: T('לכעוס על היריב', 'Get angry at opponents') },
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מה עונד הקפטן?', 'What does the captain wear?'), e: '©️',
          options: [T('סרט על הזרוע', 'An armband'), T('כובע', 'A hat'), T('משקפיים', 'Glasses')], answer: 0 }),
        new MC({ q: T('כמה חילופים מותרים בכדורגל המקצועני?', 'How many substitutions are allowed in professional soccer?'), e: '🔄',
          options: [T('5', '5'), T('2', '2'), T('11', '11')], answer: 0 }),
        new TF({ q: T('שחקן שהוחלף יכול לחזור למשחק.', 'A substituted player can come back on.'), e: '🔄', answer: false }),
        new MC({ q: T('מה עושים כששחקן יריב פצוע ושוכב על הדשא?', 'What do you do when an opponent is injured on the grass?'), e: '🤕',
          options: [T('מוציאים את הכדור החוצה', 'Kick the ball out'), T('בועטים לשער', 'Shoot at goal'), T('צוחקים', 'Laugh')], answer: 0 }),
      ],
    }),
    new Quiz({
      id: 'exam',
      exam: true,
      examKey: 'soccer/stage2',
      pass: 0.7,
      title: T('מבחן שלב 2 — כישורים וטקטיקה', 'Stage 2 exam: Skills & Tactics'),
      questions: [
        new MC({ q: T('מתי בודקים אם שחקן נבדל?', 'When do we check whether a player is offside?'), e: '🚩',
          options: [T('ברגע שחבר מוסר לו', 'When his teammate passes'), T('כשהוא מבקיע', 'When he scores'), T('בהפסקה', 'At half-time')], answer: 0 }),
        new MC({ q: T('מאיזו בעיטה אין נבדל?', 'From which restart is there no offside?'), e: '🙌',
          options: [T('זריקת חוץ', 'A throw-in'), T('מסירה רגילה', 'A normal pass'), T('בעיטה חופשית', 'A free kick')], answer: 0 }),
        new TF({ q: T('חלוץ באותו קו עם המגן האחרון — לא נבדל.', 'A forward level with the last defender is not offside.'), e: '📏', answer: true }),
        new MC({ q: T('עם איזה חלק ברגל המסירה הכי מדויקת?', 'Which part of the foot gives the most accurate pass?'), e: '🦶',
          options: [T('פנים הרגל', 'The inside of the foot'), T('העקב', 'The heel'), T('הבוהן', 'The toe')], answer: 0 }),
        new MC({ q: T('מה עושים בבעיטה חזקה?', 'What do you do for a powerful shot?'), e: '🎯',
          options: [T('רוכנים קדימה ופוגעים עם השרוכים', 'Lean forward and strike with the laces'), T('נשענים אחורה', 'Lean back'), T('בועטים עם העקב', 'Use the heel')], answer: 0 }),
        new MC({ q: T('מה החוק הכי חשוב של מגנים?', 'What is the most important rule for defenders?'), e: '🛡️',
          options: [T('משחקים בכדור, לא באיש', 'Play the ball, not the man'), T('תמיד לגלוש', 'Always slide'), T('לדחוף בגב', 'Push in the back')], answer: 0 }),
        new TF({ q: T('גלישה עם פקקים קדימה יכולה להיות כרטיס אדום.', 'A studs-up sliding tackle can be a red card.'), e: '🟥', answer: true }),
        new MC({ q: T('כמה שניות יכול השוער להחזיק את הכדור?', 'How many seconds may the keeper hold the ball?'), e: '⏱️',
          options: [T('8', '8'), T('20', '20'), T('60', '60')], answer: 0 }),
        new TF({ q: T('חבר בעט לשוער בכוונה — השוער רשאי לתפוס ביד.', 'A teammate deliberately kicked it back: the keeper may pick it up.'), e: '🧤', answer: false }),
        new MC({ q: T('מה זה לסגור זווית?', 'What is closing the angle?'), e: '📐',
          options: [T('השוער יוצא קדימה כדי שהשער ייראה קטן', 'The keeper steps out so the goal looks smaller'), T('השוער בורח לצד', 'The keeper runs to the side'), T('השוער יושב', 'The keeper sits down')], answer: 0 }),
        new MC({ q: T('מה אומר המערך 4-3-3?', 'What does 4-3-3 mean?'), e: '📋',
          options: [T('4 מגנים, 3 קשרים, 3 חלוצים', '4 defenders, 3 midfielders, 3 forwards'), T('4 שוערים', '4 goalkeepers'), T('4 חלוצים, 3 שוערים', '4 forwards, 3 keepers')], answer: 0 }),
        new MC({ q: T('כמה חילופים מותרים במשחק מקצועני?', 'How many substitutions are allowed in a pro match?'), e: '🔄',
          options: [T('5', '5'), T('1', '1'), T('10', '10')], answer: 0 }),
      ],
    }),
  ],
});
