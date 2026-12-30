// The morning briefing: the weather, the plan for the day and what he was asked to remember.
// The plan stays in this browser, like the notes: never sent to the model, the voice server or anybody else.
import { bare, cut, when, up, end, PRE, SECRET, DO } from './errands.js';
export const SAY = {
  none: 'Nothing is planned yet. Tell me what you want to do today.', free: 'Nothing is planned for that day yet.', done: 'Everything on your plan is done. Well done.', added: 'I put it in your plan.', gone: 'I took it off your plan.', wiped: 'Your plan is empty again.', full: 'Your plan is full. Take something off first.', what: 'What should I put in your plan?',
  left: ['One thing is on your plan.', 'Two things are on your plan.', 'Three things are on your plan.', 'Four things are on your plan.', 'Five things are on your plan.', 'More than five things are on your plan.'],
  notes: 'I also kept what you asked me to remember.', bye: 'Have a good day.',
};
const KEY = 'max-day', PLACE = 'max-place', two = (n) => String(n).padStart(2, '0');
const read = (k, none) => { try { return JSON.parse(localStorage.getItem(k)) ?? none; } catch { return none; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: until the page closes */ } };
export const stamp = (d = new Date()) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
let mem = null, at = null;
// t: what, d: which day (none: every day), h and m: the hour, done: the day it was ticked off
export const plan = {
  get all() { if (!mem) { const l = read(KEY, []); mem = Array.isArray(l) ? l.filter((x) => x && typeof x.t === 'string') : []; } const now = stamp(); if (mem.some((x) => x.d && x.d < now)) this.set(mem.filter((x) => !x.d || x.d >= now)); return mem; },
  set(l) { mem = l; write(KEY, l); },
  on(d) { return this.all.filter((x) => !x.d || x.d === d).sort((a, b) => (a.h ?? 99) * 60 + (a.m ?? 0) - (b.h ?? 99) * 60 - (b.m ?? 0)); },
  add(l) { this.set([...this.all.filter((x) => !l.some((y) => x.d === y.d && bare(x.t) === bare(y.t))), ...l]); },
  tick(x, d) { x.done = x.done === d ? undefined : d; this.set(this.all); }, drop(l) { this.set(this.all.filter((x) => !l.includes(x))); },
};
export const place = { get here() { return at ??= read(PLACE, null) ?? { name: 'Kigali', at: [-1.95, 30.06] }; }, set(x) { at = x; write(PLACE, x); } };

