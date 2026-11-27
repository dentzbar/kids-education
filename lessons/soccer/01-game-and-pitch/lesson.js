import { Lesson } from '../../../core/js/Lesson.js';
import { T } from '../../../core/js/Text.js';
import { ContentFrame } from '../../../core/js/frames/ContentFrame.js';
import { QuizFrame } from '../../../core/js/frames/QuizFrame.js';
import { MultipleChoice, TrueFalse } from '../../../core/js/quiz/Question.js';
import { PitchScene, FormationScene } from '../../../core/js/scenes/soccer.js';
import { EmojiScene, CompareScene, CountScene } from '../../../core/js/scenes/generic.js';

export default new Lesson({
  id: 'soccer-01',
  icon: '🏟️',
  title: T('המשחק והמגרש', 'The Game & the Pitch'),
  video: { src: 'videos/out/soccer-01.mp4', poster: 'videos/out/soccer-01.jpg', title: T('המאמן כדורי מציג: המשחק והמגרש', 'Coach Kadur presents: The Game & the Pitch') },
  reward: { item: 'ball', xp: 50 },
  outro: T('בשיעור הבא נלמד כמה זמן נמשך משחק ומי השופטים.', 'Next lesson: how long a match lasts and who the referees are.'),
  frames: [
    new ContentFrame({
      title: T('מה זה כדורגל?', 'What is soccer?'),
      text: T(
        'בכדורגל יש **שתי קבוצות** ו**כדור אחד**. כל קבוצה מנסה להכניס את הכדור ל**שער** של הקבוצה השנייה. כל פעם שהכדור נכנס לשער — זה **גול**!',
        'In soccer there are **two teams** and **one ball**. Each team tries to put the ball into the other team\'s **goal**. Every time the ball goes in, it is a **goal**!',
      ),
      scene: new PitchScene({
        actors: [
          { type: 'a', num: 9, k: [[0, 40, 34], [1.2, 60, 30], [2.4, 84, 34]] },
          { type: 'a', num: 7, k: [[0, 46, 50], [1.4, 70, 48], [2.6, 86, 44]] },
          { type: 'b', num: 4, k: [[0, 75, 40], [2.4, 88, 38]] },
          { type: 'gk-b', num: 1, k: [[0, 103, 34], [2.8, 103, 36], [3.1, 102, 31]] },
          { type: 'ball', k: [[0, 41, 35], [1.2, 61, 31], [2.4, 85, 35], [3.1, 105.5, 32.5]] },
        ],
        fx: [{ t: 0.1, sound: 'kick' }, { t: 2.4, sound: 'kick' }, { t: 3.1, sound: 'cheer' }, { t: 3.1, banner: T('גול!', 'GOAL!') }],
      }),
    }),
    new ContentFrame({
      title: T('הספורט הכי אהוב בעולם', 'The most loved sport in the world'),
      text: T(
        'כדורגל הוא הספורט הכי פופולרי בעולם. משחקים אותו בכל מדינה! באנגלית קוראים לו **Football** או **Soccer**.',
        'Soccer is the most popular sport in the world. People play it in every country! In English it is called **Football** or **Soccer**.',
      ),
      scene: new EmojiScene({
        bg: 'sky',
        actors: [
          { e: '🌍', at: [80, 50], size: 50, k: [[0, 80, 50, { r: 0 }], [6, 80, 50, { r: 360 }]] },
          { e: '⚽', size: 12, k: [[0, 30, 20], [1.5, 130, 20], [3, 130, 80], [4.5, 30, 80], [6, 30, 20]] },
          { text: T('כדורגל', 'Football'), size: 9, at: [80, 92], bubble: true, show: [1] },
          { e: '🇧🇷', at: [22, 50], size: 10, show: [0.5] },
          { e: '🇪🇸', at: [138, 50], size: 10, show: [1] },
          { e: '🇮🇱', at: [80, 10], size: 10, show: [1.5] },
        ],
      }),
    }),
    new ContentFrame({
      title: T('משחקים עם הרגליים', 'We play with our feet'),
      text: T(
        'בכדורגל משחקים בעיקר עם ה**רגליים**. מותר גם עם הראש והחזה. אבל אסור לגעת בכדור עם ה**ידיים** — חוץ מהשוער!',
        'In soccer we play mostly with our **feet**. The head and the chest are allowed too. But you may not touch the ball with your **hands**, except the goalkeeper!',
      ),
      scene: new CompareScene({
        left: { e: '🦶', e2: '⚽', ok: true, label: T('רגל — מותר', 'Foot: allowed') },
        right: { e: '✋', e2: '⚽', ok: false, label: T('יד — אסור', 'Hand: not allowed') },
      }),
    }),
    new QuizFrame({
      id: 'q1',
      questions: [
        new MultipleChoice({
          q: T('כמה קבוצות משחקות במשחק כדורגל?', 'How many teams play in a soccer match?'), e: '⚽',
          options: [T('קבוצה אחת', 'One team'), T('שתי קבוצות', 'Two teams'), T('ארבע קבוצות', 'Four teams')], answer: 1,
          explain: T('שתי קבוצות משחקות זו נגד זו.', 'Two teams play against each other.'),
        }),
        new MultipleChoice({
          q: T('מה קורה כשהכדור נכנס לשער?', 'What happens when the ball goes into the goal?'), e: '🥅',
          options: [T('גול!', 'A goal!'), T('עבירה', 'A foul'), T('הפסקה', 'A break')], answer: 0,
        }),
        new TrueFalse({
          q: T('כל השחקנים מותר להם לתפוס את הכדור בידיים.', 'All players may catch the ball with their hands.'), e: '✋', answer: false,
          explain: T('רק השוער מותר לו לגעת בידיים.', 'Only the goalkeeper may use his hands.'),
        }),
      ],
    }),
    new ContentFrame({
      title: T('המגרש', 'The pitch'),
      text: T(
        'משחקים על **מגרש** מלבני של דשא. הקווים הארוכים בצדדים נקראים **קווי אורך** (קווי צד). הקווים הקצרים, שבהם עומדים השערים, נקראים **קווי שער**.',
        'We play on a rectangle of grass called a **pitch**. The long lines on the sides are the **touchlines**. The short lines, where the goals stand, are the **goal lines**.',
      ),
      scene: new PitchScene({
        zones: [
          { rect: [0, -1, 105, 2], show: [0.4, 2.8], label: T('קו אורך', 'Touchline'), color: '#ffb703' },
          { rect: [0, 67, 105, 2], show: [0.4, 2.8], color: '#ffb703' },
          { rect: [-1, 0, 2, 68], show: [3.2], label: T('קו שער', 'Goal line'), color: '#2f80ed', stroke: '#2f80ed' },
          { rect: [104, 0, 2, 68], show: [3.2], color: '#2f80ed', stroke: '#2f80ed' },
        ],
        fx: [{ t: 0.4, sound: 'ding' }, { t: 3.2, sound: 'ding' }],
      }),
    }),
    new ContentFrame({
      title: T('קו האמצע ועיגול המרכז', 'The halfway line and center circle'),
      text: T(
        '**קו האמצע** מחלק את המגרש לשני חצאים — לכל קבוצה חצי משלה. באמצע יש **עיגול מרכז**, ושם מתחילים את המשחק ואחרי כל גול.',
        'The **halfway line** splits the pitch into two halves, one for each team. In the middle is the **center circle**. The game starts there, and again after every goal.',
      ),
      scene: new PitchScene({
        zones: [
          { rect: [52, 0, 1, 68], show: [0.3], label: T('קו האמצע', 'Halfway line'), color: '#ffb703' },
          { circle: [52.5, 34, 9.15], show: [2], color: 'rgba(47,128,237,.35)', stroke: '#2f80ed' },
          { rect: [0, 0, 52, 68], show: [3.2, 5], color: 'rgba(47,128,237,.18)', stroke: 'none' },
          { rect: [53, 0, 52, 68], show: [3.2, 5], color: 'rgba(230,57,70,.18)', stroke: 'none' },
        ],
        actors: [
          { type: 'ball', at: [52.5, 34], show: [2] },
          { type: 'a', num: 9, at: [50, 36], show: [3.2] },
          { type: 'b', num: 10, at: [58, 30], show: [3.2] },
        ],
      }),
    }),
    new ContentFrame({
      title: T('הרחבה הגדולה והרחבה הקטנה', 'The big box and the small box'),
      text: T(
        'ליד כל שער יש **רחבת עונשין** — המלבן הגדול. בתוכה יש **רחבת שער** — המלבן הקטן. הנקודה בתוך הרחבה הגדולה היא **נקודת הפנדל**.',
        'In front of each goal is the **penalty area**, the big box. Inside it is the **goal area**, the small box. The dot inside the big box is the **penalty spot**.',
      ),
      scene: new PitchScene({
        view: 'right',
        zones: [
          { rect: [88.5, 13.84, 16.5, 40.32], show: [0.3], label: T('רחבת עונשין', 'Penalty area'), labelTop: true, color: 'rgba(255,183,3,.35)' },
          { rect: [99.5, 24.84, 5.5, 18.32], show: [1.8], color: 'rgba(47,128,237,.45)', stroke: '#2f80ed', label: T('רחבת שער', 'Goal area') },
          { circle: [94, 34, 1.4], show: [3.3], color: '#e63946', stroke: '#fff' },
        ],
        actors: [{ type: 'emoji', e: '👇', size: 4, at: [94, 30], show: [3.3], k: [[3.3, 94, 30], [3.7, 94, 31], [4.1, 94, 30]] }],
        fx: [{ t: 3.3, sound: 'ding' }],
      }),
    }),
    new ContentFrame({
      title: T('השער', 'The goal'),
      text: T(
        'לשער יש שני **עמודים** ו**משקוף** למעלה, ומאחור **רשת**. כדי שיהיה גול, **כל** הכדור צריך לעבור את קו השער בין העמודים.',
        'The goal has two **posts** and a **crossbar** on top, with a **net** behind. For a goal, the **whole** ball must cross the goal line between the posts.',
      ),
      scene: new EmojiScene({
        bg: 'grass',
        actors: [
          { e: '🥅', at: [80, 48], size: 60 },
          { text: T('משקוף', 'Crossbar'), at: [80, 14], size: 6, bubble: true, show: [0.5] },
          { text: T('עמוד', 'Post'), at: [38, 60], size: 6, bubble: true, show: [1.3] },
          { text: T('עמוד', 'Post'), at: [122, 60], size: 6, bubble: true, show: [1.3] },
          { e: '⚽', size: 10, k: [[0, 80, 98], [2.2, 80, 98], [3, 80, 54]], show: [2.2] },
        ],
        sounds: [[2.3, 'kick'], [3, 'cheer']],
        banners: [{ t: 3.1, text: T('גול!', 'GOAL!') }],
      }),
    }),
    new QuizFrame({
      id: 'q2',
      questions: [
        new MultipleChoice({
          q: T('איך קוראים לקווים הארוכים בצד המגרש?', 'What are the long lines on the side of the pitch called?'), e: '📏',
          options: [T('קווי אורך', 'Touchlines'), T('קווי שער', 'Goal lines'), T('קו אמצע', 'Halfway line')], answer: 0,
        }),
        new MultipleChoice({
          q: T('איפה מתחילים את המשחק?', 'Where does the game start?'), e: '⭕',
          options: [T('ליד השער', 'Next to the goal'), T('בפינה', 'In the corner'), T('בעיגול המרכז', 'In the center circle')], answer: 2,
        }),
        new MultipleChoice({
          q: T('איזו רחבה גדולה יותר?', 'Which box is bigger?'), e: '🟨',
          options: [T('רחבת העונשין', 'The penalty area'), T('רחבת השער', 'The goal area')], answer: 0,
          explain: T('רחבת העונשין היא הגדולה, ורחבת השער הקטנה נמצאת בתוכה.', 'The penalty area is the big one; the small goal area is inside it.'),
        }),
        new TrueFalse({
          q: T('אם רק חצי כדור עבר את קו השער — זה גול.', 'If only half of the ball crossed the goal line, it is a goal.'), e: '⚽', answer: false,
          explain: T('כל הכדור צריך לעבור את הקו.', 'The whole ball must cross the line.'),
        }),
      ],
    }),
    new ContentFrame({
      title: T('11 שחקנים בכל קבוצה', '11 players on each team'),
      text: T(
        'בכל קבוצה יש **11 שחקנים** על המגרש. שתי קבוצות ביחד — **22 שחקנים**. לכל שחקן יש **מספר** על החולצה.',
        'Each team has **11 players** on the pitch. Two teams together make **22 players**. Every player has a **number** on his shirt.',
      ),
      scene: new CountScene({ e: '👕', count: 11, cols: 6, label: T('11 שחקנים!', '11 players!') }),
    }),
    new ContentFrame({
      title: T('השוער', 'The goalkeeper'),
      text: T(
        'ה**שוער** שומר על השער. הוא השחקן היחיד שמותר לו לתפוס בידיים — אבל רק **בתוך רחבת העונשין** שלו. השוער לובש חולצה בצבע אחר.',
        'The **goalkeeper** guards the goal. He is the only player who may catch with his hands, but only **inside his own penalty area**. He wears a different color shirt.',
      ),
      scene: new PitchScene({
        view: 'right',
        zones: [{ rect: [88.5, 13.84, 16.5, 40.32], show: [0.2], color: 'rgba(255,183,3,.25)', label: T('כאן מותר ידיים', 'Hands OK here'), labelTop: true }],
        actors: [
          { type: 'b', num: 9, k: [[0, 70, 40], [1, 82, 38]] },
          { type: 'ball', k: [[0, 71, 41], [1, 83, 39], [1.8, 101, 33]] },
          { type: 'gk-a', num: 1, k: [[0, 102, 36], [1.6, 102, 34], [1.8, 101, 33, { s: 1.4 }], [2.4, 101, 33, { s: 1 }]] },
        ],
        fx: [{ t: 1, sound: 'kick' }, { t: 1.8, banner: T('הצלה!', 'SAVE!'), color: '#2bb673' }],
      }),
    }),
    new ContentFrame({
      title: T('שחקני הגנה, קישור והתקפה', 'Defenders, midfielders, forwards'),
      text: T(
        'ה**מגנים** עוזרים לשוער ושומרים על השער שלנו. ה**קשרים** משחקים באמצע ומעבירים את הכדור. ה**חלוצים** מקדימה ומנסים להבקיע גולים.',
        'The **defenders** help the goalkeeper and protect our goal. The **midfielders** play in the middle and pass the ball. The **forwards** are in front and try to score goals.',
      ),
      scene: new PitchScene({
        actors: [
          { type: 'gk-a', num: 1, at: [4, 34] },
          ...[[16, 12, 2], [14, 27, 4], [14, 41, 5], [16, 56, 3]].map(([x, y, num]) => ({ type: 'a', num, at: [x, y], show: [0.5] })),
          ...[[32, 20, 8], [30, 34, 6], [32, 48, 10]].map(([x, y, num]) => ({ type: 'a', num, at: [x, y], show: [2] })),
          ...[[46, 14, 7], [48, 34, 9], [46, 54, 11]].map(([x, y, num]) => ({ type: 'a', num, at: [x, y], show: [3.5] })),
        ],
        zones: [
          { rect: [10, 4, 10, 60], show: [0.5], color: 'rgba(47,128,237,.18)', stroke: 'none', label: T('הגנה', 'Defense'), labelTop: false },
          { rect: [25, 4, 12, 60], show: [2], color: 'rgba(43,182,115,.2)', stroke: 'none', label: T('קישור', 'Midfield') },
          { rect: [41, 4, 11, 60], show: [3.5], color: 'rgba(230,57,70,.18)', stroke: 'none', label: T('התקפה', 'Attack') },
        ],
        fx: [{ t: 0.5, sound: 'ding' }, { t: 2, sound: 'ding' }, { t: 3.5, sound: 'ding' }],
      }),
    }),
    new ContentFrame({
      title: T('משחקים כקבוצה', 'We play as a team'),
      text: T(
        'כדורגל הוא משחק של **קבוצה**. במקום לרוץ לבד, **מוסרים** את הכדור לחברים. מסירות טובות מביאות גולים!',
        'Soccer is a **team** game. Instead of running alone, we **pass** the ball to our friends. Good passes lead to goals!',
      ),
      scene: new FormationScene({ formation: '4-3-3', label: T('ביחד!', 'Together!') }),
    }),
    new QuizFrame({
      id: 'q3',
      questions: [
        new MultipleChoice({
          q: T('כמה שחקנים יש לכל קבוצה על המגרש?', 'How many players does each team have on the pitch?'), e: '👕',
          options: [T('5', '5'), T('11', '11'), T('22', '22')], answer: 1,
          explain: T('11 בכל קבוצה, 22 ביחד.', '11 on each team, 22 together.'),
        }),
        new MultipleChoice({
          q: T('מי מותר לו לתפוס את הכדור בידיים?', 'Who may catch the ball with his hands?'), e: '🧤',
          options: [T('החלוץ', 'The forward'), T('השוער', 'The goalkeeper'), T('הקשר', 'The midfielder')], answer: 1,
        }),
        new TrueFalse({
          q: T('השוער יכול לתפוס בידיים בכל מקום במגרש.', 'The goalkeeper may use his hands anywhere on the pitch.'), e: '🥅', answer: false,
          explain: T('רק בתוך רחבת העונשין שלו.', 'Only inside his own penalty area.'),
        }),
        new MultipleChoice({
          q: T('מה התפקיד העיקרי של החלוץ?', "What is the forward's main job?"), e: '🎯',
          options: [T('לשמור על השער', 'To guard the goal'), T('להבקיע גולים', 'To score goals'), T('לשרוק', 'To blow the whistle')], answer: 1,
        }),
      ],
    }),
  ],
});
