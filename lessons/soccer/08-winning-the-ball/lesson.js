import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, Compare, Steps, soccerVideo } from '../../../core/js/kit.js';

export default new Lesson({
  id: 'soccer-08',
  icon: '🦶',
  title: T('איך חוטפים כדור', 'Winning the Ball'),
  video: soccerVideo(8, T('המאמן כדורי מציג: איך חוטפים כדור', 'Coach Kadur presents: Winning the Ball')),
  reward: { item: 'wristband', xp: 70 },
  outro: T('מגן טוב הוא סבלני וחכם. בשיעור הבא: השוער!', 'A good defender is patient and smart. Next lesson: the goalkeeper!'),
  frames: [
    new Content({
      title: T('קודם כול — סבלנות', 'First of all: patience'),
      text: T(
        'הטעות הכי נפוצה: **לקפוץ** על התוקף מהר מדי. אז הוא פשוט עובר אותך! מגן טוב **מחכה לרגע הנכון** — כשהכדור מתרחק קצת מהרגל של התוקף.',
        'The most common mistake: **diving in** at the attacker too fast. Then he just goes past you! A good defender **waits for the right moment**, when the ball gets a little too far from the attacker\'s foot.',
      ),
      scene: new Compare({
        left: { e: '🧘', ok: true, label: T('מחכים לרגע', 'Wait for the moment') },
        right: { e: '🤾', ok: false, label: T('קופצים מהר מדי', 'Diving in too fast') },
      }),
    }),
    new Content({
      title: T('עמידת מגן', 'The defending stance'),
      text: T(
        'עומדים **בצד**, לא ישר מול התוקף, ברכיים **כפופות**, על קצות האצבעות. ככה אפשר לזוז מהר לכל כיוון ו**לדחוף אותו לקו הצד**, רחוק מהשער.',
        'Stand **side-on**, not square in front of the attacker, knees **bent**, on your toes. That way you can move fast in any direction and **push him toward the touchline**, away from the goal.',
      ),
      scene: new Pitch({
        view: 'leftHalf',
        actors: [
          { type: 'b', num: 9, k: [[0, 40, 30], [3, 22, 58]] },
          { type: 'ball', k: [[0, 38, 31], [3, 20, 59]] },
          { type: 'a', num: 3, k: [[0, 32, 30], [3, 17, 55]], label: T('דוחף לצד', 'Push wide') },
        ],
        arrows: [{ from: [36, 34], to: [22, 60], show: [0.4], color: '#ffb703' }],
      }),
    }),
    new Content({
      title: T('יירוט — לקרוא את המסירה', 'Interception: read the pass'),
      text: T(
        'הדרך הכי חכמה לחטוף כדור היא **יירוט**: מסתכלים על התוקף, מנחשים למי הוא ימסור — ו**נכנסים לפני** החבר שלו. בלי מגע בכלל!',
        'The smartest way to win the ball is an **interception**: watch the attacker, guess who he will pass to, and **step in front** of his teammate. No contact at all!',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'b', num: 8, at: [40, 30] },
          { type: 'b', num: 9, at: [64, 40] },
          { type: 'a', num: 6, k: [[0, 56, 26], [0.8, 56, 26], [1.4, 53, 35]] },
          { type: 'ball', k: [[0, 41, 31], [0.6, 41, 31], [1.4, 52, 35.5], [2.6, 30, 50]] },
        ],
        fx: [{ t: 0.6, sound: 'kick' }, { t: 1.5, banner: T('יירוט!', 'Intercepted!'), color: '#2bb673' }],
      }),
    }),
    new Quiz({
      id: 'q1',
      questions: [
        new MC({ q: T('מה הטעות הכי נפוצה של מגנים?', 'What is the most common defending mistake?'), e: '🤾',
          options: [T('לקפוץ על התוקף מהר מדי', 'Diving in too fast'), T('לחכות', 'Waiting'), T('לעמוד בצד', 'Standing side-on')], answer: 0 }),
        new MC({ q: T('לאן מגן טוב דוחף את התוקף?', 'Where does a good defender push the attacker?'), e: '↔️',
          options: [T('לקו הצד, רחוק מהשער', 'Toward the touchline, away from goal'), T('אל השער', 'Toward the goal'), T('לאמצע', 'To the middle')], answer: 0 }),
        new MC({ q: T('מה זה יירוט?', 'What is an interception?'), e: '🧠',
          options: [T('לקרוא מסירה ולהיכנס לפניה', 'Reading a pass and stepping in front of it'), T('דחיפה בגב', 'A push in the back'), T('בעיטה לשער', 'A shot at goal')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('תיקול בעמידה', 'The standing tackle'),
      text: T(
        'ב**תיקול בעמידה** שמים את **פנים הרגל** על הכדור, חזק ובביטחון, ברגע שהתוקף מרחיק אותו. הרגל השנייה יציבה על הקרקע. **הכדור** — לא הרגל של היריב!',
        'In a **standing tackle**, put the **inside of your foot** firmly on the ball, the moment the attacker pushes it away. Your other foot stays steady on the ground. Play **the ball**, not the opponent\'s leg!',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'b', num: 10, k: [[0, 38, 34], [1.2, 48, 34], [1.6, 49, 34], [2.4, 49, 34]] },
          { type: 'ball', k: [[0, 40, 34], [1.2, 51, 34], [1.6, 52, 34], [2.6, 40, 44]] },
          { type: 'a', num: 4, k: [[0, 58, 34], [1.2, 55, 34], [1.6, 53.5, 34], [2.6, 42, 46]] },
        ],
        fx: [{ t: 1.6, sound: 'kick' }, { t: 1.7, banner: T('נקי!', 'Clean!'), color: '#2bb673' }],
      }),
    }),
    new Content({
      title: T('גלישה — חוקית ולא חוקית', 'Sliding tackle: legal or not'),
      text: T(
        '**גלישה** היא נשק אחרון. היא חוקית רק כשנוגעים **קודם בכדור**, מהצד, בלי סכנה. גלישה מאחור, עם **פקקים קדימה** או בשתי רגליים — עבירה, ואפילו **כרטיס אדום**!',
        'A **sliding tackle** is the last weapon. It is legal only when you touch **the ball first**, from the side, safely. Sliding from behind, with **studs up**, or with both feet is a foul, and can even be a **red card**!',
      ),
      scene: new Compare({
        left: { e: '🦵', e2: '⚽', ok: true, label: T('מהצד, קודם הכדור', 'From the side, ball first') },
        right: { e: '👟', e2: '🟥', ok: false, label: T('מאחור, פקקים קדימה', 'From behind, studs up') },
      }),
    }),
    new Content({
      title: T('משחקים בכדור, לא באיש', 'Play the ball, not the man'),
      text: T(
        'זה החוק הכי חשוב של מגנים: **משחקים בכדור, לא באיש**. מגן שבועט ברגליים של יריבים פוגע בהם, נותן בעיטות חופשיות, ומקבל כרטיסים. מגן נקי — מגן אלוף.',
        'This is the most important rule for defenders: **play the ball, not the man**. A defender who kicks opponents\' legs hurts them, gives away free kicks, and gets cards. A clean defender is a champion defender.',
      ),
      scene: new Steps({
        steps: [
          { e: '⚽', label: T('משחקים בכדור', 'Play the ball'), sound: 'ding' },
          { e: '🚫', e2: '🦵', label: T('לא ברגליים', 'Not the legs') },
          { e: '🏆', label: T('מגן אלוף!', 'Champion defender!'), sound: 'fanfare' },
        ],
      }),
    }),
    new Quiz({
      id: 'q2',
      questions: [
        new MC({ q: T('עם מה עושים תיקול בעמידה?', 'What do you use for a standing tackle?'), e: '🦶',
          options: [T('פנים הרגל על הכדור', 'The inside of the foot on the ball'), T('הידיים', 'Your hands'), T('הכתף בגב', 'Your shoulder in his back')], answer: 0 }),
        new TF({ q: T('גלישה מאחור עם פקקים קדימה היא חוקית.', 'A sliding tackle from behind with studs up is legal.'), e: '🟥', answer: false }),
        new MC({ q: T('מה החוק הכי חשוב של מגנים?', 'What is the most important rule for defenders?'), e: '🛡️',
          options: [T('משחקים בכדור, לא באיש', 'Play the ball, not the man'), T('תמיד לגלוש', 'Always slide'), T('לצעוק על השופט', 'Shout at the referee')], answer: 0 }),
      ],
    }),
    new Content({
      title: T('לחץ — חוטפים ביחד', 'Pressing: win it together'),
      text: T(
        '**לחץ** זה כשכמה שחקנים רצים **ביחד** אל היריב עם הכדור, וסוגרים לו את המסירות. הוא נלחץ, טועה — והכדור שלנו! לחץ טוב צריך כושר וקבוצתיות.',
        '**Pressing** is when several players run **together** at the opponent with the ball and close his passing options. He feels the pressure, makes a mistake, and the ball is ours! Good pressing needs fitness and teamwork.',
      ),
      scene: new Pitch({
        view: 'center',
        actors: [
          { type: 'b', num: 6, at: [52, 34] },
          { type: 'ball', k: [[0, 53, 35], [2, 53, 35], [2.6, 44, 30]] },
          { type: 'a', num: 9, k: [[0, 38, 30], [1.6, 49, 32]] },
          { type: 'a', num: 10, k: [[0, 40, 50], [1.6, 50, 40]] },
          { type: 'a', num: 7, k: [[0, 66, 22], [1.6, 56, 29]] },
        ],
        fx: [{ t: 2.2, banner: T('חטפנו!', 'Won it!'), color: '#2bb673' }],
      }),
    }),
    new Content({
      title: T('אחרי שחטפת', 'After you win it'),
      text: T(
        'חטפת כדור? כל הכבוד! עכשיו **מרימים את הראש** ומחפשים מסירה מהירה קדימה. הרגע אחרי החטיפה הוא הרגע הכי טוב להתקפה — היריב עוד לא מסודר!',
        'You won the ball? Well done! Now **lift your head** and look for a quick pass forward. The moment after winning the ball is the best moment to attack: the opponents are not organised yet!',
      ),
      scene: new Pitch({
        view: 'full',
        actors: [
          { type: 'a', num: 6, at: [45, 36] },
          { type: 'a', num: 9, k: [[0, 62, 30], [2, 80, 30]] },
          { type: 'ball', k: [[0, 46, 37], [0.6, 46, 37], [1.6, 74, 31], [2.4, 92, 32]] },
          { type: 'b', num: 4, at: [70, 46] }, { type: 'b', num: 5, at: [76, 18] },
        ],
        fx: [{ t: 0.6, sound: 'kick' }, { t: 2, banner: T('התקפה מתפרצת!', 'Counter-attack!') }],
      }),
    }),
    new Quiz({
      id: 'q3',
      questions: [
        new MC({ q: T('מה זה לחץ?', 'What is pressing?'), e: '🏃',
          options: [T('כמה שחקנים רצים ביחד אל היריב עם הכדור', 'Several players run together at the opponent with the ball'), T('לשבת על הספסל', 'Sitting on the bench'), T('לבעוט החוצה', 'Kicking it out')], answer: 0 }),
        new MC({ q: T('מה עושים מיד אחרי שחוטפים כדור?', 'What do you do right after winning the ball?'), e: '👀',
          options: [T('מרימים את הראש ומחפשים מסירה קדימה', 'Look up for a quick pass forward'), T('חוגגים', 'Celebrate'), T('בועטים החוצה', 'Kick it out')], answer: 0 }),
        new TF({ q: T('יירוט הוא דרך לחטוף כדור בלי מגע.', 'An interception wins the ball without contact.'), e: '🧠', answer: true }),
      ],
    }),
  ],
});