/* ---------- what people say ---------- */
const DAILY = /\b(?:every ?day|each day|every morning|chaque jour|tous les jours|ogni giorno|tutti i giorni|buri munsi)\b|每天/;
const PLAN = '(?:day ?plan|plans?|schedule|to ?do(?: ?list)?|planning|programme|journee|programma|piano|giornata|gahunda)', OF = '(?:my|the|today s|mon|ma|ta|le|la|il|mio|mia|tua|del|du|della|de)';
const DAY = "(?:today|tomorrow|tonight|the day|this morning|aujourd hui|demain|ce soir|jour|la journee|oggi|domani|stasera|giorno|uyu munsi|ejo|y umunsi|今天|明天|今晚)";
const INTO = [
  new RegExp(`${PRE}(?:add|put|write|note|save|include|ajoute|mets|note|ecris|aggiungi|metti|segna|scrivi) (.+?) (?:to|in|into|on|a|dans|sur|al|alla|nel|nella|sul) ?(?:${OF} )*(?:${PLAN}|day|to do)\\b(.*)$`),
  /^(?:max )?(?:ongera|shyira|andika)(?:mo)? (.+?) (?:muri|mu|kuri|ku) gahunda(?: (?:yanjye|yange))?(.*)$/, /^(?:请|帮我|把)*(.+?)(?:加|放|写|添加)(?:到|进|入)(?:我的)?(?:今天的|明天的)?(?:计划|安排|待办)(?:里|中)?()$/, /^(?:请|帮我)*(?:计划|安排|待办)(?:里)?(?:加上|添加|加)(.+)()$/,
];
const LIST = [
  /^(?:gahunda (?:yanjye|yange))(?: (?:y))? ?(uyu munsi|ejo|y umunsi)?(?: ni)?[: ]+(.+)$/,
  new RegExp(`^(?:so |okay |ok )?(?:${OF} )*${PLAN}(?: (?:for|of|pour|per|de|du|di|y))* ?(${DAY})?(?: (?:is|are|c est|est|sera|e|sara|ni))?(?: to| de)?[: ]+(.+)$`), /^我?(今天|明天)?的?(?:计划|安排)是[:：，, ]?(.+)$/,
];
const HAVE = /^(?:(today|tomorrow|tonight|aujourd hui|demain|ce soir|oggi|domani|stasera) )?(?:i have(?: got)?|i ve got|j ai|ho) (?:to )?(.+)$/, SICK = /\b(?:headache|pain|fever|hurt|but|what|how|should|because|help|if|question|problem|years?|ans|anni|kids?|children|brothers?|sisters?|die|kill\w*|mal|mort)\b/;
const CLOCK = /\b(?:at|by|a|alle|ore) \d{1,2}\b|\b\d{1,2} ?(?:am|pm|h\b|:\d\d)/;
const ASK = [
  /^(?:good morning|gm)(?: (?:briefing|brief|report))?(?: max| maxi?mo)?$/, /\b(?:morning|daily|day s) (?:briefing|brief|report)\b|^(?:give me |start |play )?(?:my |the |a )?(?:briefing|brief)$|^brief me\b/,
  new RegExp(`^(?:please |can you |so |okay |ok )*(?:what s|what is|whats|show(?: me)?|read(?: me)?|tell me|open|see|check|montre(?: moi)?|lis(?: moi)?|dis moi|quel est|quelle est|c est quoi|mostra(?:mi)?|leggi(?:mi)?|dimmi|qual e|nyereka|mbwira) ?(?:${OF} )*(?:${DAY} s? ?)?${PLAN}(?: (?:for|of|pour|per|de|du|di|yanjye|yange|y))* ?(${DAY})?$`),
  new RegExp(`^(?:what|anything|qu est ce que|cosa)(?: s| is| do| j ai| ho| devo)?(?: i)?(?: have| got| on| planned| supposed| to| do| need| fare| prevu| de| da)* (${DAY})$`), new RegExp(`^(?!(?:ta |la |tua )*(?:journee|giornata)$)(?:${OF} )*(?:${PLAN}|day)(?: (?:for|of|pour|per|yanjye|yange))* ?(${DAY})?$`), new RegExp(`^(?:plan|organi[sz]e|prepare) (?:my|the) (?:day|morning)(?: (${DAY}))?$`), /^(?:mon|le) briefing$|^point du matin$|^(?:fais moi )?le point$|^(?:il )?(?:mio )?briefing$|^gahunda(?: (?:yanjye|yange))?(?: (?:y )?(uyu munsi|ejo|y umunsi))?$|^我?(今天|明天)?的?(?:有什么|是什么)?(?:计划|安排)(?:是什么|呢|吗)?$|^(今天|明天)有什么(?:计划|安排)$|^(?:早报|晨报)$/,
];
const WIPE = new RegExp(`^(?:please )?(?:clear|empty|delete|erase|vide|efface|svuota|cancella|siba)(?: all)? (?:${OF} )*${PLAN}(?: (?:yanjye|for|of|pour|per))*(?: ${DAY})?$|^(?:清空|删除)(?:我的)?(?:计划|安排)$`);
const DROP = [new RegExp(`^(?:please )?(?:take|remove|delete|cross|enleve|retire|togli|rimuovi|kura) (.+?) (?:off|from|out of|de|du|dal|dalla|muri|mu) (?:${OF} )*(?:${PLAN}|day)`), /^把?(.+?)从(?:我的)?(?:计划|安排)(?:里|中)?(?:删掉|去掉|删除)$/];
const TOMORROW = /tomorrow|demain|domani|\bejo\b|明天/, night = (now) => new Date(now.getFullYear(), now.getMonth(), now.getDate());

