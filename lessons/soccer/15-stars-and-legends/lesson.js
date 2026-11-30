import { Lesson, T, Content, Quiz, MC, TF, Card, Steps, Podium, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-15',
  icon: '🌟',
  title: T('כוכבים ואגדות', 'Stars & Legends'),
  video: soccerVideo(15, T('המאמן כדורי מציג: כוכבים ואגדות', 'Coach Kadur presents: Stars & Legends')),
  reward: { item: 'trophy', xp: 200, levelUp: true },
  outro: T('סיימת את כל מסע הכדורגל! מילד שאוהב כדורגל — הפכת לכוכב-על. המאמן כדורי גאה בך! 🏆', 'You finished the whole soccer journey! From a kid who loves soccer, you became a superstar. Coach Kadur is proud of you! 🏆'),
  frames: [
    new Content({
      title: T('פלה — המלך', 'Pelé: the King'),
      text: T(
        '**פלה** מ**ברזיל** נקרא "**המלך**". הוא השחקן היחיד בהיסטוריה שזכה **שלוש פעמים במונדיאל** (1958, 1962, 1970). הוא התחיל לשחק ברחוב, עם כדור עשוי מגרביים!',
        '**Pelé** from **Brazil** was called "**the King**". He is the only player in history to win **three World Cups** (1958, 1962, 1970). He started playing in the street, with a ball made of socks!',
      ),
      scene: new Card({ name: T('פלה', 'Pelé'), flag: '🇧🇷', e: '👑', number: 10, color: '#ffd166', lines: [T('3 זכיות במונדיאל', '3 World Cups'), T('"המלך"', '"The King"')] }),
    }),
    new Content({
      title: T('מראדונה', 'Maradona'),
      text: T(
        '**דייגו מראדונה** מ**ארגנטינה** הוביל את הנבחרת שלו לזכייה ב**מונדיאל 1986**. במשחק מול אנגליה הוא כדרר מחצי המגרש, עבר חצי קבוצה והבקיע — "**שער המאה**"!',
        '**Diego Maradona** from **Argentina** led his team to win the **1986 World Cup**. Against England he dribbled from his own half, past half the team, and scored: "**the Goal of the Century**"!',
      ),
      scene: new Card({ name: T('מראדונה', 'Maradona'), flag: '🇦🇷', e: '⭐', number: 10, color: '#8ecae6', lines: [T('אלוף העולם 1986', 'World champion 1986'), T('"שער המאה"', '"Goal of the Century"')] }),
    }),
    new Content({
      title: T('מסי ורונאלדו', 'Messi and Ronaldo'),
      text: T(
        'במשך כמעט 20 שנה שני שחקנים שלטו בעולם: **ליונל מסי** מארגנטינה — זכה ב**מונדיאל 2022** וב-**8 כדורי זהב** (שיא!). ו**כריסטיאנו רונאלדו** מפורטוגל — **המבקיע הגדול בהיסטוריה** של נבחרות.',
        'For almost 20 years two players ruled the world: **Lionel Messi** from Argentina, who won the **2022 World Cup** and **8 Ballon d\'Or awards** (a record!). And **Cristiano Ronaldo** from Portugal, **the top scorer in history** for national teams.',
      ),
      scene: new Steps({
        steps: [
          { e: '🐐', label: T('מסי: 8 כדורי זהב', 'Messi: 8 Ballons d\'Or'), sound: 'fanfare' },
          { e: '🚀', label: T('רונאלדו: מלך השערים של הנבחרות', 'Ronaldo: national-team top scorer'), sound: 'fanfare' },
        ],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('מי זכה 3 פעמים במונדיאל?', 'Who won three World Cups?'), e: '👑',
          options: [T('פלה', 'Pelé'), T('מסי', 'Messi'), T('רונאלדו', 'Ronaldo')], answer: 0 }),
        new MC({ q: T('מאיזו מדינה מראדונה?', 'Which country was Maradona from?'), e: '🇦🇷',
          options: [T('ארגנטינה', 'Argentina'), T('ברזיל', 'Brazil'), T('איטליה', 'Italy')], answer: 0 }),
        new MC({ q: T('מי זכה בהכי הרבה כדורי זהב?', 'Who has won the most Ballons d\'Or?'), e: '🏅',
          options: [T('ליונל מסי', 'Lionel Messi'), T('פלה', 'Pelé'), T('מראדונה', 'Maradona')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('הכוכבים של היום', 'Today\'s stars'),
      text: T(
        'הכוכבים של היום: **קיליאן אמבפה** מצרפת — עכשיו **מלך השערים של כל הזמנים במונדיאל**. **ארלינג הולאנד** מנורווגיה — מכונת שערים. ו**לאמין ימאל** מספרד — שזכה ביורו כשהיה רק בן **16**!',
        'Today\'s stars: **Kylian Mbappé** of France, now **the all-time top scorer at World Cups**. **Erling Haaland** of Norway, a goal machine. And **Lamine Yamal** of Spain, who won the Euros when he was only **16**!',
      ),
      updated: 'נובמבר 2026 · Nov 2026',
      scene: new Podium({ places: [{ e: '🇫🇷', label: T('אמבפה', 'Mbappé') }, { e: '🇳🇴', label: T('הולאנד', 'Haaland') }, { e: '🇪🇸', label: T('ימאל', 'Yamal') }] }),
    }),
    new Content({
      title: T('כוכבים ישראלים', 'Israeli stars'),
      text: T(
        'גם לישראל יש כוכבים: **מרדכי שפיגלר** — שהבקיע במונדיאל 1970. **יוסי בניון** — ששיחק בליברפול ובצ\'לסי. ו**ערן זהבי** — **מלך השערים בכל הזמנים של נבחרת ישראל**. אולי אתה הבא?',
        'Israel has stars too: **Mordechai Spiegler**, who scored at the 1970 World Cup. **Yossi Benayoun**, who played for Liverpool and Chelsea. And **Eran Zahavi**, **Israel\'s all-time top scorer**. Maybe you are next?',
      ),
      scene: new Card({ name: T('הכוכב הבא?', 'The next star?'), flag: '🇮🇱', e: '🧒', number: 10, color: '#ffffff', lines: [T('שפיגלר · בניון · זהבי', 'Spiegler · Benayoun · Zahavi'), T('...ואתה!', '...and you!')] }),
    }),
    new Content({
      title: T('הסוד של האלופים', 'The champions\' secret'),
      text: T(
        'מה משותף לכל הכוכבים? הם **התאמנו כל יום**, **לא ויתרו** אחרי הפסד, **הקשיבו למאמן**, ו**כיבדו** את החברים, היריבים והשופט. כישרון זה התחלה — **עבודה קשה** עושה אלופים!',
        'What do all the stars have in common? They **practised every day**, **never gave up** after a loss, **listened to the coach**, and **respected** teammates, opponents and the referee. Talent is the start: **hard work** makes champions!',
      ),
      scene: new Steps({
        steps: [
          { e: '🏋️', label: T('מתאמנים כל יום', 'Practise every day') },
          { e: '💪', label: T('לא מוותרים', 'Never give up') },
          { e: '👂', label: T('מקשיבים למאמן', 'Listen to the coach') },
          { e: '🤝', label: T('מכבדים את כולם', 'Respect everyone'), sound: 'fanfare' },
        ],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מי מלך השערים של כל הזמנים במונדיאל?', 'Who is the all-time top scorer at World Cups?'), e: '⚽',
          options: [T('קיליאן אמבפה', 'Kylian Mbappé'), T('פלה', 'Pelé'), T('ערן זהבי', 'Eran Zahavi')], answer: 0 }),
        new MC({ q: T('מי מלך השערים של נבחרת ישראל בכל הזמנים?', 'Who is Israel\'s all-time top scorer?'), e: '🇮🇱',
          options: [T('ערן זהבי', 'Eran Zahavi'), T('ליונל מסי', 'Lionel Messi'), T('ארלינג הולאנד', 'Erling Haaland')], answer: 0 }),
        new MC({ q: T('מה הסוד של האלופים?', 'What is the champions\' secret?'), e: '🏆',
          options: [T('עבודה קשה וכבוד', 'Hard work and respect'), T('נעליים יקרות', 'Expensive boots'), T('מזל בלבד', 'Only luck')], answer: 0 }),
      ],
    }),
    new Quiz({
      id: 'exam',
      exam: true,
      examKey: 'soccer/stage3',
      pass: 0.7,
      title: T('מבחן הסיום — עולם הכדורגל', 'Final exam: The World of Soccer'),
      questions: [
        new MC({ q: T('מה קורה לקבוצות האחרונות בליגה?', 'What happens to the bottom teams of a league?'), e: '⬇️',
          options: [T('יורדות ליגה', 'They are relegated'), T('זוכות בגביע', 'They win the cup'), T('עולות ליגה', 'They are promoted')], answer: 0 }),
        new MC({ q: T('באיזו מדינה משחקות ריאל מדריד וברצלונה?', 'Which country do Real Madrid and Barcelona play in?'), e: '🇪🇸',
          options: [T('ספרד', 'Spain'), T('איטליה', 'Italy'), T('אנגליה', 'England')], answer: 0 }),
        new MC({ q: T('כל כמה שנים יש מונדיאל?', 'How often is the World Cup?'), e: '📅',
          options: [T('כל 4 שנים', 'Every 4 years'), T('כל שנתיים', 'Every 2 years'), T('כל שנה', 'Every year')], answer: 0 }),
        new MC({ q: T('מי זכתה במונדיאל 2026?', 'Who won the 2026 World Cup?'), e: '🏆',
          options: [T('ספרד', 'Spain'), T('ארגנטינה', 'Argentina'), T('אנגליה', 'England')], answer: 0 }),
        new MC({ q: T('כמה נבחרות השתתפו במונדיאל 2026?', 'How many teams were at the 2026 World Cup?'), e: '🏳️',
          options: [T('48', '48'), T('32', '32'), T('24', '24')], answer: 0 }),
        new MC({ q: T('באיזה טורניר ישראל זכתה ב-1964?', 'What did Israel win in 1964?'), e: '🇮🇱',
          options: [T('גביע אסיה', 'The Asian Cup'), T('המונדיאל', 'The World Cup'), T('ליגת האלופות', 'The Champions League')], answer: 0 }),
        new MC({ q: T('כמה קבוצות בליגת העל?', 'How many teams in Ligat Ha\'Al?'), e: '🔢',
          options: [T('14', '14'), T('10', '10'), T('20', '20')], answer: 0 }),
        new MC({ q: T('מה זה דרבי?', 'What is a derby?'), e: '🔥',
          options: [T('משחק בין קבוצות מאותה עיר', 'A match between teams from the same city'), T('משחק ידידות', 'A friendly match'), T('דו-קרב פנדלים', 'A penalty shoot-out')], answer: 0 }),
        new MC({ q: T('מי נקרא "המלך"?', 'Who was called "the King"?'), e: '👑',
          options: [T('פלה', 'Pelé'), T('אמבפה', 'Mbappé'), T('ימאל', 'Yamal')], answer: 0 }),
        new MC({ q: T('מי הבקיע את "שער המאה" ב-1986?', 'Who scored the "Goal of the Century" in 1986?'), e: '⭐',
          options: [T('מראדונה', 'Maradona'), T('רונאלדו', 'Ronaldo'), T('הולאנד', 'Haaland')], answer: 0 }),
        new TF({ q: T('לאמין ימאל זכה ביורו כשהיה בן 16.', 'Lamine Yamal won the Euros at 16.'), e: '🇪🇸', answer: true }),
        new MC({ q: T('מה עושה אלופים?', 'What makes champions?'), e: '💪',
          options: [T('עבודה קשה, התמדה וכבוד', 'Hard work, persistence and respect'), T('רק כישרון', 'Only talent'), T('לצעוק על השופט', 'Shouting at the referee')], answer: 0 }),
      ],
    }),
  ],
});
