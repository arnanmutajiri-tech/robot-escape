// The coach: a week of training and a day of food from age, height, weight and goal. Everything is worked out here, on the visitor's device:
// nothing is kept or sent. The limits come from the World Health Organization (activity by age), the CDC (healthy weight, slow loss) and the
// ACSM and ISSN position stands (sets, repetitions, protein). Under 18 there is no weight, no loss, no gym load: only movement and good meals.
import { MOVES, show } from './moves.js';
import { RECIPES } from './recipes.js';
import { sheet, el } from './sheet.js';
import { COACH as X, MEALS } from './skilltext.js';

const flat = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’-]/g, ' ');
const WANT = {
  en: /\b(?:(?:work ?out|gym|fitness|training|exercise|body|sports?|meal|diet|food|muscle)s? (?:plan|routine|schedule|program\w*|timetable)|(?:build|gain|grow|get|put on) (?:my |some |more |big |bigger )?(?:muscles?|abs|biceps|mass)|building muscles?|(?:get|be|become|stay|getting) (?:fit|fitter|in shape|stronger|ripped|shredded|swole|jacked)|bulk(?:ing)?(?: up)?|be my (?:coach|trainer)|(?:fitness )?coach max|max coach|lose (?:some |my )?(?:weight|fat|belly fat)|(?:better at|train(?:ing)? for|drills? for|skills? for|exercises? for|good at) (?:football|soccer|volleyball|basketball)|(?:football|soccer|volleyball|basketball) (?:drills?|skills?|training|exercises?|plan|practice|coach)|(?:home|leg|chest|arm|full body) work ?outs?|i want to (?:work ?out|exercise|train))\b|^(?:the )?(?:coach|work ?out|fitness|exercises?)$/,
  fr: /\b(?:programme (?:de )?(?:sport|muscu\w*|fitness|entrainement)|plan (?:de )?(?:sport|repas|entrainement)|prendre (?:du muscle|de la masse)|me muscler|musculation|etre en forme|perdre du poids|sois mon coach|entrainement (?:de )?(?:foot\w*|volley\w*|basket\w*)|coach max)\b|^(?:coach|entrainement)$/,
  it: /\b(?:(?:programma|piano|scheda) (?:di )?(?:allenamento|palestra|pasti|fitness)|mettere (?:su )?(?:muscol\w+|massa)|aumentare la massa|mettermi in forma|perdere peso|dimagrire|sii il mio coach|allenamento (?:di |per )?(?:calcio|pallavolo|basket)|coach max)\b|^(?:coach|allenamento)$/,
  rw: /\b(?:gahunda y ?(?:imyitozo|siporo)|imyitozo ngororamubiri|kubaka (?:umubiri|imitsi)|kongera imitsi|gutakaza ibiro|kugabanya ibiro|(?:mbera|umbere) umutoza|gukora siporo|imyitozo y ?(?:umupira|volleyball|basketball))\b|^(?:umutoza|siporo|imyitozo)$/,
  zh: /健身|锻炼|训练计划|增肌|练肌肉|减肥|减脂|当我的教练|教练|(?:足球|排球|篮球)(?:训练|练习|技巧)/,
};
const NOT = /\b(?:who|history|when|where|arsenal|chelsea|barcelona|national|homework|essay|write)\b|谁|历史|作文/;
export const training = (t, l) => { const f = l === 'en' ? t : flat(t); return !NOT.test(f) && (WANT[l].test(f) || WANT.en.test(t)); };
// "I am 20, 1 m 80, 75 kg, I want to play basketball"
export function details(t) {
  const f = flat(t), o = {}; let m;
  if (m = f.match(/(\d{2,3}(?:[.,]\d)?) ?(?:kg|kgs|kilos?|kilograms?|公斤|千克)/)) o.kg = +m[1].replace(',', '.');
  if (m = f.match(/\b1 ?(?:m|[.,]) ?(\d{2})\b/)) o.cm = 100 + +m[1]; else if (m = f.match(/(\d{3}) ?(?:cm|centi\w*|厘米)/)) o.cm = +m[1];
  if (m = f.match(/(\d{1,2}) ?(?:years?|yrs?|yo\b|ans|anni|岁)|(?:i am|i m|age|aged|j ai|ho|mfite imyaka) (\d{1,2})\b(?! ?(?:kg|cm|kilo))/)) o.age = +(m[1] ?? m[2]);
  o.goal = /football|soccer|foot\b|calcio|足球|umupira w/.test(f) ? 'football' : /volley|pallavolo|排球/.test(f) ? 'volleyball' : /basket|篮球/.test(f) ? 'basketball' : /muscle|muscl|muscol|bulk|mass|imitsi|增肌|肌肉/.test(f) ? 'muscle' : /lose|perd|dimagr|ibiro|减/.test(f) ? 'lose' : /fit|shape|forme|forma|健身/.test(f) ? 'fit' : undefined;
  return o;
}
const DAYS = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4] };
const HOME = [['squat', 'pushup', 'row', 'plank'], ['lunge', 'bridge', 'pushup', 'birddog'], ['step', 'row', 'calf', 'climber']], GYM = [['goblet', 'bench', 'pulldown', 'plank'], ['rdl', 'shoulder', 'row', 'lunge'], ['legpress', 'bench', 'pulldown', 'birddog']], SAFE = ['bridge', 'birddog', 'calf', 'plank', 'pushup', 'squat'];
const DRILLS = { football: [['juggle', 'cones', 'wallpass'], ['wallpass', 'shoot', 'cones']], volleyball: [['setball', 'bump', 'serve'], ['bump', 'spike', 'setball']], basketball: [['pound', 'form', 'layup'], ['form', 'slides', 'pound']] };
// The plan as plain data, so it can be tested. b: { age, cm, kg, goal, gym, days, hurt: [...] }
export function build(b) {
  const child = b.age < 18, old = b.age >= 65, ill = b.hurt.includes('heart') || b.hurt.includes('pregnant') || b.hurt.includes('other'), bmi = !child && b.cm && b.kg ? b.kg / (b.cm / 100) ** 2 : 0, notes = [];
  let goal = b.goal, gym = b.gym && !child && !ill && !old;
  if (goal === 'lose' && child) { goal = 'fit'; notes.push('growing'); } else if (goal === 'lose' && bmi && bmi < 18.5) { goal = 'muscle'; notes.push('thin'); } else if (goal === 'lose' && bmi && bmi < 25) { goal = 'fit'; notes.push('healthy'); }
  if (bmi && bmi < 17 || bmi >= 40) notes.push('doctor'); if (ill) notes.unshift('ill'); else if (old) notes.unshift('old'); if (child) notes.push(b.age < 13 ? 'small' : 'teen'); if (b.gym && !gym && child) notes.push('nogym');
  if (b.hurt.some((h) => 'kbs'.includes(h))) notes.push('hurt');
  const out = (id) => b.hurt.some((h) => MOVES[id].no.includes(h[0]) && 'kbs'.includes(h)), sets = child || old ? 2 : 3, n = child || old || ill ? Math.min(b.days, 3) : b.days, sport = DRILLS[goal];
  const reps = (id) => MOVES[id].time ? { min: id === 'stretch' ? 5 : ill || old ? 15 : 25 } : MOVES[id].sport ? { min: 8 } : MOVES[id].hold ? { sets, sec: child ? 15 : 25 } : { sets, reps: goal === 'muscle' && !child && !old ? '8-12' : child ? '8-10' : '10-15' };
  const week = Array.from({ length: 7 }, () => null);
  DAYS[n].forEach((d, i) => {
    let l; if (ill) l = ['walk', 'stretch']; else {
      const base = (gym ? GYM : HOME)[i % 3]; l = sport ? [...sport[i % 2], ...base.slice(0, 2)] : goal === 'muscle' ? [...base] : [i % 2 ? 'walk' : 'jack', ...base.slice(0, 3)];
      l = l.filter((id) => !out(id)); for (const id of SAFE) if (l.length < (sport ? 5 : 4) && !l.includes(id) && !out(id)) l.push(id); l = [...new Set(l)]; l.push('stretch');
    }
    week[d] = l.map((id) => ({ id, ...reps(id) }));
  });
  const protein = goal === 'muscle' && !child && !ill && !old && bmi && bmi < 35 ? [Math.round(b.kg * 1.4 / 5) * 5, Math.round(b.kg * 1.8 / 5) * 5] : null;
  return { child, ill, goal, notes, week, protein, food: child ? 'child' : ill ? 'fit' : goal };
}
export function menu(no, turn = 0) { return ['breakfast', 'lunch', 'dinner', 'snack'].map((k, i) => { const l = MEALS[k].filter((m) => !m.has.some((h) => no.includes(h))); return [k, l[(turn + (i === 2 ? 1 : 0)) % l.length]]; }); }

