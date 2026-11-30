import { Lesson, T, Content, Quiz, MC, TF, Geo, Table, Steps, Bracket, Card, Podium, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-12',
  icon: '🏆',
  title: T('טורנירים גדולים', 'Big Tournaments'),
  video: soccerVideo(12, T('המאמן כדורי מציג: טורנירים גדולים', 'Coach Kadur presents: Big Tournaments')),
  reward: { item: 'medal', xp: 80 },
  outro: T('בשיעור הבא — המונדיאל של 2026, הגדול בהיסטוריה!', 'Next lesson: the 2026 World Cup, the biggest in history!'),
  frames: [
    new Content({
      title: T('נבחרות, לא קבוצות', 'National teams, not clubs'),
      text: T(
        'בטורנירים הגדולים לא משחקות קבוצות כמו מכבי או ברצלונה — משחקות **נבחרות**: השחקנים הכי טובים של **כל מדינה**. שחקן ישראלי שמשחק בספרד חוזר לשחק בנבחרת **ישראל**.',
        'In the big tournaments, clubs like Maccabi or Barcelona do not play: **national teams** do, the best players of **each country**. An Israeli player who plays in Spain comes back to play for **Israel**.',
      ),
      scene: new Steps({
        steps: [
          { e: '🏟️', label: T('קבוצה: כל השבוע', 'Club: every week') },
          { e: '🇮🇱', label: T('נבחרת: מייצגים את המדינה', 'National team: represent your country'), sound: 'fanfare' },
        ],
      }),
    }),
    new Content({
      title: T('גביע העולם — המונדיאל', 'The World Cup'),
      text: T(
        'ה**מונדיאל** הוא הטורניר הכי גדול בעולם. הוא מתקיים **פעם בארבע שנים**, מאז **1930**. הנבחרת שזכתה הכי הרבה פעמים היא **ברזיל** — 5 פעמים!',
        'The **World Cup** is the biggest tournament in the world. It takes place **every four years**, since **1930**. The team that has won it most is **Brazil**: 5 times!',
      ),
      scene: new Card({ name: T('גביע העולם', 'World Cup'), e: '🏆', flag: '🌍', color: '#f4b400', lines: [T('פעם ב-4 שנים', 'Every 4 years'), T('מאז 1930', 'Since 1930'), T('ברזיל: 5 זכיות', 'Brazil: 5 titles')] }),
    }),
    new Content({
      title: T('שלב הבתים, ואז נוקאאוט', 'Group stage, then knockout'),
      text: T(
        'טורניר מתחיל ב**שלב הבתים**: קבוצות של 4 נבחרות, כל אחת משחקת נגד כל אחת. הטובות **עולות** ל**שלב הנוקאאוט** — שם כל משחק הוא "**מנצחים או בבית**", עד ה**גמר**!',
        'A tournament starts with the **group stage**: groups of 4 teams, each playing the others. The best ones **go through** to the **knockout stage**, where every match is "**win or go home**", all the way to the **final**!',
      ),
      scene: new Bracket({
        rounds: [
          ['🇪🇸 ESP', '🇧🇪 BEL', '🇫🇷 FRA', '🇲🇦 MAR', '🏴 ENG', '🇳🇴 NOR', '🇦🇷 ARG', '🇨🇭 SUI'],
          ['🇪🇸 ESP', '🇫🇷 FRA', '🏴 ENG', '🇦🇷 ARG'],
          ['🇪🇸 ESP', '🇦🇷 ARG'],
          ['🏆 🇪🇸 ESP'],
        ],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('מי משחק במונדיאל?', 'Who plays at the World Cup?'), e: '🌍',
          options: [T('נבחרות של מדינות', 'National teams'), T('קבוצות מהליגה', 'League clubs'), T('רק שוערים', 'Only goalkeepers')], answer: 0 }),
        new MC({ q: T('כל כמה שנים יש מונדיאל?', 'How often is the World Cup held?'), e: '📅',
          options: [T('כל 4 שנים', 'Every 4 years'), T('כל שנה', 'Every year'), T('כל 10 שנים', 'Every 10 years')], answer: 0 }),
        new MC({ q: T('איזו נבחרת זכתה הכי הרבה פעמים במונדיאל?', 'Which team has won the most World Cups?'), e: '🇧🇷',
          options: [T('ברזיל', 'Brazil'), T('ספרד', 'Spain'), T('ישראל', 'Israel')], answer: 0 }),
        new MC({ q: T('מה קורה למפסידה בשלב הנוקאאוט?', 'What happens to the loser in the knockout stage?'), e: '🚪',
          options: [T('יוצאת מהטורניר', 'It is out of the tournament'), T('מקבלת עוד הזדמנות', 'It gets another chance'), T('זוכה בגביע', 'It wins the cup')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('היורו', 'The Euros'),
      text: T(
        'ה**יורו** הוא אליפות אירופה לנבחרות, גם הוא פעם בארבע שנים. ביורו 2024 זכתה **ספרד** — בפעם הרביעית, שיא! נבחרת ישראל משחקת במוקדמות של היורו, כי היא חלק מאופ"א, ההתאחדות האירופית.',
        'The **Euros** is the European Championship for national teams, also every four years. **Spain** won Euro 2024, their fourth title, a record! Israel plays in the Euro qualifiers, because it is part of UEFA, the European federation.',
      ),
      scene: new Geo({
        focus: [-12, 62, 36, 30],
        highlight: { Spain: '#ffb703', Israel: '#0038b8', Germany: '#e9c46a', France: '#2f80ed', Italy: '#2bb673', 'United Kingdom': '#e63946', Portugal: '#9b5de5' },
        pins: [{ lon: -3.7, lat: 40.42, label: T('ספרד — 4 זכיות', 'Spain: 4 titles'), e: '🏆', side: 1, t: 1.4 }, { lon: 34.8, lat: 31.5, label: T('ישראל', 'Israel'), side: -1, t: 2, color: '#0038b8' }],
      }),
    }),
    new Content({
      title: T('אליפויות בכל היבשות', 'Championships on every continent'),
      text: T(
        'לכל יבשת יש אליפות משלה: ב**דרום אמריקה** — **קופה אמריקה** (ארגנטינה זכתה בה ב-2024). ב**אפריקה** — **אליפות אפריקה**. ב**אסיה** — **גביע אסיה**, ובו **ישראל זכתה ב-1964**!',
        'Every continent has its own championship: in **South America**, the **Copa América** (Argentina won it in 2024). In **Africa**, the **Africa Cup of Nations**. In **Asia**, the **Asian Cup**, which **Israel won in 1964**!',
      ),
      scene: new Geo({
        highlight: { Argentina: '#8ecae6', Brazil: '#2bb673', Nigeria: '#ffb703', Egypt: '#ffb703', Senegal: '#ffb703', Japan: '#e63946', Israel: '#0038b8' },
        pins: [
          { lon: -58.4, lat: -34.6, label: T('קופה אמריקה', 'Copa América'), e: '🏆', t: 0.6 },
          { lon: 10, lat: 5, label: T('אליפות אפריקה', 'Africa Cup'), e: '🏆', t: 1.2 },
          { lon: 100, lat: 30, label: T('גביע אסיה', 'Asian Cup'), e: '🏆', t: 1.8 },
          { lon: 34.8, lat: 31.5, label: T('ישראל 1964!', 'Israel 1964!'), t: 2.4, color: '#0038b8' },
        ],
      }),
    }),
    new Content({
      title: T('אולימפיאדה וטורנירים לקבוצות', 'The Olympics and club tournaments'),
      text: T(
        'גם ב**אולימפיאדה** יש כדורגל — שם משחקים בעיקר שחקנים **צעירים**. ויש טורנירים לקבוצות: **ליגת האלופות** באירופה, ו**גביע העולם לקבוצות** שבו האלופות מכל היבשות נפגשות.',
        'There is soccer at the **Olympics** too, mostly with **young** players. And there are tournaments for clubs: the **Champions League** in Europe, and the **Club World Cup**, where champions from every continent meet.',
      ),
      scene: new Steps({
        steps: [
          { e: '🥇', label: T('אולימפיאדה — שחקנים צעירים', 'Olympics: young players') },
          { e: '⭐', label: T('ליגת האלופות', 'Champions League') },
          { e: '🌍', label: T('גביע העולם לקבוצות', 'Club World Cup'), sound: 'fanfare' },
        ],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מי זכתה ביורו 2024?', 'Who won Euro 2024?'), e: '🇪🇺',
          options: [T('ספרד', 'Spain'), T('אנגליה', 'England'), T('צרפת', 'France')], answer: 0 }),
        new MC({ q: T('באיזה טורניר ישראל זכתה ב-1964?', 'Which tournament did Israel win in 1964?'), e: '🇮🇱',
          options: [T('גביע אסיה', 'The Asian Cup'), T('המונדיאל', 'The World Cup'), T('היורו', 'The Euros')], answer: 0 }),
        new MC({ q: T('מה שם האליפות של דרום אמריקה?', 'What is South America\'s championship called?'), e: '🌎',
          options: [T('קופה אמריקה', 'Copa América'), T('ליגת האלופות', 'Champions League'), T('גביע אסיה', 'Asian Cup')], answer: 0 }),
        new TF({ q: T('ישראל משחקת במוקדמות של היורו.', 'Israel plays in the Euro qualifiers.'), e: '🇮🇱', answer: true }),
      ],
    }),
    new Content({
      title: T('המדליות של הטורניר', 'Tournament medals'),
      text: T(
        'בסוף טורניר יש **פודיום**: מקום ראשון מקבל את **הגביע ומדליות זהב**, השני — **כסף**, והשלישי — **ארד**. וגם יש פרסים אישיים: **מלך השערים** (נעל הזהב) ו**השחקן המצטיין** (כדור הזהב).',
        'At the end of a tournament there is a **podium**: first place gets **the trophy and gold medals**, second gets **silver**, third gets **bronze**. There are personal awards too: **top scorer** (the Golden Boot) and **best player** (the Golden Ball).',
      ),
      scene: new Podium({ places: [{ e: '🥇', label: T('זהב', 'Gold') }, { e: '🥈', label: T('כסף', 'Silver') }, { e: '🥉', label: T('ארד', 'Bronze') }] }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מה מקבל מלך השערים?', 'What does the top scorer get?'), e: '👟',
          options: [T('נעל הזהב', 'The Golden Boot'), T('כפפות זהב', 'Golden gloves'), T('כובע זהב', 'A golden hat')], answer: 0 }),
        new MC({ q: T('איזו מדליה מקבל המקום השני?', 'Which medal does second place get?'), e: '🥈',
          options: [T('כסף', 'Silver'), T('זהב', 'Gold'), T('ארד', 'Bronze')], answer: 0 }),
        new TF({ q: T('באולימפיאדה משחקים בעיקר שחקנים צעירים.', 'Mostly young players play at the Olympics.'), e: '🥇', answer: true }),
      ],
    }),
  ],
});
