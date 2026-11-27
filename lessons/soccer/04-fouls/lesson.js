import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-04',
  icon: '🤼',
  title: T('עבירה או לא?', 'Foul or Not?'),
  video: soccerVideo(4, T('המאמן כדורי מציג: עבירה או לא?', 'Coach Kadur presents: Foul or Not?')),
  reward: { item: 'fairplay', xp: 60 },
  outro: T('בשיעור הבא: כרטיסים צהובים ואדומים, ופנדלים!', 'Next lesson: yellow and red cards, and penalties!'),
  frames: [
    new Content({
      title: T('מה זו עבירה?', 'What is a foul?'),
      text: T(
        '**עבירה** היא כששחקן שובר את החוקים נגד יריב — למשל דוחף, מכשיל או תופס. השופט **שורק**, והקבוצה השנייה מקבלת **בעיטה חופשית**.',
        'A **foul** is when a player breaks the rules against an opponent, for example pushing, tripping or holding. The referee **blows his whistle**, and the other team gets a **free kick**.',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'a', num: 10, k: [[0, 35, 30], [1.4, 48, 32], [1.6, 49, 33, { r: 80 }], [2.4, 49, 34, { r: 90 }]] },
          { type: 'b', num: 4, k: [[0, 55, 40], [1.4, 49.5, 34]] },
          { type: 'ball', k: [[0, 36, 31], [1.4, 49, 32], [2, 53, 29]] },
          { type: 'ref', k: [[0, 60, 20], [2, 54, 26]] },
        ],
        fx: [{ t: 1.6, sound: 'whistle' }, { t: 1.8, banner: T('עבירה!', 'FOUL!'), color: '#ffb703' }],
      }),
    }),
    new Content({
      title: T('כתף מול כתף — מותר!', 'Shoulder to shoulder: allowed!'),
      text: T(
        'מותר להיאבק על הכדור. **כתף מול כתף**, כשהכדור קרוב, בלי מרפקים ובלי כוח מוגזם — זה **חוקי**. אבל **דחיפה בגב** או בידיים — עבירה!',
        'You may fight for the ball. **Shoulder to shoulder**, when the ball is close, with no elbows and no crazy force, is **legal**. But a **push in the back** or with your hands is a foul!',
      ),
      scene: new Compare({
        left: { e: '🤼', ok: true, label: T('כתף מול כתף', 'Shoulder to shoulder') },
        right: { e: '🫸', ok: false, label: T('דחיפה בידיים', 'Pushing with hands') },
      }),
    }),
    new Content({
      title: T('אסור לתפוס ולמשוך', 'No holding or pulling'),
      text: T(
        'אסור **לתפוס** יריב או **למשוך לו בחולצה** כדי לעצור אותו. גם אם הוא מהיר ממך — רצים אחריו ומשחקים בכדור, לא בחולצה!',
        'You may not **hold** an opponent or **pull his shirt** to stop him. Even if he is faster than you, run after him and play the ball, not the shirt!',
      ),
      scene: new Compare({
        left: { e: '🏃', e2: '⚽', ok: true, label: T('לרוץ אחרי הכדור', 'Chase the ball') },
        right: { e: '👕', e2: '✊', ok: false, label: T('למשוך בחולצה', 'Pull the shirt') },
      }),
    }),
    new Content({
      title: T('תיקול נקי מול הכשלה', 'Clean tackle vs. trip'),
      text: T(
        '**תיקול נקי** — כשנוגעים קודם **בכדור** ולוקחים אותו — מותר! אבל אם בועטים ב**רגל** של היריב או **מכשילים** אותו — זו עבירה, גם אם לא התכוונת.',
        'A **clean tackle**, when you touch **the ball** first and take it, is allowed! But if you kick the opponent\'s **leg** or **trip** him, it is a foul, even if you did not mean to.',
      ),
      scene: new Compare({
        left: { e: '🦶', e2: '⚽', ok: true, label: T('קודם הכדור', 'Ball first') },
        right: { e: '🦵', e2: '💥', ok: false, label: T('בעיטה ברגל', 'Kicking the leg') },
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('מה מקבלת הקבוצה שנגדה עשו עבירה?', 'What does the fouled team get?'), e: '🧑‍⚖️',
          options: [T('בעיטה חופשית', 'A free kick'), T('גול', 'A goal'), T('זריקת חוץ', 'A throw-in')], answer: 0 }),
        new TF({ q: T('כתף מול כתף, ליד הכדור ובלי כוח מוגזם — מותר.', 'Shoulder to shoulder, near the ball and without crazy force, is allowed.'), e: '🤼', answer: true }),
        new TF({ q: T('מותר למשוך יריב בחולצה אם הוא מהיר.', 'You may pull an opponent\'s shirt if he is fast.'), e: '👕', answer: false }),
        new MC({ q: T('מה זה תיקול נקי?', 'What is a clean tackle?'), e: '🦶',
          options: [T('נוגעים קודם בכדור', 'You touch the ball first'), T('נוגעים קודם ברגל', 'You touch the leg first'), T('דוחפים בגב', 'You push in the back')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('נגיעת יד', 'Handball'),
      text: T(
        '**נגיעת יד** היא עבירה כששחקן נוגע בכדור ביד **בכוונה**, או כשהוא **פותח את הידיים** כדי לעשות את הגוף גדול יותר. אם הכדור פוגע ביד ש**צמודה לגוף** — בדרך כלל זו **לא** עבירה.',
        'A **handball** is a foul when a player touches the ball with his hand **on purpose**, or when he **spreads his arms** to make his body bigger. If the ball hits an arm that is **close to the body**, it is usually **not** a foul.',
      ),
      scene: new Compare({
        left: { e: '🧍', e2: '⚽', ok: true, label: T('ידיים צמודות', 'Arms close') },
        right: { e: '🙆', e2: '⚽', ok: false, label: T('ידיים פתוחות', 'Arms spread') },
      }),
    }),
    new Content({
      title: T('גול ביד לא נחשב', 'A hand goal does not count'),
      text: T(
        'אם תוקף מבקיע גול **עם היד או הזרוע** — גם אם זה קרה בטעות — **הגול נפסל**. הכתף לא נחשבת יד: היד מתחילה **מתחת לבית השחי**.',
        'If an attacker scores **with his hand or arm**, even by accident, **the goal does not count**. The shoulder is not the arm: the arm starts **below the armpit**.',
      ),
      scene: new Emoji({
        bg: 'grass',
        actors: [
          { e: '🥅', at: [120, 46], size: 50 },
          { e: '🏃', at: [55, 55], size: 30 },
          { e: '⚽', size: 9, k: [[0, 20, 30], [1, 60, 45], [1.8, 118, 50]] },
          { e: '✋', at: [64, 44], size: 10, show: [0.9, 1.6] },
          { text: T('הגול נפסל', 'No goal'), at: [80, 88], size: 8, bubble: true, fill: '#e63946', color: '#fff', show: [2.2] },
        ],
        sounds: [[2.2, 'whistle']],
      }),
    }),
    new Content({
      title: T('משחק מסוכן', 'Dangerous play'),
      text: T(
        'להרים את הרגל **גבוה ליד הראש** של יריב, או לחסום שחקן בלי לשחק בכדור — זה **משחק מסוכן**. השופט נותן **בעיטה חופשית עקיפה**. בטיחות קודם!',
        'Lifting your foot **high near an opponent\'s head**, or blocking a player without playing the ball, is **dangerous play**. The referee gives an **indirect free kick**. Safety first!',
      ),
      scene: new Compare({
        left: { e: '🙇', e2: '⚽', ok: true, label: T('נגיחה בזהירות', 'Careful header') },
        right: { e: '🦵', e2: '🤕', ok: false, label: T('רגל גבוהה', 'High foot') },
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מתי נגיעת יד היא עבירה?', 'When is a handball a foul?'), e: '✋',
          options: [T('כשנוגעים בכוונה או פותחים ידיים', 'When on purpose or with arms spread'), T('כל פעם שהכדור נוגע בכתף', 'Every time the ball hits the shoulder'), T('אף פעם', 'Never')], answer: 0 }),
        new TF({ q: T('גול שהובקע עם היד, אפילו בטעות, לא נחשב.', 'A goal scored with the hand, even by accident, does not count.'), e: '🥅', answer: true }),
        new TF({ q: T('הכתף נחשבת חלק מהיד.', 'The shoulder counts as part of the arm.'), e: '💪', answer: false,
          explain: T('היד מתחילה מתחת לבית השחי.', 'The arm starts below the armpit.') }),
        new MC({ q: T('מה זה רגל גבוהה ליד ראש של יריב?', 'What is a high foot near an opponent\'s head?'), e: '🦵',
          options: [T('משחק מסוכן', 'Dangerous play'), T('תיקול נקי', 'A clean tackle'), T('גול', 'A goal')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('בעיטה חופשית ישירה ועקיפה', 'Direct and indirect free kicks'),
      text: T(
        'מ**בעיטה חופשית ישירה** מותר לבעוט **ישר לשער**. ב**בעיטה עקיפה** הכדור צריך לגעת קודם בשחקן נוסף. השופט מסמן עקיפה כשהוא **מרים יד** למעלה.',
        'From a **direct free kick** you may shoot **straight at goal**. In an **indirect free kick**, another player must touch the ball first. The referee shows an indirect kick by **raising his arm** up.',
      ),
      scene: new Steps({
        steps: [
          { e: '🎯', label: T('ישירה: ישר לשער', 'Direct: straight at goal'), sound: 'kick' },
          { e: '🙋', label: T('עקיפה: השופט מרים יד', 'Indirect: ref raises his arm') },
          { e: '👟', e2: '👟', label: T('עקיפה: עוד נגיעה לפני גול', 'Indirect: one more touch first') },
        ],
      }),
    }),
    new Content({
      title: T('החומה', 'The wall'),
      text: T(
        'בבעיטה חופשית, היריבים חייבים לעמוד **9.15 מטרים** (10 צעדים גדולים) מהכדור. לפעמים הם עומדים צמוד אחד לשני כמו **חומה** כדי לחסום את הבעיטה. השופט מסמן את המרחק ב**ספריי** לבן שנעלם.',
        'At a free kick, opponents must stand **9.15 meters** (10 big steps) from the ball. Sometimes they stand close together like a **wall** to block the shot. The referee marks the distance with a white **spray** that disappears.',
      ),
      scene: new Pitch({
        view: 'right',
        actors: [
          { type: 'ball', k: [[0, 76, 30], [2.4, 76, 30], [3.2, 104.5, 30.5]] },
          { type: 'a', num: 10, k: [[0, 72, 32], [2.2, 74, 31], [2.4, 75, 30.5]] },
          ...[0, 1, 2, 3].map((i) => ({ type: 'b', num: [5, 6, 4, 8][i], k: [[0, 92, 22 + i * 7], [1.2, 85, 27.5 + i * 3.2]] })),
          { type: 'gk-b', num: 1, k: [[0, 103, 36], [3, 103, 33]] },
        ],
        arrows: [{ from: [76, 30], to: [85, 30], show: [1.2, 2.3], color: '#ffffff' }],
        zones: [{ rect: [84.5, 26, 0.6, 16], show: [1.2], color: '#ffffff', stroke: '#ffffff', label: T('9.15 מ\'', '9.15 m') }],
        fx: [{ t: 2.4, sound: 'kick' }, { t: 3.2, sound: 'cheer' }, { t: 3.3, banner: T('גול מבעיטה חופשית!', 'Free-kick goal!') }],
      }),
    }),
    new Content({
      title: T('יתרון', 'Advantage'),
      text: T(
        'לפעמים יש עבירה, אבל לקבוצה שנפגעה עדיין יש התקפה טובה. אז השופט **לא עוצר** — הוא פותח את הידיים קדימה וצועק "**יתרון!**". עצירה הייתה מקלקלת להם.',
        'Sometimes there is a foul, but the fouled team still has a good attack. Then the referee **does not stop** play: he stretches his arms forward and shouts "**Advantage!**". Stopping would spoil it for them.',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'a', num: 8, k: [[0, 35, 30], [1, 45, 32], [1.2, 45, 33, { r: 60 }], [1.6, 45, 33, { r: 0 }]] },
          { type: 'b', num: 6, k: [[0, 50, 38], [1, 45.5, 34]] },
          { type: 'a', num: 9, k: [[0, 50, 20], [1.2, 58, 22], [3, 76, 26]] },
          { type: 'ball', k: [[0, 36, 31], [1, 45, 31], [1.3, 57, 22], [3, 77, 27]] },
          { type: 'ref', label: T('יתרון!', 'Advantage!'), k: [[0, 40, 46], [3, 58, 42]] },
        ],
        fx: [{ t: 1.4, banner: T('ממשיכים!', 'Play on!'), color: '#2bb673' }],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מבעיטה חופשית ישירה מותר...', 'From a direct free kick you may...'), e: '🎯',
          options: [T('לבעוט ישר לשער', 'Shoot straight at goal'), T('לזרוק ביד', 'Throw with your hands'), T('לבעוט פעמיים', 'Kick it twice')], answer: 0 }),
        new MC({ q: T('איך השופט מסמן בעיטה עקיפה?', 'How does the referee show an indirect free kick?'), e: '🙋',
          options: [T('מרים יד למעלה', 'Raises his arm up'), T('קופץ', 'Jumps'), T('יושב', 'Sits down')], answer: 0 }),
        new MC({ q: T('כמה רחוק עומדת החומה מהכדור?', 'How far away does the wall stand?'), e: '🧱',
          options: [T('2 מטרים', '2 meters'), T('9.15 מטרים', '9.15 meters'), T('50 מטרים', '50 meters')], answer: 1 }),
        new MC({ q: T('מה זה "יתרון"?', 'What is "advantage"?'), e: '👐',
          options: [T('השופט נותן למשחק להמשיך אחרי עבירה', 'The referee lets play go on after a foul'), T('עוד שחקן לקבוצה', 'An extra player for a team'), T('גול כפול', 'A double goal')], answer: 0 }),
      ],
    }),
  ],
});
