// Chef Max: one step at a time, with a timer. The recipes in recipes.js are checked; any other dish comes from the language model and says so.
import { RECIPES } from './recipes.js';
import { sheet, el } from './sheet.js';
import { CHEF } from './skilltext.js';
import { flat } from './skills.js';

const COOK = {
  en: /\b(?:cook(?:ing)?|bak(?:e|ing)|fry|recipes?|chef|kitchen)\b|\b(?:boil|make|prepare|do) (?:me )?(?:a |an |some |the )?/,
  fr: /\b(?:cuisin\w*|recettes?|cuire|cuit|chef|prepare\w*|faire|fait on|fais)\b/, it: /\b(?:cucin\w*|ricett\w*|cuocere|cuoc\w+|chef|prepar\w*|fare|si fa|faccio)\b/,
  rw: /\b(?:guteka|gutek\w*|teka|bateka|nateka|ndateka|ntek\w*|batek\w*|bakora|nakora|gukora|resept\w*)\b/, zh: /煮|做菜|做饭|烹饪|食谱|菜谱|厨|怎么做|如何做|怎样做|教我做|炒|烤/,
};
const SURE = { en: /\b(?:cook(?:ing)?|bake|baking|fry|recipes?|chef)\b/, fr: /cuisin|recette|cuire|chef/, it: /cucin|ricett|cuocere|chef/, rw: /guteka|teka\b|gutek/, zh: /煮|做菜|做饭|烹饪|食谱|菜谱|大厨/ };
const FOOD = /\b(?:cakes?|bread|soup|sauce|pizza|pancakes?|juice|salad|stew|sambusa|samosas?|mandazi|chapati|smoothies?|burgers?|fries|chips|donuts?|doughnuts?|curry|fish|meat|beef|goat|brochettes?|potatoes|sweet potatoes?|vegetables|lentils|peas|biryani|pilau|sandwich\w*|toast|crepes?|yog(?:h)?urt|jam|dough|muffins?|brownies?|gateau\w*|pain|soupe|poisson|viande|salade|frites|torta|pane|zuppa|pesce|carne|insalata|umugati|isupu|ifi|inyama|ibirayi|ibijumba|imboga|amandazi|capati|mushrooms?|noodles|sushi|tacos?|omelett?e|lasagn\w*|dodo|igisafuriya|agatogo|tilapia|shrimp|tea|coffee|milkshakes?|popcorn|pudding|pie)\b|蛋糕|面包|汤|披萨|沙拉|鱼|牛肉|羊肉|土豆|蔬菜|饺子|包子|炒饭|菜/;
const NOTFOOD = /\b(?:music|money|friends?|website|video|photo|essay|love|time|sense|noise|bomb|app|plane|sure|fun of|homework)\b/;
const WORDS = /\b(?:please|max|can|could|you|me|how|do|does|i|to|we|make|cook|cooking|bake|baking|boil|boiled|fry|fried|prepare|show|teach|tell|give|want|need|wanna|the|a|an|some|recipe|recipes|for|of|is|it|my|first|time|timer|beginner|beginners?|simple|easy|good|nice|homemade|perfect|proper|properly|chef|with|on|stove|step|by|what|way|best|white|dried|fresh|sweet|now|comment|faire|cuire|cuisiner|preparer|on|fait|recette|de|du|des|la|le|les|l|un|une|moi|je|veux|apprends|montre|pour|d|facile|maison|come|si|fa|fanno|cucina|cucinare|cucinano|cuocere|fare|preparare|ricetta|per|il|lo|gli|i|del|della|dei|una|uno|voglio|insegnami|dammi|in|casa|facile|nateka|bateka|nigute|gute|guteka|nte|uko|ndashaka|nyigisha|mbwira|teka|neza|gutegura|bakora|gukora|nakora|b|y|n|nyereka|tomato|sauce|tomate|pomodoro|sugo|al|bw|cup|cups|eggs|without|stew|piece|pieces|homemade|soft|hard|red|green|plain|steamed|local|rwandan|african)\b/g;
const others = [...RECIPES.filter((r) => r.id === 'kawunga'), ...RECIPES.filter((r) => !/^(?:kawunga|egg)$/.test(r.id)), ...RECIPES.filter((r) => r.id === 'egg')];
const find = (t, exact) => { for (const r of others) { const m = t.match(r.is); if (!m) continue; if (!exact || /^(?:isombe|ubugari|cassava)$/.test(r.id)) return r; const left = t.replace(new RegExp(r.is.source, 'g'), ' ').replace(WORDS, ' ').replace(/[\s?.,!]+/g, ' ').replace(/怎么|如何|怎样|教我|做|煮|我想|的|一个|请|给我|食谱|菜谱|炖|炒|自制|好吃/g, '').trim(); if (left.length < 3) return r; } return null; };
// What was asked: { dish } a checked recipe, { ask } any other dish, { menu: true } only "I want to cook", or null.
export function cooking(t, l) {
  if (/^what (?:should|can|could|do) (?:i|we) (?:eat|have for (?:dinner|lunch|breakfast))(?: \w+)?$|^(?:qu est ce que je peux manger|je mange quoi|cosa posso mangiare|cosa mangio|ndye iki|ndarya iki|吃什么好?|我该吃什么|今天吃什么)$/.test(l === 'en' ? t : flat(t))) return { menu: true };
  const f = l === 'en' ? t : flat(t); if (NOTFOOD.test(f)) return null;
  if (/^(?:(?:the |my )?history|who |when |where |what is|what are|why |do you|did you|are you|is |does |eat|i (?:ate|like|love|hate))/.test(f) && !SURE[l].test(f) || !(COOK[l].test(f) || COOK.en.test(t))) return null;
  const sure = SURE[l].test(f) || SURE.en.test(t), dish = find(f, true); if (dish) return { dish };
  if (find(f) || FOOD.test(f)) return { ask: true };
  const rest = f.replace(WORDS, ' ').replace(/\b(?:something|food|meal|dinner|lunch|breakfast|help|let s|lets|start|like|master|nourriture|cibo|ibiryo|mode|skill|learn|apprendre|imparare|kwiga|ku|m|am|hungry)\b/g, ' ').replace(/我想|学|教我|做饭|做菜|烹饪|大厨|吃的|东西|饭/g, '').trim();
  return sure ? rest.length > 2 ? { ask: true } : { menu: true } : null;
}
const SAY = {
  start: 'Here is what you need. Wash your hands first, and if you are a child, cook with an adult. Say next to start.',
  other: 'This one is not in my checked book, so be careful and check it with someone who cooks. Say next to start.',
  end: 'Enjoy it. You cooked that yourself.', timer: 'The timer is running. I will call you.', none: 'This step needs no timer. Say next when you are ready.', first: 'This is the first step.',
  menu: 'What are we cooking? Pick one, or tell me any dish.',
};
const NEXT = { en: /^(?:(?:ok|okay|yes|now|and|so|please) )*(?:next(?: step)?|continue|go on|done|ready|i'?m (?:done|ready)|what(?:'?s| is) next|then|start|begin|i did it|finished)$/, fr: /^(?:ok )?(?:suivant\w*|continue|apres|c est fait|pret|prete|on y va|commence)/, it: /^(?:ok )?(?:avanti|prossim\w*|continua|fatto|pronto|pronta|poi|inizia)/, rw: /^(?:ok )?(?:komeza|ikurikira|ibikurikira|narangije|tangira|yego)/, zh: /^(?:下一步|继续|好了|然后呢?|开始|完成了?)/ };
const AGAIN = { en: /\b(?:repeat|again|say that|pardon|what did you say|which step)\b/, fr: /repete|encore|redis/, it: /ripeti|ancora|di nuovo/, rw: /subiramo|ongera/, zh: /重复|再说|再来/ };
const BACK = { en: /^(?:go )?(?:back|previous)(?: (?:one|a) step| step)?$|^(?:the )?(?:last|previous) step$/, fr: /precedent|retour|avant/, it: /indietro|precedente/, rw: /subira inyuma|iyabanje/, zh: /上一步|返回/ };
const TIMER = { en: /\btimer\b|\bstart (?:it|the clock)\b/, fr: /minuteur|chrono/, it: /timer|cronometro/, rw: /isaha|igihe|timer/, zh: /计时|定时/ };
let r = null, i = -1, lang = 'en', ends = 0, tick = 0, act = () => {};
const steps = () => r[lang][2];
const left = () => { const s = Math.max(0, Math.round((ends - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function draw(closed) {
  const x = CHEF, [name, need, list, safe] = r[lang], cur = i < 0 ? null : i;
  sheet.show(name, [
    r.free && el('p.small.warn', `${x.free[lang]}${r.english ? ` ${x.english}` : ''}`),
    el('p.small.safe', `${safe} ${x.adult[lang]}`),
    cur === null ? [el('h4', x.need[lang]), el('ul', need.map((n) => el('li', n)))] : [
      el('p.dim', `${x.step[lang]} ${cur + 1} / ${list.length}`), el('p.big', list[cur]),
      r.t[cur] > 0 && el('button.opt', { id: 'boil', onclick: () => act('timer') }, `${x.timer[lang]}: ${r.t[cur]} min`)],
    el('div.opts', cur !== null && el('button.opt', { onclick: () => act('back') }, x.back[lang]), cur !== null && el('button.opt', { onclick: () => act('again') }, x.again[lang]), el('button.act', { onclick: () => act('next') }, cur === null ? x.start[lang] : cur === list.length - 1 ? x.finish[lang] : x.next[lang])),
    cur !== null && el('details', el('summary', x.need[lang]), el('ul', need.map((n) => el('li', n)))),
  ], closed);
  clearInterval(tick); const show = () => { const b = document.querySelector('#boil'); if (b && ends > Date.now()) b.textContent = `${x.left[lang]} ${left()}`; else if (b && ends) { b.textContent = x.up[lang]; ends = 0; } }; show(); tick = setInterval(show, 500);
}
export const chef = {
  get on() { return !!r; }, get about() { return r?.[lang][0]; },
  end() { r = null; i = -1; ends = 0; clearInterval(tick); },
  begin(dish, l, run, closed) { this.end(); r = dish; lang = l; act = run; this.closed = closed; draw(closed); return dish.free ? SAY.other : SAY.start; },
  menu(l, pick, ask) {
    const box = el('input', { type: 'text', maxLength: 60, placeholder: CHEF.any[l], 'aria-label': CHEF.any[l] });
    sheet.show(CHEF.title[l], [el('div.opts', RECIPES.map((d) => el('button.opt', { onclick: () => pick(d) }, d[l][0]))), el('form.ask', { onsubmit: (e) => { e.preventDefault(); if (box.value.trim().length > 1) ask(box.value.trim()); } }, box, el('button.act', { type: 'submit' }, CHEF.go[l]))]); return SAY.menu;
  },
  // "next", "repeat", "back", "start the timer": what to say, or null when it was something else
  hear(t, l) { const f = l === 'en' ? t : flat(t), is = (x) => x[l].test(f) || x.en.test(t); return !r ? '' : is(TIMER) ? 'timer' : is(BACK) ? 'back' : is(NEXT) ? 'next' : is(AGAIN) ? 'again' : ''; },
  do(k) {
    if (k === 'timer') { const m = r.t[i] ?? 0; if (!(m > 0)) return { say: SAY.none }; ends = Date.now() + m * 60000; draw(this.closed); return { do: 'timer', secs: m * 60, say: SAY.timer }; }
    if (k === 'again') return { say: i < 0 ? SAY.start : steps()[i] };
    if (k === 'back') { if (i < 1) return { say: SAY.first }; i--; } else if (i === steps().length - 1) { sheet.close(); return { say: SAY.end, g: 'nod' }; } else i++;
    ends = 0; draw(this.closed); return { say: steps()[i] };
  },
};
// The model's recipe: "N:" name, "I:" ingredient, "S: minutes | step", "W:" safety note.
export function read(t, l) {
  const get = (k) => [...t.matchAll(new RegExp(`^[\\s*_-]*${k}[\\s*_]*[:：]\\s*(.+)$`, 'gm'))].map((m) => m[1].replace(/[*_]/g, '').trim());
  const s = get('S').map((x) => x.match(/^(\d+)?\s*(?:min\w*)?\s*[|｜]?\s*(.+)$/)).filter(Boolean).slice(0, 14), w = get('W')[0] ?? '';
  return s.length < 2 ? { no: w } : { free: true, t: s.map((m) => Math.min(240, +(m[1] ?? 0))), [l]: [get('N')[0] ?? '', get('I').slice(0, 20), s.map((m) => m[2]), w] };
}