const SAY = { ask: 'Tell me about you, and I will build your plan. Nothing you write here leaves this device.', ready: 'Your plan is ready. Start easy, breathe, and stop if something hurts.', child: 'Your plan is ready. Move, play, eat well and sleep. Your body is still growing, so no dieting.', ill: 'Please see a doctor before you start. Until then, I made you a gentle plan.' };
export const coach = {
  // the questions. done(line) is called with what to say; cook(recipe) opens a checked recipe
  ask(l, first, done, cook) {
    const o = { goal: first.goal ?? 'muscle', gym: false, days: 3, hurt: [], no: [] };
    const num = (k, min, max) => el('input', { type: 'number', inputMode: 'numeric', min, max, value: first[k] ?? '', id: `c-${k}`, required: k === 'age' });
    const age = num('age', 6, 100), cm = num('cm', 120, 230), kg = num('kg', 30, 250), field = (k, i) => el('label', X[k][l], i), body = el('div.three', field('cm', cm), field('kg', kg)), hint = el('p.small.dim', X.young[l]);
    const one = (k, list, get, set) => el('fieldset', el('legend', X[k][l]), el('div.opts', list.map(([v, t]) => el('button.opt', { 'aria-pressed': String(get() === v), onclick: (e) => { set(v); for (const x of e.target.parentNode.children) x.setAttribute('aria-pressed', String(x === e.target)); } }, t))));
    const many = (k, list, a) => el('fieldset', el('legend', X[k][l]), el('div.opts', list.map(([v, t]) => el('button.opt', { 'aria-pressed': 'false', onclick: (e) => { const i = a.indexOf(v); i < 0 ? a.push(v) : a.splice(i, 1); e.target.setAttribute('aria-pressed', String(i < 0)); } }, t))));
    const grown = () => { const c = age.value && +age.value < 18; body.hidden = !!c; hint.hidden = !c; }; age.addEventListener('input', grown);
    const form = el('form', { onsubmit: (e) => { e.preventDefault(); const a = +age.value, b = { ...o, age: a, cm: a < 18 ? 0 : +cm.value, kg: a < 18 ? 0 : +kg.value }; if (!(a >= 6 && a <= 100)) return age.focus(); this.plan(l, b, cook); done(b.age < 18 ? SAY.child : build(b).ill ? SAY.ill : SAY.ready); } },
      el('div.three', field('age', age)), body, hint,
      one('goal', Object.keys(X.goals).map((k) => [k, X.goals[k][l]]), () => o.goal, (v) => { o.goal = v; }),
      one('place', [[false, X.home[l]], [true, X.gym[l]]], () => o.gym, (v) => { o.gym = v; }), one('days', [2, 3, 4, 5].map((n) => [n, String(n)]), () => o.days, (v) => { o.days = v; }),
      many('hurt', Object.keys(X.hurts).map((k) => [k, X.hurts[k][l]]), o.hurt), many('avoid', Object.keys(X.foods).map((k) => [k, X.foods[k][l]]), o.no),
      el('button.act', { type: 'submit' }, X.make[l]), el('p.small.dim', X.here[l]));
    grown(); sheet.show(X.title[l], form); return SAY.ask;
  },
  plan(l, b, cook, turn = 0) {
    const p = build(b), amount = (m) => m.min ? `${m.min} min` : m.sec ? `${m.sets} × ${m.sec} s` : `${m.sets} × ${m.reps}`;
    const move = (m) => { const x = MOVES[m.id], [name, how] = x[l]; let made = false; const c = el('canvas', { role: 'img', 'aria-label': name }), d = el('details.move', { ontoggle: () => { if (d.open && !made) { made = true; show(c, m.id); } else if (d.open) show(c, m.id); } }, el('summary', el('b', name), el('span.dim', amount(m))), c, el('p', how), el('a.lnk', { href: `https://www.youtube.com/results?search_query=${encodeURIComponent(`how to do ${x.en[0]}${x.sport ? ` ${x.sport} drill` : ''} for beginners`)}`, target: '_blank', rel: 'noopener' }, X.video[l])); return d; };
    const food = el('div.food'), eat = () => food.replaceChildren(...menu(b.no, turn).map(([k, m]) => el('div', el('p.small.dim', X[k][l]), el('p', m[l]), m.cook && el('div.opts', m.cook.map((id) => { const r = RECIPES.find((y) => y.id === id); return el('button.opt', { onclick: () => cook(r) }, `${X.how[l]} ${r[l][0]}`); }))))); eat();
    const names = (i) => new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(l === 'rw' ? 'en' : l, { weekday: 'long', timeZone: 'UTC' }), day = (i) => l === 'rw' ? ['Ku wa mbere', 'Ku wa kabiri', 'Ku wa gatatu', 'Ku wa kane', 'Ku wa gatanu', 'Ku wa gatandatu', 'Ku cyumweru'][i] : names(i).replace(/^./, (x) => x.toUpperCase());
    const text = () => [X.yours[l], ...p.notes.map((n) => X.notes[n][l]), '', ...p.week.map((w, i) => `${day(i)}: ${w ? w.map((m) => `${MOVES[m.id][l][0]} ${amount(m)}`).join(', ') : p.child ? X.play[l] : X.rest[l]}`), '', X.rules[l], '', ...menu(b.no, turn).map(([k, m]) => `${X[k][l]}: ${m[l]}`), '', X.eat[p.food][l], p.protein ? `${X.protein[l]} ${p.protein[0]}-${p.protein[1]} g` : ''].join('\n');
    const copy = el('button.opt', { onclick: async () => { try { await navigator.clipboard.writeText(text()); copy.textContent = X.copied[l]; } catch { copy.textContent = '…'; } } }, X.copy[l]);
    sheet.show(X.yours[l], [
      p.notes.length > 0 && el('div.safe.small', p.notes.map((n) => el('p', X.notes[n][l]))),
      el('h4', X.week[l]), p.week.map((w, i) => el('section.day', el('h5', day(i)), w ? w.map(move) : el('p.dim', p.child ? X.play[l] : X.rest[l]))),
      el('p', X.rules[l]), el('h4', X.food[l]), food, el('button.opt', { onclick: () => { turn++; eat(); } }, X.other[l]), el('p', X.eat[p.food][l]), p.protein && el('p', `${X.protein[l]} ${p.protein[0]}-${p.protein[1]} g.`),
      el('div.opts', copy, el('button.opt', { onclick: () => sheet.close() }, X.close[l])), el('p.small.dim', X.end[l]),
    ]);
  },
};
