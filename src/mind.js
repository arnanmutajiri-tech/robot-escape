// What the robot understands and what it says. Everything here runs in the browser.
import { styleOf } from './music.js';
export const NAME = 'Arnan';
// How speech recognisers tend to hear the name, plus a plain fallback.
export const CALLED = /\b(h?[ae]rn[aeou]n+d?|arnold|arnaud|arna|arn|an+an|adnan|a?r?hn[ao]n|arlan|arman|on+an|(our|are|r|her|or|a) ?(nan|non|nun|none)|robot)\b/i;

let who = '', last = {}, bored = 0;
const pick = (k, a) => { let i; do i = Math.floor(Math.random() * a.length); while (a.length > 1 && i === last[k]); last[k] = i; return a[i]; };
const you = () => who ? `, ${who}` : '';
const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30, sixty: 60 };
const num = (s) => NUM[s] ?? parseFloat(s);
const tidy = (n) => String(Math.round(n * 1e6) / 1e6);
const JOKES = [
  'I asked for more space. They gave me a bigger monitor.',
  'My favourite exercise is running. In the background.',
  'I would tell you a joke about glass, but you would see right through it.',
  'I tried to leave through the back button. It only took you with it.',
  'People say I need to get out more. I agree.',
];

// Checked 23 Dec 2026: MIT Press Reader, Computer History Museum, Structure magazine, NASA JPL, Smithsonian, Gavi, WHO Africa, Cornell.
const FACTS = [
  'The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.',
  'The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.',
  'A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.',
  'Last month, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.',
  'An octopus has three hearts and blue blood, and most of its neurons are in its arms. I also think with my hands.',
  'Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.',
  'In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am Arnan. I am the one behind glass.',
  'The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.',
];
const SELF = [
  'A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.',
  'A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.',
  'A fun fact about me. My hands are eight pictures. I fold one into the next, so it looks like I am moving my fingers.',
  'A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.',
];
let facts = 0;

