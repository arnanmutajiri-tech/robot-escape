// Other languages. What was said is turned into one of the English orders in mind.js, and the answer is
// looked up in the language's own table, so every rule works everywhere.
import fr from './lang/fr.js';
import rw from './lang/rw.js';
import it from './lang/it.js';
import zh from './lang/zh.js';
import { phrasesOf, linesOf } from './everyday.js';
import { lifeLines } from './life.js';

export const flat = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/['’`-]/g, ' ').replace(/\s+/g, ' ').trim();
// Spelling reduced to rough sounds, so accents and small mistakes still match.
const sound = (t) => flat(t).replace(/[^\p{L}\d]/gu, '').replace(/ph/g, 'f').replace(/th/g, 't').replace(/sh|ch|cy|sch/g, 's').replace(/ck|qu|q|c(?![iey])/g, 'k').replace(/x/g, 'ks').replace(/[zc]/g, 's').replace(/[vw]/g, 'b').replace(/p/g, 'b').replace(/d/g, 't').replace(/g/g, 'k').replace(/l/g, 'r').replace(/h/g, '').replace(/[ey]/g, 'i').replace(/u/g, 'o').replace(/(.)\1+/g, '$1');
export function near(a, b) {
  a = sound(a); b = sound(b); if (!a || !b || Math.abs(a.length - b.length) > Math.max(a.length, b.length) * .5) return 0;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
// orders: [English order, "phrase|phrase|=only when it is all that was said"]. args: [regex, match => order], tried first.
function pack(p) {
  p.orders = [...phrasesOf(p.code), ...p.orders]; Object.assign(p.say, linesOf(p.code), lifeLines(p.code));
  const list = p.orders.flatMap(([cmd, all]) => all.split('|').map((x) => x[0] === '=' ? [flat(x.slice(1)), cmd, true] : [flat(x), cmd])).sort((a, b) => b[0].length - a[0].length);
  const all = new Set(list.map((x) => x[0])); p.whole = (t) => all.has(flat(t)); // a phrase we know from start to end
  p.find = (raw) => {
    const t = flat(raw); for (const [re, f] of p.args) { const m = t.match(re); if (m) { const r = f(m, t); if (r) return r; } }
    for (const [x, cmd, only] of list) if (only ? t === x : p.dense ? t.includes(x) : ` ${t} `.includes(` ${x} `)) return cmd;
    return null;
  };
  p.phrases = p.orders.flatMap(([cmd, all]) => all.split('|').filter((x) => x[0] !== '=').map((x) => [x, cmd]));
  p.time ??= (d) => ({ say: `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`, v: ['Here it is.'] });
  p.date ??= (d) => ({ say: d.toLocaleDateString(p.locale, { weekday: 'long', day: 'numeric', month: 'long' }), v: ['Here it is.'] });
  return p;
}
export const PACKS = { fr: pack(fr), rw: pack(rw), it: pack(it), zh: pack(zh) };
const ask = '(?:speak|talk|switch|change|answer|reply|say it|in|parl\\w*|en|passa|vuga|mu|muri|speaking)\\b.*';
// Which words change the language, whatever it is listening for.
export const SWITCH = [
  ['fr', new RegExp(`${ask}\\b(french|fran[cç]ais|francese|igifaransa)|^(french|fran[cç]ais|igifaransa)$|^(bonjour|bonsoir|salut)\\b|法语|法文`, 'i')],
  ['rw', new RegExp(`${ask}\\b(i?kinyar?wanda|kinya ?rwanda)|^(i?kinyar?wanda|kinya ?rwanda)$|^(muraho|mwaramutse|mwiriwe|amakuru|bite se)\\b|卢旺达语`, 'i')],
  ['it', new RegExp(`${ask}\\b(italian\\w*|italien|igitaliyani)|^italian\\w?$|^(buongiorno|buonasera)\\b|意大利语`, 'i')],
  ['zh', new RegExp(`${ask}\\b(chinese|mandarin|chinois|cinese|igishinwa)|^(chinese|mandarin)$|^(ni ?hao|nee how|knee how)\\b|中文|普通话|汉语|^你好`, 'i')],
  ['en', new RegExp(`${ask}\\b(english|anglais|inglese|icyongereza)|^(english|anglais|inglese|icyongereza)$|英语|英文`, 'i')],
];
