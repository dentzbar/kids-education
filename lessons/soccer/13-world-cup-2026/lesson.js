import { Lesson, T, Content, Quiz, MC, TF, Geo, Table, Steps, Bracket, Card, Podium, Count, soccerVideo } from '../../../core/js/kit.js';

// Facts verified 29–30 Nov 2026: see lessons/soccer/FACTS-2026.md
const UPD = 'נובמבר 2026 · Nov 2026';

export default new Lesson({
  id: 'soccer-13',
  icon: '🇺🇸',
  title: T('מונדיאל 2026', 'World Cup 2026'),
  video: soccerVideo(13, T('המאמן כדורי מציג: מונדיאל 2026', 'Coach Kadur presents: World Cup 2026')),
  reward: { item: 'ticket', xp: 90 },
  outro: T('איזה מונדיאל! בשיעור הבא חוזרים הביתה — הכדורגל בישראל.', 'What a World Cup! Next lesson we come home: soccer in Israel.'),
  frames: [
    new Content({
      title: T('שלוש מדינות מארחות', 'Three host countries'),
      text: T(
        'המונדיאל של 2026 היה הראשון אי פעם עם **שלוש מדינות מארחות**: **ארצות הברית**, **קנדה** ו**מקסיקו**. הוא התחיל ב-11 ביוני במקסיקו סיטי, ונגמר ב-19 ביולי ליד **ניו יורק**.',
        'The 2026 World Cup was the first ever with **three host countries**: the **USA**, **Canada** and **Mexico**. It started on 11 June in Mexico City and ended on 19 July near **New York**.',
      ),
      updated: UPD,
      scene: new Geo({
        focus: [-130, 60, -60, 12],
        highlight: { 'United States of America': '#2f80ed', Canada: '#e63946', Mexico: '#2bb673' },
        pins: [
          { lon: -99.13, lat: 19.43, label: T('פתיחה: מקסיקו סיטי', 'Opening: Mexico City'), e: '⚽', side: 1, t: 1 },
          { lon: -74.07, lat: 40.81, label: T('גמר: ניו יורק', 'Final: New York'), e: '🏆', side: -1, t: 1.8 },
          { lon: -79.38, lat: 43.65, label: T('טורונטו', 'Toronto'), side: 1, t: 2.4 },
        ],
      }),
    }),
    new Content({
      title: T('48 נבחרות — שיא!', '48 teams: a record!'),
      text: T(
        'בפעם הראשונה השתתפו **48 נבחרות** (עד אז היו 32). הן חולקו ל-**12 בתים** של 4. שתי הראשונות מכל בית, ועוד **8 השלישיות הטובות**, עלו לשלב הנוקאאוט. בסך הכול — **104 משחקים**!',
        'For the first time **48 teams** took part (before it was 32). They were split into **12 groups** of 4. The top two of each group, plus the **8 best third-placed teams**, went through to the knockout stage. In total: **104 matches**!',
      ),
      updated: UPD,
      scene: new Count({ e: '🏳️', count: 48, cols: 12, speed: 0.08, label: T('48 נבחרות!', '48 teams!') }),
    }),
    new Content({
      title: T('הבתים', 'The groups'),
      text: T(
        'הנה כמה בתים: בבית A — **מקסיקו** ניצחה. בבית C — **ברזיל** ומרוקו עלו. בבית H — **ספרד** ראשונה. בבית I — **צרפת**. בבית J — **ארגנטינה**. ובבית L — **אנגליה** ראשונה.',
        'Here are some groups: in Group A, **Mexico** won. In Group C, **Brazil** and Morocco went through. In Group H, **Spain** finished first. Group I: **France**. Group J: **Argentina**. And Group L: **England** finished first.',
      ),
      updated: UPD,
      scene: new Table({
        title: T('מנצחות הבתים', 'Group winners'),
        cols: [T('בית', 'Group'), T('ראשונה', 'Winner'), T('שנייה', 'Runner-up')],
        widths: [24, 60, 60], ltr: true,
        rows: [
          ['A', '🇲🇽 MEX', '🇿🇦 RSA'], ['C', '🇧🇷 BRA', '🇲🇦 MAR'], ['F', '🇳🇱 NED', '🇯🇵 JPN'],
          ['H', '🇪🇸 ESP', '🇨🇻 CPV'], ['I', '🇫🇷 FRA', '🇳🇴 NOR'], ['J', '🇦🇷 ARG', '🇦🇹 AUT'], ['L', '🏴 ENG', '🇭🇷 CRO'],
        ],
        highlight: [3],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('כמה מדינות אירחו את מונדיאל 2026?', 'How many countries hosted the 2026 World Cup?'), e: '🌎',
          options: [T('3', '3'), T('1', '1'), T('5', '5')], answer: 0 }),
        new MC({ q: T('כמה נבחרות השתתפו?', 'How many teams took part?'), e: '🏳️',
          options: [T('48', '48'), T('32', '32'), T('16', '16')], answer: 0 }),
        new MC({ q: T('איזו מדינה לא אירחה את המונדיאל?', 'Which country did NOT host the World Cup?'), e: '🗺️',
          options: [T('ברזיל', 'Brazil'), T('קנדה', 'Canada'), T('מקסיקו', 'Mexico')], answer: 0 }),
        new MC({ q: T('בכמה בתים שיחקו?', 'How many groups were there?'), e: '🔢',
          options: [T('12', '12'), T('8', '8'), T('4', '4')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('רבע הגמר וחצי הגמר', 'Quarter-finals and semi-finals'),
      text: T(
        'ברבע הגמר: צרפת ניצחה את מרוקו, ספרד את בלגיה, אנגליה את נורווגיה וארגנטינה את שווייץ. לראשונה בהיסטוריה, **ארבע הנבחרות המדורגות הכי גבוה** הגיעו לחצי הגמר. שם **ספרד** ניצחה את צרפת 0:2, ו**ארגנטינה** את אנגליה 1:2.',
        'In the quarter-finals: France beat Morocco, Spain beat Belgium, England beat Norway and Argentina beat Switzerland. For the first time ever, **the four top-ranked teams** reached the semi-finals. There **Spain** beat France 2–0, and **Argentina** beat England 2–1.',
      ),
      updated: UPD,
      scene: new Bracket({
        rounds: [
          ['🇫🇷 FRA 2', '🇲🇦 MAR 0', '🇪🇸 ESP 2', '🇧🇪 BEL 1', '🏴 ENG 2', '🇳🇴 NOR 1', '🇦🇷 ARG 3', '🇨🇭 SUI 1'],
          ['🇪🇸 ESP 2', '🇫🇷 FRA 0', '🇦🇷 ARG 2', '🏴 ENG 1'],
          ['🇪🇸 ESP', '🇦🇷 ARG'],
        ],
      }),
    }),
    new Content({
      title: T('הגמר: ספרד אלופת העולם!', 'The final: Spain are world champions!'),
      text: T(
        'בגמר נפגשו **ספרד** ו**ארגנטינה**, האלופה הקודמת. אחרי 90 דקות — 0:0, והלכו להארכה. בדקה ה-106 **פראן טורס** הבקיע — וספרד ניצחה **0:1**! זו הזכייה השנייה של ספרד (הראשונה ב-2010).',
        'The final was **Spain** against **Argentina**, the defending champions. After 90 minutes it was 0–0, so they played extra time. In the 106th minute **Ferran Torres** scored, and Spain won **1–0**! It was Spain\'s second title (the first was in 2010).',
      ),
      updated: UPD,
      scene: new Card({ name: T('ספרד — אלופת העולם', 'Spain: World Champions'), flag: '🇪🇸', e: '🏆', color: '#ffb703', lines: [T('גמר: ספרד 1 — ארגנטינה 0', 'Final: Spain 1, Argentina 0'), T('שער: פראן טורס, דקה 106', 'Goal: Ferran Torres, 106\''), T('זכייה שנייה', 'Second title')] }),
    }),
    new Content({
      title: T('הגנה של אלופים', 'A champion defense'),
      text: T(
        'ספרד ספגה **רק שער אחד** בכל הטורניר — אף אלופה לפניה לא עשתה את זה! השוער שלה, **אונאי סימון**, זכה בכפפות הזהב. וזוכרים את השיעור על הגנה? **סבלנות ועבודת צוות**!',
        'Spain let in **only one goal** in the whole tournament: no champion before them had ever done that! Their goalkeeper, **Unai Simón**, won the Golden Glove. Remember the lesson on defending? **Patience and teamwork**!',
      ),
      updated: UPD,
      scene: new Steps({
        steps: [
          { e: '🛡️', label: T('רק שער אחד בכל הטורניר', 'Only 1 goal conceded'), sound: 'ding' },
          { e: '🧤', label: T('כפפות הזהב: אונאי סימון', 'Golden Glove: Unai Simón') },
          { e: '🤝', label: T('סוד ההצלחה: קבוצה', 'The secret: teamwork'), sound: 'fanfare' },
        ],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מי זכתה במונדיאל 2026?', 'Who won the 2026 World Cup?'), e: '🏆',
          options: [T('ספרד', 'Spain'), T('ארגנטינה', 'Argentina'), T('צרפת', 'France')], answer: 0 }),
        new MC({ q: T('מה הייתה התוצאה בגמר?', 'What was the score in the final?'), e: '⚽',
          options: [T('ספרד 1 — ארגנטינה 0', 'Spain 1, Argentina 0'), T('ארגנטינה 3 — ספרד 2', 'Argentina 3, Spain 2'), T('0:0 ופנדלים', '0–0 and penalties')], answer: 0 }),
        new MC({ q: T('מי הבקיע את שער הניצחון בגמר?', 'Who scored the winning goal in the final?'), e: '🎯',
          options: [T('פראן טורס', 'Ferran Torres'), T('ליונל מסי', 'Lionel Messi'), T('קיליאן אמבפה', 'Kylian Mbappé')], answer: 0 }),
        new TF({ q: T('הגמר הוכרע בהארכה.', 'The final was decided in extra time.'), e: '⏱️', answer: true }),
      ],
    }),
    new Content({
      title: T('הכוכבים של הטורניר', 'The stars of the tournament'),
      text: T(
        '**כדור הזהב** (השחקן הכי טוב): **רודרי**, הקפטן של ספרד. **נעל הזהב** (מלך השערים): **קיליאן אמבפה** מצרפת עם **10 שערים** — ועכשיו הוא **המבקיע הגדול בהיסטוריה של המונדיאל**! ואנגליה ניצחה את צרפת במשחק על המקום השלישי.',
        '**Golden Ball** (best player): **Rodri**, Spain\'s captain. **Golden Boot** (top scorer): **Kylian Mbappé** of France with **10 goals**, and now he is **the top scorer in World Cup history**! And England beat France in the third-place match.',
      ),
      updated: UPD,
      scene: new Podium({ places: [{ e: '🇪🇸', label: T('ספרד', 'Spain') }, { e: '🇦🇷', label: T('ארגנטינה', 'Argentina') }, { e: '🏴', label: T('אנגליה', 'England') }] }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מי זכה בנעל הזהב?', 'Who won the Golden Boot?'), e: '👟',
          options: [T('קיליאן אמבפה', 'Kylian Mbappé'), T('רודרי', 'Rodri'), T('הארי קיין', 'Harry Kane')], answer: 0 }),
        new MC({ q: T('מי זכה בכדור הזהב — השחקן הטוב בטורניר?', 'Who won the Golden Ball, the best player award?'), e: '⚽',
          options: [T('רודרי', 'Rodri'), T('אמבפה', 'Mbappé'), T('מסי', 'Messi')], answer: 0 }),
        new MC({ q: T('מי סיימה במקום השלישי?', 'Who finished third?'), e: '🥉',
          options: [T('אנגליה', 'England'), T('צרפת', 'France'), T('ברזיל', 'Brazil')], answer: 0 }),
      ],
    }),
  ],
});
