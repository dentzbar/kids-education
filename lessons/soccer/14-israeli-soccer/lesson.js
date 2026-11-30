import { Lesson, T, Content, Quiz, MC, TF, Geo, Table, Steps, Card, Compare, soccerVideo } from '../../../core/js/kit.js';

// Team list and table verified 30 Nov 2026 (he.wikipedia "עונת 2026/2027 בליגת העל בכדורגל"); see FACTS-2026.md
const UPD = 'נובמבר 2026 · Nov 2026';
const C = { tlv: [34.78, 32.08], jlm: [35.21, 31.77], hfa: [34.99, 32.79], bs: [34.79, 31.25], nt: [34.85, 32.33], pt: [34.89, 32.09], rg: [34.82, 32.07], sk: [35.3, 32.86], ks: [35.57, 33.21], tb: [35.53, 32.79] };

export default new Lesson({
  id: 'soccer-14',
  icon: '🇮🇱',
  title: T('הכדורגל בישראל', 'Soccer in Israel'),
  video: soccerVideo(14, T('המאמן כדורי מציג: הכדורגל בישראל', 'Coach Kadur presents: Soccer in Israel')),
  reward: { item: 'israelflag', xp: 90 },
  outro: T('עכשיו אתה מומחה לכדורגל הישראלי! בשיעור האחרון: הכוכבים והאגדות — ומבחן הסיום.', 'Now you are an expert on Israeli soccer! Last lesson: the stars and legends, and the final exam.'),
  frames: [
    new Content({
      title: T('ליגת העל', 'Ligat Ha\'Al: the Premier League'),
      text: T(
        'הליגה הבכירה בישראל היא **ליגת העל**. משחקות בה **14 קבוצות**, והעונה נמשכת מאוגוסט עד מאי. מתחתיה יש את **הליגה הלאומית** — ובכל שנה שתי הראשונות שם עולות לליגת העל.',
        'Israel\'s top league is **Ligat Ha\'Al** (the Premier League). **14 teams** play in it, and the season runs from August to May. Below it is the **National League**, and every year its top two teams move up to Ligat Ha\'Al.',
      ),
      updated: UPD,
      scene: new Steps({
        steps: [
          { e: '🏆', label: T('ליגת העל — 14 קבוצות', 'Premier League: 14 teams'), sound: 'fanfare' },
          { e: '⬆️', label: T('שתיים עולות מהלאומית', 'Two come up from the National League') },
          { e: '📅', label: T('מאוגוסט עד מאי', 'August to May') },
        ],
      }),
    }),
    new Content({
      title: T('מפת הקבוצות', 'Map of the teams'),
      text: T(
        'הקבוצות פזורות בכל הארץ: מ**קריית שמונה** בצפון ועד **באר שבע** בדרום. בערים הגדולות יש כמה קבוצות: בתל אביב — **מכבי** ו**הפועל**, בחיפה — **מכבי** ו**הפועל**, ובירושלים — **בית"ר** ו**הפועל**.',
        'The teams are spread all over the country: from **Kiryat Shmona** in the north to **Be\'er Sheva** in the south. Big cities have several teams: Tel Aviv has **Maccabi** and **Hapoel**, Haifa has **Maccabi** and **Hapoel**, and Jerusalem has **Beitar** and **Hapoel**.',
      ),
      updated: UPD,
      scene: new Geo({
        map: 'israel',
        pins: [
          { lon: C.ks[0], lat: C.ks[1], label: T('קריית שמונה', 'Kiryat Shmona'), t: 0.4 },
          { lon: C.sk[0], lat: C.sk[1], label: T('סכנין', 'Sakhnin'), t: 0.7 },
          { lon: C.tb[0], lat: C.tb[1], label: T('טבריה', 'Tiberias'), t: 1.0 },
          { lon: C.hfa[0], lat: C.hfa[1], label: T('חיפה ×2', 'Haifa ×2'), t: 1.3, side: -1 },
          { lon: C.nt[0], lat: C.nt[1], label: T('נתניה', 'Netanya'), t: 1.6, side: -1 },
          { lon: C.pt[0], lat: C.pt[1] + 0.03, label: T('פתח תקווה ×2', 'Petah Tikva ×2'), t: 1.9 },
          { lon: C.tlv[0], lat: C.tlv[1], label: T('תל אביב ×2', 'Tel Aviv ×2'), t: 2.2, side: -1 },
          { lon: C.rg[0] + 0.03, lat: C.rg[1] - 0.05, label: T('רמת גן', 'Ramat Gan'), t: 2.5 },
          { lon: C.jlm[0], lat: C.jlm[1], label: T('ירושלים ×2', 'Jerusalem ×2'), t: 2.8 },
          { lon: C.bs[0], lat: C.bs[1], label: T('באר שבע', 'Be\'er Sheva'), t: 3.1 },
        ],
      }),
    }),
    new Content({
      title: T('14 הקבוצות של העונה', 'This season\'s 14 teams'),
      text: T(
        'בעונת 2026/27 משחקות: מכבי תל אביב, הפועל תל אביב, מכבי חיפה, הפועל חיפה, בית"ר ירושלים, הפועל ירושלים, הפועל באר שבע, מכבי נתניה, בני סכנין, מכבי פתח תקווה, הפועל פתח תקווה, הפועל רמת גן, עירוני קריית שמונה ועירוני טבריה.',
        'In the 2026/27 season the teams are: Maccabi Tel Aviv, Hapoel Tel Aviv, Maccabi Haifa, Hapoel Haifa, Beitar Jerusalem, Hapoel Jerusalem, Hapoel Be\'er Sheva, Maccabi Netanya, Bnei Sakhnin, Maccabi Petah Tikva, Hapoel Petah Tikva, Hapoel Ramat Gan, Ironi Kiryat Shmona and Ironi Tiberias.',
      ),
      updated: UPD,
      scene: new Table({
        title: T('ליגת העל — סוף נובמבר 2026', 'Ligat Ha\'Al: late November 2026'),
        cols: [T('#', '#'), T('קבוצה', 'Team'), T('נק\'', 'Pts')],
        rows: [['1', T('מכבי תל אביב', 'Maccabi Tel Aviv'), '27'], ['2', T('הפועל תל אביב', 'Hapoel Tel Aviv'), '25'], ['5', T('מכבי חיפה', 'Maccabi Haifa'), '18'], ['8', T('מכבי פתח תקווה', 'Maccabi Petah Tikva'), '13']],
        highlight: [0],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('כמה קבוצות משחקות בליגת העל?', 'How many teams play in Ligat Ha\'Al?'), e: '🇮🇱',
          options: [T('14', '14'), T('20', '20'), T('8', '8')], answer: 0 }),
        new MC({ q: T('איזו קבוצה נמצאת בדרום הארץ?', 'Which team is in the south of Israel?'), e: '🗺️',
          options: [T('הפועל באר שבע', 'Hapoel Be\'er Sheva'), T('עירוני קריית שמונה', 'Ironi Kiryat Shmona'), T('מכבי חיפה', 'Maccabi Haifa')], answer: 0 }),
        new MC({ q: T('באיזו עיר משחקות בית"ר והפועל ירושלים?', 'In which city do Beitar and Hapoel Jerusalem play?'), e: '🏙️',
          options: [T('ירושלים', 'Jerusalem'), T('חיפה', 'Haifa'), T('נתניה', 'Netanya')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('האצטדיונים הגדולים', 'The big stadiums'),
      text: T(
        'האצטדיונים הגדולים בישראל: **טדי** בירושלים, **סמי עופר** בחיפה (גם הוא בית לשתי קבוצות), **בלומפילד** בתל אביב ו**טרנר** בבאר שבע. במשחקים גדולים הם מתמלאים בעשרות אלפי אוהדים!',
        'Israel\'s big stadiums: **Teddy** in Jerusalem, **Sammy Ofer** in Haifa (home to two teams), **Bloomfield** in Tel Aviv and **Turner** in Be\'er Sheva. For big games they fill up with tens of thousands of fans!',
      ),
      scene: new Geo({
        map: 'israel',
        pins: [
          { lon: C.hfa[0], lat: C.hfa[1], label: T('סמי עופר', 'Sammy Ofer'), e: '🏟️', t: 0.4, side: -1 },
          { lon: C.tlv[0], lat: C.tlv[1], label: T('בלומפילד', 'Bloomfield'), e: '🏟️', t: 0.9, side: -1 },
          { lon: C.jlm[0], lat: C.jlm[1], label: T('טדי', 'Teddy'), e: '🏟️', t: 1.4 },
          { lon: C.bs[0], lat: C.bs[1], label: T('טרנר', 'Turner'), e: '🏟️', t: 1.9 },
        ],
      }),
    }),
    new Content({
      title: T('דרבי!', 'Derby!'),
      text: T(
        '**דרבי** הוא משחק בין שתי קבוצות **מאותה עיר**. בישראל יש דרבים לוהטים: **דרבי תל אביב** (מכבי נגד הפועל), **דרבי חיפה** ו**דרבי ירושלים**. האווירה מטורפת — אבל תמיד מעודדים **בכבוד**!',
        'A **derby** is a match between two teams **from the same city**. Israel has fiery derbies: the **Tel Aviv derby** (Maccabi against Hapoel), the **Haifa derby** and the **Jerusalem derby**. The atmosphere is crazy, but we always cheer **with respect**!',
      ),
      scene: new Compare({
        left: { e: '📣', ok: true, label: T('שירים ועידוד', 'Songs and cheering') },
        right: { e: '🧨', ok: false, label: T('אלימות', 'Violence') },
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מה זה דרבי?', 'What is a derby?'), e: '🔥',
          options: [T('משחק בין שתי קבוצות מאותה עיר', 'A match between two teams from the same city'), T('משחק נגד נבחרת', 'A game against a national team'), T('אימון', 'A training session')], answer: 0 }),
        new MC({ q: T('באיזו עיר נמצא אצטדיון טדי?', 'Which city is Teddy Stadium in?'), e: '🏟️',
          options: [T('ירושלים', 'Jerusalem'), T('חיפה', 'Haifa'), T('באר שבע', 'Be\'er Sheva')], answer: 0 }),
        new TF({ q: T('בדרבי מותר לזרוק דברים על המגרש.', 'In a derby it is OK to throw things onto the pitch.'), e: '🧨', answer: false }),
      ],
    }),
    new Content({
      title: T('נבחרת ישראל', 'The Israeli national team'),
      text: T(
        '**נבחרת ישראל** משחקת בחולצה **כחולה-לבנה**. ההישג הכי גדול שלה: **זכייה בגביע אסיה ב-1964**, והעפלה ל**מונדיאל 1970** במקסיקו — הפעם היחידה עד היום! שם **מוטל\'ה שפיגלר** הבקיע את השער ההיסטורי מול שוודיה.',
        'The **Israeli national team** plays in **blue and white**. Its greatest achievements: **winning the Asian Cup in 1964**, and qualifying for the **1970 World Cup** in Mexico, the only time so far! There **Mordechai Spiegler** scored the historic goal against Sweden.',
      ),
      scene: new Card({ name: T('נבחרת ישראל', 'Israel'), flag: '🇮🇱', e: '⚽', color: '#8ecae6', lines: [T('1964: אלופת אסיה', '1964: Asian champions'), T('1970: מונדיאל במקסיקו', '1970: World Cup in Mexico'), T('שער היסטורי: שפיגלר', 'Historic goal: Spiegler')] }),
    }),
    new Content({
      title: T('קבוצות ישראליות באירופה', 'Israeli clubs in Europe'),
      text: T(
        'קבוצות ישראליות משחקות גם ב**מסגרות האירופיות**. **מכבי חיפה**, **מכבי תל אביב** ו**הפועל תל אביב** הגיעו אפילו ל**שלב הבתים של ליגת האלופות** — ושיחקו מול הקבוצות הכי גדולות באירופה!',
        'Israeli clubs also play in the **European competitions**. **Maccabi Haifa**, **Maccabi Tel Aviv** and **Hapoel Tel Aviv** even reached the **Champions League group stage**, and played against Europe\'s biggest clubs!',
      ),
      scene: new Geo({
        focus: [-12, 62, 38, 28],
        highlight: { Israel: '#0038b8', Spain: '#ffd166', 'United Kingdom': '#ffd166', Germany: '#ffd166', Italy: '#ffd166', France: '#ffd166' },
        pins: [{ lon: 34.8, lat: 32.1, label: T('ישראל ⚽', 'Israel ⚽'), color: '#0038b8', side: -1, t: 0.8 }],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('באיזה מונדיאל השתתפה נבחרת ישראל?', 'Which World Cup did Israel play in?'), e: '🇮🇱',
          options: [T('מונדיאל 1970 במקסיקו', '1970 in Mexico'), T('מונדיאל 2026', '2026'), T('אף פעם', 'Never')], answer: 0 }),
        new MC({ q: T('באילו צבעים משחקת נבחרת ישראל?', 'What colours does Israel play in?'), e: '👕',
          options: [T('כחול ולבן', 'Blue and white'), T('אדום וצהוב', 'Red and yellow'), T('ירוק ושחור', 'Green and black')], answer: 0 }),
        new MC({ q: T('מי הבקיע את השער ההיסטורי במונדיאל 1970?', 'Who scored the historic goal at the 1970 World Cup?'), e: '⚽',
          options: [T('מרדכי (מוטל\'ה) שפיגלר', 'Mordechai Spiegler'), T('ערן זהבי', 'Eran Zahavi'), T('יוסי בניון', 'Yossi Benayoun')], answer: 0 }),
        new TF({ q: T('קבוצות ישראליות הגיעו לשלב הבתים של ליגת האלופות.', 'Israeli clubs have reached the Champions League group stage.'), e: '⭐', answer: true }),
      ],
    }),
  ],
});
