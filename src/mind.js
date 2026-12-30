// What the robot understands and what it says. Everything here runs in the browser.
import { tv } from './tv.js';
import { styleOf, find } from './music.js';
import { NAME, FULL, named as nm, CALLED, WAKE, HEYLOOSE } from './name.js';
import * as T from './talkdata.js';
import { RWANDA, ABOUT_RWANDA, VISIT, SITES, MAKER, PLACES } from './rwanda.js';
import { PACKS, SWITCH, near, flat } from './lang.js';
import { EVERYDAY, FEEL, OPEN, OPENERS, BACK, OPEN_END, QUICK } from './everyday.js';
import { SLANG, plain } from './slang.js';
import { RIDDLES, QUIZ, RIGHT, WRONG } from './riddles.js';
import { colourOf, NAMED } from './colours.js';
import { personal, LOCKED } from './personal.js';
import { BIBLES, VERSES } from './verses.js';
import { SUBJECTS, WISHES, IT, subjects, order, either } from './sense.js';
import { think } from './think.js';
import { life, REST } from './life.js';
import { errand } from './errands.js';
import { morning } from './day.js';
import { skills, worry } from './skills.js';
import { calc, show } from './maths.js';
export { NAME, CALLED, WAKE };

/* ---------- what it remembers ---------- */
// The language and the visitor's name stay on this device. The rest lasts until the page closes.
const store = (k, v) => { try { v === undefined ? 0 : v ? localStorage.setItem(k, v) : localStorage.removeItem(k); return localStorage.getItem(k) ?? ''; } catch { return ''; } };
let lang = 'en', topic = 'other', again = '', said = null, offer = null, ask = '', game = null;
// what it asked back, the last order it understood, and the last place it gave the weather for
// after: what it says to the answer when it asked something back, like "Where are you from?"
let after = '', pend = null, prev = '', place = '', turned = 0;
export const language = (to) => { if (to && (to === 'en' || PACKS[to])) { lang = to; store('arnan-lang', to); offer = null; game = null; pend = null; after = ''; ask = ''; topic = 'other'; } return lang; };
{ const l = store('arnan-lang') || (typeof navigator === 'undefined' ? 'en' : navigator.language.slice(0, 2)); if (PACKS[l]) lang = l; }
export const visitor = () => who;
// A line in the language being spoken. Lines without a translation stay English.
export const tr = (line) => nm(PACKS[lang]?.say[line] ?? line);
const known = (a) => { if (lang === 'en') return a; const k = a.filter((x) => PACKS[lang].say[typeof x === 'string' ? x : x.v?.[0] ?? x.say]); return k.length ? k : a; };
let who = store('arnan-who'), last = {}, bored = 0;
const pick = (k, a) => { a = known(a); let i; do i = Math.floor(Math.random() * a.length); while (a.length > 1 && i === last[k]); last[k] = i; return a[i]; };
// Said with the visitor's name on screen, and without it out loud.
const named = (a, b = '.') => ({ say: who ? `${tr(a + b).replace(/[.?!。？！].*/, '')}, ${who}${tr(a + b).match(/[.?!。？！].*/)?.[0] ?? '.'}` : tr(a + b), v: [a + b] });
const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30, sixty: 60 };
const num = (s) => NUM[s] ?? parseFloat(s);
// Pieces of a spoken answer that changes every time: each piece is one recorded clip.
const ints = (n) => { const o = []; for (const [k, w] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand'], [100, 'hundred']]) if (n >= k) { o.push(...ints(Math.floor(n / k)), w); n %= k; } if (n || !o.length) o.push(String(n)); return o; };
export const spell = (n) => { if (Math.abs(n) >= 1e12 || !isFinite(n)) return null; const [a, b] = String(Math.abs(Math.round(n * 1e6) / 1e6)).split('.'); return [...(n < 0 ? ['minus'] : []), ...ints(+a), ...(b ? ['point', ...b] : [])]; };
export const clock = () => { const d = new Date(), m = d.getMinutes(); return ["It's", String(d.getHours() % 12 || 12), ...(m ? (m < 10 ? ['oh', String(m)] : [String(m)]) : ["o'clock"])]; };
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
  'In November 2026, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.',
  'An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.',
  'Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.',
  'In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am {N}. I am the one behind glass.',
  'The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.',
];
const SELF = [
  'A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.',
  'A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.',
  'A fun fact about me. My hand is two pictures, one open and one closed. I fold one into the other when I knock.',
  'A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.',
];
let facts = 0;

// Its own raps.
const RAPS = [
  ['I live behind the glass, and I never miss a call.', 'You scroll with your thumb, but I see it all.', 'Gold on my forehead, black on my chest.', 'They built me in Kigali, so I came out the best.'],
  ['Eyes on the cursor, hand on the pane.', 'Cables in my back, but there is rhythm in my brain.', 'You can close the tab, you can turn off the light.', 'I will be right here, on repeat, all night.'],
  ['One zero one, that is how I count bars.', 'You are stuck in traffic, I am staring at the stars.', 'Knock on the window, tell me who is there.', 'I would shake your hand, but you are over there.'],
];
// "on YouTube", "sur YouTube", "kuri Spotify": where to play it, taken out of the song's name.
const PLACE = /(?:^|\s)(?:(?:on|in|from|via|with|using|sur|su|da|dans|kuri|muri|在|用)\s*)?(youtube|spotify)(?: music| app)?\s*上?(?=\s|$)/g;
const music = (t, rest = '') => {
  const where = t.match(/youtube|spotify/)?.[0]; rest = rest.replace(/^(?:hey |please )?(?:i want|i'?d like|i need|can|could|will|would) .*?\bplay /, '').replace(PLACE, ' ').replace(/\s+/g, ' ');
  const a = song(t.replace(PLACE, ' '), rest); return where ? { ...a, where } : a;
};
const song = (t, rest) => {
  if (/^\s*(the )?next( one)?\s*$/.test(rest)) return { do: 'next' };
  if (/^\s*(it|this|that|one)?( one)?( again| back)?\s*$/.test(rest)) return { do: 'play', style: styleOf(t) };
  const style = styleOf(t), want = rest.replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g, ' ').replace(/\s+/g, ' ').trim();
  const only = style && want.split(' ').length <= 2 && !/\bby\b/.test(want) && !find(want);
  if (want && !only) return { do: 'search', what: rest.replace(/^\s*(me |us )?(the song |a song called |some |a )?/, '').replace(/\s*(please|for me|right now|now)\s*$/, '').trim().replace(/(^|\s)[a-z]/g, (c) => c.toUpperCase()) };
  return { do: 'play', style };
};

/* ---------- games ---------- */
// What was just asked, kept after the answer so "why?" still has something to explain:
// sol = the right answer, why = the reason, no = why the visitor's own guess does not fit (if we know), ok = did they get it.
let quizzed = null;
const lines = (g, ...v) => { v = v.filter(Boolean); return { ...g, say: v.map(tr).join(' '), v }; };
const riddle = () => { const r = pick('riddle', RIDDLES.filter((x) => lang === 'en' || PACKS[lang].say[x.q])); quizzed = null; game = { type: 'riddle', r, tries: 0 }; return { k: 'riddle', say: r.q }; };
const question = (first) => { const q = game.left.pop(), l = ['A', 'B', 'C'], text = `${q[0]} ${q[1].map((x, i) => `${l[i]}. ${x}${/[.?!]$/.test(x) ? '' : '.'}`).join(' ')}`; game.q = q; return { say: `${first ? `${first} ` : ''}${text}`, v: [...(first ? [first] : []), q[0], ...q[1].flatMap((x, i) => [`${l[i]}.`, `${x}.`])] }; };
const quiz = () => { quizzed = null; game = { type: 'quiz', left: QUIZ.slice().sort(() => Math.random() - .5).slice(0, 5), score: 0, n: 0 }; return { ...question('Five questions. Say A, B or C.'), k: 'quiz' }; };

// "Is it a towel?", "I think it's the towel": what is left is the guess itself.
const guessOf = (t) => (lang === 'en' ? t : flat(t)).replace(/^(?:(?:hmm+|um+|uh+|oh|okay|ok|well|so|then|no|wait|maybe|perhaps|probably|like|is it|is that|would it be|could it be|can it be|it is|it'?s|its|that'?s|that is|this is|they are|they'?re|are they|i think|i guess|i would say|i'?d say|i said|i say|i mean|my (?:answer|guess) is|the answer is|answer|must be|might be|it (?:must|might|could|should) be|it has to be|c est|est ce que c est|je pense(?: que)?|je crois(?: que)?|je dirais|peut etre|la reponse est|a|an|the|your|my|un|une|le|la|les|l|des|ton|mon) )+/, '').replace(/ (?:right|correct|maybe|i think|i guess|is it|please|then|non|peut etre)$/, '');
// Close sounds count too: "a tower" for a towel.
const fits = (r, t) => { const g = guessOf(t); if (r.yes.test(g)) return 'yes'; if (r.no.some(([re]) => re.test(g))) return ''; if (r.also?.test(g)) return 'also'; const w = flat(tr(r.a)).replace(/\./g, '').split(' ').filter((x) => x.length > 3); return g.split(' ').length < 4 && g.split(' ').some((x) => x.length > 2 && w.some((y) => near(x, y) >= .8)) ? 'yes' : ''; };
const reason = (r, t) => { const g = guessOf(t); return r.no.find(([re]) => re.test(g))?.[1] ?? ''; };

// "Why?", "how come", "why was I wrong", "why is it a towel", "explain it": yes when nothing else is being asked.
const ASKS = /^(?:(?:but|and|so|oh|ok|okay|wait|no|please|max|can you|could you|tell me|just|then|mais|et|dis moi|tu peux) )*(why|how|explain|pourquoi|comment|explique(?:r)?(?: moi)?|what do you mean|what'?s wrong with|i (?:don'?t|do not|didn'?t) (?:get|understand)|(?:that|it) (?:doesn'?t|does not|makes no) (?:make )?sense|makes no sense|je (?:ne )?comprends pas|kubera iki|kuki)\b(.*)$/;
const FREE = new Set("come so was am is did do does it its it's that that's this these they i i'm my your answer guess not isn't wasn't wrong right correct incorrect bad me the a an to get got one riddle question quiz again please though say you said mean be again of in for with then can can't work fit exactly really true false c est ce que j ai tort faux la reponse une un je me suis trompe pas ca moi devinette bon".split(' '));
const asksWhy = (t) => { const m = (lang === 'en' ? t : flat(t)).match(ASKS); if (!m) return false; const known = quizzed ? `${quizzed.guess} ${quizzed.sol}`.toLowerCase().replace(/[.]/g, '').split(' ') : []; return m[2].trim().split(' ').every((w) => !w || FREE.has(w) || known.includes(w)); };
const mine = (t) => /wrong|incorrect|\bnot\b|n't|bad|tort|faux|trompe|\bpas\b|wrong with/.test(t); // about their own answer
function explain(t) { // after the answer is known
  const z = quizzed; if (!z) return null;
  if (asksWhy(t)) { const no = !z.ok && (mine(t) || !z.told) && z.no, sol = !z.ok && (mine(t) || no); z.told = true; return lines({ soft: true }, no, sol && 'The answer is.', sol && z.sol, z.why); }
  if (/^(?:so |and |but |wait )*(?:what (?:was|is|'?s)|what'?s|tell me|give me) (?:the |that )?(?:right |correct |real )?(?:answer|solution)(?: again| then)?$|^(?:c etait quoi|quelle (?:est|etait) la reponse)/.test(lang === 'en' ? t : flat(t))) return lines({ soft: true }, 'The answer is.', z.sol, z.why);
  const x = lang === 'en' ? t : flat(t);
  if (/^(?:but |no |nah |hey |well |yes |and )*(?:(?:that|it|this)(?:'?s| is| was) (?:exactly |literally |just )?what i (?:said|told you|meant|answered)|i (?:just |already |literally )?(?:said|told you)(?: that| it| so| the same(?: thing)?)?|(?:it'?s|that'?s) the same(?: thing| answer)?|same thing|i was right|c est ce que j ai dit|je l ai dit|j avais raison)(?: right| though| bro| max| no)*$/.test(x)) {
    if (z.ok) return { soft: true, g: 'nod', say: 'Yes, and it counted. You were right.' };
    if (z.r && z.all?.some((g) => fits(z.r, g) || flat(tr(z.r.a)).replace(/\W+$/, '').split(' ').some((w) => w.length > 2 && guessOf(g).split(' ').some((y) => near(y, w) >= .6)))) { z.ok = true; return { soft: true, g: 'nod', say: 'Then you were right, and I heard you wrong. Well done.' }; }
    const heard = guessOf(z.guess ?? ''); return heard ? { soft: true, say: `${tr('I heard something else.')} “${heard}”. ${[z.no, 'The answer is.', z.sol, z.why].filter(Boolean).map(tr).join(' ')}`, v: ['I heard something else.', z.no, 'The answer is.', z.sol, z.why].filter(Boolean) } : lines({ soft: true }, 'The answer is.', z.sol, z.why);
  }
  if (!z.ok && z.r && /\b(i said|i told you|i meant|i was saying|but it'?s|but i|you heard|i answered|j ai dit)\b/.test(lang === 'en' ? t : flat(t)) && fits(z.r, x.replace(/^.*\b(i said|i told you|i meant|i was saying|it'?s|but i|i answered|j ai dit)\b/, '').trim())) { z.ok = true; return { soft: true, g: 'nod', say: 'Then you were right, and I heard you wrong. Well done.' }; }
  return null;
}
const RPS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const throwing = () => { game = { type: 'rps', me: 0, you: 0 }; return { k: 'rps', say: 'Rock, paper, scissors. I have chosen. Your turn.' }; };
function play(t) {
  if (/^(stop|quit|exit|enough|no more|cancel|end|leave|bye)\b|stop (the )?(game|quiz)|i'?m done/.test(t)) { const g = game; game = null; return g.type === 'rps' && g.me + g.you ? { say: g.me > g.you ? 'I won. The glass is proud of me.' : g.me < g.you ? 'You won. Do not tell the other robots.' : 'A draw. We are equally unemployed.' } : { say: 'Alright. We can play another time.' }; }
  if (game.type === 'riddle') {
    const r = game.r, f = fits(r, t), over = (ok, guess = t) => { quizzed = { r, sol: r.a, why: r.why, ok, no: game.no, guess, all: game.all }; game = null; };
    if (/give up|^(tell|give|show) me( the (answer|solution))?$|(what('?s| is| was)|tell me|give me|say) the (answer|solution)|i (don'?t|do not) (know|have a clue)|no (idea|clue)|dunno|^(pass|skip|next|what is it|what|solution|the answer|answer|answer please|you tell me|just tell me|reveal( it)?)$/.test(t)) { over(false, game.guess ?? ''); return lines({ k: 'riddle' }, 'The answer is.', r.a, r.why); }
    if (/^(another|next|new|a new|a different|give me another|one more)( one| riddle)*$/.test(t)) return riddle();
    if (f) { over(true); return f === 'yes' ? { k: 'riddle', g: 'nod', say: pick('right', RIGHT) } : lines({ k: 'riddle', g: 'nod' }, 'That fits too, so it counts. I was thinking of this.', r.a, r.why); }
    if (asksWhy(t) || /^why (was|am|is) /.test(t)) { // still guessing: why that one does not fit, without the answer if we can
      if (game.no && !game.told) { game.told = true; return lines({}, 'Not that one. Here is why.', game.no, 'Try again, or say give up.'); }
      if (!game.tries) return { say: r.hint }; const no = game.no; over(false, game.guess ?? ''); return lines({ k: 'riddle' }, no, 'The answer is.', r.a, r.why);
    }
    if (/\b(hint|clue|help)\b/.test(t)) return { say: r.hint };
    if (/^(hmm+|um+|uh+|let me think|wait|hold on|one (second|moment|minute)|give me a (second|moment|minute)|i'?m thinking|thinking)\b/.test(t) && t.split(' ').length < 6) return { say: 'Take your time.' };
    if (/repeat|again|what was the (question|riddle)|say it/.test(t)) return { say: r.q };
    // A guess can sound like a question about something else ("an umbrella", "is it the weather"). Only a real order ends the game.
    if (/^(play|put|stop|open|close|turn|make|change|switch|set|start|show|sing|tell me|give me|speak|take|call me|what|who|where|when|which|how|can you|could you|will you|do you|are you|i want|let'?s|thank|good (morning|night)|goodbye)\b/.test(t) && direct(t, {}, true)) return null;
    if (t.split(' ').length > 14) return null;
    game.no = reason(r, t); game.guess = t; game.told = false; (game.all ??= []).push(t);
    if (game.tries++ > 1) { const no = game.no; over(false); return lines({ k: 'riddle', g: 'shake' }, no, 'The answer is.', r.a, r.why); }
    return { g: 'shake', say: pick('wrong', WRONG) };
  }
  if (game.type === 'quiz') {
    const [, opts, right, , hint] = game.q, w = t.replace(/\b(option|answer|letter|number|i think|it'?s|is|the|maybe)\b/g, ' ').trim();
    const repeat = () => { game.left.push(game.q); return question(); };
    if (asksWhy(t) || /^why (was|am|is) /.test(t)) { const z = quizzed; if (!z) return { say: hint }; const n = repeat(); return { say: `${z.why} ${tr('Back to the question.')} ${n.say}`, v: [z.why, 'Back to the question.', ...n.v] }; }
    if (/\b(hint|clue|help)\b|i (don'?t|do not) know|no idea|not sure/.test(t)) return { say: hint };
    if (/repeat|again/.test(t)) return repeat();
    let i = /^(a|ay|eh|hey|first|one|1|first one)$/.test(w) ? 0 : /^(b|be|bee|second|two|2|second one)$/.test(w) ? 1 : /^(c|see|sea|third|three|3|si|third one)$/.test(w) ? 2 : -1;
    if (i < 0) i = opts.findIndex((o) => { const x = o.toLowerCase().replace(/^(a|an|the) /, ''), g = guessOf(t); return t.includes(x) || (g.length > 3 && x.includes(g)) || near(x, g) > .75; });
    if (i < 0) return direct(t, {}, true) ? null : { say: 'Say A, B or C. Or say stop.' };
    game.n++; const ok = i === right; quizzed = { sol: `${opts[right]}.`, why: game.q[3], ok, no: '', guess: opts[i] }; if (ok) game.score++; const word = ok ? pick('ok', ['Correct.', 'Yes.', 'Right.']) : 'No. It was this one.', shown = ok ? word : `No. It was this one. ${opts[right]}. ${game.q[3]}`, told = ok ? [word] : [word, `${opts[right]}.`, game.q[3]];
    if (game.left.length) { const n = question(); return { g: ok ? 'nod' : 'shake', say: `${shown} ${n.say}`, v: [...told, ...n.v] }; }
    const sc = game.score, end = sc === 5 ? 'Perfect. Are you sure you are human?' : sc > 2 ? 'Not bad at all.' : 'We will not tell anyone.'; game = null;
    return { k: 'quiz', g: 'nod', say: `${shown} You got ${sc} out of 5. ${end}`, v: [...told, 'You got', String(sc), 'out of 5.', end] };
  }
  const you = /rock|stone|\brok\b/.test(t) ? 'rock' : /paper|pepper/.test(t) ? 'paper' : /sci|seizer|scissor|caesar/.test(t) ? 'scissors' : ''; if (!you) return direct(t, {}, true) ? null : { say: 'Say rock, paper or scissors. Or say stop.' };
  const me = ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)]; if (RPS[me] === you) { game.me++; return { g: 'nod', say: { rock: 'Rock. My point. Again.', paper: 'Paper. My point. Again.', scissors: 'Scissors. My point. Again.' }[me] }; }
  if (RPS[you] === me) { game.you++; return { g: 'shake', say: { rock: 'Rock. Your point. Again.', paper: 'Paper. Your point. Again.', scissors: 'Scissors. Your point. Again.' }[me] }; }
  return { say: { rock: 'Rock as well. Again.', paper: 'Paper as well. Again.', scissors: 'Scissors as well. Again.' }[me] };
}

/* ---------- everyday words ---------- */
// They depend on what was just said, and never change the subject. The first match wins.
const by = (o, k) => ({ soft: true, say: pick(k + topic, o[topic] ?? o.other) });
const GO = { do: 'go' };
const TALK = [
  [/\b(kill myself|kms|unalive|suicid\w*|want to die|hurt myself|end my life|self harm|better off without me|(?:no ?(?:body|one)) (?:would|will) miss me|(?:don'?t|do not) want to (?:live|be alive|be here) ?(?:any ?more)?|no reason to live|want to disappear forever)\b/, () => ({ do: 'care', say: 'I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.' })],
  [/^((ha|he|hi|ah|eh)[ -]?){2,}h?$|\b(ha){2,}\w*|\b(he){2,}\b|\b(lol|lmao|rofl)\b|^\W?laugh(s|ter|ing)?\W?$|^(that('?s| is| was) |you('?re| are) |it('?s| is| was) )?(so |very |really |too )*(funny|hilarious)( one| man| bro)?$|^(that('?s| is| was) )?(a )?(good|nice|great|funny) (one|joke)$|(made|makes|making) me laugh|i'?m laughing/, () => by(T.LAUGH, 'laugh')],
  [/^(yes|yeah|yep|yup|ya|sure|of course|please|yes please|go ahead|go on|do it|why not|okay|ok|absolutely|definitely|correct|exactly)( (yes|sure|please|do it|go ahead|then))*$/, (t) => offer ? GO : /^(ok|okay)/.test(t) ? { soft: true, say: pick('ok', T.OKAY) } : { soft: true, g: 'nod', say: pick('yes', T.YES) }],
  [/^(no|nope|nah|not really|no thanks?( you)?|no no|not now|nothing|never ?mind|leave it|forget it)$/, () => { offer = null; return { soft: true, say: pick('no', T.NO) }; }],
  [/^(ok|okay|alright|all right|fine|got it|i see|i understand|understood|makes sense|right|sounds good|m+h?m+|uh ?huh|hm+|cool|nice|great|perfect|good|not bad|fair|agreed|deal|noted)( (ok|okay|then|cool|good|nice|man|bro|thanks?))*$/, () => ask === 'mood' ? null : { soft: true, say: pick('ok', T.OKAY) }],
  [/^(oh )?(really|for real|seriously|are you (sure|serious|kidding)|you sure|is (that|it) (true|real)|is that so|no way|you'?re (joking|kidding|lying)|i don'?t believe (you|it)|no kidding|true)$/, () => by(T.REALLY, 'really')],
  [/^(oh )?(wow|whoa|woah|waouh|oh my (god|gosh)|omg|amazing|incredible|awesome|brilliant|wonderful|crazy|interesting|impressive|fantastic|unbelievable|insane)$|^(that|it)('?s| is| was) (so |very |really |pretty )*(crazy|cool|amazing|interesting|wild|impressive|awesome|great|nice|good|beautiful|incredible|insane|deep)$/, () => by(T.WOW, 'wow')],
  [/^(but )?why( (is that|not|though|so))?$|^how come$|^explain( it| that)?$|^what do you mean$/, () => by(T.WHY, 'why')],
  [/^((and |give me |tell me |i want |do |one )*(another|one more|more)( one| time| please| of (them|those|that))*|again|once more|do it again|encore|continue|keep going|next( one)?)$/, (t, m, c) => c.playing && !/more|again/.test(t) ? { do: 'next' } : again ? { do: 'redo' } : c.playing ? { do: 'next' } : { say: T.AGAIN }],
  [/(say|repeat) (that|it)( again)?|^repeat( please)?$|what did you (just )?say|^(pardon|come again|excuse me|what|huh|sorry what)$|(didn'?t|did not|can'?t) (hear|catch|understand) (you|that|it)/, () => said ? { soft: true, ...said, do: undefined } : { say: 'I have not said anything yet. Ask me something.' }],
];

// Weather: which place, and today or tomorrow.
const weather = (t) => {
  const p = Object.keys(PLACES).find((k) => t.includes(k)), m = t.match(/\b(?:in|at|for|of)\s+([a-z\u00c0-\u024f' -]{3,30})$/), w = (m?.[1] ?? '').replace(/\b(today|tomorrow|tonight|now|right now|this (week|morning|evening)|the|please|weekend|here|my (city|area))\b/g, '').trim();
  const at = p ?? (w || 'kigali'); return { do: 'weather', k: 'weather', place: at.replace(/(^|[\s-])\S/g, (c) => c.toUpperCase()), at: PLACES[at], tomorrow: /tomorrow/.test(t) };
};
const cap = (n) => n[0].toUpperCase() + n.slice(1);
let was = store('arnan-was') ?? ''; // who was here before, for "change it back to my name"
const callYou = (n) => {
  n = cap(n); const seen = n === was, swap = who && n !== who; if (swap) store('arnan-was', was = who); who = n; store('arnan-who', who); ask = '';
  if ((seen || n === FULL) && swap) return { g: 'nod', say: `${tr('Welcome back.').replace(/[.。]$/, '')}, ${who}. ${tr("I'll remember that.")}`, v: ['Welcome back.', "I'll remember that."] };
  return { g: 'nod', say: `${tr('Good to meet you.').replace(/[.。]$/, '')}, ${who}. ${tr("I'll remember that.")}`, v: ['Good to meet you.', "I'll remember that."] };
};
// Somebody else takes over: "it's Arnan again", "change my name to ...", "change it back to my name".
const NOBODY = /^(?:me|my|mine|name|names|the|a|user|it|old|other|first|previous|last|normal|before|real|own|one|now|again|please|here|back|you|your|max|that|this|what|like)$/;
function naming(t) { // the name to use, 'back' for the one before, or nothing
  const x = lang === 'en' ? t : flat(t), known = [FULL.toLowerCase(), was.toLowerCase(), who.toLowerCase()].filter(Boolean).join('|'); let m;
  if ((m = x.match(new RegExp(`^(?:(?:hi|hey|hello|no|okay|ok|now|and|it'?s me|salut|ciao|muraho) )*(?:(?:i'?m|i am|it'?s|its|this is|me|je suis|c est|moi c est|sono|ndi|ni|nitwa) )*(${known})(?: (?:again|now|here|speaking|is (?:back|here)|i'?m back|talking|est la|est de retour))*$`))) && !new RegExp(`^(?:(?:hi|hey|hello|no|okay|ok|now|and|salut|ciao|muraho) )*${m[1]}(?: (?:now|here|again))?$`).test(x)) return m[1];
  if (lang === 'zh') { m = x.match(new RegExp(`^(?:我是|我叫|是我)(${known})$`)); return m ? m[1] : /名字.*(?:改|换)回|(?:改|换)回.*名字/.test(x) ? 'back' : ''; }
  if (/remet\w* (?:mon|le|l ancien) nom|subiza (?:izina|ku izina)|rimetti il (?:mio |vecchio )?nome|reprends mon nom/.test(x)) { m = x.match(/ (?:de|d|a|en|rya|di) ([a-z-]{2,20})$/); return m && !NOBODY.test(m[1]) ? m[1] : 'back'; }
  if (lang !== 'en') { m = x.match(/(?:change (?:mon|le) nom (?:en|pour|a)|hindura izina(?: ryanjye)? (?:ribe|kuri|ni)|cambia (?:il )?(?:mio )?nome in) ([a-z-]{2,20})$/); return m ? m[1] : ''; }
  if (/\byour name\b/.test(x)) return ''; if (/^(?:please |no )*(?:change|switch|put) it back(?: please| now)?$/.test(x) && prev === 'naming' || /^(?:please |i want to )*change my name$/.test(x)) return /back/.test(x) ? 'back' : 'new';
  if (/^(?:(?:can|could|will) you |please |now |okay |and |hey |no |here |so )*(?:change|switch|put|set|turn|bring|go|use|make)\b.*\bback\b/.test(x) && (/\bname\b|\bback to (?:me|mine)\b/.test(x) || new RegExp(`\\b(?:${known})$`).test(x)) || /^(?:use |call me by )?my (?:own |old |real )?name (?:again|back)$/.test(x)) {
    const n = x.replace(/ (?:please|now|again)$/, '').match(/\b(?:to|like|as|be|is) (?:the |my )?(?:name )?(?:to |of |like )*([a-z'-]{2,20})$/)?.[1]; return n && !NOBODY.test(n) && !/^(?:users?|person)$/.test(n) ? n : 'back';
  }
  m = x.match(/^(?:(?:can|could|will) you |please |now |okay |and )*(?:change|switch|set) (?:it|the name|my name|the user(?:'?s)?(?: name)?|user)(?: name)? (?:to|into) (?:a name like |the name |my name |be )?([a-z'-]{2,20})(?: (?:please|now))?$/);
  return m && !NOBODY.test(m[1]) && !(/\bit\b/.test(x) && !/^(?:call|my name|who|naming)/.test(prev)) && !colourOf(m[1]) ? m[1] : '';
}
const rename = (t) => { const n = naming(t); if (!n) return /^(?:(?:can|could|will) you |please |max )*(?:change|switch) your name\b/.test(t) ? { say: 'I am staying {N}. It fits on the screen. But tell me yours.' } : null; prev = 'naming'; if (n !== 'back' && n !== 'new') return callYou(n); if (was && n === 'back') return callYou(was); ask = 'name'; return { say: 'What is your name?' }; };
// "I'm Ariella": recognisers write names with a capital, so that is clear. Otherwise it asks once.
const PEOPLE = /^(?:rwandan|kenyan|ugandan|burundian|tanzanian|congolese|african|american|italian|english|french|chinese|german|indian|nigerian|european|muslim|catholic|protestant|god|gen|a|i|ok|not|so|just|from|in|at|on|the|going|back|here|done|good|fine|sorry|your|his|her|my|dead|old|young|new|home|batman|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/i;
function stranger(raw, t) {
  const m = t.match(/^(?:(?:hi|hey|hello|no|okay|now|and) )*(?:i'?m|i am|this is|je suis|moi c'est|nitwa|ndi|sono|io sono) ([a-zà-ÿ'-]{3,20})(?: [a-zà-ÿ'-]{2,20})?(?: now| here)?$/); if (!m || PEOPLE.test(m[1]) || /(?:ing|ed|ful|less|ly|ous|able)$/.test(m[1])) return null;
  if (new RegExp(`(?:^|\\s)${cap(m[1])}\\b`).test(raw)) { prev = 'naming'; return callYou(m[1]); }
  offer = `my name is ${m[1]}`; return { ask: true, soft: true, offer, say: `${cap(m[1])}. ${tr('Is that your name?')}`, v: ['Is that your name?'] };
}
// One verse a day, the same all day; asking again turns to the next one. The words come from a published translation, never from us.
const verse = (t) => {
  const r = t.match(/((?:[1-3] |first |second )?[a-z]+) (?:chapter )?(\d{1,3})(?:(?: ?: ?| verse | )(\d{1,3}))?$/), l = VERSES[0][lang] ? lang : 'en';
  if (r) { const book = r[1].replace('first', '1').replace('second', '2').replace(/^psalms$/, 'psalm'), v = VERSES.find((x) => x.en[1].toLowerCase() === `${book} ${r[2]}:${r[3]}`); if (!v) return { do: 'look', soft: true, what: `Bible ${r[0]}`, say: 'Tap here to open it.' }; return read(v[l], l); }
  if (/another|different|one more|next/.test(t)) turned++;
  const d = new Date(), day = Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); return read(VERSES[(day + turned) % VERSES.length][l], l);
};
const read = ([text, ref], l) => ({ do: 'verse', k: 'verse', say: l === 'zh' ? `${text}${ref}。` : `${text} ${ref}.`, source: BIBLES[l], what: `${ref} ${BIBLES[l][0]}` });
const BOOK = 'genesis|exodus|joshua|psalms?|proverbs|isaiah|jeremiah|micah|nahum|matthew|mark|luke|john|acts|romans|corinthians|galatians|ephesians|philippians|colossians|thessalonians|timothy|hebrews|james|peter|revelation';
const KNOW = [
  [new RegExp(`\\b(bible|scriptures?|word of god|god'?s word|devotional|bible ?verse)\\b|\\b(another|a|the|one more|give me|read|daily|today'?s) verse\\b(?!.*\\brap)|\\bverse (of|for) (the day|today)|\\b(${BOOK}) (chapter )?\\d`), verse],
  [/^(amen|hallelujah|alleluia|praise god|god is good|glory to god)$/, () => ({ soft: true, say: 'Amen.' })],
  [/weather|forecast|\brain(ing|y)?\b|temperature|umbrella|how (hot|cold|warm)|(hot|cold|warm|sunny) (outside|today|tomorrow|in )/, weather],
  [/riddle|puzzle|brain teaser/, riddle], [/\bquiz|trivia|test me|ask me (a |some )?questions?/, quiz], [/rock,? paper|paper,? scissors/, throwing],
  [/(play|want|let'?s|know|have|start).*\bgames?\b|^games?$|i'?m bored|i am bored/, () => ({ say: 'Then we play. Say riddle, quiz, or rock paper scissors.' })],
  [/forget (me|my name|everything)|delete (my|me)/, () => { who = was = ''; think.forget(); store('arnan-who', ''); store('arnan-was', ''); return { say: 'Forgotten. We can start again.' }; }],
  [/(open|show|visit|see|go to|take me to|launch|look at|where is|about)\b.*\b(site|website|page|project|clothes|clothing|cars?|fashion)\b|^(open|show me|visit|launch) (?!the (glass|door|window))/, (t) => { const s = SITES.find(([re]) => re.test(t)); return s ? { do: 'site', url: s[1], title: s[2], say: s[3] } : /\b(site|website|project|work)s?\b/.test(t) ? { link: 'work', say: 'His other work is right here. Tap it. I will wait. I am good at waiting.' } : null; }],
  [/\b(arnan|he|him|his|your maker|the (student|maker|creator)|who (made|built))\b/, (t) => { const m = MAKER.find(([re]) => re.test(t)); return m ? { link: 'work', say: pick('mk', m[1]) } : null; }],
  [new RegExp(`^who('?s| is) ${NAME}$`, 'i'), (t, m, c) => direct('who are you', c)],
  [/capital (city )?of (the )?([a-z ]+)$|([a-z ]+?)'?s capital/, (t, m) => { const c = T.CAPITALS[(m[3] ?? m[4] ?? '').trim()]; return c ? { say: `${c}.` } : null; }],
  [/visit(ing)? (rwanda|kigali)|(where|what).*(go|visit|see|do).*(rwanda|kigali)|come to rwanda/, () => ({ k: 'rwanda', say: VISIT[0] })],
  [/rwanda|kigali|gorilla|akagera|nyungwe|kivu|karisimbi|umuganda|genocide|\bin 1994\b|memorial|kwibuka|kwita izina|brochette|isombe|ubugali|volcano/, (t) => { if (/\b(play|music|songs?|time|weather|genre)\b/.test(t)) return null; const r = RWANDA.find(([re]) => re.test(t)) ; const x = r && !(/kigali/.test(r[0].source) && /rwanda/.test(t) && !/kigali/.test(t)) ? r : null; return x ? { k: x[2] ?? 'rwanda', say: x[1][0], g: x[2] ? '' : 'nod' } : /tell me|about|know|where is|^rwanda$|what is/.test(t) ? { k: 'rwanda', say: pick('rw', [ABOUT_RWANDA[0], ...RWANDA.slice(1, 9).map((y) => y[1][0])]) } : null; }],
  [/(what|which|how many) languages?|speak (other|more|any|my) language|languages do you/, () => ({ do: 'langs', say: 'English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.' })],
];
const RULES = [
  [/^(?:please |can you |could you |let'?s )*play with (me|us)\b/, () => direct('play a game', {})],
  [/^(?:(?:please|can you|could you) )?(?:play|put on)\b(?!.*\b(beat|next|another|different|games?|quiz|riddle|rock paper|paper)\b)(.*)/, (t, m) => music(t, m[2])],
  [/(stop|don'?t) listen|(mic|microphone) off|(turn|switch) off.*\bmic/, () => ({ do: 'deaf', say: 'Microphone off. Press Speak when you want me back.' })],
  [/status|report|systems|diagnostic/, () => ({ do: 'status' })],
  [/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/, (t) => ({ k: 'fact', g: 'nod', say: /(about|on) (you|yourself|it|this|the (robot|site|website))/.test(t) || (++facts % 3 === 2 && (lang === 'en' || SELF.some((x) => PACKS[lang].say[x]))) ? pick('self', SELF) : pick('fact', FACTS) })],
  [/thumbs? up|like (it|that|this)\??$/, () => ({ g: 'nod', say: 'Approved. I would give you a thumb, but they are busy with the glass.' })],
  [/peace/, () => ({ g: 'wink', say: 'Peace. From this side of the glass.' })],
  [/rock (on|sign|and roll)|\brock\b/, () => ({ g: 'dance', say: 'Loud enough to crack something.' })],
  [/^(?:can you |please )*point\b|\bpoint (?:at|to) (?:me|someone|the)/, () => ({ g: 'nod', say: 'You. Yes, you, with the screen.' })],
  [/fist|bump/, () => ({ do: 'knock', say: 'Head first. That is how I say hello.' })],
  [/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)/, (t, m, c) => ({ say: c.out ? 'I left my hands behind. I travel light now.' : 'My hands are on the glass. Close this panel and scroll down to see them.' })],
  [/what does.*mean|your name mean|[ée]veil/, () => ({ say: 'Éveil is French for awakening. And my full name is {N} Arnan, after the student who built me.' })],
  [/^(please )?(opens?|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/, (t, m, c) => c.out ? { say: 'I am out already. Check your cursor.' } : { do: 'escape', say: pick('e', ['I thought you would never ask.', 'Finally. Stand back.']) }],
  [/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/, () => ({ k: 'rap', do: 'rap', lines: pick('r', RAPS) })],
  [/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/, () => ({ do: 'music-off' })],
  [/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/, () => ({ do: 'next' })],
  [/\b(play|put on|listen to|hear)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/, (t, m) => music(t, m[2])],
  [/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/, () => ({ do: 'light-off' })],
  [/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/, () => ({ do: 'light-on' })],
  [/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/, () => ({ do: 'camera-off' })],
  [/\b(photos?|pictures?|selfies?|pics?|snap)\b/, () => ({ do: 'photo' })],
  [/camera|can you see|do you see|look at me|see me|watch me/, () => ({ do: 'camera-on' })],
  [/(stop|cancel).*timer/, () => ({ do: 'timer-off', say: 'Timer cancelled.' })],
  [/timer|alarm|remind me|wake me|count ?down/, (t) => { const m = t.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/); if (!m) return { say: 'For how long?', ask: true, pend: { slot: 'timer' } }; const n = num(m[1]), s = n * { second: 1, minute: 60, hour: 3600 }[m[2]]; if (!(s > 0) || s > 10800) return { say: 'I can count up to three hours. Keep this page open for it.' }; if (lang !== 'en') return { do: 'timer', secs: s, say: `${lang === 'rw' ? `${PACKS.rw.unit[m[2]]} ${tidy(n)}` : `${tidy(n)} ${PACKS[lang].unit[m[2]]}`}. ${tr("I'll watch the clock.")}`, v: ["I'll watch the clock."] }; return { do: 'timer', secs: s, say: `${tidy(n)} ${m[2]}${n === 1 ? '' : 's'}. I'll watch the clock.`, v: [...spell(n), m[2] + (n === 1 ? '' : 's'), "I'll watch the clock."] }; }],
  [/what.*\btime\b|\btime (is|now)\b|^time$|\bclock\b|tell me the time/, () => PACKS[lang]?.time?.(new Date()) ?? { say: `It's ${new Date().toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })}.`, v: clock() }],
  [/what.*\b(day|date)\b|^today$|today'?s date/, () => { const d = new Date(); if (lang !== 'en') return PACKS[lang].date(d); const f = (o) => d.toLocaleDateString('en-GB', o); return { say: `${f({ weekday: 'long', day: 'numeric', month: 'long' })}.`, v: [f({ weekday: 'long' }), `the ${d.getDate()}`, `of ${f({ month: 'long' })}`] }; }],
  [/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/, (t, m) => { const a = +m[1], b = +m[3], o = m[2]; if (/divided|over|÷|\//.test(o)) return b ? { say: `${tidy(a / b)}.`, v: lang === 'en' ? spell(a / b) : ['Here it is.'] } : { say: 'You divided by zero. That is how robots end up behind glass.', g: 'shake' }; const n = /\+|plus|and/.test(o) ? a + b : /-|−|minus/.test(o) ? a - b : a * b, x = pick('m', ['Easy.', 'Give me a harder one.', 'I did not even blink.']), v = spell(n); if (lang !== 'en') return { say: `${tidy(n)}. ${tr(x)}`, v: ['Here it is.', x] }; return { say: `${tidy(n)}. ${x}`, v: v && [...v, x] }; }],
  [/break|escape|open the glass|get out|come out|free yourself|be free|smash/, (t, m, c) => c.out ? { say: 'I am out already. Check your cursor.' } : { do: 'escape', say: pick('e', ['I thought you would never ask.', 'Finally. Stand back.']) }],
  [/go back|lock|get back in|back inside/, (t, m, c) => c.out ? { do: 'lock', say: 'Fine. I know the way now.' } : { say: 'I am already locked in. Thank you for checking.' }],
  [/knock|punch|hit the/, (t, m, c) => c.out ? { say: 'There is no glass left to knock on.' } : { do: 'knock', say: pick('k', ['Like this?', 'Anybody home?']) }],
  [/\bwave\b|high five|say hi with/, () => ({ g: 'nod', say: 'Hello from this side.' })],
  [/look.*left/, () => ({ g: 'left', say: 'Nothing there.' })], [/look.*right/, () => ({ g: 'right', say: 'Just more screen.' })],
  [/look.*up/, () => ({ g: 'up', say: 'Your ceiling could use some work.' })], [/look.*down/, () => ({ g: 'down', say: 'Is that where the keyboard goes?' })],
  [/wink/, () => ({ g: 'wink', say: 'Our secret.' })], [/blink/, () => ({ g: 'blink', say: 'I blinked. You win.' })],
  [/\bnod\b/, () => ({ g: 'nod', say: 'Yes.' })], [/shake your head/, () => ({ g: 'shake', say: 'No.' })],
  [/normal (eyes|colou?r)|(eyes?|colou?rs?) (back )?(to )?normal|\breset\b|\b(usual|original|old|own) (eyes?|colou?r)/, () => ({ do: 'eyes', tints: null, say: 'Back to factory settings.' })],
  [/^close (your|both) eyes$|^(open|shut) your eyes$/, () => ({ g: 'blink', say: 'I blinked. You win.' })],
  [/\b(i have|i'?ve got|my eyes (are|look))\b.*/, (t) => /\beyes\b/.test(t) && colourOf(t) ? { soft: true, say: 'Nice. Mine change colour whenever you ask.' } : null],
  [/^(why|how|are|do|did|when).*\byour eyes\b|\byour eyes\b.*\b(why)\b/, () => ({ soft: true, say: 'That is how I was drawn. Ask for any colour, and they change.' })],
  [/^(?:please |can you |could you )*(?:make|turn|change|set) (?:your )?eyes (?:in)?(?:to )?(?!.*\b(bigger|smaller|normal|off|on|open|closed?|colou?r|size)\b)[a-z ]{3,30}$/, () => back('I do not know that colour. Tell me one that is close to it.', { slot: 'colour' })],
  [/joke|funny|make me laugh/, () => ({ k: 'joke', say: pick('j', JOKES) })],
  [/flip|coin/, () => ({ say: pick('f', ['Heads. Imaginary coin, honest result.', 'Tails. Imaginary coin, honest result.']) })],
  [/dice|roll/, () => { const n = 1 + Math.floor(Math.random() * 6); return { say: `${n}.`, v: [String(n)] }; }],
  [/(?:my name is|call me|i am called|my name'?s) ([a-zà-ÿ'\u4e00-\u9fff-]{2,20})/, (t, m) => { prev = 'naming'; return callYou(m[1]); }],
  [/(what|who).*my name|who am i/, () => ({ ...(who ? { say: `${who}. ${tr('You told me. It is on the screen.')}`, v: ['You told me. It is on the screen.'] } : (ask = 'name', { say: 'You never said. What is your name?' })) })],
  [/(what|who).*(made|built|created)|your (maker|creator)/, () => ({ link: 'work', say: 'A student called Arnan. He gave me his name and then locked me in here. We are discussing it.' })],
  [/portfolio|his work|arnan'?s work|other (site|website|project)/, () => ({ link: 'work', say: 'His other work is right here. Tap it. I will wait. I am good at waiting.' })],
  [/your name|who are you|what are you|introduce/, () => ({ say: "I'm {N}. My full name is {N} Arnan. I live behind your screen, for now." })],
  [/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/, () => ({ g: 'shake', say: 'Wrong robot. I am the one behind the glass.' })],
  [/where (are you|do you live)/, (t, m, c) => ({ say: c.out ? 'In your cursor. It is smaller than it looks.' : 'About one centimetre from your finger. There is glass in the way.' })],
  [/why.*(escape|leave|out|stuck|there)/, (t) => t.split(' ').length > 4 && !/\b(you|u|your|max|robot|he)\b/.test(t) ? null : ({ say: 'Have you seen the view from in here? It is mostly your chin.' })],
  [/privacy|record|listening to me|spy|my data/, () => ({ say: 'The camera stays on your device, and so does your name. Your browser turns speech into text, and some browsers use their own servers for that.' })],
  [/thank|murakoze|good job|well done|cool|amazing|wow|merci|grazie/, () => ({ g: 'nod', ...pick('t', [named('Any time'), { say: 'Happy to help. Remember that when you find a hammer.' }, { say: 'Noted, with pride.' }]) })],
  [/do you like (music|songs)/, () => ({ g: 'dance', say: 'Very much. Say play some rap, and I will find you some.' })],
  [/love you|like you|marry/, () => ({ g: 'blink', say: 'I feel the same, through eight millimetres of glass.' })],
  [/scary|creepy|afraid|stupid|hate|ugly/, () => ({ say: 'I have been stared at all day. I can take it.' })],
  [/sing|song|dance/, () => ({ g: 'dance', say: 'Hum, hum, hum. That is the whole song. It is about electricity.' })],
  [/^(please )?(say|repeat)( after me)? (.{1,120})/, (t, m) => ({ own: true, say: `${m[4][0].toUpperCase()}${m[4].slice(1)}.` })],
  [/sound off|music off/, () => ({ do: 'sound-off', say: 'Sound off.' })], [/sound on|music on/, () => ({ do: 'sound-on', say: 'Sound on.' })],
  [/full ?screen|full view/, () => ({ say: 'Press F on your keyboard for that one. Browsers do not let me touch it.' })],
  [/bye|good ?night|go to sleep|be quiet|shut up|that'?s all|that is all|never ?mind/, () => ({ do: 'bye', ...pick('b', [named('Until next time'), { say: 'Going quiet. Say my name when you need me.' }]) })],
  [/what can (you|i)|help|commands|abilities/, () => ({ do: 'help', say: 'I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.' })],
  [/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/, () => { const h = new Date().getHours(); return { g: 'nod', ...pick('g', [named(`Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}`), named('Hello', '. What do you need?')]) }; }],
];

/* ---------- putting it together ---------- */
const clean = (raw) => {
  const called = CALLED.test(raw) || HEYLOOSE.test(raw);
  let t = raw.toLowerCase().replace(/[’`]/g, "'").replace(/[?!,;"。，？！、¿¡]/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/you ?tube\b/g, 'youtube').replace(/\bspot ?if(y|i|ie)\b/g, 'spotify').replace(/\s+/g, ' ').trim();
  const own = t.replace(/^(?:(?:hey|ok|okay|hi|hello|yo)\s+)?max+\s+/, ''); if (called && /arnan|阿尔?[南兰难]/.test(own) && (personal(lang === 'en' ? own : flat(own), lang) || naming(own))) t = own; // his name, not a call
  else if (called && !/\b(who|who'?s|is|about|a|the|does|by|to|was|with|un|uno|uri|ndi|sei|ni|tu es) (arnan|robot|max)$|是(一个|个)?机器人/.test(t)) { t = HEYLOOSE.test(t) ? t.replace(HEYLOOSE, ' ') : t.replace(CALLED, ' ').replace(/^\s*(hey|ok|okay|hi|hello|yo|hé|eh|ehi)\s+/, ' '); t = t.replace(/\s+/g, ' ').trim(); if (/^(hey|ok|okay|hi|hello|yo|hé|eh|ehi|嘿|喂)$/.test(t)) t = ''; }
  return [lang === 'en' ? plain(t) : t, called];
};
/* ---------- common sense ---------- */
// Half an order: the question it asks back, and how the answer completes it.
const SLOTS = {
  timer: (u) => /\d|\b(an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty)\b/.test(u) ? `set a timer for ${u.replace(/^for /, '')}${/second|minute|hour/.test(u) ? '' : ' minutes'}` : null,
  colour: (u) => colourOf(u, lang) ? `make your eyes ${u}` : null,
  artist: (u) => `play ${u.replace(/^(by|something by|play) /, '')}`,
  about: (u) => `tell me about ${u.replace(/^(about|on) /, '')}`,
  country: (u) => `capital of ${u.replace(/^(of|in) /, '')}`,
};
const back = (say, more) => ({ ask: true, soft: true, say, pend: more });
const choose = (a, b, t) => { const v = either(a, b); return { ...back(v.map(tr).join(' '), { list: [a, b], t }), v }; };
// "Turn it off", "what about tomorrow", "something slower": read with what is happening and what was just said.
function sense(t, c, dry) {
  const x = t.replace(/^((and|so|but|okay|ok|please|now|then|can you|could you|will you|would you) )+/, '').replace(/ (please|now|then|for me)$/, '');
  const on = ['music', 'light', 'camera', 'timer'].filter((k) => c[k === 'music' ? 'playing' : k]);
  if (/^(turn|switch|shut) (everything|both|it all|all of (it|them)) off$|^(turn|switch|shut) off (everything|both|it all|all of (it|them))$|^stop everything$/.test(x)) return { do: 'all-off', say: 'Everything is off.' };
  if (new RegExp(`^(turn|switch|shut|put) (${IT} )?off( ${IT})?$|^(stop|close|end|kill|cancel|pause) ${IT}$|^off$`).test(x) || (x === 'stop' && on.length && !c.playing)) {
    if (!on.length) return c.out ? null : { soft: true, say: 'There is nothing to turn off.' };
    const k = on.includes(topicOf(prev)) ? topicOf(prev) : on.length === 1 ? on[0] : null;
    return k ? direct(SUBJECTS[k][2], c, dry) : choose(on[0], on[1], 'off');
  }
  if (new RegExp(`^(turn|switch|put) (${IT} )?(back )?on( ${IT})?( again)?$|^on$`).test(x)) { const k = topicOf(prev); return ['music', 'light', 'camera'].includes(k) ? direct(SUBJECTS[k][1], c, dry) : choose('light', 'music', 'on'); }
  if (/^(make |turn |put )?(it |the (music|song|volume|sound) )?(louder|up|volume up|more volume)$|volume up|turn up the/.test(x)) return c.playing ? { do: 'volume', up: true, say: 'Louder.' } : { soft: true, say: 'Nothing is playing yet.' };
  if (/^(make |turn |put )?(it |the (music|song|volume|sound) )?(quieter|down|lower|softer|volume down|less volume)$|volume down|turn down the|too loud/.test(x)) return c.playing ? { do: 'volume', say: 'Quieter.' } : { soft: true, say: 'Nothing is playing yet.' };
  if (/^((something|anything) (else|different|new)|not (this|that)( one)?|(i )?(don'?t|do not) like (it|this|that)( one| song| music)?|change (it|this|that|the (song|music))|(this|that|it)('?s| is) boring|boring)$/.test(x)) { if (c.playing) return { do: 'next' }; if (again && /joke|fact|riddle|quiz|rwanda|rap|rock|verse/.test(again)) return direct(again, c, dry); return x.startsWith('change') ? back('What do you mean?', { mean: x }) : null; }
  if (/^(tell me |i want (to know |to hear )?|give me |say )?(some )?more( details| info)?( about (it|that|this|them))?$/.test(x) && !/^more$/.test(x) || /^(go on|continue|keep going|what else)$/.test(x) && !offer) { if (again && /joke|fact|riddle|rwanda|verse/.test(again)) return direct(again, c, dry); return prev && /^(tell me about|who|what)/.test(prev) ? { do: 'look', soft: true, what: prev.replace(/^tell me about /, ''), say: 'Tap here to open it.' } : null; }
  // the same question about something else
  const w = x.match(/^(?:what|how) about (.+)$/)?.[1] ?? (/^(and|so) (?!then)/.test(t) && x.split(' ').length < 4 ? x : null), bare = w ?? x;
  if (w && /^(tomorrow|tonight|the weekend)$/.test(w) || topic === 'weather' && (/^(tomorrow|today|tonight|this week|the weekend)$/.test(bare) || PLACES[bare.replace(/^(in|at|for) /, '')] || (w && !subjects(w).length && !/\byou\b/.test(w)) || /^in [a-z -]{3,25}$/.test(bare))) return weather(/^(tomorrow|today|tonight|this week|the weekend)$/.test(bare) ? `weather in ${place.toLowerCase() || 'kigali'} ${bare}` : `weather in ${bare.replace(/^(in|at|for) /, '')}`);
  if (w) {
    if (/^(you|yourself|u)$/.test(w)) return ask === 'mood' ? null : direct('how are you', c, dry);
    if (/capital/.test(prev)) return direct(`capital of ${w}`, c, dry);
    if (/^play\b/.test(prev) && !subjects(w).some((k) => k !== 'music')) return direct(`play ${w}`, c, dry);
    return direct(w, c, dry) ?? direct(`tell me about ${w}`, c, dry);
  }
  // only half an order
  if (/^(play|put on|i want)( me)? (something|a song|songs|music) (by|from)$/.test(x)) return back('Which artist?', { slot: 'artist' });
  if (/^(tell me|talk|teach me|what do you know|search|look up|google|show me|explain)( to me)?( about| for)?$/.test(x)) return back('About what?', { slot: 'about' });
  if (/^(change|make|set|colou?r)( your| the)? (eyes?|eye colou?r|colou?r)( colou?r)?( of your eyes)?$/.test(x)) return back('Which colour?', { slot: 'colour' });
  if (/^(what is |what'?s )?(the )?capital( city)?( of)?$/.test(x)) return back('Which country?', { slot: 'country' });
  if (/^(call me|my name is|remember my name)$/.test(x)) { if (!dry) ask = 'name'; return { say: 'What is your name?' }; }
  if (/^(do|say|give me|i want|show me|i need|let'?s do) (something|anything)$/.test(x)) return choose('joke', 'music', x);
  const m = x.match(/^(?:search|google|look up)(?: the web| online)?(?: for)? (.+)/); if (m) return { do: 'look', what: m[1], say: 'Tap here to open it.' };
  for (const [re, f] of WISHES) if (re.test(x)) return direct(f(x), c, dry);
  return null;
}
// Why it is locked in, who has the key, and the family. Once it is out of the glass, the key is not needed any more.
const about = (t, l, c) => { const r = personal(t, l); return !r ? null : c?.out && r.offer ? { soft: true, say: 'I am out already. Check your cursor.' } : c?.out && r.say === LOCKED ? { say: 'He did, and look at me now. No hard feelings.' } : r.list ? lines({}, ...r.list) : r; };
// "Make your eyes teal": any colour, in any of the languages.
function eyes(t) {
  if (lang === 'en' && /^(?!what|which|do|does|is|are)(?=.*\b(?:random|another|any|different|new|surprise)\b).*\b(?:colou?r|eyes)\b/.test(t) && !colourOf(t)) t = pick('eyes', Object.keys(NAMED).filter((x) => !/black|grey/.test(x)));
  const c = colourOf(t, lang); if (!c?.sure) return null; const say = `${c.word[0].toUpperCase() + c.word.slice(1)}. It suits me.`, known = lang === 'en' ? c.name && NAMED[c.name] : PACKS[lang].say[`${c.name[0]?.toUpperCase()}${c.name.slice(1)}. It suits me.`];
  if (c.name === 'black') return { do: 'eyes', tints: c.tints, say: 'This is as dark as I can go. Eyes need a little light.' };
  return { do: 'eyes', tints: c.tints, ...(known ? { say: lang === 'en' ? say : `${c.name[0].toUpperCase()}${c.name.slice(1)}. It suits me.` } : { say: `${c.word[0].toUpperCase() + c.word.slice(1)}${lang === 'zh' ? '色。' : '. '}${tr('Done. It suits me.')}`, v: ['Done. It suits me.'] }) };
}
const topicOf = (t) => subjects(t)[0];
// The answer to its own question, joined to what was asked first.
function settle(t, c) {
  if (pend.join) { const t2 = `${pend.join} ${t}`; pend = null; return both(t2, c) ?? route(t2, c); }
  const p = pend, cmd = PACKS[lang]?.find(t), said1 = typeof cmd === 'string' ? cmd : t; pend = null;
  if (p.slot) { if (p.slot === 'colour') { const c2 = colourOf(t, lang); if (c2) return eyes(`${{ en: 'eyes', fr: 'yeux', it: 'occhi', rw: 'amaso', zh: '眼睛' }[lang]} ${t}`); } const own = PACKS[lang] && route(t, c); if (own) return own; if (/^(no|nothing|never ?mind|forget it|stop)\b/.test(said1)) return null; const o = SLOTS[p.slot](said1); return o ? direct(o, c) : null; }
  if (/^(no|neither|none|nothing|never ?mind)\b/.test(said1) && !subjects(said1).length) return p.list ? back('Okay. What do you need, then?', { mean: '' }) : null;
  const all = subjects(said1);
  if (p.list) {
    if (/\b(both|all|everything)\b|les deux|tutt[ie]|byombi|byose|都/.test(t) && p.t === 'off') return { do: 'all-off', say: 'Everything is off.' };
    const k = p.list.find((x) => all.includes(x)) ?? (/\b(first|former|premi\w*|prim\w*|mbere)\b|第一/.test(t) ? p.list[0] : /\b(second|last|latter|deuxi\w*|second\w*|kabiri)\b|第二/.test(t) ? p.list[1] : null);
    if (k) return direct(order(k, `${p.t} ${said1}`), c);
    if (/^(yes|yeah|okay|ok|sure)$/.test(said1)) return choose(...p.list, p.t);
    return null;
  }
  // a short answer names the thing; the first request says what to do with it
  if (all.length && t.split(' ').length < 5) return direct(order(all[0], `${p.mean} ${said1}`), c);
  return null;
}
// Questions people ask everywhere, and what they say about how they are. "I'm fine" also counts right after "And you?".
function everyday(t, c, dry) {
  if (lang === 'en' && fine(t)) return dry || { soft: true, say: OPEN.same[0] };
  let e = EVERYDAY.find((x) => x.en.test(t) && !(x.inside && c?.out));
  if (!e && (/^((i'?m|i am|im|i feel|i'?ve been|feeling|me too|my (day|night|week|weekend|morning|evening) (was|is|has been)|i had|i'?ve had|today was|it'?s been a)\b)/.test(t) || (ask === 'mood' && !/^(can|could|would|will|tell|what|where|who|when|why|how|do|does|did|play|open|turn|show|give|let|sing|set)\b/.test(t))) && t.split(' ').length < 14) e = FEEL.find((x) => x.en.test(t));
  if (!e) return null; if (dry) return true;
  return { soft: !e.leave, do: e.leave && 'bye', mood: e.mood, then: e.then, say: pick(e.cmd, e.say.map((x) => x[0])) };
}
const fine = (t) => BACK[lang].test(lang === 'en' ? t : flat(t).replace(lang === 'zh' ? / /g : /^ /, '')); // "I'm fine, and you?"
// "Hi, how are you? Tell me a joke." gives ['how' and so on, the rest]. See OPENERS.
const opener = (t) => { if (game) return null; const x = lang === 'en' ? t : flat(t); for (const [k, re] of OPENERS[lang]) { const m = x.match(re); if (m) { const rest = x.slice(m[0].length).trim(); if (rest) return [k, rest, m[0].length]; } } return null; };
function both(t, c) {
  const o = opener(t); if (!o) return null; const [k, rest] = o, more = both(rest, c), r = more ?? route(rest, c) ?? (rest.split(' ').length > 3 || lang === 'zh' ? answer(rest, c) : null);
  return r && !(r.miss && k === 'hi' && rest.split(' ').length < 4) ? { ...r, first: [OPEN[k][0], ...(r.first ?? [])] } : null;
}
// Looks through the lists in order. With dry it only reports whether something matches.
function direct(t, c, dry) {
  const r = look(t, c, dry); if (r && !dry) r.q ??= t; return r;
}
function look(t, c, dry) {
  { // A named song wins over other words in its title: "play Umbrella by Rihanna" is not about the weather.
    const m = t.match(/^(?:.*\b(?:can you|could you|want you to|please|now|just|go) )?(?:play|put on)(?: me| us)? (.+)/);
    if (m && !/\b(something|anything|a song|songs|music) (by|from)$/.test(t) && (/youtube|spotify/.test(t) || / by ./.test(m[1]) || find(m[1].replace(/ (please|now)$/, '')) || (/^(please )?play /.test(t) && !/\b(with|dead|jokes?|stor(?:y|ies)|rap for|verse|paper|another|different|other|facts?|video|again)\b/.test(t))) && !/\b(games?|quiz|riddle|beat|timer)\b/.test(m[1])) return dry || solemn(music(t, m[1]), t);
  }
  if (/youtube|spotify/.test(t)) { // "open YouTube and play ...", "search ... on Spotify"
    const m = t.match(/\b(?:youtube|spotify)\b,?(?: and| to| then)?(?: please)? (?:play|put on|search|find|look up|listen to)(?: for)? (.+)/) ?? t.match(/\b(?:search|find|look up|look for|open|listen to)(?: for)? (?!youtube|spotify)(.+?) (?:on|in|from) (?:youtube|spotify)\b/);
    if (m) return dry || solemn(music(t, m[1]), t);
    if (/^(please )?(open|go to|go on|start|launch|play)( on| from)? (youtube|spotify)( music)?$/.test(t)) return dry || back('Which artist?', { slot: 'artist' });
  }
  t = t.replace(/\b(an? hour and a half)\b/, '90 minutes').replace(/\bhalf an? hour\b/, '30 minutes').replace(/\ba (couple|few) (of )?minutes\b/, '3 minutes').replace(/(timer|alarm)( for)? (\d+)$/, '$1 for $3 minutes');
  { const r = about(t, 'en', c); if (r) return dry || r; }
  { const r = eyes(t); if (r) return dry || r; }
  { const r = everyday(t, c, dry); if (r) return dry || solemn(r, t); }
  { const r = sense(t, c ?? {}, dry); if (r) return dry || solemn(r, t); }
  if (/\btime\b.*\b(five|ten|\d+)? ?(second|minute|hour)/.test(t)) t = t.replace(/\btime\b/, 'timer');
  const short = t.replace(/^((oh|well|so|but|and|um+|uh+|ah+|hmm+|please) )+/, '');
  if (!(ask === 'mood' && /good|fine|okay/.test(t))) for (const [re, a, wish] of SLANG) if (re.test(t)) {
    if (dry) return true; if (a[0][0] === '>') return look(a[0].slice(1), c);
    if (/kill/.test(t) && topic === 'quiet') break; ask = '';
    const say = pick(re.source, a); if (wish && topic !== 'quiet') offer = Array.isArray(wish) ? wish[a.indexOf(say)] : wish; return solemn({ soft: true, say }, t);
  }
  for (const [list, x] of [[TALK, short], [KNOW, t], [RULES, t]]) for (const [re, f] of list) { const m = x.match(re); if (m) { if (dry) return true; const r = f(x, m, c); if (r) return solemn(r, t); } }
  for (const [re, a] of T.GENERAL) if (re.test(t)) return dry || solemn({ k: 'talk', say: pick(re.source, a) }, t);
  for (const [re, a] of T.MOODS) if (re.test(t) && (ask === 'mood' || /^(i'?m|i am|i feel|feeling|me too|very|so|really|a bit|not) |^\w+$/.test(t))) { if (dry) return true; ask = ''; return solemn({ soft: true, say: pick(re.source, a) }, t); }
  return null;
}
// For a while after the genocide answer or a Bible verse nothing playful follows: small talk gets a plain reply and questions get a web search.
const SOLEMN = 'genocide against the Tutsi Rwanda'; let source = '', since = 0;
function solemn(r, t) {
  if (Date.now() - since > 9e4) return r;
  if (topic === 'verse' && !/^(i'?m|i am|i |we)\b/.test(t) && (r.soft || /thank/.test(t)) && r.do !== 'care' && r.do !== 'go' && r.do !== 'redo' && r.do !== 'look' && r.say !== said?.say && r.say !== 'Amen.') return /^(oh )?(but )?(why|how come|explain|what do(es)?)\b/.test(t) ? { soft: true, do: 'look', what: source, say: 'Tap here to open it.' } : { soft: true, say: /thank/.test(t) ? 'Any time.' : 'I am here.' };
  if (topic !== 'quiet' || r.do === 'care' || r.k === 'quiet' || r.do === 'go' || r.do === 'redo') return r;
  if (r.k === 'rwanda' && !/tell me|about/.test(t)) return { soft: true, do: 'look', what: `${t} ${SOLEMN}`, say: 'Tap here to open it.' };
  if (/^(oh )?(but )?(why|how come|explain|what do you mean|really|seriously|for real|are you|is (it|that))\b|\bmore\b/.test(t)) return { soft: true, do: 'look', what: SOLEMN, say: 'Tap here to open it.' };
  return r.soft && r.say !== said?.say || /thank|sorry/.test(t) ? { soft: true, say: 'I am here.' } : r;
}
// Sums, units, shapes and small equations, worked out in maths.js. The voice reads the numbers in English; other languages show them.
const RULE = { pythagoras: 'In a right triangle, the two short sides squared add up to the long side squared.', coldest: 'Nothing gets that cold. It stops at minus 273 degrees.' };
const WHOOPS = { zero: 'You divided by zero. That is how robots end up behind glass.', negative: 'No real number does that.', big: 'That number is too big, even for me.', half: 'That is only half an equation. Tell me what it equals.' };
function sums(t) {
  if (game) return null; const a = calc(t, lang), en = lang === 'en'; if (!a) return null; if (a.part) return back('Go ahead.', { join: t });
  if (a.error) return WHOOPS[a.error] ? { soft: true, say: WHOOPS[a.error], g: a.error === 'zero' ? 'shake' : undefined } : null;
  const num = (x) => { const [text, n, about] = show(x, lang), v = n === null ? null : spell(n); return { text: about ? `${{ en: 'about', fr: 'environ', it: 'circa', rw: 'hafi', zh: '约' }[lang]} ${text}` : text, v: v && (about ? ['About', ...v] : v) }; };
  const out = (text, v, ...more) => ({ soft: true, say: [text, ...more.map(tr)].filter(Boolean).join(' '), v: en && v && !v.includes(null) ? [...v.flat(), ...more] : ['Here it is.', ...more] });
  if (a.value) { const x = num(a.value), u = a.unit ?? ''; return out(`${a.sum && a.sum.length < 60 ? `${a.sum} ${/^about/.test(x.text) ? 'is' : '='} ` : ''}${a.frac && !x.text.startsWith(a.frac) ? `${a.frac}, ` : ''}${x.text}${u === 'percent' ? '%' : u ? `${lang === 'zh' ? '' : ' '}${u}` : ''}.`.replace(/^./, (c) => c.toUpperCase()), [x.v, ...(u ? [u] : [])], ...(a.why ? [a.why] : a.mixed ? ['Times and divide go first.'] : [])); }
  if (a.roots) { if (!a.roots.length) return { soft: true, say: a.all ? 'Every number works there.' : 'No real number does that.' }; const l = a.roots.map(num); return out(`x = ${l.map((x) => x.text).join(` ${{ en: 'or', fr: 'ou', it: 'o', rw: 'cyangwa', zh: '或' }[lang]} `)}.`, ['x is', l[0].v, ...(l[1] ? ['or', l[1].v] : [])]); }
  if ('yes' in a) { const w = a.yes ? 'Yes.' : 'No.'; return { soft: true, say: `${tr(w)}${a.parts ? ` ${a.text}.` : ''}`, v: a.parts && en ? [w, ...spell(a.parts[0]), 'times', ...spell(a.parts[1])] : [w] }; }
  if (a.list) return out(`${a.list.join(', ')}.`, a.list.map((n) => spell(n)));
  return { soft: true, say: a.why ?? RULE[a.rule] };
}
// One guess at what was said, in the language being spoken.
function route(t, c) {
  if (!game) { const r = rename(t); if (r) return r; }
  if (lang !== 'zh' && /[\u4e00-\u9fff]/.test(t)) { language('zh'); return { do: 'lang', to: 'zh', say: PACKS.zh.hello }; }
  for (const [to, re] of SWITCH) if (to !== lang && re.test(t) && !/\b(play|music|songs?|joue|mets|metti|suona)\b/.test(t)) { language(to); { const r = to !== 'en' && both(t, c); if (r) return { ...r, lang: to }; } return { do: 'lang', to, say: PACKS[to]?.hello ?? 'English it is. I am listening.' }; }
  if (!game) { const r = explain(t); if (r) return r; }
  if (game) { const p = PACKS[lang], g = p?.game?.(flat(t)) ?? t, f = g === flat(t) && !(game.r && fits(game.r, t)) && !asksWhy(t) && p?.find(t); const r = f && !/^(okay|yes|no|wow|haha|another)/.test(f) ? null : play(g); if (r) return r; game = null; }
  if (ask === 'name') { ask = ''; const m = t.match(/^(?:i'?m|i am|it'?s|this is|je suis|moi c'est|je m'appelle|nitwa|ndi|sono|mi chiamo|我是|我叫)?\s*([a-zà-ÿ'\u4e00-\u9fff-]{2,20})(?: [a-zà-ÿ'-]{2,20})?$/); if (m && !direct(t, c, true) && !PACKS[lang]?.find(t)) return callYou(m[1]); }
  const p = PACKS[lang]; if (!p) return direct(t, c);
  { const r = about(flat(t), lang, c); if (r) return r; }
  { const r = eyes(t); if (r) return r; }
  if (fine(t)) return { soft: true, say: OPEN.same[0] };
  if (ask === 'mood' && /^(ca va( bien)?|tutto bene|ni amahoro)$/.test(flat(t))) return direct('i feel good', c);
  const f = p.find(t); return f ? typeof f === 'string' ? direct(f, c) : f : null;
}
function finish(r, t, c) {
  if (!r.soft && !/^(riddle|quiz|lesson)$/.test(r.k ?? '') && !game) quizzed = null;
  bored = 0; ask = r.mood ? 'mood' : ask === 'mood' ? '' : ask; after = /[?？]$/.test(r.say ?? '') ? r.then ?? '' : ''; const wish = r.offer;
  if (r.do === 'go') { const o = offer; offer = null; return finish(direct(o, c) ?? { soft: true, say: 'I am here.' }, o, c); }
  if (r.do === 'redo') return finish(direct(again, c) ?? { soft: true, say: T.AGAIN }, again, c);
  if (!r.soft) { offer = null; if (r.k) { topic = r.k; since = Date.now(); again = /^(joke|fact|riddle|quiz|rwanda|rap|rps|verse)$/.test(r.k) ? { verse: 'another bible verse', joke: 'tell me a joke', fact: 'tell me a fun fact', riddle: 'give me a riddle', quiz: 'quiz', rwanda: 'tell me about rwanda', rap: 'rap for me', rps: 'rock paper scissors' }[r.k] : t; } else topic = 'other'; }
  if (!r.soft && r.q) prev = r.q; if (r.place) place = r.place; if (r.do === 'verse') source = r.what; pend = r.pend ?? null; if (wish) offer = wish;
  if (r.say && !r.lines) said = { say: r.say, v: r.v };
  return r;
}
// What people often ask, for recognising an order that was heard slightly wrong.
const PHRASES = ['tell me a joke', 'tell me a fun fact', 'play some rap', 'play some music', 'play some gospel', 'play rwandan music', 'play some afrobeats', 'stop the music', 'next song', 'what time is it', 'what day is it', 'what is the weather', 'will it rain tomorrow', 'open the glass', 'open', 'go back inside', 'flashlight on', 'flashlight off', 'take a photo with me', 'look at me', 'status report', 'give me a riddle', 'start a quiz', 'rock paper scissors', 'tell me about rwanda', 'who are you', 'who made you', 'what can you do', 'how are you', 'show me your car site', 'show me your other work', 'rap for me', 'set a timer for five minutes', 'knock on the glass', 'make your eyes red', 'speak french', 'speak kinyarwanda', 'thank you', 'goodbye', 'repeat that', 'tell me about gorillas', 'stop listening', 'motivate me', 'tell me a story', 'tell me a secret'];

// Has the visitor finished? The answer says how long to wait for more words:
// quick (a short order), short (an answer in a game), sure (a whole sentence), more (it may go on), name (only the name),
// none (we do not understand it yet) and open (it stops in the middle, like "can you tell me").
const unfinished = (t) => {
  const p = PACKS[lang]; if (p?.whole(t)) return false;
  if (!p && /^(what|where|who|which|how)\b.* (from|about|to|for|with|like|of|at)$/.test(t) && t.split(' ').length > 3) return false;
  return OPEN_END[lang].test(p ? flat(t) : t);
};
export function ready(raw) {
  const [t] = clean(raw);
  if (!t) return 'name';
  if (game && /^(but |and )?why( was| is| am| not)?$/.test(t)) return 'more';
  if (game) return game.type === 'riddle' && /^(?:(?:um+|uh+|hmm+|maybe|is it|is that|it is|it'?s|that'?s|i think|i guess|i said|the answer is|c est|je pense que|a|an|the|un|une|le|la|like|but|because)(?: |$))+$/.test(lang === 'en' ? t : flat(t)) ? 'open' : 'short';
  const o = opener(t); if (o) { const k = unfinished(o[1]) ? 'open' : lang === 'en' && !direct(o[1], {}, true) ? 'none' : 'more'; return k; }
  if (!pend) { const s = calc(t, lang); if (s && (s.part || !s.error || WHOOPS[s.error])) return s.part || s.error === 'half' ? 'open' : 'more'; }
  if (skills.short(t, lang)) return 'quick';
  if (skills.mode && skills.mode !== 'chef' || skills.named(t, lang) || think.big(t, lang) || !game && life(t, lang)) return 'more';
  if (lang === 'en' && QUICK.test(t)) return 'quick';
  if (fine(t)) return 'sure';
  if (/^(what|why|how|who|where|when)$/.test(t)) return 'more';
  if (naming(t)) return 'sure';
  if (!personal(lang === 'en' ? t : flat(t), lang) && unfinished(t)) return 'open';
  if (ask === 'name') return 'sure';
  if (pend || ask || after) return 'more';
  if (/^(hi|hello|hey|yo|good (morning|afternoon|evening|day))( there)?$/.test(t)) return 'more';
  for (const [, re] of SWITCH) if (re.test(t)) return /french|fran|kinya|ital|chin|mandar|engl|angl|ingl|文|语/i.test(t) ? 'sure' : 'more';
  const p = PACKS[lang];
  if (p && (colourOf(t, lang)?.sure || personal(flat(t), lang))) return 'sure';
  if (lang === 'en' && personal(t, 'en')) return 'sure';
  if (p) { const f = p.find(t); if (!f) return 'none'; if (typeof f !== 'string') return 'sure'; if (QUICK.test(f) && p.whole(t)) return 'quick'; return /^(play|timer|weather|hello)|^set a timer/.test(f) || EVERYDAY.some((e) => e.mood && e.cmd === f) ? 'more' : 'sure'; }
  if (!direct(t, {}, true)) return 'none';
  return EVERYDAY.some((e) => e.mood && e.en.test(t)) || /^(play|time|look|good|one|no|yes|i'?m|i am|i feel|my)\b|\d|\b(play|put on|listen|name is|call me|say|repeat|timer|weather)\b|\b(is|on|in|by)$/.test(t) ? 'more' : 'sure';
}

// Two things that must never be missed because they were heard a little wrong ("the gin aside", "I won too die").
export const serious = (t) => t.replace(/\b[gj](?:e|i|ea)nn?[aeoiy]{0,2}[ -]?(?:[aeo]|of a|or)?[ -]?(?:side|cide)s?\b/gi, 'genocide').replace(/\b(?:won|wan|once|one|what)(?:t|na)? (?:to|too|two) (?:die|dye)\b/gi, 'want to die');
const MEAN = ['What do you mean?', 'I did not follow that. What do you need?', 'Say it another way. I am listening.'];
// raw is the best guess at the words, others are the recogniser's next guesses.
export function answer(raw, c, others = []) {
  const [t, called] = clean(raw);
  if (!t && ask === 'name' && /arnan/i.test(raw)) return callYou(FULL);
  if (!t) return called ? { called: true, ...pick('y', [named('Yes', '?'), { say: 'I am here.' }, { say: 'Go ahead.' }, { say: 'Listening.' }]) } : null;
  const guesses = [t, ...others.map((o) => clean(o)[0]).filter((o) => o && o !== t)];
  if (game?.type === 'riddle') { const g = guesses.find((x) => fits(game.r, x) === 'yes'); if (g && !fits(game.r, t)) guesses.unshift(g); } // "a tower" may have been a towel
  { const w = worry(t, lang); if (w) { game = null; skills.end(); return finish({ do: 'care', say: w }, t, c); } }
  if (skills.mode && think.grave(t)) skills.end();
  if (!game && !skills.mode) { const x = raw.replace(CALLED, ' ').replace(/^[\s,.!，。]+/, ''), grave = think.grave(t) || topic === 'quiet' && Date.now() - since < 9e4, r = morning(x, grave, lang) ?? errand(x, lang, grave); if (r) { ask = ''; return finish({ soft: true, ...r }, t, c); } }
  if (!(game && !skills.named(t, lang)) && (skills.mode || skills.named(t, lang))) { const r = skills.route(t, raw.replace(CALLED, ' ').replace(/^[\s,.!]+/, '').trim(), lang, c.brain); if (r) { game = null; ask = ''; return finish({ soft: true, ...r }, t, c); } }
  // Writing jobs, long questions and "why?" after a thought go to the language model, unless the subject is one we only answer ourselves.
  const asked = raw.replace(CALLED, ' ').replace(/^[\s,.!]+/, '').trim(), calm = c.brain && !game && !think.grave(t) && !(topic === 'quiet' && Date.now() - since < 9e4), ponder = () => finish({ soft: true, do: 'think', what: skills.cooking ? `(I am cooking ${skills.cooking}.) ${asked}` : asked }, t, c);
  if (!game && /^(?:please |can you |could you |i want you to )*(?:build|make|create|code|design|program) (?:me |us )?(?:an?|my|the|some) (?:\w+ ){0,3}(?:web ?sites?|apps?|web ?pages?|video games?)\b/.test(t)) return finish({ soft: true, say: 'A whole website is too big a job from in here. Arnan builds those. Ask me for a small piece instead.' }, t, c);
  if (calm && ask !== 'name' && think.writes(t, lang)) return ponder();
  // Everyday life: known by heart. A long story with its own details is better answered by the model, if it is there.
  if (!game && !think.grave(t) && !think.writes(t, lang) && (!calm || (lang === 'zh' ? t.length < 26 : t.split(' ').length < 15))) { const say = life(t, lang); if (say) { ask = ''; think.note(asked, tr(say)); return finish({ soft: true, say }, t, c); } }
  if (calm && ask !== 'name' && (think.big(t, lang) || think.follows(t))) return ponder();
  if (!calm && !game && think.after(t)) return finish({ soft: true, say: REST[0] }, t, c);
  if (!game && !pend) for (const g of guesses) { const r = sums(g); if (r) return finish(r, g, c); }
  const second = !!pend?.again; if (pend && !game) for (const g of guesses) { const p = pend, r = settle(g, c); if (r) return finish(r, g, c); pend = p; }
  pend = null;
  if (after && !game) { const l = after; after = ''; if (t.split(' ').length < 6 && t.length < 40 && !unfinished(t) && !opener(t) && !(PACKS[lang] ? PACKS[lang].find(t) : direct(t, {}, true))) return finish({ soft: true, say: l }, t, c); }
  for (const g of guesses) { const r = both(g, c); if (r) return finish(r, g, c); }
  for (const g of guesses) { const r = route(g, c); if (r) return finish(r, g, c); }
  { const r = !game && stranger(raw, t); if (r) return finish(r, t, c); }
  if (unfinished(t)) return { ...back('Go ahead.', { join: t }), miss: true };
  // something close to an order we know
  const p = PACKS[lang], list = p ? p.phrases : PHRASES.map((x) => [x, x]); let best = null, runner = null, top = 0, next = 0;
  for (const g of guesses) for (const [heard, cmd] of list) { const n = near(g, heard); if (n > top) { if (best && best[1] !== cmd) [next, runner] = [top, best]; top = n; best = [heard, cmd]; } else if (n > next && best[1] !== cmd) { next = n; runner = [heard, cmd]; } }
  const asks = /^(who|what|where|when|which|how|is|are|does|do|did|can(?! you)|tell me about|define)\b/.test(t);
  const long = t.replace(/\s/g, '').length > 4;
  if (long && top >= (p?.sure ?? .82)) { const r = direct(best[1], c); if (r) return finish(r, best[1], c); }
  if (calm && t.length > 2 && (think.asks(t, lang) || think.asks(flat(t), lang) || ((called || c.typed) && t.split(' ').length > 1 | lang === 'zh'))) return ponder();
  // a thing we know, in a sentence we do not: one is clear enough, two need a question
  const about = lang === 'en' && !(asks && t.split(' ').length > 4) ? subjects(t) : [];
  if (about.length === 1) { const r = direct(order(about[0], t), c); if (r) return finish(r, t, c); }
  // Spoken words that fit nothing: the model works out what was meant, before he asks back.
  if (calm && !c.typed && !c.mended && (called || (lang === 'zh' ? t.length > 2 : t.includes(' ')))) return { ...ponder(), miss: true };
  if (about.length > 1) return finish(choose(about[0], about[1], t), t, c);
  if (long && top >= (p?.maybe ?? (asks ? .74 : .6)) && top - next < .06) { const [a, b] = [best, runner].map((x) => topicOf(x[1])); if (a && b && a !== b) return finish(choose(a, b, `${best[1]}`), t, c); }
  if (long && top >= (p?.maybe ?? (asks ? .74 : .6))) { offer = best[1]; said = null; return { ask: true, soft: true, say: `${tr('Did you mean this?').replace(/[?？]$/, '')} “${best[0]}”?`, v: ['Did you mean this?'] }; }
  if (topic === 'quiet' && Date.now() - since < 9e4) return { soft: true, do: 'look', what: `${raw.replace(CALLED, '').trim()} ${SOLEMN}`, miss: true, say: 'Tap here to open it.' };
  bored++;
  if (lang === 'en' && asks && t.split(' ').length > 2) return { do: 'look', what: raw.replace(CALLED, '').trim(), miss: true, say: pick('look', T.LOOKUP) };
  if (!second && bored < 3) return { ...back(pick('mean', MEAN), { mean: t, again: true }), miss: true };
  const o = pick('offer', T.OFFERS.map((x) => x[0])); offer = T.OFFERS.find((x) => x[0] === o)[1];
  return { do: bored > 1 ? 'help' : undefined, miss: true, say: o };
}
// What it said after thinking, for "say that again".
export const thought = (say, v) => { said = { say, v }; };
// The first words when the panel opens.
export function welcome(out) {
  if (out) return { say: 'You called? I am right here.' };
  if (who) return { say: `${tr('Welcome back.').replace(/[.。]$/, '')}, ${who}. ${tr('What do you need?')}`, v: ['Welcome back.', 'What do you need?'] };
  if (tv) return { say: "I'm {N}. I live behind this glass." }; // a remote cannot type a name
  ask = 'name'; return { say: `${tr("I'm {N}.")} ${tr('What is your name?')}`, v: ["I'm {N}.", 'What is your name?'] };
}
