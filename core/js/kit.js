/**
 * One import for lesson authors:
 *   import { Lesson, T, Content, Quiz, MC, TF, Pitch, Emoji, ... } from '../../../core/js/kit.js';
 */
export { Lesson, Course } from './Lesson.js';
export { T, Text } from './Text.js';
export { ContentFrame as Content, ContentFrame } from './frames/ContentFrame.js';
export { QuizFrame as Quiz, QuizFrame } from './frames/QuizFrame.js';
export { VideoFrame } from './frames/VideoFrame.js';
export { MultipleChoice as MC, MultipleChoice, TrueFalse as TF, TrueFalse, PickPicture } from './quiz/Question.js';
export {
  EmojiScene as Emoji, EmojiScene, CompareScene as Compare, CompareScene, ClockScene as Clock, ClockScene,
  CountScene as Count, CountScene, StepsScene as Steps, StepsScene, MapScene as Geo, MapScene,
  BracketScene as Bracket, BracketScene, TableScene as Table, TableScene, TradingCardScene as Card, TradingCardScene,
  PodiumScene as Podium, PodiumScene,
} from './scenes/generic.js';
export { PitchScene as Pitch, PitchScene, FormationScene as Formation, FormationScene, PITCH, formationPositions } from './scenes/soccer.js';

/** Standard video slot for a soccer lesson rendered by HyperFrames (videos/). */
export function soccerVideo(n, title) {
  const id = String(n).padStart(2, '0');
  return { src: `videos/out/soccer-${id}.mp4`, poster: `videos/out/soccer-${id}.jpg`, title };
}
