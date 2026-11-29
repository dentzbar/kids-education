import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-09',
  icon: '🧤',
  title: T('השוער', 'The Goalkeeper'),
  video: soccerVideo(9, T('המאמן כדורי מציג: השוער', 'Coach Kadur presents: The Goalkeeper')),
  reward: { item: 'gloves', xp: 70 },
  outro: T('השוער הוא הגיבור האחרון של הקבוצה. בשיעור הבא: טקטיקה ומבחן שלב 2!', 'The goalkeeper is the team\'s last hero. Next lesson: tactics, and the Stage 2 exam!'),
  frames: [
    new Content({
      title: T('השחקן המיוחד', 'The special player'),
      text: T(
        'השוער הוא השחקן היחיד שמותר לו לגעת בכדור ב**ידיים** — אבל רק **בתוך רחבת העונשין שלו**. מחוץ לרחבה הוא שחקן רגיל. הוא לובש חולצה בצבע אחר ו**כפפות**.',
        'The goalkeeper is the only player allowed to touch the ball with his **hands**, but only **inside his own penalty area**. Outside the box he is a normal player. He wears a different colour shirt and **gloves**.',
      ),
      scene: new Pitch({
        view: 'left',
        zones: [{ rect: [0, 13.84, 16.5, 40.32], show: [0.3], color: 'rgba(43,182,115,.3)', stroke: '#2bb673', label: T('ידיים מותר', 'Hands OK'), labelTop: true }],
        actors: [{ type: 'gk-a', num: 1, k: [[0, 3, 34], [1.5, 14, 34], [2.5, 22, 34], [3.5, 14, 34]] }],
        fx: [{ t: 2.5, banner: T('כאן — רק רגליים!', 'Here: feet only!'), color: '#ffb703', dur: 1 }],
      }),
    }),
    new Content({
      title: T('מסירה חוזרת', 'The back-pass rule'),
      text: T(
        'אם חבר לקבוצה **בועט** את הכדור בכוונה לשוער, או זורק לו **זריקת חוץ** — השוער **לא** יכול לתפוס בידיים. הוא חייב לשחק ברגליים. אם תפס — היריבים מקבלים בעיטה חופשית עקיפה.',
        'If a teammate deliberately **kicks** the ball to the goalkeeper, or **throws it in** to him, the goalkeeper may **not** pick it up with his hands. He must play it with his feet. If he picks it up, the opponents get an indirect free kick.',
      ),
      scene: new Compare({
        left: { e: '🦶', e2: '🧤', ok: true, label: T('משחק ברגל', 'Plays it with his feet') },
        right: { e: '🙌', e2: '🧤', ok: false, label: T('תופס ביד', 'Picks it up') },
      }),
    }),
    new Content({
      title: T('חוק 8 השניות', 'The 8-second rule'),
      text: T(
        'כשהשוער מחזיק את הכדור בידיים, יש לו **8 שניות** לשחרר אותו. השופט סופר בקול על האצבעות את 5 השניות האחרונות. אם השוער מחזיק יותר — היריבים מקבלים **בעיטת קרן**!',
        'When the goalkeeper holds the ball in his hands, he has **8 seconds** to release it. The referee counts down the last 5 seconds on his fingers. If the keeper holds it longer, the opponents get a **corner kick**!',
      ),
      scene: new Steps({
        steps: [
          { e: '🧤', e2: '⚽', label: T('השוער תפס', 'The keeper catches it'), dur: 1.4 },
          { e: '🖐️', label: T('5, 4, 3, 2, 1...', '5, 4, 3, 2, 1...'), dur: 2 },
          { e: '🚩', label: T('יותר מ-8 שניות = קרן!', 'Over 8 seconds = corner!'), sound: 'whistle' },
        ],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('איפה מותר לשוער לתפוס בידיים?', 'Where may the goalkeeper use his hands?'), e: '🧤',
          options: [T('רק ברחבת העונשין שלו', 'Only in his own penalty area'), T('בכל המגרש', 'Everywhere'), T('רק בעיגול המרכז', 'Only in the center circle')], answer: 0 }),
        new TF({ q: T('חבר בעט לשוער בכוונה — השוער יכול לתפוס ביד.', 'A teammate deliberately kicked it to the keeper: he may pick it up.'), e: '🔙', answer: false }),
        new MC({ q: T('כמה שניות יכול השוער להחזיק את הכדור?', 'How many seconds may the keeper hold the ball?'), e: '⏱️',
          options: [T('8', '8'), T('30', '30'), T('כמה שהוא רוצה', 'As long as he wants')], answer: 0 }),
        new MC({ q: T('מה קורה אם השוער מחזיק יותר מדי זמן?', 'What happens if the keeper holds it too long?'), e: '🚩',
          options: [T('בעיטת קרן ליריב', 'A corner kick to the opponents'), T('פנדל', 'A penalty'), T('כלום', 'Nothing')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('עמידה מוכנה', 'The ready position'),
      text: T(
        'רגע לפני בעיטה, השוער ב**עמידה מוכנה**: רגליים ברוחב הכתפיים, ברכיים כפופות, ידיים מוכנות מקדימה, משקל על קצות האצבעות. ככה אפשר לקפוץ לכל צד!',
        'Just before a shot, the goalkeeper gets into the **ready position**: feet shoulder-width apart, knees bent, hands ready in front, weight on his toes. Now he can spring to either side!',
      ),
      scene: new Steps({
        steps: [
          { e: '🦵', label: T('ברכיים כפופות', 'Knees bent') },
          { e: '🙌', label: T('ידיים מקדימה', 'Hands in front') },
          { e: '👀', label: T('עיניים על הכדור', 'Eyes on the ball') },
        ],
      }),
    }),
    new Content({
      title: T('לסגור זווית', 'Closing the angle'),
      text: T(
        'כשתוקף מתקרב לבד, השוער **יוצא קצת קדימה** מהקו. ככה השער "נראה קטן יותר" לתוקף, ונשאר לו פחות מקום לבעוט. זה נקרא **לסגור זווית**.',
        'When an attacker runs in alone, the keeper **steps out a little** from his line. Then the goal "looks smaller" to the attacker, and he has less space to shoot. This is called **closing the angle**.',
      ),
      scene: new Pitch({
        view: 'left',
        zones: [{ rect: [0, 30.34, 1.5, 7.32], show: [0], color: 'rgba(230,57,70,.5)', stroke: '#e63946' }],
        actors: [
          { type: 'b', num: 9, k: [[0, 40, 30], [2, 22, 32]] },
          { type: 'ball', k: [[0, 38, 30], [2, 20, 32]] },
          { type: 'gk-a', num: 1, k: [[0, 1, 34], [0.6, 1, 34], [2, 7, 33], [2.6, 8, 33, { s: 1.3 }]] },
        ],
        arrows: [{ from: [20, 32], to: [0, 30], show: [2.2], color: '#ffffff' }, { from: [20, 32], to: [0, 38], show: [2.2], color: '#ffffff' }],
        fx: [{ t: 2.8, banner: T('השער קטן יותר!', 'Smaller goal!'), color: '#2bb673' }],
      }),
    }),
    new Content({
      title: T('צלילה', 'The dive'),
      text: T(
        'כשהכדור רחוק מהשוער, הוא **צולל**: דוחף חזק עם הרגל הקרובה, נשכב על **הצד** (לא על הבטן!), ותופס עם שתי הידיים — או **מהדף** את הכדור הצידה, רחוק מהשער.',
        'When the ball is far from the keeper, he **dives**: pushes off hard with the near leg, lands on his **side** (not his belly!), and catches with both hands, or **parries** the ball wide, away from the goal.',
      ),
      scene: new Pitch({
        view: 'left',
        actors: [
          { type: 'b', num: 10, at: [20, 40] },
          { type: 'ball', k: [[0, 18, 40], [0.6, 18, 40], [1.4, 1, 31], [1.8, -2, 22]] },
          { type: 'gk-a', num: 1, k: [[0, 2, 34], [0.8, 2, 34], [1.3, 1, 31, { r: -80, s: 1.2 }], [2.4, 1, 31, { r: -80, s: 1.2 }]] },
        ],
        fx: [{ t: 0.6, sound: 'kick' }, { t: 1.4, banner: T('הצלה מטורפת!', 'Amazing save!'), color: '#2bb673' }, { t: 1.5, sound: 'cheer' }],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('למה השוער יוצא קדימה כשתוקף בא לבד?', 'Why does the keeper step out when an attacker comes alone?'), e: '📐',
          options: [T('כדי לסגור זווית — השער נראה קטן', 'To close the angle: the goal looks smaller'), T('כדי לברוח', 'To run away'), T('כדי לנוח', 'To rest')], answer: 0 }),
        new MC({ q: T('על מה נוחתים בצלילה?', 'What do you land on when diving?'), e: '🤸',
          options: [T('על הצד', 'On your side'), T('על הבטן', 'On your belly'), T('על הראש', 'On your head')], answer: 0 }),
        new MC({ q: T('מה זה להדוף?', 'What is a parry?'), e: '🧤',
          options: [T('לדחוף את הכדור הצידה, רחוק מהשער', 'Pushing the ball wide, away from goal'), T('לבעוט לשער שלך', 'Kicking into your own goal'), T('להחזיק 8 שניות', 'Holding for 8 seconds')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('השוער פותח התקפה', 'The keeper starts the attack'),
      text: T(
        'אחרי שתפס, השוער יכול **לזרוק** לחבר קרוב (מדויק ומהיר) או **לבעוט רחוק** קדימה. שוערים היום משחקים טוב גם ברגליים — הם כמו עוד שחקן בקבוצה!',
        'After a catch, the goalkeeper can **throw** to a nearby teammate (accurate and fast) or **kick it long** up the pitch. Today\'s goalkeepers are good with their feet too: they are like an extra outfield player!',
      ),
      scene: new Pitch({
        view: 'full',
        actors: [
          { type: 'gk-a', num: 1, at: [12, 34] },
          { type: 'a', num: 3, at: [26, 56] }, { type: 'a', num: 9, k: [[0, 60, 30], [2.4, 74, 28]] },
          { type: 'ball', k: [[0, 13, 34], [0.6, 13, 34], [1.4, 25, 55], [2, 25, 55], [3, 73, 29]] },
        ],
        fx: [{ t: 0.6, banner: T('זריקה', 'Throw'), color: '#ffffff', dur: 0.8 }, { t: 2, sound: 'kick' }],
      }),
    }),
    new Content({
      title: T('השוער מדבר', 'The keeper talks'),
      text: T(
        'השוער רואה את כל המגרש מאחור, אז הוא **הבוס של ההגנה**: צועק למגנים "**שלי!**" כשהוא יוצא לכדור, ומסדר את החומה בבעיטות חופשיות. שוער שקט — שוער בבעיה!',
        'The goalkeeper sees the whole pitch from behind, so he is the **boss of the defense**: he shouts "**Mine!**" when he comes for the ball, and sets up the wall at free kicks. A quiet keeper is a keeper in trouble!',
      ),
      scene: new Emoji({
        bg: 'grass',
        actors: [
          { e: '🧤', at: [40, 60], size: 30 },
          { text: T('שלי!', 'Mine!'), at: [70, 30], size: 14, bubble: true, show: [0.5] },
          { e: '🧍', at: [110, 64], size: 22 }, { e: '🧍', at: [135, 64], size: 22 },
        ],
        sounds: [[0.5, 'whistle']],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('איך השוער יכול להתחיל התקפה?', 'How can the goalkeeper start an attack?'), e: '🚀',
          options: [T('לזרוק או לבעוט לחבר', 'Throw or kick it to a teammate'), T('לשבת על הכדור', 'Sit on the ball'), T('לתת לשופט', 'Give it to the referee')], answer: 0 }),
        new MC({ q: T('מה השוער צועק כשהוא יוצא לכדור?', 'What does the keeper shout when he comes for the ball?'), e: '📣',
          options: [T('שלי!', 'Mine!'), T('שלך!', 'Yours!'), T('הפסקה!', 'Time out!')], answer: 0 }),
        new TF({ q: T('לשוער מותר לשחק ברגליים מחוץ לרחבה.', 'The goalkeeper may play with his feet outside the box.'), e: '🦶', answer: true }),
      ],
    }),
  ],
});
