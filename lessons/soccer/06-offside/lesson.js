import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

// Attack goes to the RIGHT. Team b defends the right goal.
const GK = { type: 'gk-b', num: 1, at: [103, 34] };

export default new Lesson({
  id: 'soccer-06',
  icon: '🚩',
  title: T('נבדל', 'Offside'),
  video: soccerVideo(6, T('המאמן כדורי מציג: נבדל', 'Coach Kadur presents: Offside')),
  reward: { item: 'flag', xp: 70 },
  outro: T('נבדל זה החוק הכי מבלבל בכדורגל — ועכשיו אתה מבין אותו! בשיעור הבא: שליטה בכדור.', 'Offside is the most confusing law in soccer, and now you understand it! Next lesson: ball mastery.'),
  frames: [
    new Content({
      title: T('למה יש נבדל?', 'Why is there offside?'),
      text: T(
        'בלי חוק הנבדל, חלוץ היה יכול **לחכות ליד השער** של היריב כל המשחק, ולקבל כדור ארוך. זה לא הוגן ולא כיף. חוק ה**נבדל** אוסר "לחכות במארב".',
        'Without the offside law, a forward could just **wait next to the other goal** the whole match and get a long ball. That is not fair and not fun. The **offside** law says: no hiding in ambush.',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        actors: [
          GK,
          { type: 'a', num: 9, label: T('מחכה...', 'Waiting...'), at: [97, 30] },
          { type: 'b', num: 4, at: [70, 24] }, { type: 'b', num: 5, at: [70, 44] },
          { type: 'ar', k: [[0, 80, 70.5], [1, 96, 70.5]] },
        ],
        fx: [{ t: 1.6, banner: T('נבדל!', 'OFFSIDE!'), color: '#ffb703' }, { t: 1.6, sound: 'whistle' }],
      }),
    }),
    new Content({
      title: T('עמדת נבדל', 'Offside position'),
      text: T(
        'שחקן נמצא ב**עמדת נבדל** אם הוא בחצי של היריב, והוא **קרוב יותר לשער** גם מהכדור וגם מה**מגן האחרון** (השחקן השני-מאחור של היריב, כי השוער בדרך כלל אחרון).',
        'A player is in an **offside position** if he is in the opponents\' half and **closer to their goal** than both the ball and the **last defender** (the second-last opponent, because the goalkeeper is usually last).',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        lines: [{ x: 80, label: T('קו הנבדל', 'Offside line'), show: [0.6] }],
        zones: [{ rect: [80, 0, 25, 68], color: 'rgba(230,57,70,.18)', stroke: 'none', show: [1.4] }],
        actors: [
          GK,
          { type: 'b', num: 4, at: [80, 22] }, { type: 'b', num: 5, at: [76, 46] },
          { type: 'a', num: 8, at: [64, 36] }, { type: 'ball', at: [66, 37] },
          { type: 'a', num: 9, at: [88, 30], label: T('נבדל', 'Offside') },
          { type: 'a', num: 11, at: [74, 56], label: T('בסדר', 'OK') },
        ],
      }),
    }),
    new Content({
      title: T('ברגע המסירה', 'At the moment of the pass'),
      text: T(
        'מה שקובע הוא איפה השחקן עמד **ברגע שחבר מסר** לו — לא איפה הוא קיבל. אם ברגע המסירה הוא היה בסדר, מותר לו **לרוץ** מעבר למגנים ולקבל את הכדור!',
        'What matters is where the player was **when his teammate passed**, not where he received it. If he was fine at the moment of the pass, he may **run** past the defenders and get the ball!',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        lines: [{ x: 80, show: [0, 1.2] }],
        actors: [
          GK,
          { type: 'b', num: 4, at: [80, 24] }, { type: 'b', num: 5, k: [[0, 80, 44], [2.4, 84, 40]] },
          { type: 'a', num: 8, at: [62, 36] },
          { type: 'a', num: 9, k: [[0, 78, 32], [1, 79, 32], [2.4, 95, 30]] },
          { type: 'ball', k: [[0, 63, 37], [1, 63, 37], [2.4, 94, 31]] },
        ],
        fx: [{ t: 1, sound: 'kick' }, { t: 1.1, banner: T('מסירה! בסדר', 'Pass! Onside'), color: '#2bb673', dur: 1 }, { t: 3, sound: 'kick' }],
      }),
    }),
    new Content({
      title: T('באותו קו — בסדר', 'Level is onside'),
      text: T(
        'אם החלוץ **באותו קו** בדיוק עם המגן האחרון — הוא **לא** נבדל. גם אם הוא נמצא **מאחורי הכדור** הוא לא נבדל.',
        'If the forward is **exactly level** with the last defender, he is **not** offside. And if he is **behind the ball**, he is not offside either.',
      ),
      scene: new Compare({
        left: { e: '🧍', e2: '🧍', ok: true, label: T('באותו קו', 'Level') },
        right: { e: '🏃', e2: '🧍', ok: false, label: T('לפני המגן', 'Past the defender') },
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('למה יש חוק נבדל?', 'Why is there an offside law?'), e: '🚩',
          options: [T('כדי שלא יחכו ליד השער כל הזמן', 'So players do not wait by the goal all the time'), T('כדי שהשוער ינוח', 'So the keeper can rest'), T('כדי לעצור את המשחק', 'To stop the game')], answer: 0 }),
        new MC({ q: T('מתי בודקים אם שחקן נבדל?', 'When do we check if a player is offside?'), e: '⏱️',
          options: [T('ברגע שחבר מוסר לו', 'At the moment his teammate passes'), T('כשהוא מקבל את הכדור', 'When he receives the ball'), T('בסוף המשחק', 'At the end of the match')], answer: 0 }),
        new TF({ q: T('חלוץ באותו קו בדיוק עם המגן האחרון — נבדל.', 'A forward exactly level with the last defender is offside.'), e: '📏', answer: false }),
        new TF({ q: T('אפשר להיות נבדל בחצי שלך.', 'You can be offside in your own half.'), e: '↔️', answer: false,
          explain: T('נבדל יכול לקרות רק בחצי של היריב.', 'Offside can only happen in the opponents\' half.') }),
      ],
    }),
    new Content({
      title: T('רק אם הוא משתתף', 'Only if he is involved'),
      text: T(
        'לעמוד בעמדת נבדל **זה לא עבירה**. זו עבירה רק אם השחקן **משתתף במשחק**: נוגע בכדור, מפריע ליריב, או מסתיר לשוער. שחקן נבדל שלא עושה כלום — אין שריקה.',
        'Standing in an offside position **is not an offence**. It is an offence only if the player **gets involved**: he touches the ball, gets in an opponent\'s way, or blocks the goalkeeper\'s view. An offside player who does nothing: no whistle.',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        lines: [{ x: 80, show: [0] }],
        actors: [
          GK,
          { type: 'b', num: 4, at: [80, 22] }, { type: 'b', num: 5, at: [78, 46] },
          { type: 'a', num: 7, at: [90, 56], label: T('לא משתתף', 'Not involved') },
          { type: 'a', num: 10, at: [70, 34] },
          { type: 'ball', k: [[0, 71, 35], [1.5, 71, 35], [2.4, 105.5, 31]] },
        ],
        fx: [{ t: 1.5, sound: 'kick' }, { t: 2.4, sound: 'cheer' }, { t: 2.5, banner: T('גול! לא נבדל', 'Goal! Not offside'), color: '#2bb673' }],
      }),
    }),
    new Content({
      title: T('מתי אין נבדל בכלל?', 'When is there never offside?'),
      text: T(
        'אין נבדל כשמקבלים את הכדור ישירות מ**זריקת חוץ**, מ**בעיטת קרן** או מ**בעיטת שער**. וגם אין נבדל **בחצי שלך**.',
        'There is no offside when you get the ball straight from a **throw-in**, a **corner kick** or a **goal kick**. And there is no offside **in your own half**.',
      ),
      scene: new Steps({
        steps: [
          { e: '🙌', label: T('זריקת חוץ — אין נבדל', 'Throw-in: no offside') },
          { e: '🚩', label: T('קרן — אין נבדל', 'Corner: no offside') },
          { e: '🥅', label: T('בעיטת שער — אין נבדל', 'Goal kick: no offside') },
          { e: '↔️', label: T('בחצי שלך — אין נבדל', 'Own half: no offside'), sound: 'ding' },
        ],
      }),
    }),
    new Content({
      title: T('הקוון מרים דגל', 'The assistant raises his flag'),
      text: T(
        'ה**קוון** עומד בקו של המגן האחרון ורואה הכי טוב. כשיש נבדל הוא **מרים את הדגל**, השופט שורק, והמגנים מקבלים **בעיטה חופשית עקיפה**.',
        'The **assistant referee** stays in line with the last defender, so he sees best. When there is offside he **raises his flag**, the referee whistles, and the defenders get an **indirect free kick**.',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        lines: [{ x: 82, show: [0] }],
        actors: [
          GK,
          { type: 'b', num: 4, at: [82, 24] }, { type: 'b', num: 5, at: [80, 46] },
          { type: 'a', num: 9, k: [[0, 88, 34], [1.6, 92, 34]] },
          { type: 'a', num: 6, at: [66, 40] },
          { type: 'ball', k: [[0, 67, 41], [0.8, 67, 41], [1.6, 91, 35]] },
          { type: 'ar', k: [[0, 82, 70.5], [1.2, 82, 70.5], [1.4, 82, 69.5, { s: 1.5 }]] },
        ],
        fx: [{ t: 0.8, sound: 'kick' }, { t: 1.5, sound: 'whistle' }, { t: 1.6, banner: T('נבדל!', 'OFFSIDE!') }],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new TF({ q: T('לעמוד בעמדת נבדל בלי להשתתף — זו עבירה.', 'Standing offside without getting involved is an offence.'), e: '🧍', answer: false }),
        new MC({ q: T('מאיזו בעיטה אין נבדל?', 'From which restart is there no offside?'), e: '🚩',
          options: [T('בעיטת קרן', 'A corner kick'), T('בעיטה חופשית', 'A free kick'), T('מסירה רגילה', 'A normal pass')], answer: 0 }),
        new MC({ q: T('מי מרים דגל כשיש נבדל?', 'Who raises a flag for offside?'), e: '🚩',
          options: [T('הקוון', 'The assistant referee'), T('השוער', 'The goalkeeper'), T('המאמן', 'The coach')], answer: 0 }),
        new MC({ q: T('מה מקבלים המגנים אחרי נבדל?', 'What do the defenders get after offside?'), e: '🦶',
          options: [T('בעיטה חופשית עקיפה', 'An indirect free kick'), T('פנדל', 'A penalty'), T('קרן', 'A corner')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('מלכודת הנבדל', 'The offside trap'),
      text: T(
        'מגנים חכמים **עולים קדימה ביחד** בדיוק רגע לפני המסירה. ככה החלוץ נשאר מאחוריהם — ונבדל! זה נקרא **מלכודת נבדל**. צריך לעשות את זה ביחד, אחרת זה לא עובד.',
        'Smart defenders **step up together** right before the pass. Then the forward is left behind them, offside! This is called the **offside trap**. They must do it together, or it does not work.',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        lines: [{ x: 84, show: [0, 1.2] }, { x: 76, show: [1.4], color: '#e63946', label: T('המגנים עלו!', 'Defenders stepped up!') }],
        actors: [
          GK,
          ...[14, 28, 42, 56].map((y, i) => ({ type: 'b', num: i + 2, k: [[0, 84, y], [0.6, 84, y], [1.3, 76, y]] })),
          { type: 'a', num: 9, at: [82, 34] },
          { type: 'a', num: 8, at: [64, 30] },
          { type: 'ball', k: [[0, 65, 31], [1.4, 65, 31], [2.2, 81, 34]] },
        ],
        fx: [{ t: 1.4, sound: 'kick' }, { t: 2.2, sound: 'whistle' }, { t: 2.3, banner: T('נבדל!', 'OFFSIDE!') }],
      }),
    }),
    new Content({
      title: T('טיפ לחלוץ: לתזמן את הריצה', 'Forward tip: time your run'),
      text: T(
        'חלוץ טוב **מחכה בקו** של המגן האחרון, מסתכל על החבר עם הכדור — ו**מתחיל לרוץ** בדיוק כשהוא מוסר. ככה הוא לא נבדל ומקבל את הכדור לבד מול השוער!',
        'A good forward **waits level** with the last defender, watches the teammate with the ball, and **starts running** exactly when he passes. That way he is not offside, and he gets the ball alone against the goalkeeper!',
      ),
      scene: new Steps({
        steps: [
          { e: '👀', label: T('מסתכלים על הכדור', 'Watch the ball') },
          { e: '📏', label: T('מחכים בקו', 'Wait level') },
          { e: '🏃', label: T('רצים ברגע המסירה!', 'Run on the pass!') },
          { e: '⚽', e2: '🥅', label: T('לבד מול השוער', 'One on one'), sound: 'cheer' },
        ],
      }),
    }),
    new Content({
      title: T('VAR מותח קווים', 'VAR draws lines'),
      text: T(
        'במשחקים גדולים **VAR** בודק נבדל מקרוב: עוצרים את הווידאו ברגע המסירה ומותחים **קווים** על המגרש. לפעמים נבדל הוא רק בכמה סנטימטרים!',
        'In big matches **VAR** checks offside closely: they freeze the video at the moment of the pass and draw **lines** on the pitch. Sometimes offside is just a few centimeters!',
      ),
      scene: new Pitch({
        view: 'rightHalf',
        lines: [{ x: 80, color: '#2f80ed', show: [0.6] }, { x: 80.8, color: '#e63946', show: [1.4] }],
        actors: [GK, { type: 'b', num: 4, at: [80, 26] }, { type: 'a', num: 9, at: [80.8, 40] }],
        fx: [{ t: 2.2, banner: T('נבדל בסנטימטרים!', 'Offside by centimeters!'), color: '#ffffff' }],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מה עושים המגנים במלכודת נבדל?', 'What do defenders do in an offside trap?'), e: '🪤',
          options: [T('עולים קדימה ביחד', 'Step up together'), T('בורחים אחורה', 'Run backwards'), T('יושבים על הדשא', 'Sit on the grass')], answer: 0 }),
        new MC({ q: T('מתי חלוץ טוב מתחיל לרוץ?', 'When does a good forward start his run?'), e: '🏃',
          options: [T('ברגע המסירה', 'At the moment of the pass'), T('הרבה לפני המסירה', 'Long before the pass'), T('אחרי שהשופט שורק', 'After the whistle')], answer: 0 }),
        new TF({ q: T('VAR יכול לבדוק נבדל עם קווים.', 'VAR can check offside with lines.'), e: '📺', answer: true }),
      ],
    }),
  ],
});
