import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Clock, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-02',
  icon: '⏱️',
  title: T('הזמן והשופטים', 'Time & Referees'),
  video: soccerVideo(2, T('המאמן כדורי מציג: הזמן והשופטים', 'Coach Kadur presents: Time & Referees')),
  reward: { item: 'stopwatch', xp: 50 },
  outro: T('בשיעור הבא: מתי הכדור יצא החוצה ואיך מחזירים אותו למשחק.', 'Next lesson: when the ball is out, and how it comes back into play.'),
  frames: [
    new Content({
      title: T('משחק של 90 דקות', 'A 90-minute match'),
      text: T(
        'משחק כדורגל נמשך **90 דקות**. הוא מחולק לשני חלקים: **מחצית ראשונה** של 45 דקות ו**מחצית שנייה** של 45 דקות.',
        'A soccer match lasts **90 minutes**. It is split into two parts: the **first half** is 45 minutes and the **second half** is 45 minutes.',
      ),
      scene: new Clock({
        segments: [
          { from: 0, to: 45, color: '#2f80ed', label: T('מחצית ראשונה: 45', 'First half: 45') },
          { from: 45, to: 90, color: '#2bb673', label: T('מחצית שנייה: 45', 'Second half: 45') },
        ],
      }),
    }),
    new Content({
      title: T('הפסקת מחצית', 'Half-time'),
      text: T(
        'בין שתי המחציות יש **הפסקה של 15 דקות**. השחקנים נכנסים לחדר ההלבשה, שותים, נחים, והמאמן מסביר מה לעשות במחצית השנייה.',
        'Between the two halves there is a **15-minute break**. The players go to the dressing room, drink, rest, and the coach explains what to do in the second half.',
      ),
      scene: new Steps({
        steps: [
          { e: '📣', label: T('שריקה! סוף המחצית', 'Whistle! Half-time'), sound: 'whistle' },
          { e: '🚪', label: T('לחדר ההלבשה', 'To the dressing room') },
          { e: '🥤', label: T('שותים ונחים', 'Drink and rest') },
          { e: '📋', label: T('המאמן מסביר', 'The coach explains') },
        ],
      }),
    }),
    new Content({
      title: T('מחליפים צדדים', 'Switching sides'),
      text: T(
        'אחרי ההפסקה הקבוצות **מחליפות צדדים**. מי שתקף לשער הימני במחצית הראשונה, תוקף לשער השמאלי במחצית השנייה. ככה זה הוגן לשתי הקבוצות — אם יש רוח או שמש.',
        'After the break the teams **switch sides**. A team that attacked the right goal in the first half attacks the left goal in the second half. That is fair to both teams, in case of wind or sun.',
      ),
      scene: new Pitch({
        actors: [
          ...[[20, 20], [20, 48], [35, 34], [45, 15]].map(([x, y], i) => ({ type: 'a', num: i + 2, k: [[0, x, y], [1, x, y], [3, 105 - x, 68 - y]] })),
          ...[[85, 20], [85, 48], [70, 34], [60, 53]].map(([x, y], i) => ({ type: 'b', num: i + 2, k: [[0, x, y], [1, x, y], [3, 105 - x, 68 - y]] })),
          { type: 'gk-a', num: 1, k: [[0, 4, 34], [1, 4, 34], [3, 101, 34]] },
          { type: 'gk-b', num: 1, k: [[0, 101, 34], [1, 101, 34], [3, 4, 34]] },
        ],
        fx: [{ t: 0.3, sound: 'whistle' }, { t: 3.2, banner: T('מחליפים!', 'Switch!') }],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('כמה זמן נמשך משחק כדורגל?', 'How long is a soccer match?'), e: '⏱️',
          options: [T('60 דקות', '60 minutes'), T('90 דקות', '90 minutes'), T('120 דקות', '120 minutes')], answer: 1 }),
        new MC({ q: T('כמה דקות יש בכל מחצית?', 'How many minutes are in each half?'), e: '🌗',
          options: [T('45', '45'), T('30', '30'), T('15', '15')], answer: 0 }),
        new TF({ q: T('אחרי ההפסקה הקבוצות מחליפות צדדים.', 'After the break the teams switch sides.'), e: '🔄', answer: true }),
      ],
    }),
    new Content({
      title: T('תוספת זמן', 'Added time'),
      text: T(
        'לפעמים המשחק נעצר: שחקן נפצע, מחליפים שחקן או חוגגים גול. את הזמן הזה מוסיפים **בסוף כל מחצית**. השופט הרביעי מרים **שלט** שמראה כמה דקות מוסיפים, למשל **+4**.',
        'Sometimes the game stops: a player is hurt, a player is changed, or a goal is celebrated. That time is **added at the end of each half**. The fourth official holds up a **board** that shows how many minutes are added, for example **+4**.',
      ),
      scene: new Emoji({
        bg: 'stadium',
        actors: [
          { e: '🧑‍⚖️', at: [60, 62], size: 30 },
          { text: T('+4', '+4'), at: [92, 46], size: 22, color: '#2bff5e', show: [0.8], k: [[0.8, 92, 60, { s: 0.3 }], [1.4, 92, 40, { s: 1 }]] },
          { text: T('דקות נוספות', 'extra minutes'), at: [92, 62], size: 7, bubble: true, show: [1.6] },
        ],
        sounds: [[1.2, 'ding']],
      }),
    }),
    new Content({
      title: T('ניצחון, תיקו או הפסד', 'Win, draw or lose'),
      text: T(
        'בסוף המשחק — מי שהבקיעה **יותר גולים מנצחת**. אם יש אותו מספר גולים זה **תיקו**. בליגה, ניצחון שווה **3 נקודות**, תיקו **נקודה אחת**, והפסד **0**.',
        'At the end, the team with **more goals wins**. The same number of goals is a **draw**. In a league, a win is worth **3 points**, a draw **1 point**, and a loss **0**.',
      ),
      scene: new Steps({
        steps: [
          { e: '🏆', label: T('ניצחון = 3 נקודות', 'Win = 3 points'), sound: 'fanfare' },
          { e: '🤝', label: T('תיקו = נקודה 1', 'Draw = 1 point'), sound: 'ding' },
          { e: '😢', label: T('הפסד = 0 נקודות', 'Loss = 0 points') },
        ],
      }),
    }),
    new Content({
      title: T('הארכה ופנדלים', 'Extra time and penalties'),
      text: T(
        'בגביע, חייב להיות מנצח. אם יש תיקו אחרי 90 דקות, משחקים **הארכה**: עוד 2 חלקים של **15 דקות**. ואם עדיין תיקו — **דו-קרב פנדלים**!',
        'In a cup, there must be a winner. If it is a draw after 90 minutes, they play **extra time**: two more parts of **15 minutes**. If it is still a draw, it goes to a **penalty shoot-out**!',
      ),
      scene: new Clock({
        total: 120, full: 120,
        segments: [
          { from: 0, to: 90, color: '#2bb673', label: T('המשחק: 90', 'Match: 90') },
          { from: 90, to: 105, color: '#ffb703', label: T('הארכה 1: 15', 'Extra 1: 15') },
          { from: 105, to: 120, color: '#e63946', label: T('הארכה 2: 15', 'Extra 2: 15') },
        ],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('למה מוסיפים זמן בסוף מחצית?', 'Why is time added at the end of a half?'), e: '➕',
          options: [T('כי המשחק נעצר בגלל פציעות, חילופים וחגיגות', 'Because the game stopped for injuries, subs and celebrations'), T('כי השחקנים ביקשו', 'Because the players asked'), T('כי ירד גשם', 'Because it rained')], answer: 0 }),
        new MC({ q: T('כמה נקודות מקבלים על ניצחון בליגה?', 'How many points is a win in a league?'), e: '🏆',
          options: [T('1', '1'), T('2', '2'), T('3', '3')], answer: 2 }),
        new MC({ q: T('המשחק נגמר 2:2. מה התוצאה?', 'The match ended 2–2. What is the result?'), e: '🤝',
          options: [T('ניצחון', 'A win'), T('תיקו', 'A draw'), T('הפסד', 'A loss')], answer: 1 }),
        new MC({ q: T('כמה דקות נמשכת הארכה (שני החלקים ביחד)?', 'How long is extra time (both parts together)?'), e: '⏰',
          options: [T('10 דקות', '10 minutes'), T('30 דקות', '30 minutes'), T('45 דקות', '45 minutes')], answer: 1,
          explain: T('שני חלקים של 15 דקות = 30 דקות.', 'Two parts of 15 minutes = 30 minutes.') }),
      ],
    }),
    new Content({
      title: T('השופט', 'The referee'),
      text: T(
        'ה**שופט** מנהל את המשחק. יש לו **משרוקית** — הוא שורק כדי לעצור ולהתחיל את המשחק. הוא מחליט על עבירות ונותן **כרטיסים**. ההחלטה של השופט היא **סופית**.',
        'The **referee** runs the game. He has a **whistle**: he blows it to stop and start play. He decides on fouls and gives **cards**. The referee\'s decision is **final**.',
      ),
      scene: new Pitch({
        actors: [
          { type: 'a', num: 8, k: [[0, 40, 30], [1.4, 52, 32]] },
          { type: 'b', num: 5, k: [[0, 60, 36], [1.4, 53, 33]] },
          { type: 'ball', k: [[0, 41, 31], [1.4, 52, 33]] },
          { type: 'ref', label: T('שופט', 'Referee'), k: [[0, 30, 45], [1.6, 48, 42]] },
        ],
        fx: [{ t: 1.6, sound: 'whistle' }, { t: 1.8, banner: T('פריייי!', 'PHWEET!'), color: '#ffffff' }],
      }),
    }),
    new Content({
      title: T('הקוונים', 'The assistant referees'),
      text: T(
        'לשופט עוזרים שני **קוונים**. כל אחד רץ לאורך **קו צד** ומחזיק **דגל**. הם מרימים את הדגל כשהכדור יוצא החוצה או כשיש **נבדל**.',
        'Two **assistant referees** help the referee. Each one runs along a **touchline** holding a **flag**. They raise the flag when the ball goes out, or for **offside**.',
      ),
      scene: new Pitch({
        actors: [
          { type: 'ar', k: [[0, 60, -2.5], [2, 80, -2.5]] },
          { type: 'ar', k: [[0, 45, 70.5], [2, 25, 70.5]] },
          { type: 'ref', at: [52, 34] },
          { type: 'ball', k: [[0, 70, 20], [1.8, 82, -3]] },
        ],
        zones: [{ rect: [0, -4, 105, 3], show: [0.2], color: 'rgba(255,183,3,.3)', stroke: 'none' }, { rect: [0, 69, 105, 3], show: [0.2], color: 'rgba(255,183,3,.3)', stroke: 'none' }],
        fx: [{ t: 2, banner: T('הכדור בחוץ!', 'Ball out!'), color: '#ffb703' }],
      }),
    }),
    new Content({
      title: T('השופט הרביעי ו-VAR', 'The fourth official and VAR'),
      text: T(
        'ה**שופט הרביעי** עומד ליד הספסלים, עוזר בחילופים ומראה את תוספת הזמן. במשחקים גדולים יש גם **VAR** — שופטים שצופים במסכים ובודקים החלטות גדולות: גולים, פנדלים וכרטיסים אדומים.',
        'The **fourth official** stands near the benches, helps with substitutions and shows the added time. In big matches there is also **VAR**: referees who watch screens and check big decisions: goals, penalties and red cards.',
      ),
      scene: new Emoji({
        bg: 'night',
        actors: [
          { e: '📺', at: [55, 48], size: 44 },
          { text: T('VAR', 'VAR'), at: [55, 44], size: 10, color: '#ffffff' },
          { e: '🧑‍💻', at: [110, 60], size: 28, show: [0.8] },
          { text: T('בודקים...', 'Checking...'), at: [110, 30], size: 6, bubble: true, show: [1.5] },
          { text: T('✓ גול!', '✓ Goal!'), at: [80, 85], size: 8, bubble: true, fill: '#2bb673', color: '#ffffff', show: [3] },
        ],
        sounds: [[3, 'ding']],
      }),
    }),
    new Content({
      title: T('מכבדים את השופט', 'We respect the referee'),
      text: T(
        'גם שופט יכול לטעות — הוא בן אדם. שחקן טוב **לא צועק** על השופט ולא מתווכח. מי שמתווכח יכול לקבל **כרטיס צהוב**!',
        'A referee can also make mistakes: he is human. A good player **does not shout** at the referee or argue. A player who argues can get a **yellow card**!',
      ),
      scene: new Compare({
        left: { e: '🤝', ok: true, label: T('לחיצת יד', 'Shake hands') },
        right: { e: '😡', ok: false, label: T('לצעוק על השופט', 'Shout at the ref') },
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מה יש לשופט כדי לעצור את המשחק?', 'What does the referee use to stop the game?'), e: '🧑‍⚖️',
          options: [T('משרוקית', 'A whistle'), T('תוף', 'A drum'), T('פעמון', 'A bell')], answer: 0 }),
        new MC({ q: T('כמה קוונים יש במשחק?', 'How many assistant referees are there?'), e: '🚩',
          options: [T('אחד', 'One'), T('שניים', 'Two'), T('ארבעה', 'Four')], answer: 1 }),
        new MC({ q: T('מה עושה VAR?', 'What does VAR do?'), e: '📺',
          options: [T('בודק החלטות גדולות במסכים', 'Checks big decisions on screens'), T('מוכר כרטיסים', 'Sells tickets'), T('מנקה את המגרש', 'Cleans the pitch')], answer: 0 }),
        new TF({ q: T('מותר לצעוק על השופט כשהוא טועה.', 'It is OK to shout at the referee when he is wrong.'), e: '😡', answer: false,
          explain: T('מכבדים את השופט. מי שמתווכח מקבל צהוב.', 'We respect the referee. Arguing can get a yellow card.') }),
      ],
    }),
  ],
});
