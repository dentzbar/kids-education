import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-07',
  icon: '🎯',
  title: T('שליטה בכדור', 'Ball Mastery'),
  video: soccerVideo(7, T('המאמן כדורי מציג: שליטה בכדור', 'Coach Kadur presents: Ball Mastery')),
  reward: { item: 'skillstar', xp: 70 },
  outro: T('עכשיו צא לחצר ותתאמן! בשיעור הבא: איך חוטפים כדור מהיריב.', 'Now go outside and practise! Next lesson: how to win the ball from an opponent.'),
  frames: [
    new Content({
      title: T('מסירה עם פנים הרגל', 'Passing with the inside of the foot'),
      text: T(
        'המסירה הכי מדויקת היא עם **פנים הרגל** — הצד הפנימי של הנעל. רגל אחת עומדת ליד הכדור, והרגל השנייה **מסתובבת החוצה** ופוגעת במרכז הכדור. מסתכלים על החבר!',
        'The most accurate pass is with the **inside of the foot**, the inner side of your shoe. One foot stands next to the ball, the other foot **turns out** and hits the middle of the ball. Look at your teammate!',
      ),
      scene: new Steps({
        steps: [
          { e: '👀', label: T('מסתכלים על החבר', 'Look at your teammate') },
          { e: '🦶', label: T('רגל עומדת ליד הכדור', 'Standing foot next to the ball') },
          { e: '↪️', label: T('פנים הרגל פוגע באמצע', 'Inside of the foot hits the middle') },
          { e: '⚽', label: T('מסירה מדויקת!', 'An accurate pass!'), sound: 'kick' },
        ],
      }),
    }),
    new Content({
      title: T('קבלת כדור', 'Receiving the ball'),
      text: T(
        'כשהכדור מגיע אליך, **לא בועטים בו חזק** — **מרככים** אותו. מושכים את הרגל קצת אחורה ברגע שהכדור נוגע, כמו לתפוס ביצה. ככה הכדור נעצר צמוד אליך.',
        'When the ball comes to you, **do not kick it hard**: **cushion** it. Pull your foot back a little when the ball touches it, like catching an egg. Then the ball stops right next to you.',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'a', num: 6, at: [32, 34] },
          { type: 'a', num: 10, at: [62, 34], label: T('מרכך', 'Cushion') },
          { type: 'ball', k: [[0, 33, 35], [0.4, 33, 35], [1.6, 60, 35], [2, 61, 35]] },
        ],
        fx: [{ t: 0.4, sound: 'kick' }, { t: 2.1, banner: T('שליטה!', 'Control!'), color: '#2bb673' }],
      }),
    }),
    new Content({
      title: T('כדרור', 'Dribbling'),
      text: T(
        '**כדרור** זה לרוץ עם הכדור. נוגעים בו **הרבה נגיעות קטנות** כדי שיישאר קרוב, ומרימים את הראש כדי לראות את המגרש. כדור רחוק — יריב חוטף!',
        '**Dribbling** is running with the ball. Touch it with **lots of small touches** so it stays close, and keep your head up to see the pitch. A ball too far away gets stolen!',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'a', num: 7, k: [[0, 28, 40], [3, 70, 30]] },
          { type: 'ball', k: [[0, 30, 40], [0.5, 34, 39], [1, 41, 37], [1.5, 48, 35], [2, 55, 33.5], [2.5, 62, 32], [3, 71.5, 30]] },
          { type: 'b', num: 4, at: [58, 22] },
        ],
        fx: [{ t: 0.5, sound: 'kick' }, { t: 1.5, sound: 'kick' }, { t: 2.5, sound: 'kick' }],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('עם איזה חלק של הרגל המסירה הכי מדויקת?', 'Which part of the foot gives the most accurate pass?'), e: '🦶',
          options: [T('פנים הרגל', 'The inside of the foot'), T('העקב', 'The heel'), T('קצה הבוהן', 'The tip of the toe')], answer: 0 }),
        new MC({ q: T('איך מקבלים כדור נכון?', 'How do you receive the ball well?'), e: '🥚',
          options: [T('מרככים אותו, כמו לתפוס ביצה', 'Cushion it, like catching an egg'), T('בועטים בו חזק', 'Kick it hard'), T('קופצים עליו', 'Jump on it')], answer: 0 }),
        new TF({ q: T('בכדרור טוב, הכדור נשאר קרוב לרגל.', 'In good dribbling the ball stays close to your foot.'), e: '🏃', answer: true }),
      ],
    }),
    new Content({
      title: T('לעבור שחקן', 'Beating a player'),
      text: T(
        'כדי לעבור יריב משתמשים ב**הטעיה**: עושים כאילו הולכים לצד אחד — ופונים לצד השני! היריב זז לכיוון הלא נכון, ואתה עובר אותו.',
        'To beat an opponent, use a **feint**: pretend to go one way, then go the other way! The defender moves the wrong way, and you go past him.',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'a', num: 10, k: [[0, 34, 34], [1, 44, 34], [1.4, 45, 28], [1.8, 46, 38], [3, 64, 40]] },
          { type: 'ball', k: [[0, 36, 34], [1, 46, 34], [1.4, 47, 29], [1.8, 48, 39], [3, 66, 40]] },
          { type: 'b', num: 5, k: [[0, 52, 34], [1.4, 52, 34], [1.8, 52, 26], [3, 51, 24]] },
        ],
        fx: [{ t: 1.9, banner: T('הטעיה!', 'Feint!') }],
      }),
    }),
    new Content({
      title: T('בעיטה לשער', 'Shooting'),
      text: T(
        'לבעיטה חזקה פוגעים עם **שרוכי הנעל** (גב הרגל) במרכז הכדור, והגוף **רוכן קדימה** מעל הכדור. אם רוכנים אחורה — הכדור עף לשמיים!',
        'For a powerful shot, hit the middle of the ball with your **laces** (the top of the foot) and **lean forward** over the ball. Lean back, and the ball flies into the sky!',
      ),
      scene: new Compare({
        left: { e: '🏃', e2: '⚽', ok: true, label: T('רוכנים קדימה', 'Lean forward') },
        right: { e: '🤸', e2: '☁️', ok: false, label: T('נשענים אחורה', 'Lean back') },
      }),
    }),
    new Content({
      title: T('נגיחה', 'Heading'),
      text: T(
        'נוגחים עם ה**מצח**, עם **עיניים פתוחות**, ודוחפים את הכדור עם כל הגוף. ילדים מתאמנים בנגיחות בעדינות, עם כדור רך, כי צריך לשמור על הראש.',
        'Head the ball with your **forehead**, with your **eyes open**, and push it with your whole body. Kids practise headers gently, with a soft ball, because we must protect our heads.',
      ),
      scene: new Emoji({
        bg: 'grass',
        actors: [
          { e: '🧒', at: [70, 60], size: 36 },
          { e: '⚽', size: 12, k: [[0, 150, 10], [1.2, 78, 38], [2, 10, 20]] },
          { text: T('מצח!', 'Forehead!'), at: [100, 85], size: 7, bubble: true, show: [1.2] },
        ],
        sounds: [[1.2, 'kick']],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מה זו הטעיה?', 'What is a feint?'), e: '🌀',
          options: [T('עושים כאילו הולכים לצד אחד ופונים לשני', 'Pretend to go one way and go the other'), T('בעיטה חזקה', 'A powerful shot'), T('עבירה', 'A foul')], answer: 0 }),
        new MC({ q: T('לאן רוכנים בבעיטה חזקה?', 'Which way do you lean for a powerful shot?'), e: '🎯',
          options: [T('קדימה', 'Forward'), T('אחורה', 'Backward'), T('הצידה', 'Sideways')], answer: 0 }),
        new MC({ q: T('עם מה נוגחים?', 'What do you head the ball with?'), e: '🙇',
          options: [T('המצח', 'The forehead'), T('האף', 'The nose'), T('העורף', 'The back of the head')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('שתי רגליים', 'Use both feet'),
      text: T(
        'שחקנים מעולים משחקים עם **שתי הרגליים**. גם אם רגל אחת חזקה יותר — מתאמנים גם עם השנייה. ככה היריב לא יודע לאן תלך!',
        'Great players use **both feet**. Even if one foot is stronger, practise with the other one too. Then the defender never knows which way you will go!',
      ),
      scene: new Steps({
        steps: [
          { e: '🦶', label: T('רגל ימין', 'Right foot'), sound: 'kick' },
          { e: '🦶', label: T('רגל שמאל', 'Left foot'), sound: 'kick' },
          { e: '🌟', label: T('שחקן מושלם!', 'A complete player!'), sound: 'ding' },
        ],
      }),
    }),
    new Content({
      title: T('תרגיל לבית: ג\'אגלינג', 'Homework: juggling'),
      text: T(
        '**ג\'אגלינג** זה להקפיץ את הכדור באוויר בלי שייפול. מתחילים: בעיטה קטנה, תופסים ביד, שוב. נסה לספור כמה פעמים אתה מצליח — ובכל יום תשבור שיא!',
        '**Juggling** is keeping the ball up in the air without it falling. Start like this: a small kick, catch it with your hands, again. Count how many you can do, and break your record every day!',
      ),
      scene: new Emoji({
        bg: 'sky',
        actors: [
          { e: '🧒', at: [80, 66], size: 38 },
          { e: '⚽', size: 12, k: [[0, 88, 84], [0.5, 88, 40], [1, 88, 84], [1.5, 88, 40], [2, 88, 84], [2.5, 88, 40], [3, 88, 84]] },
          { text: T('1, 2, 3...', '1, 2, 3...'), at: [130, 20], size: 8, bubble: true, show: [0.5] },
        ],
        sounds: [[1, 'kick'], [2, 'kick'], [3, 'kick']],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new TF({ q: T('כדאי להתאמן רק עם הרגל החזקה.', 'You should only practise with your strong foot.'), e: '🦶', answer: false }),
        new MC({ q: T('מה זה ג\'אגלינג?', 'What is juggling?'), e: '🤹',
          options: [T('להקפיץ את הכדור באוויר', 'Keeping the ball up in the air'), T('לזרוק את הכדור ביד', 'Throwing the ball'), T('לשבת על הכדור', 'Sitting on the ball')], answer: 0 }),
        new MC({ q: T('למה מרימים את הראש בכדרור?', 'Why keep your head up while dribbling?'), e: '👀',
          options: [T('כדי לראות את המגרש', 'To see the pitch'), T('כדי לנוח', 'To rest'), T('כדי לנגוח', 'To head the ball')], answer: 0 }),
      ],
    }),
  ],
});