// "volleyball at 5 pm" gives what, which day and which hour. Before midnight nothing is "too late", so the day stays today.
export function item(raw, day, now = new Date()) {
  const every = DAILY.test(bare(raw)); if (every) { const x = cut(raw, new RegExp(`^(.*?)(?:${DAILY.source})(.*)$`)); if (x) raw = `${x[1] ?? ''} ${x[2] ?? ''}`; }
  const w = when(raw, night(now)), t = up(end((w ? w.rest : raw).replace(/\s+/g, ' ').replace(/^[\s,.:;，。、]+|[\s,;，。、]+$/g, '').replace(/^(?:to|and|et|e|then|puis|poi|a|an|the|de) (?=\S{3})/i, '').replace(/(?:\s(?:at|on|for|à|le|il|al|the|pour|per|by|mu|ku))+$/i, ''))).slice(0, 120);
  return t && { t, d: every ? undefined : w && stamp(w.day) !== stamp(now) ? stamp(w.day) : day ?? stamp(now), h: w?.h ?? undefined, m: w?.h == null ? undefined : w.m };
}
const put = (l) => { l = l.filter(Boolean).slice(0, 12); if (!l.length) return null; if (plan.all.length + l.length > 60) return { do: 'day', say: SAY.full }; plan.add(l); return { do: 'day', on: l.find((x) => x.d)?.d, g: 'nod', say: SAY.added }; };
// Adds one line, as typed in the panel.
export const write1 = (raw, day) => SECRET.test(bare(raw)) ? { say: DO.secret } : put([item(raw, day)]);

// Good morning in the other languages. "Bonjour" is a hello for the whole day, so there only before noon.
const HELLO = { fr: /^bonjour(?: max)?$/, it: /^buongiorno(?: max)?$/, rw: /^mwaramutse(?:ho)?(?: max)?$/, zh: /^(?:max ?)?(?:早上好|早安|早)(?: ?max)?$/ };
export function morning(raw, grave, lang, now = new Date()) {
  raw = end(raw.normalize('NFC').replace(/[?？!！.]+$/, '')); const t = bare(raw).replace(/\s+/g, ' ').trim(); if (grave || t.length < 2 || t.length > 400) return null; let m;
  const day = (x) => x && TOMORROW.test(x) ? stamp(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)) : undefined;
  if (HELLO[lang]?.test(t) && (lang === 'rw' || lang === 'zh' || now.getHours() < 12)) return { do: 'brief', job: 'sky' };
  for (const re of ASK) if ((m = t.match(re))) { const d = day(t); return d ? { do: 'day', on: d } : { do: 'brief', job: 'sky' }; }
  if (WIPE.test(t)) { plan.set([]); return { do: 'day', say: SAY.wiped }; }
  for (const re of DROP) if ((m = t.match(re))) { const k = m[1].replace(/^(?:the|my|le|la|il) /, ''), l = plan.all.filter((x) => bare(x.t).includes(k)); if (l.length) { plan.drop(l); return { do: 'day', say: SAY.gone }; } }
  for (const re of INTO) if ((m = cut(raw, re))) { if (SECRET.test(t)) return { say: DO.secret }; if (/^(?:something|it|this|that|quelque chose|qualcosa|ikintu)$/.test(bare(m[1]))) return { do: 'day', say: SAY.what }; const x = `${m[1]} ${m[2] ?? ''}`; return put(split(x, /[,;，、]\s*/, day(t), now)); }
  for (const re of LIST) if ((m = cut(raw, re)) && (m[1] || CLOCK.test(bare(m[2])) || /[,，、]| and /.test(m[2])) && !/^(?:good|bad|great|working|not|nice|bon|bien|buono)\b/.test(bare(m[2]))) { if (SECRET.test(t)) return { say: DO.secret }; return put(split(m[2], /\s*[,;，、]\s*(?:and |et |e |na )?|\s(?:and|then|et|puis|e|poi|maze|na)\s(?=\S{3})|(?:和|然后|还有)/, day(m[1] && bare(m[1])), now)); }
  if ((m = cut(raw, HAVE)) && CLOCK.test(t) && !SICK.test(t) && t.split(' ').length < 14) return put([item(m[2], day(m[1] && bare(m[1])), now)]);
  return null;
}
const split = (x, by, d, now) => x.split(by).map((p) => item(p, d, now));
