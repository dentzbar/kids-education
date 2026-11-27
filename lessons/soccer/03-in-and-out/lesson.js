import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

// A close-up view of the bottom touchline around x=52, used for "in or out".
const LINE_VIEW = '36 52 34 22';

export default new Lesson({
  id: 'soccer-03',
  icon: '↩️',
  title: T('הכדור בפנים ובחוץ', 'Ball In & Out'),
  video: soccerVideo(3, T('המאמן כדורי מציג: הכדור בפנים ובחוץ', 'Coach Kadur presents: Ball In & Out')),
  reward: { item: 'shinguards', xp: 50 },
  outro: T('בשיעור הבא: מה זו עבירה — ומה לא!', 'Next lesson: what is a foul, and what is not!'),
  frames: [
    new Content({
      title: T('בפנים או בחוץ?', 'In or out?'),
      text: T(
        'הקווים הם **חלק מהמגרש**. הכדור יוצא החוצה רק כש**כל הכדור** עבר את **כל הקו**. אם חלק קטן מהכדור עוד נוגע בקו — הוא **עדיין בפנים**!',
        'The lines are **part of the pitch**. The ball is out only when **the whole ball** has crossed **the whole line**. If a tiny part of the ball still touches the line, it is **still in**!',
      ),
      scene: new Pitch({
        view: LINE_VIEW,
        actors: [{ type: 'ball', k: [[0, 52, 60], [1.2, 52, 67.6], [3, 52, 67.6], [3.8, 52, 70.5]] }],
        fx: [{ t: 1.4, banner: T('בפנים!', 'IN!'), color: '#2bb673', dur: 1.3 }, { t: 4, banner: T('בחוץ!', 'OUT!'), color: '#e63946', dur: 1.3 }, { t: 4, sound: 'whistle' }],
      }),
    }),
    new Content({
      title: T('בעיטת פתיחה', 'The kick-off'),
      text: T(
        'כל מחצית מתחילה ב**בעיטת פתיחה** מנקודת המרכז, וגם **אחרי כל גול** — הקבוצה שספגה את הגול פותחת. כל שחקן עומד **בחצי שלו**, והיריבים מחוץ לעיגול. מותר לבעוט לכל כיוון, גם אחורה.',
        'Each half starts with a **kick-off** from the center spot, and so does play **after every goal**: the team that let in the goal kicks off. Every player stands **in his own half**, and opponents stay outside the circle. The ball may go in any direction, even backwards.',
      ),
      scene: new Pitch({
        view: 'center',
        zones: [{ circle: [52.5, 34, 9.15], show: [0], color: 'rgba(230,57,70,.15)', stroke: '#e63946' }],
        actors: [
          { type: 'a', num: 9, at: [51, 35] },
          { type: 'a', num: 10, k: [[0, 44, 26], [1.4, 44, 26], [2.4, 40, 30]] },
          { type: 'b', num: 9, at: [64, 30] },
          { type: 'b', num: 10, at: [63, 44] },
          { type: 'ball', k: [[0, 52.5, 34], [1, 52.5, 34], [1.4, 45, 28]] },
        ],
        fx: [{ t: 0.4, sound: 'whistle' }, { t: 1, sound: 'kick' }],
      }),
    }),
    new Content({
      title: T('זריקת חוץ', 'The throw-in'),
      text: T(
        'כשהכדור יוצא מ**קו הצד**, הקבוצה ש**לא** נגעה בו אחרונה זורקת אותו פנימה — **זריקת חוץ**. זורקים בשתי ידיים, מ**מאחורי הראש**, ושתי הרגליים **על הקרקע**, על הקו או מאחוריו.',
        'When the ball goes out over the **touchline**, the team that did **not** touch it last throws it back in: a **throw-in**. Use both hands, from **behind your head**, with both feet **on the ground**, on or behind the line.',
      ),
      scene: new Steps({
        steps: [
          { e: '🦶', label: T('רגליים על הקרקע', 'Feet on the ground') },
          { e: '🙌', label: T('שתי ידיים', 'Both hands') },
          { e: '🤾', label: T('מאחורי הראש', 'From behind the head') },
          { e: '⚽', label: T('זורקים פנימה!', 'Throw it in!'), sound: 'ding' },
        ],
      }),
    }),
    new Content({
      title: T('זריקת חוץ נכונה ולא נכונה', 'A good and a bad throw-in'),
      text: T(
        'זריקה ביד אחת, או בקפיצה עם רגליים באוויר, היא **זריקה לא חוקית** — והכדור עובר ליריב. ועוד דבר: אי אפשר להבקיע גול **ישירות** מזריקת חוץ.',
        'Throwing with one hand, or jumping with your feet in the air, is a **foul throw**, and the ball goes to the other team. One more thing: you cannot score a goal **straight** from a throw-in.',
      ),
      scene: new Compare({
        left: { e: '🙌', ok: true, label: T('שתי ידיים מעל הראש', 'Two hands, over the head') },
        right: { e: '🤚', ok: false, label: T('יד אחת', 'One hand') },
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new TF({ q: T('כדור שחציו על הקו — עדיין בפנים.', 'A ball that is half on the line is still in.'), e: '⚽', answer: true,
          explain: T('רק כשכל הכדור עבר את כל הקו הוא בחוץ.', 'It is out only when the whole ball has crossed the whole line.') }),
        new MC({ q: T('מאיפה מתחילים את המשחק אחרי גול?', 'Where does play restart after a goal?'), e: '⭕',
          options: [T('מנקודת המרכז', 'From the center spot'), T('מהפינה', 'From the corner'), T('מהשער', 'From the goal')], answer: 0 }),
        new MC({ q: T('איך זורקים זריקת חוץ?', 'How do you take a throw-in?'), e: '🙌',
          options: [T('בשתי ידיים מאחורי הראש', 'Two hands from behind the head'), T('ביד אחת', 'With one hand'), T('בבעיטה', 'With a kick')], answer: 0 }),
        new TF({ q: T('מותר להבקיע גול ישירות מזריקת חוץ.', 'You may score straight from a throw-in.'), e: '🥅', answer: false }),
      ],
    }),
    new Content({
      title: T('בעיטת שער', 'The goal kick'),
      text: T(
        'אם **התוקפים** נגעו אחרונים בכדור והוא יצא מעל **קו השער** (בלי גול) — מקבלים **בעיטת שער**. השוער או שחקן הגנה בועטים את הכדור מתוך **רחבת השער**.',
        'If the **attackers** touched the ball last and it went over the **goal line** (but not into the goal), it is a **goal kick**. The goalkeeper or a defender kicks the ball from inside the **goal area**.',
      ),
      scene: new Pitch({
        view: 'right',
        actors: [
          { type: 'b', num: 9, k: [[0, 80, 22], [1, 86, 24]] },
          { type: 'ball', k: [[0, 81, 23], [1, 87, 25], [2, 108, 18], [2.6, 108, 18, { o: 0 }], [3, 101, 30, { o: 1 }], [4, 101, 30], [4.8, 70, 20]] },
          { type: 'gk-a', num: 1, k: [[0, 102, 34], [3, 102, 32], [3.8, 103, 31], [4.1, 101.5, 30.5]] },
        ],
        zones: [{ rect: [99.5, 24.84, 5.5, 18.32], show: [2.6], color: 'rgba(47,128,237,.4)', stroke: '#2f80ed' }],
        fx: [{ t: 1, sound: 'kick' }, { t: 2, sound: 'whistle' }, { t: 2.3, banner: T('בעיטת שער', 'Goal kick'), color: '#ffffff' }, { t: 4.1, sound: 'kick' }],
      }),
    }),
    new Content({
      title: T('בעיטת קרן', 'The corner kick'),
      text: T(
        'אם **המגינים** נגעו אחרונים בכדור והוא יצא מעל קו השער שלהם — התוקפים מקבלים **בעיטת קרן** מהפינה. ומבעיטת קרן **מותר להבקיע גול ישירות**!',
        'If the **defenders** touched the ball last and it went over their own goal line, the attackers get a **corner kick** from the corner. And you **may score straight** from a corner!',
      ),
      scene: new Pitch({
        view: 'right',
        actors: [
          { type: 'b', num: 7, at: [103.5, 66] },
          { type: 'b', num: 9, k: [[0, 90, 38], [1.4, 96, 36]] },
          { type: 'a', num: 4, k: [[0, 97, 31], [1.4, 97.5, 33]] },
          { type: 'gk-a', num: 1, at: [103, 32] },
          { type: 'ball', k: [[0, 104.3, 67.3], [0.3, 104.3, 67.3], [1.4, 96.5, 36, { s: 1.6 }], [1.6, 96.5, 36, { s: 1 }], [2.1, 105.6, 35.5]] },
        ],
        zones: [{ circle: [105, 68, 3], show: [0], color: 'rgba(255,183,3,.5)' }],
        fx: [{ t: 0.3, sound: 'kick' }, { t: 1.6, sound: 'kick' }, { t: 2.1, sound: 'cheer' }, { t: 2.2, banner: T('גול בנגיחה!', 'Header goal!') }],
      }),
    }),
    new Content({
      title: T('מי נגע אחרון?', 'Who touched it last?'),
      text: T(
        'זה הסוד: תמיד שואלים **מי נגע אחרון** בכדור לפני שיצא. מהצד — זריקת חוץ ליריב. מאחורי השער — אם תוקף נגע: בעיטת שער; אם מגן נגע: קרן.',
        'Here is the secret: always ask **who touched the ball last** before it went out. Over the side: a throw-in to the other team. Over the goal line: if an attacker touched it, a goal kick; if a defender touched it, a corner.',
      ),
      scene: new Steps({
        steps: [
          { e: '🤔', label: T('מי נגע אחרון?', 'Who touched it last?') },
          { e: '↔️', label: T('מהצד ← זריקת חוץ', 'Side → throw-in') },
          { e: '🥅', label: T('תוקף ← בעיטת שער', 'Attacker → goal kick') },
          { e: '🚩', label: T('מגן ← קרן', 'Defender → corner'), sound: 'ding' },
        ],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מגן נגע אחרון והכדור יצא מעל קו השער שלו. מה עכשיו?', 'A defender touched it last and it went over his own goal line. What now?'), e: '🚩',
          options: [T('בעיטת קרן', 'A corner kick'), T('בעיטת שער', 'A goal kick'), T('זריקת חוץ', 'A throw-in')], answer: 0 }),
        new MC({ q: T('תוקף בעט והכדור עבר מעל השער. מה עכשיו?', 'An attacker shot and the ball went over the goal. What now?'), e: '🥅',
          options: [T('פנדל', 'A penalty'), T('בעיטת שער', 'A goal kick'), T('קרן', 'A corner')], answer: 1 }),
        new TF({ q: T('מבעיטת קרן מותר להבקיע גול ישירות.', 'You may score straight from a corner kick.'), e: '⚽', answer: true }),
        new MC({ q: T('הכדור יצא מקו הצד. מה עושים?', 'The ball went out over the touchline. What happens?'), e: '↔️',
          options: [T('זריקת חוץ', 'A throw-in'), T('בעיטת פתיחה', 'A kick-off'), T('קרן', 'A corner')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('מתי זה גול?', 'When is it a goal?'),
      text: T(
        'גול הוא כש**כל הכדור** עובר את קו השער **בין העמודים ומתחת למשקוף**, ולא הייתה עבירה. במשחקים גדולים יש **טכנולוגיית קו שער**: השעון של השופט מצפצף "גול!" תוך שנייה.',
        'A goal is when **the whole ball** crosses the goal line **between the posts and under the crossbar**, with no foul. In big matches there is **goal-line technology**: the referee\'s watch beeps "GOAL!" within a second.',
      ),
      scene: new Emoji({
        bg: 'grass',
        actors: [
          { e: '🥅', at: [80, 46], size: 56 },
          { e: '⚽', size: 10, k: [[0, 20, 80], [1.4, 80, 52]] },
          { e: '⌚', at: [130, 22], size: 18, show: [1.8] },
          { text: T('גול!', 'GOAL!'), at: [130, 40], size: 7, bubble: true, fill: '#2bb673', color: '#fff', show: [2] },
        ],
        sounds: [[0.1, 'kick'], [1.9, 'ding'], [2.2, 'cheer']],
      }),
    }),
    new Content({
      title: T('כדור נופל', 'The dropped ball'),
      text: T(
        'לפעמים השופט עוצר את המשחק בלי עבירה — למשל כששחקן נפצע. אז הוא **מפיל את הכדור** לשחקן של הקבוצה שהחזיקה בו, וכל השאר עומדים במרחק.',
        'Sometimes the referee stops play without a foul, for example when a player is hurt. Then he **drops the ball** for a player of the team that had it, and everyone else stands back.',
      ),
      scene: new Emoji({
        bg: 'grass',
        actors: [
          { e: '🧑‍⚖️', at: [70, 55], size: 30 },
          { e: '⚽', size: 10, k: [[0, 82, 30], [0.8, 82, 30], [1.4, 82, 72], [1.7, 82, 64], [2, 82, 72]] },
          { e: '🏃', at: [110, 62], size: 26, flip: true },
          { text: T('הכדור חוזר למשחק', 'Back in play'), at: [80, 92], size: 6, bubble: true, show: [2.2] },
        ],
        sounds: [[1.4, 'kick']],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מתי זה גול?', 'When is it a goal?'), e: '🥅',
          options: [T('כשכל הכדור עובר את קו השער בין העמודים', 'When the whole ball crosses the goal line between the posts'), T('כשהכדור נוגע ברשת מבחוץ', 'When the ball touches the outside of the net'), T('כשהכדור פוגע בעמוד', 'When the ball hits the post')], answer: 0 }),
        new MC({ q: T('מה מצפצף לשופט כשיש גול?', 'What beeps for the referee when there is a goal?'), e: '⌚',
          options: [T('השעון שלו', 'His watch'), T('הנעל שלו', 'His shoe'), T('הכדור', 'The ball')], answer: 0 }),
        new MC({ q: T('שחקן נפצע והשופט עצר. איך המשחק חוזר?', 'A player was hurt and the referee stopped play. How does it restart?'), e: '🤕',
          options: [T('כדור נופל', 'A dropped ball'), T('פנדל', 'A penalty'), T('קרן', 'A corner')], answer: 0 }),
      ],
    }),
  ],
});
