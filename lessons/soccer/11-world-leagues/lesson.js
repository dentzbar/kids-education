import { Lesson, T, Content, Quiz, MC, TF, Geo, Table, Steps, Card, soccerVideo } from '../../../core/js/kit.js';

const EU = [-12, 62, 22, 35]; // Europe zoom box: lon0, lat0, lon1, lat1

export default new Lesson({
  id: 'soccer-11',
  icon: '🌍',
  title: T('ליגות בעולם', 'Leagues Around the World'),
  video: soccerVideo(11, T('המאמן כדורי מציג: ליגות בעולם', 'Coach Kadur presents: Leagues Around the World')),
  reward: { item: 'scarf', xp: 80 },
  outro: T('עכשיו אתה מכיר את הליגות הגדולות! בשיעור הבא: הטורנירים הכי גדולים בעולם.', 'Now you know the big leagues! Next lesson: the biggest tournaments in the world.'),
  frames: [
    new Content({
      title: T('מה זו ליגה?', 'What is a league?'),
      text: T(
        '**ליגה** היא תחרות שבה הרבה קבוצות מאותה מדינה משחקות **כל אחת נגד כל אחת** במשך עונה שלמה. על כל משחק מקבלים נקודות, ומי שצוברת **הכי הרבה נקודות** — אלופה!',
        'A **league** is a competition where many teams from the same country play **each other** over a whole season. Every match gives points, and the team with **the most points** is the champion!',
      ),
      scene: new Table({
        title: T('טבלת ליגה', 'A league table'),
        cols: [T('#', '#'), T('קבוצה', 'Team'), T('נק\'', 'Pts')],
        rows: [['1', T('הנמרים', 'Tigers'), '30'], ['2', T('הנשרים', 'Eagles'), '27'], ['3', T('הכרישים', 'Sharks'), '22'], ['4', T('הזאבים', 'Wolves'), '15']],
        highlight: [0],
      }),
    }),
    new Content({
      title: T('עלייה וירידה', 'Promotion and relegation'),
      text: T(
        'ברוב המדינות יש כמה ליגות, אחת מעל השנייה. בסוף העונה, הקבוצות **הכי טובות בליגה הנמוכה עולות** למעלה, והקבוצות **הכי חלשות בליגה הבכירה יורדות** למטה. ככה כל משחק חשוב!',
        'Most countries have several leagues, one above the other. At the end of the season, the **best teams in the lower league go up** (promotion), and the **weakest teams in the top league go down** (relegation). That makes every match important!',
      ),
      scene: new Steps({
        steps: [
          { e: '⬆️', label: T('הראשונות עולות', 'The top teams go up'), sound: 'fanfare' },
          { e: '🏟️', label: T('ליגה בכירה', 'Top league') },
          { e: '⬇️', label: T('האחרונות יורדות', 'The bottom teams go down') },
        ],
      }),
    }),
    new Content({
      title: T('אנגליה: הפרמייר ליג', 'England: the Premier League'),
      text: T(
        'ה**פרמייר ליג** האנגלית היא הליגה הכי נצפית בעולם. יש בה 20 קבוצות, כמו **מנצ\'סטר סיטי**, **ליברפול**, **ארסנל** ו**מנצ\'סטר יונייטד**. באנגליה המציאו את חוקי הכדורגל המודרני!',
        'England\'s **Premier League** is the most watched league in the world. It has 20 teams, like **Manchester City**, **Liverpool**, **Arsenal** and **Manchester United**. Modern soccer rules were invented in England!',
      ),
      scene: new Geo({
        focus: EU,
        highlight: { 'United Kingdom': '#e63946' },
        pins: [
          { lon: -2.24, lat: 53.48, label: T('מנצ\'סטר', 'Manchester'), e: '⚽', side: 1 },
          { lon: -2.98, lat: 53.41, label: T('ליברפול', 'Liverpool'), side: -1 },
          { lon: -0.12, lat: 51.5, label: T('לונדון', 'London'), side: 1 },
        ],
      }),
    }),
    new Content({
      title: T('ספרד: לה ליגה', 'Spain: La Liga'),
      text: T(
        'בספרד משחקים ב**לה ליגה**. שתי הקבוצות המפורסמות הן **ריאל מדריד** ו**ברצלונה**, והמשחק ביניהן נקרא **"אל קלאסיקו"** — אחד המשחקים הכי נצפים בעולם!',
        'In Spain they play in **La Liga**. The two most famous clubs are **Real Madrid** and **Barcelona**, and the match between them is called **"El Clásico"**, one of the most watched games on the planet!',
      ),
      scene: new Geo({
        focus: EU,
        highlight: { Spain: '#ffb703' },
        pins: [
          { lon: -3.7, lat: 40.42, label: T('מדריד', 'Madrid'), e: '⚪', side: -1 },
          { lon: 2.17, lat: 41.39, label: T('ברצלונה', 'Barcelona'), e: '🔵', side: 1 },
        ],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('מי זוכה באליפות הליגה?', 'Who wins the league?'), e: '🏆',
          options: [T('הקבוצה עם הכי הרבה נקודות', 'The team with the most points'), T('הקבוצה עם הכי הרבה אוהדים', 'The team with the most fans'), T('הקבוצה הכי ותיקה', 'The oldest team')], answer: 0 }),
        new MC({ q: T('מה קורה לקבוצות האחרונות בליגה הבכירה?', 'What happens to the bottom teams in the top league?'), e: '⬇️',
          options: [T('יורדות לליגה נמוכה', 'They go down a league'), T('זוכות בגביע', 'They win a cup'), T('לא קורה כלום', 'Nothing')], answer: 0 }),
        new MC({ q: T('איך קוראים למשחק בין ריאל מדריד לברצלונה?', 'What is the match between Real Madrid and Barcelona called?'), e: '🔥',
          options: [T('אל קלאסיקו', 'El Clásico'), T('הדרבי של לונדון', 'The London derby'), T('הסופר בול', 'The Super Bowl')], answer: 0 }),
        new MC({ q: T('באיזו מדינה משחקים בפרמייר ליג?', 'Which country plays the Premier League?'), e: '🏴',
          options: [T('אנגליה', 'England'), T('ספרד', 'Spain'), T('ברזיל', 'Brazil')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('איטליה, גרמניה וצרפת', 'Italy, Germany and France'),
      text: T(
        'עוד ליגות גדולות באירופה: ב**איטליה** — **סרייה A** (יובנטוס, אינטר, מילאן). ב**גרמניה** — **הבונדסליגה** (באיירן מינכן). ב**צרפת** — **ליג 1** (פריז סן ז\'רמן).',
        'More big leagues in Europe: in **Italy**, **Serie A** (Juventus, Inter, Milan). In **Germany**, the **Bundesliga** (Bayern Munich). In **France**, **Ligue 1** (Paris Saint-Germain).',
      ),
      scene: new Geo({
        focus: EU,
        highlight: { Italy: '#2bb673', Germany: '#ffb703', France: '#2f80ed' },
        pins: [
          { lon: 9.19, lat: 45.46, label: T('מילאנו', 'Milan'), side: 1, t: 0.6 },
          { lon: 11.58, lat: 48.14, label: T('מינכן', 'Munich'), side: 1, t: 1.2 },
          { lon: 2.35, lat: 48.86, label: T('פריז', 'Paris'), side: -1, t: 1.8 },
        ],
      }),
    }),
    new Content({
      title: T('ליגות בכל העולם', 'Leagues all over the world'),
      text: T(
        'משחקים כדורגל בכל היבשות! ב**ברזיל** וב**ארגנטינה** יש ליגות מלאות בכישרונות צעירים. ב**ארצות הברית** יש את ה-**MLS**, וב**ערב הסעודית** הליגה התחזקה מאוד עם כוכבים מאירופה.',
        'Soccer is played on every continent! **Brazil** and **Argentina** have leagues full of young talent. The **USA** has **MLS**, and **Saudi Arabia**\'s league got much stronger with stars from Europe.',
      ),
      scene: new Geo({
        highlight: { Brazil: '#2bb673', Argentina: '#8ecae6', 'United States of America': '#2f80ed', 'Saudi Arabia': '#1f9d55', 'United Kingdom': '#e63946', Spain: '#ffb703', Israel: '#0038b8' },
        pins: [
          { lon: -43.2, lat: -22.9, label: T('ברזיל', 'Brazil'), t: 0.5 },
          { lon: -58.4, lat: -34.6, label: T('ארגנטינה', 'Argentina'), t: 0.9 },
          { lon: -95, lat: 39, label: T('ארה"ב', 'USA'), t: 1.3 },
          { lon: 46.7, lat: 24.7, label: T('סעודיה', 'Saudi Arabia'), t: 1.7 },
          { lon: 34.8, lat: 31.5, label: T('ישראל', 'Israel'), t: 2.1, color: '#0038b8' },
        ],
      }),
    }),
    new Content({
      title: T('גביעים בתוך המדינה', 'National cups'),
      text: T(
        'חוץ מהליגה, בכל מדינה יש גם **גביע** — טורניר נוקאאוט שבו המפסיד יוצא. גם קבוצה קטנה יכולה לנצח גדולה ולהגיע רחוק! בישראל זה **גביע המדינה**, ובאנגליה — **גביע ה-FA**, הגביע העתיק בעולם.',
        'Besides the league, every country also has a **cup**: a knockout tournament where the loser is out. Even a small team can beat a big one and go far! In Israel it is the **State Cup**, and in England the **FA Cup**, the oldest cup in the world.',
      ),
      scene: new Card({ name: T('גביע', 'The Cup'), e: '🏆', color: '#ffd166', lines: [T('נוקאאוט: המפסיד יוצא', 'Knockout: loser is out'), T('גם הקטנים יכולים לנצח!', 'Small teams can win too!')] }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('איך נקראת הליגה הגרמנית?', 'What is the German league called?'), e: '🇩🇪',
          options: [T('בונדסליגה', 'Bundesliga'), T('לה ליגה', 'La Liga'), T('סרייה A', 'Serie A')], answer: 0 }),
        new MC({ q: T('באיזו מדינה משחקות יובנטוס ומילאן?', 'Which country do Juventus and Milan play in?'), e: '🇮🇹',
          options: [T('איטליה', 'Italy'), T('צרפת', 'France'), T('גרמניה', 'Germany')], answer: 0 }),
        new MC({ q: T('מה ההבדל בין גביע לליגה?', 'What is the difference between a cup and a league?'), e: '🏆',
          options: [T('בגביע המפסיד יוצא', 'In a cup the loser is out'), T('בגביע אין שערים', 'A cup has no goals'), T('אין הבדל', 'There is no difference')], answer: 0 }),
        new TF({ q: T('גביע ה-FA האנגלי הוא הגביע העתיק בעולם.', 'The English FA Cup is the oldest cup in the world.'), e: '🏴', answer: true }),
      ],
    }),
    new Content({
      title: T('ליגת האלופות', 'The Champions League'),
      text: T(
        'הקבוצות הטובות מכל ליגה באירופה נפגשות ב**ליגת האלופות** — התחרות הכי יוקרתית לקבוצות. **ריאל מדריד** זכתה בה הכי הרבה פעמים. בשיעור הבא נלמד עוד על טורנירים!',
        'The best teams from every league in Europe meet in the **Champions League**, the most prestigious competition for clubs. **Real Madrid** has won it the most times. Next lesson, more about tournaments!',
      ),
      scene: new Geo({
        focus: EU,
        highlight: { Spain: '#ffb703', 'United Kingdom': '#e63946', Italy: '#2bb673', Germany: '#f4a261', France: '#2f80ed', Portugal: '#9b5de5', Netherlands: '#ff8a3d' },
        pins: [{ lon: -3.7, lat: 40.42, label: T('ריאל מדריד ⭐', 'Real Madrid ⭐'), e: '🏆', side: -1, t: 2 }],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('איזו תחרות מפגישה את הקבוצות הטובות באירופה?', 'Which competition brings Europe\'s best clubs together?'), e: '⭐',
          options: [T('ליגת האלופות', 'The Champions League'), T('הליגה הלאומית', 'The National League'), T('גביע המדינה', 'The State Cup')], answer: 0 }),
        new MC({ q: T('איזו קבוצה זכתה הכי הרבה פעמים בליגת האלופות?', 'Which club has won the Champions League the most?'), e: '🏆',
          options: [T('ריאל מדריד', 'Real Madrid'), T('מכבי תל אביב', 'Maccabi Tel Aviv'), T('ליברפול', 'Liverpool')], answer: 0 }),
        new TF({ q: T('בברזיל ובארגנטינה יש ליגות מלאות בכישרונות צעירים.', 'Brazil and Argentina have leagues full of young talent.'), e: '🇧🇷', answer: true }),
      ],
    }),
  ],
});
