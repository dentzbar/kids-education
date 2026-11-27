import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, Count, Table, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-05',
  icon: '🟨',
  title: T('כרטיסים ופנדלים', 'Cards & Penalties'),
  video: soccerVideo(5, T('המאמן כדורי מציג: כרטיסים ופנדלים', 'Coach Kadur presents: Cards & Penalties')),
  reward: { item: 'boots', xp: 100, levelUp: true },
  outro: T('סיימת את שלב 1! עכשיו אתה יודע את חוקי המשחק. בשלב 2 נלמד כישורים וטקטיקה.', 'You finished Stage 1! Now you know the laws of the game. In Stage 2 we learn skills and tactics.'),
  frames: [
    new Content({
      title: T('הכרטיס הצהוב', 'The yellow card'),
      text: T(
        '**כרטיס צהוב** הוא **אזהרה**. מקבלים אותו למשל על עבירה פרועה, על עצירת התקפה מסוכנת, על **ויכוח** עם השופט, על **בזבוז זמן**, או כשמורידים חולצה בחגיגה.',
        'A **yellow card** is a **warning**. You get one, for example, for a wild foul, for stopping a dangerous attack, for **arguing** with the referee, for **wasting time**, or for taking off your shirt to celebrate.',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'a', num: 7, k: [[0, 32, 30], [1.2, 46, 32], [1.4, 47, 33, { r: 90 }]] },
          { type: 'b', num: 3, k: [[0, 56, 42], [1.2, 47, 34]] },
          { type: 'ref', k: [[0, 60, 22], [2, 50, 28]] },
        ],
        fx: [{ t: 1.4, sound: 'whistle' }, { t: 2.2, card: 'yellow', dur: 2.2 }],
      }),
    }),
    new Content({
      title: T('שני צהובים = אדום', 'Two yellows = red'),
      text: T(
        'שחקן שמקבל **שני כרטיסים צהובים** באותו משחק מקבל **כרטיס אדום** — ויוצא מהמשחק. לכן שחקן עם צהוב צריך להיזהר מאוד!',
        'A player who gets **two yellow cards** in the same match gets a **red card**, and leaves the game. So a player on a yellow card must be very careful!',
      ),
      scene: new Steps({
        steps: [
          { e: '🟨', label: T('צהוב ראשון', 'First yellow'), sound: 'whistle' },
          { e: '🟨', e2: '🟨', label: T('צהוב שני...', 'Second yellow...'), sound: 'whistle' },
          { e: '🟥', label: T('= אדום! החוצה', '= Red! Off you go'), sound: 'oops' },
        ],
      }),
    }),
    new Content({
      title: T('הכרטיס האדום', 'The red card'),
      text: T(
        '**כרטיס אדום** אומר: **יוצאים מהמשחק** מיד. מקבלים אותו על עבירה מסוכנת מאוד, על **מכה** או אלימות, על עצירת גול בטוח ב**יד**, על יריקה או קללות.',
        'A **red card** means: **leave the game** right now. You get one for a very dangerous foul, for **hitting** someone, for stopping a sure goal with your **hand**, for spitting or for swearing.',
      ),
      scene: new Pitch({
        view: 'right',
        actors: [
          { type: 'b', num: 9, k: [[0, 75, 34], [1.2, 88, 34]] },
          { type: 'ball', k: [[0, 76, 35], [1.2, 89, 34], [1.8, 100, 34]] },
          { type: 'a', num: 4, k: [[0, 98, 40], [1.8, 100, 35]] },
          { type: 'emoji', e: '✋', size: 5, at: [100, 30], show: [1.8, 2.6] },
          { type: 'ref', k: [[0, 80, 50], [2.4, 94, 44]] },
        ],
        fx: [{ t: 2, sound: 'whistle' }, { t: 2.6, card: 'red', dur: 2.4 }],
      }),
    }),
    new Content({
      title: T('משחקים עם 10', 'Playing with 10'),
      text: T(
        'שחקן שקיבל אדום **לא חוזר**, והקבוצה **לא יכולה להכניס מחליף** במקומו. היא ממשיכה עם **10 שחקנים** בלבד — וזה הרבה יותר קשה. לכן אדום פוגע בכל הקבוצה.',
        'A player sent off with a red card **does not come back**, and the team **cannot bring on a substitute** for him. It plays on with only **10 players**, which is much harder. So a red card hurts the whole team.',
      ),
      scene: new Count({ e: '👕', count: 10, cols: 5, label: T('רק 10 שחקנים', 'Only 10 players') }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('מה אומר כרטיס צהוב?', 'What does a yellow card mean?'), e: '🟨',
          options: [T('אזהרה', 'A warning'), T('יוצאים מהמשחק', 'Leave the game'), T('גול', 'A goal')], answer: 0 }),
        new MC({ q: T('שחקן קיבל צהוב שני. מה קורה?', 'A player gets a second yellow. What happens?'), e: '🟨',
          options: [T('הוא מקבל אדום ויוצא', 'He gets a red and leaves'), T('שום דבר', 'Nothing'), T('הוא מקבל פנדל', 'He gets a penalty')], answer: 0 }),
        new TF({ q: T('אחרי כרטיס אדום מותר להכניס מחליף במקום השחקן.', 'After a red card the team may bring on a substitute for him.'), e: '🔄', answer: false }),
        new MC({ q: T('על מה מקבלים כרטיס אדום?', 'What gets a red card?'), e: '🟥',
          options: [T('מכה ליריב', 'Hitting an opponent'), T('זריקת חוץ', 'A throw-in'), T('מסירה טובה', 'A good pass')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('פנדל!', 'Penalty!'),
      text: T(
        'אם מגן עושה עבירה (כמו הכשלה או נגיעת יד) **בתוך רחבת העונשין שלו** — התוקפים מקבלים **פנדל**: בעיטה מ**נקודת הפנדל**, 11 מטרים מהשער. רק הבועט מול השוער!',
        'If a defender commits a foul (like a trip or a handball) **inside his own penalty area**, the attackers get a **penalty**: a kick from the **penalty spot**, 11 meters from the goal. Just the kicker against the goalkeeper!',
      ),
      scene: new Pitch({
        view: 'right',
        actors: [
          { type: 'b', num: 10, k: [[0, 80, 36], [1.2, 92, 36], [1.4, 93, 37, { r: 90 }], [2.4, 93, 37, { r: 90 }], [2.5, 89, 34, { r: 0 }], [3.6, 89, 34], [4, 92.5, 34]] },
          { type: 'a', num: 5, k: [[0, 96, 44], [1.2, 93, 38], [2.5, 92, 52]] },
          { type: 'gk-a', num: 1, k: [[0, 103.5, 34], [4.1, 103.5, 34], [4.4, 103.5, 29, { r: -60 }]] },
          { type: 'ball', k: [[0, 81, 37], [1.2, 93, 35], [2.5, 94, 34], [4, 94, 34], [4.4, 105.6, 38]] },
          { type: 'ref', k: [[0, 85, 50], [1.6, 90, 46], [2, 94, 46]] },
        ],
        zones: [{ circle: [94, 34, 1.4], show: [2.5], color: '#ffb703', stroke: '#fff' }],
        fx: [{ t: 1.5, sound: 'whistle' }, { t: 1.7, banner: T('פנדל!', 'PENALTY!'), dur: 1 }, { t: 4, sound: 'kick' }, { t: 4.4, sound: 'cheer' }],
      }),
    }),
    new Content({
      title: T('חוקי הפנדל', 'Penalty rules'),
      text: T(
        'השוער חייב לעמוד **על קו השער** עד הבעיטה. כל שאר השחקנים מחוץ לרחבה. הבועט בועט **קדימה** פעם אחת. אם השוער זז קדימה מוקדם מדי והציל — **בועטים שוב**!',
        'The goalkeeper must stay **on the goal line** until the kick. Everyone else waits outside the box. The kicker kicks **forward** once. If the goalkeeper stepped forward too early and saved it, the kick is **taken again**!',
      ),
      scene: new Steps({
        steps: [
          { e: '🧤', label: T('השוער על הקו', 'Keeper on the line') },
          { e: '🧍', e2: '🧍', label: T('כולם מחוץ לרחבה', 'Everyone outside the box') },
          { e: '🦶', label: T('בעיטה אחת קדימה', 'One kick forward'), sound: 'kick' },
          { e: '🔁', label: T('שוער זז מוקדם? חוזרים!', 'Keeper moved early? Retake!') },
        ],
      }),
    }),
    new Content({
      title: T('דו-קרב פנדלים', 'The penalty shoot-out'),
      text: T(
        'כשמשחק גביע נגמר בתיקו גם אחרי הארכה, יש **דו-קרב פנדלים**. כל קבוצה בועטת **5 פנדלים**, לסירוגין. אם עדיין שוויון — ממשיכים **אחד-אחד** עד שמישהו מחטיא.',
        'When a cup match is still a draw after extra time, there is a **penalty shoot-out**. Each team takes **5 penalties**, taking turns. If it is still level, they go on **one each** until someone misses.',
      ),
      scene: new Table({
        title: T('דו-קרב פנדלים', 'Penalty shoot-out'),
        cols: [T('', ''), T('קבוצה', 'Team'), T('1', '1'), T('2', '2'), T('3', '3'), T('4', '4'), T('5', '5')],
        widths: [10, 40, 14, 14, 14, 14, 14],
        ltr: true,
        rows: [
          ['🔵', T('כחולים', 'Blue'), '✅', '✅', '❌', '✅', '✅'],
          ['🔴', T('אדומים', 'Red'), '✅', '✅', '✅', '❌', '❌'],
          ['🏆', T('הכחולים ניצחו 4:3', 'Blue win 4–3'), '', '', '', '', ''],
        ],
        highlight: [2],
      }),
    }),
    new Content({
      title: T('VAR בודק', 'VAR checks'),
      text: T(
        'כשהשופט אולי טעה בפנדל או באדום, **VAR** קורא לו. השופט הולך ל**מסך בצד המגרש**, צופה שוב — ומחליט בעצמו. ההחלטה הסופית תמיד של השופט.',
        'When the referee may have made a mistake on a penalty or a red card, **VAR** calls him. The referee goes to a **screen at the side of the pitch**, watches again, and decides himself. The final decision is always the referee\'s.',
      ),
      scene: new Emoji({
        bg: 'stadium',
        actors: [
          { e: '🧑‍⚖️', size: 26, k: [[0, 30, 60], [2, 100, 60]] },
          { e: '📺', at: [128, 52], size: 34 },
          { text: T('▭ VAR', '▭ VAR'), at: [60, 20], size: 9, bubble: true, show: [0.3] },
          { text: T('פנדל! ✓', 'Penalty! ✓'), at: [80, 88], size: 8, bubble: true, fill: '#2bb673', color: '#fff', show: [3.2] },
        ],
        sounds: [[3.2, 'whistle']],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('מתי מקבלים פנדל?', 'When is a penalty given?'), e: '⚽',
          options: [T('עבירה של מגן בתוך הרחבה שלו', 'A defender fouls inside his own box'), T('כל עבירה במגרש', 'Any foul on the pitch'), T('כשהכדור יוצא בצד', 'When the ball goes out at the side')], answer: 0 }),
        new MC({ q: T('מאיזה מרחק בועטים פנדל?', 'From how far is a penalty taken?'), e: '📏',
          options: [T('5 מטרים', '5 meters'), T('11 מטרים', '11 meters'), T('20 מטרים', '20 meters')], answer: 1 }),
        new MC({ q: T('כמה פנדלים בועטת כל קבוצה בדו-קרב (בהתחלה)?', 'How many penalties does each team take in a shoot-out (at first)?'), e: '🎯',
          options: [T('3', '3'), T('5', '5'), T('10', '10')], answer: 1 }),
        new TF({ q: T('השוער חייב לעמוד על קו השער עד הבעיטה.', 'The goalkeeper must stay on the goal line until the kick.'), e: '🧤', answer: true }),
      ],
    }),
    new Quiz({
      id: 'exam',
      exam: true,
      examKey: 'soccer/stage1',
      pass: 0.7,
      title: T('מבחן שלב 1 — חוקי המשחק', 'Stage 1 exam: The Laws'),
      questions: [
        new MC({ q: T('כמה שחקנים יש לכל קבוצה על המגרש?', 'How many players does each team have on the pitch?'), e: '👕',
          options: [T('10', '10'), T('11', '11'), T('12', '12')], answer: 1 }),
        new MC({ q: T('מי מותר לו לתפוס בידיים בתוך הרחבה שלו?', 'Who may use his hands inside his own box?'), e: '🧤',
          options: [T('השוער', 'The goalkeeper'), T('הקפטן', 'The captain'), T('כולם', 'Everyone')], answer: 0 }),
        new MC({ q: T('כמה זמן נמשכת כל מחצית?', 'How long is each half?'), e: '⏱️',
          options: [T('30 דקות', '30 minutes'), T('45 דקות', '45 minutes'), T('60 דקות', '60 minutes')], answer: 1 }),
        new MC({ q: T('כמה נקודות שווה תיקו בליגה?', 'How many points is a draw worth in a league?'), e: '🤝',
          options: [T('0', '0'), T('1', '1'), T('3', '3')], answer: 1 }),
        new TF({ q: T('כדור שעדיין נוגע בקו — בפנים.', 'A ball still touching the line is in.'), e: '⚽', answer: true }),
        new MC({ q: T('מגן נגע אחרון והכדור יצא מעל קו השער שלו. מה מקבלים התוקפים?', 'A defender touched it last and it went over his own goal line. What do the attackers get?'), e: '🚩',
          options: [T('בעיטת קרן', 'A corner kick'), T('בעיטת שער', 'A goal kick'), T('פנדל', 'A penalty')], answer: 0 }),
        new MC({ q: T('איך זורקים זריקת חוץ?', 'How is a throw-in taken?'), e: '🙌',
          options: [T('שתי ידיים מאחורי הראש', 'Both hands from behind the head'), T('ביד אחת', 'With one hand'), T('ברגל', 'With the foot')], answer: 0 }),
        new TF({ q: T('כתף מול כתף ליד הכדור, בלי כוח מוגזם, זה עבירה.', 'Shoulder to shoulder near the ball, without crazy force, is a foul.'), e: '🤼', answer: false }),
        new MC({ q: T('מה צריך לגעת קודם בתיקול נקי?', 'What must you touch first in a clean tackle?'), e: '🦶',
          options: [T('הכדור', 'The ball'), T('הרגל של היריב', "The opponent's leg"), T('החולצה', 'The shirt')], answer: 0 }),
        new MC({ q: T('שני כרטיסים צהובים שווים...', 'Two yellow cards equal...'), e: '🟨',
          options: [T('כרטיס אדום', 'A red card'), T('פנדל', 'A penalty'), T('גול', 'A goal')], answer: 0 }),
        new MC({ q: T('מגן הכשיל תוקף בתוך הרחבה שלו. מה עכשיו?', 'A defender tripped an attacker inside his own box. What now?'), e: '🥅',
          options: [T('פנדל', 'A penalty'), T('זריקת חוץ', 'A throw-in'), T('בעיטת שער', 'A goal kick')], answer: 0 }),
        new MC({ q: T('מה עושה השופט כשיש עבירה אבל לקבוצה שנפגעה יש התקפה טובה?', 'What does the referee do when there is a foul but the fouled team has a good attack?'), e: '👐',
          options: [T('נותן יתרון וממשיך', 'Plays advantage'), T('עוצר תמיד', 'Always stops play'), T('מסיים את המשחק', 'Ends the match')], answer: 0 }),
      ],
    }),
  ],
});