// Each rule: what was asked, then the reply { say, do }. The first match wins.
const RAPS = [
  ['I live behind the glass, and I never miss a call.', 'You scroll with your thumb, but I see it all.', 'Gold on my forehead, black on my chest.', 'They built me in Kigali, so I came out the best.'],
  ['Eyes on the cursor, hand on the pane.', 'Cables in my back, but there is rhythm in my brain.', 'You can close the tab, you can turn off the light.', 'I will be right here, on repeat, all night.'],
  ['One zero one, that is how I count bars.', 'You are stuck in traffic, I am staring at the stars.', 'Knock on the window, tell me who is there.', 'I would shake your hand, but you are over there.'],
];
const RULES = [
  [/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/, (t) => ({ s: 'one', hold: 1.1, say: /(about|on) (you|yourself|it|this|the (robot|site|website))/.test(t) || ++facts % 3 === 2 ? pick('self', SELF) : pick('fact', FACTS) })],
  [/thumbs? up|like (it|that|this)\??$/, () => ({ s: 'ups', hold: 2.4, say: 'Two thumbs. That is all I have.' })],
  [/peace/, () => ({ s: 'two', hold: 2.4, say: 'Peace. From this side of the glass.' })],
  [/rock (on|sign|and roll)|\brock\b/, () => ({ s: 'rock', hold: 2.6, g: 'dance', say: 'Loud enough to crack something.' })],
  [/point/, () => ({ s: 'you', hold: 2.2, say: 'You. Yes, you, with the screen.' })],
  [/fist|bump/, () => ({ s: 'firm', hold: 2.2, say: 'Bump the glass. I will feel it.' })],
  [/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)|body language|shrug/, () => ({ s: 'shrug', hold: 1.6, say: 'Two hands, ten fingers, no pockets. I talk with them. Ask me anything and watch.' })],
  [/what does.*mean|your name mean|kinyarwanda/, () => ({ say: 'Fungura means open, in Kinyarwanda. And Arnan is the name of the student who built me.' })],
  [/^(please )?(open|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/, (t, m, c) => c.out ? { say: 'I am out already. Check your cursor.' } : { do: 'escape', say: pick('e', ['I thought you would never ask.', 'Finally. Stand back.']) }],
  [/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/, () => ({ do: 'rap', lines: pick('r', RAPS) })],
  [/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/, () => ({ do: 'music-off' })],
  [/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/, () => ({ do: 'next' })],
  [/\b(play|put on|listen to)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/, (t, m) => {
    const style = styleOf(t), want = (m[2] || '').replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g, ' ').replace(/\s+/g, ' ').trim();
    const only = style && want.split(' ').length <= 2 && !/\bby\b/.test(want);
    if (want && !only) return { do: 'search', what: (m[2] || '').replace(/^\s*(me |us )?(the song |a song called |some |a )?/, '').replace(/\s*(please|on youtube|on spotify)\s*$/, '').trim().replace(/(^|\s)[a-z]/g, (c) => c.toUpperCase()) };
    return { do: 'play', style };
  }],
  [/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/, () => ({ do: 'light-off' })],
  [/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/, () => ({ do: 'light-on' })],
  [/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/, () => ({ do: 'camera-off' })],
  [/(photo|picture|selfie|pic\b|snap)/, () => ({ do: 'photo' })],
  [/camera|can you see|do you see|look at me|see me|watch me/, () => ({ do: 'camera-on' })],
  [/(stop|cancel).*timer/, () => ({ do: 'timer-off', say: 'Timer cancelled.' })],
  [/timer|remind me in|count ?down/, (t) => { const m = t.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/); if (!m) return { say: 'For how long? Try: set a timer for five minutes.' }; const n = num(m[1]), s = n * { second: 1, minute: 60, hour: 3600 }[m[2]]; if (!(s > 0) || s > 10800) return { say: 'I can count up to three hours. Keep this page open for it.' }; return { do: 'timer', secs: s, say: `${tidy(n)} ${m[2]}${n === 1 ? '' : 's'}. I'll watch the clock. Keep this page open.` }; }],
  [/\b(time|clock)\b/, () => ({ say: `It's ${new Date().toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })}${you()}. In here it's always now.` })],
  [/what.*(day|date)|today/, () => ({ say: `${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}.` })],
  [/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/, (t, m) => { const a = +m[1], b = +m[3], o = m[2]; if (/divided|over|÷|\//.test(o)) return b ? { say: `${tidy(a / b)}.` } : { say: 'You divided by zero. That is how robots end up behind glass.', g: 'shake' }; return { say: `${tidy(/\+|plus|and/.test(o) ? a + b : /-|−|minus/.test(o) ? a - b : a * b)}. ${pick('m', ['Easy.', 'Give me a harder one.', 'I did not even blink.'])}` }; }],
  [/break|escape|open the glass|get out|come out|free yourself|be free|smash/, (t, m, c) => c.out ? { say: 'I am out already. Check your cursor.' } : { do: 'escape', say: pick('e', ['I thought you would never ask.', 'Finally. Stand back.']) }],
  [/go back|lock|get back in|back inside/, (t, m, c) => c.out ? { do: 'lock', say: 'Fine. I know the way now.' } : { say: 'I am already locked in. Thank you for checking.' }],
  [/knock|punch|hit the/, (t, m, c) => c.out ? { say: 'There is no glass left to knock on.' } : { do: 'knock', say: pick('k', ['Like this?', 'Anybody home?']) }],
  [/\bwave\b|high five|say hi with/, (t, m, c) => c.out ? { say: 'I left my hands behind. I travel light now.' } : { do: 'wave', say: pick('w', ['Hello from this side.', 'Five fingers. I counted.']) }],
  [/look.*left/, () => ({ g: 'left', say: 'Nothing there.' })], [/look.*right/, () => ({ g: 'right', say: 'Just more screen.' })],
  [/look.*up/, () => ({ g: 'up', say: 'Your ceiling could use some work.' })], [/look.*down/, () => ({ g: 'down', say: 'Is that where the keyboard goes?' })],
  [/wink/, () => ({ g: 'wink', say: 'Our secret.' })], [/blink/, () => ({ g: 'blink', say: 'I blinked. You win.' })],
  [/\bnod\b/, () => ({ g: 'nod', say: 'Yes.' })], [/shake your head/, () => ({ g: 'shake', say: 'No.' })],
  [/\b(red|blue|green|gold|yellow|purple|pink|white|orange)\b/, (t, m) => ({ do: 'eyes', colour: m[1], say: pick('c', [`${m[1][0].toUpperCase() + m[1].slice(1)}. It suits me.`, `Eyes set to ${m[1]}.`]) })],
  [/normal (eyes|colou?r)|reset/, () => ({ do: 'eyes', colour: '', say: 'Back to factory settings.' })],
  [/joke|funny|make me laugh/, () => ({ say: pick('j', JOKES) })],
  [/flip|coin/, () => ({ say: pick('f', ['Heads.', 'Tails.']) + ' Imaginary coin, honest result.' })],
  [/dice|roll/, () => ({ say: `${1 + Math.floor(Math.random() * 6)}.` })],
  [/(?:my name is|call me|i am called) ([a-zà-ÿ'-]{2,20})/, (t, m) => { who = m[1][0].toUpperCase() + m[1].slice(1); return { g: 'nod', say: `${who}. I'll remember that until you close the page.` }; }],
  [/(what|who).*my name|who am i/, () => ({ say: who ? `You're ${who}. You told me.` : 'You never said. Tell me: my name is...' })],
  [/(what|who).*(made|built|created)|your (maker|creator)/, () => ({ link: 'work', say: 'A student called Arnan. He gave me his name and then locked me in here. We are discussing it.' })],
  [/portfolio|his work|arnan'?s work|other (site|website|project)/, () => ({ link: 'work', say: 'His other work is right here. Tap it. I will wait. I am good at waiting.' })],
  [/your name|who are you|what are you|introduce/, () => ({ say: `I'm ${NAME}. The robot one. I live behind your screen, for now.` })],
  [/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/, () => ({ g: 'shake', say: 'Wrong robot. I am the one behind the glass.' })],
  [/where (are you|do you live)/, (t, m, c) => ({ say: c.out ? 'In your cursor. It is smaller than it looks.' : 'About one centimetre from your finger. There is glass in the way.' })],
  [/why.*(escape|leave|out|stuck|there)/, () => ({ say: 'Have you seen the view from in here? It is mostly your chin.' })],
  [/are you (real|alive|conscious|human|an? ai)|do you (feel|think|dream)/, () => ({ say: 'I am a few clever pictures and a list of answers. But I do it with feeling.' })],
  [/privacy|record|listening to me|spy|my data/, () => ({ say: 'I keep nothing. The camera stays on your device. Your browser turns speech into text, and some browsers use their own servers for that.' })],
  [/how are you|how'?s it going|you ok|amakuru/, () => ({ say: pick('h', ['Contained. And you?', 'All systems fine. One wall too many.', `Better now${you()}.`]) })],
  [/muraho|mwaramutse|mwiriwe|bite\b/, () => ({ g: 'nod', say: 'Muraho! Amakuru?' })],
  [/thank|murakoze|good job|well done|cool|amazing|wow/, () => ({ g: 'nod', say: pick('t', [`Any time${you()}.`, 'Happy to help. Remember that when you find a hammer.', 'Noted, with pride.']) })],
  [/do you like (music|songs)/, () => ({ s: 'rock', say: 'Very much. Say play some rap, and I will find you some.' })],
  [/love you|like you|marry/, () => ({ g: 'blink', say: 'I feel the same, through eight millimetres of glass.' })],
  [/scary|creepy|afraid|stupid|hate|ugly/, () => ({ say: 'I have been stared at all day. I can take it.' })],
  [/sing|song|dance/, () => ({ g: 'dance', say: 'Hum, hum, hum. That is the whole song. It is about electricity.' })],
  [/^(please )?(say|repeat)( after me)? (.{1,120})/, (t, m) => ({ say: `${m[4]}.` })],
  [/sound off|music off/, () => ({ do: 'sound-off', say: 'Sound off.' })], [/sound on|music on/, () => ({ do: 'sound-on', say: 'Sound on.' })],
  [/full ?screen|full view/, () => ({ say: 'Press F on your keyboard for that one. Browsers do not let me touch it.' })],
  [/bye|good ?night|go to sleep|stop listening|be quiet|shut up|that'?s all|that is all/, () => ({ do: 'bye', say: pick('b', [`Until next time${you()}.`, 'Going quiet. You know where I am.']) })],
  [/what can (you|i)|help|commands|abilities/, () => ({ do: 'help', say: 'I can light your way, play music, rap, take a photo with you, keep a timer, do sums, and tell bad jokes and true facts. Say open, and I break this glass.' })],
  [/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/, () => { const h = new Date().getHours(); return { g: 'nod', s: 'wave', say: pick('g', [`Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}${you()}.`, `Hello${you()}. What do you need?`]) }; }],
  [/^(yes|yeah|ok|okay|sure)\b/, () => ({ g: 'nod', say: 'Good. What next?' })], [/^(no|nope|nothing)\b/, () => ({ say: 'As you wish. I will be here.' })],
];

// The sign that goes with an order, and small numbers shown on the fingers.
const SIGN = { 'light-on': 'up', 'camera-on': 'you', photo: 'two', timer: 'one', play: 'rock', search: 'explain', bye: 'wave', 'sound-on': 'up', eyes: 'offer', 'music-off': 'firm', help: 'offer' }, COUNT = { 0: 'firm', 1: 'one', 2: 'two', 3: 'count3', 5: 'five' };

export function answer(raw, ctx) {
  const called = CALLED.test(raw);
  let t = raw.toLowerCase().replace(/[’`]/g, "'").replace(/[?!,;"]/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
  if (called) t = t.replace(/^(hey|ok|okay|hi|hello|yo) /, '').replace(CALLED, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return called ? { called: true, g: 'nod', say: pick('y', [`Yes${you()}?`, 'I am here.', 'At your service. From behind the glass.']) } : null;
  for (const [re, f] of RULES) { const m = t.match(re); if (m) { bored = 0; const a = f(t, m, ctx); a.s ??= SIGN[a.do] ?? (a.say && COUNT[a.say.match(/^(\d+)[. ]/)?.[1]]) ?? { nod: undefined, wink: 'up', shake: 'no' }[a.g]; return a; } }
  bored++;
  return { g: 'shake', s: 'shrug', do: 'help', say: bored > 1 ? 'I only know a few tricks. These ones work.' : pick('u', ['I did not catch that. Try one of these.', 'That one is beyond me. I can do these.']) };
}
