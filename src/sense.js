// Common sense: things people talk about, what "it" can be, and what a wish without an order means.
// mind.js uses it to finish half-said requests and to ask one short question back when it is not sure.
import { styleOf } from './music.js';

// key: [its words, order for on, order for off]
export const SUBJECTS = {
  music: [/\b(music|songs?|tunes?|sound ?track|album|beats?|melody|play some \w+|stop the music)\b/, 'play some music', 'stop the music'],
  light: [/\b(flash ?light|lights?|torch|lamp)\b/, 'flashlight on', 'flashlight off'],
  camera: [/\b(camera|webcam|look at me)\b/, 'look at me', 'camera off'],
  photo: [/\b(photos?|pictures?|selfies?|pics?)\b/, 'take a photo with me', 'camera off'],
  timer: [/\b(timer|alarm|count ?down|reminder)\b/, 'set a timer', 'stop timer'],
  weather: [/\b(weather|forecast|temperature|rain|sunny|umbrella)\b/, 'what is the weather'],
  time: [/\b(time|clock|hour)\b/, 'what time is it'],
  glass: [/\b(glass|escape|cage)\b/, 'open the glass', 'go back inside'],
  game: [/\b(games?|quiz|riddles?|puzzles?)\b/, 'play a game', 'stop'],
  joke: [/\b(jokes?|funny|laugh)\b/, 'tell me a joke'],
  rwanda: [/\b(rwanda|kigali|gorillas?)\b/, 'tell me about rwanda'],
  sites: [/\b(sites?|websites?|portfolio|projects?)\b/, 'show me your other work'],
  eyes: [/\b(eyes?|colou?rs?)\b/, 'change your eyes', 'normal eyes'],
};
export const NAMES = { music: 'the music', light: 'the light', camera: 'the camera', photo: 'a photo', timer: 'the timer', weather: 'the weather', time: 'the time', glass: 'the glass', game: 'a game', joke: 'a joke', rwanda: 'Rwanda', sites: 'the websites', eyes: 'my eyes' };
export const either = (a, b) => [`Do you mean ${NAMES[a]},`, `or ${NAMES[b]}?`];
export const subjects = (t) => Object.keys(SUBJECTS).filter((k) => SUBJECTS[k][0].test(t));

const OFF = /\b(off|stop|close|kill|no more|end|pause|shut|cancel|quiet|without|[eé]tei[a-z]*|arr[eê]te\w*|coupe\w*|ferme\w*|spegni|ferma|zimya|hagarika|funga)\b|关|停/, NEXT = /\b(next|skip|change|another|different|other)\b/;
// The order for one subject, with the direction taken from everything that was said about it.
export const order = (key, t) => {
  const [, on, off] = SUBJECTS[key];
  if (key === 'music') return OFF.test(t) ? off : styleOf(t) ? `play some ${styleOf(t)}` : NEXT.test(t) ? 'next song' : on;
  if (key === 'timer' && /\d/.test(t)) return t;
  return off && OFF.test(t) ? off : on;
};

// Wishes that name no order.
export const WISHES = [
  [/(so|too|very) (quiet|silent)( in)? ?(here)?$|something to listen to|(want|like|need|love) to (dance|party|vibe)|^(let'?s|i want to) (dance|party)|sound ?track/, (t) => /dance|party|vibe/.test(t) ? 'play some afrobeats' : 'play some music'],
  [/something (slower|slow|calm(er)?|chill|soft(er)?|relaxing|quiet(er)?|sad)|(help me|want to|need to) (relax|sleep|calm down|study|focus)/, () => 'play some chill music'],
  [/something (faster|fast|happy|happier|upbeat|energetic|louder|more fun)/, () => 'play some afrobeats'],
  [/(can'?t|cannot|can not|hard to) see( anything| a thing| well)?( here)?$|(too|so|very|really) dark|power (is|went) (out|off)/, () => 'flashlight on'],
  [/what (should|do|can) i wear|(need|take|bring) (a |an |my )?(umbrella|jacket|coat|sweater)|(can|should) i go (out|outside)|(is it )?(nice|good) outside|going out/, () => 'what is the weather'],
  [/am i late|how late is it|^is it late/, () => 'what time is it'],
  [/cheer me up|make me (smile|happy)|i need a laugh|lighten (up )?the mood/, () => 'tell me a joke'],
  [/(want|like) to (learn|know) something|i'?m curious|i am curious|did you know/, () => 'tell me a fun fact'],
  [/(want|like) to (play|have (some )?fun)$|entertain me|nothing to do|kill (some )?time/, () => 'play a game'],
  [/how do i look|check my (hair|face)|(use|need|be) (a|my) mirror/, () => 'look at me'],
  [/(help|want|let) (you|me) (to )?(get|let|set) (you )?(out|free)|let you out|set you free|i'?ll (free|save|help) you/, () => 'open the glass'],
];
export const IT = '(?:it|that|this|them|that one|this one|the thing|that thing)';
