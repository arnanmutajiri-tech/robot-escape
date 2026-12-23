// Any colour for the eyes: named ones, light and dark versions, two at once, a rainbow or a colour code.
import { flat } from './lang.js';
export const NAMED = {
  red: 'ff2a1a', blue: '2f6bff', green: '35ff5e', gold: 'ffa030', yellow: 'ffe92e', purple: 'a045ff', pink: 'ff5cb8', white: 'ffffff', orange: 'ff6a14',
  turquoise: '2ee6d0', teal: '0fb5a8', cyan: '20f0ff', aqua: '30f0ff', 'sky blue': '6cc4ff', 'navy blue': '1a2fa0', 'royal blue': '2a4dff', 'baby blue': '9ad4ff', indigo: '4b22e0', violet: '8a3bff', lavender: 'b79aff', lilac: 'cba0ff', magenta: 'ff20d0', fuchsia: 'ff2fb0', 'hot pink': 'ff3a9a', rose: 'ff4f7e', salmon: 'ff8a70', coral: 'ff6f50', peach: 'ffb088', crimson: 'e0102e', scarlet: 'ff2410', maroon: '90101c', burgundy: '8a0f2c', brown: '9a5420', chocolate: '7a3c14', bronze: 'c87a30', copper: 'd87040', tan: 'd8a870', beige: 'f0d8b0', cream: 'fff0cc', ivory: 'fff6e0', amber: 'ffb010', mustard: 'e0b020', lime: 'a8ff20', olive: '9aa020', mint: '90ffc0', 'emerald': '10d070', jade: '20c080', 'forest green': '188038', 'neon green': '50ff20', silver: 'd0dae8', grey: '8a929c', black: '0a0a0c', plum: '9a3a90', ruby: 'e8104a', sapphire: '1a50f0',
};
const SAME = { gray: 'grey', navy: 'navy blue', golden: 'gold', emeral: 'emerald', azure: 'sky blue', mauve: 'lilac', aquamarine: 'turquoise', 'emerald green': 'emerald', 'lime green': 'lime', 'mint green': 'mint', 'blood red': 'crimson', 'wine red': 'burgundy', wine: 'burgundy', 'olive green': 'olive', charcoal: 'black', skyblue: 'sky blue', purpal: 'purple', violent: 'violet', torquoise: 'turquoise', read: 'red', blew: 'blue', wight: 'white', 'rose gold': 'copper', ash: 'grey' };
// The same colours in the other languages, without accents.
const WORDS = {
  fr: { rouge: 'red', bleue: 'blue', bleu: 'blue', verte: 'green', vert: 'green', jaune: 'yellow', violette: 'purple', violet: 'purple', mauve: 'lilac', rose: 'pink', blanche: 'white', blanc: 'white', orange: 'orange', doree: 'gold', dore: 'gold', or: 'gold', argente: 'silver', argent: 'silver', gris: 'grey', noir: 'black', marron: 'brown', brun: 'brown', turquoise: 'turquoise', 'bleu ciel': 'sky blue', 'bleu marine': 'navy blue', bordeaux: 'burgundy', beige: 'beige', corail: 'coral', saumon: 'salmon', lavande: 'lavender', cyan: 'cyan', magenta: 'magenta', indigo: 'indigo', fuchsia: 'fuchsia', emeraude: 'emerald' },
  it: { rosso: 'red', rossi: 'red', blu: 'blue', azzurro: 'sky blue', azzurri: 'sky blue', celeste: 'baby blue', verde: 'green', verdi: 'green', giallo: 'yellow', gialli: 'yellow', viola: 'purple', rosa: 'pink', bianco: 'white', bianchi: 'white', arancione: 'orange', arancioni: 'orange', oro: 'gold', dorato: 'gold', dorati: 'gold', argento: 'silver', grigio: 'grey', grigi: 'grey', nero: 'black', neri: 'black', marrone: 'brown', marroni: 'brown', turchese: 'turquoise', bordeaux: 'burgundy', beige: 'beige', corallo: 'coral', lavanda: 'lavender', indaco: 'indigo', fucsia: 'fuchsia', smeraldo: 'emerald' },
  rw: { umutuku: 'red', itukura: 'red', ubururu: 'blue', icyatsi: 'green', umuhondo: 'yellow', umweru: 'white', umukara: 'black', 'icyatsi kibisi': 'green', roza: 'pink', oranje: 'orange', orange: 'orange', zahabu: 'gold', ikijuju: 'grey', ikigina: 'brown', move: 'purple', mauve: 'purple' },
  zh: { 天蓝: 'sky blue', 深蓝: 'navy blue', 红: 'red', 蓝: 'blue', 绿: 'green', 黄: 'yellow', 紫: 'purple', 粉: 'pink', 白: 'white', 橙: 'orange', 橘: 'orange', 金: 'gold', 银: 'silver', 灰: 'grey', 黑: 'black', 棕: 'brown', 咖啡: 'brown', 青: 'cyan' },
};
const TWICE = { fr: { 'arc en ciel': 1 }, it: { arcobaleno: 1 }, rw: { umukororombya: 1 }, zh: { 彩虹: 1, 彩色: 1 }, en: { rainbow: 1, 'all colours': 1, 'all the colours': 1, 'every colour': 1, multicolour: 1, disco: 1 } };
const EYES = { en: /\beyes?\b/, fr: /\byeux\b|\bregard\b/, it: /\bocchi\b/, rw: /\bamaso\b/, zh: /眼/ };
// What else may be said around a colour when the eyes are not named: "make it teal please", "mets du rouge".
const AROUND = {
  en: /\b(?:please|now|then|okay|ok|and|to|in|into|a|an|the|color|colour|colou?red|make|turn|change|go|set|try|do|glow|be|it|them|your|yours|you|can|could|want|i|like|for me|light|dark|bright|deep|pale|neon|very|this time|back|let'?s|with|put|what about|how about|instead|mix|half|one)\b/g,
  fr: /\b(?:s il te plait|en|de|du|la|le|couleur|mets|mets toi|toi|passe|change|devient|deviens|clair|fonce|pale|et|maintenant|je veux|fais|un|une|peux tu|tu peux)\b/g, it: /\b(?:per favore|in|di|il|la|colore|metti|cambia|diventa|fai|chiaro|scuro|e|ora|adesso|voglio|puoi)\b/g, rw: /\b(?:shyiramo|hindura|ibara|mu|ry|ry ?u|na|nshaka|ubu|bibe|abe|rya|ryo)\b/g, zh: /请|变成|变|换成|换|色|颜|的|把|成|吧|我要|我想要|和|浅|深|亮|一下/g,
};
const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
// Light, not paint: strong colours are pushed further, dark ones keep enough glow to be seen.
const glow = ([r, g, b], m = '') => {
  let c = [r, g, b].map((x) => x ** 1.5); const top = Math.max(...c, .02), v = m === 'dark' ? .5 : m === 'light' ? 1.1 : Math.max(.12, Math.min(1.12, top * 1.12)); c = c.map((x) => x / top * v);
  return m === 'light' ? c.map((x) => x * .62 + .42) : c;
};
// Finds the colours in what was said: { name, word, tints } or null. sure = the words are about the eyes or only about a colour.
export function colourOf(raw, l = 'en') {
  let t = l === 'en' ? raw.toLowerCase().replace(/color/g, 'colour').replace(/-/g, ' ') : flat(raw); const eyes = EYES[l].test(t), hex = raw.match(/#([0-9a-f]{6})\b/i);
  if (hex) return { name: hex[0], word: hex[0], tints: [glow(rgb(hex[1].toLowerCase()))], sure: true };
  let s = ` ${t} `; const got = [], list = [...Object.keys(TWICE[l] ?? {}).map((k) => [k, 'rainbow']), ...(l === 'en' ? [...Object.keys(NAMED).map((k) => [k, k]), ...Object.entries(SAME)] : Object.entries(WORDS[l]))].sort((a, b) => b[0].length - a[0].length);
  for (const [w, name] of list) { const i = l === 'zh' ? s.indexOf(w) : s.search(new RegExp(`(?<=[^\\p{L}])${w}${l === 'fr' ? 's?' : ''}(?=[^\\p{L}])`, 'u')); if (i >= 0) { got.push([i, w, name]); s = s.slice(0, i) + '\u0001'.repeat(w.length) + s.slice(i + w.length); } }
  if (!got.length) return null; got.sort((a, b) => a[0] - b[0]);
  const m = /\b(?:light|pale|baby|bright|clairs?|chiar[oi])\b|浅/.test(s) ? 'light' : /\b(?:dark|deep|fonces?|scur[oi])\b|深/.test(s) ? 'dark' : '', rest = s.replace(/\u0001/g, ' ').replace(AROUND[l], ' ').replace(l === 'fr' ? /\bs\b/g : / /g, ' ').trim();
  const asks = /^(?:why|what(?! about)|who|when|where|how(?! about)|do|does|are|is|did|pourquoi|perche|kuki|为什么)\b/.test(t) || /\b(?:my|mes|miei|her|his|their) (?:eyes|yeux|occhi)\b|\bi have\b/.test(t);
  const names = got.slice(0, 3).map((x) => x[2]), tints = names.includes('rainbow') ? ['ff2a1a', 'ff8a14', 'ffe92e', '35ff5e', '20c8ff', '7a45ff', 'ff40c0'].map((h) => glow(rgb(h))) : names.map((n) => glow(rgb(NAMED[n]), m));
  const word = `${m && names.length < 2 && l === 'en' ? `${/\b(pale|bright|deep|light|dark)\b/.exec(s)?.[0] ?? m} ` : ''}${got.slice(0, 3).map((x) => l === 'en' ? x[2] : x[1]).join({ en: ' and ', fr: ' et ', it: ' e ', rw: ' na ', zh: '和' }[l])}`;
  return { name: names.length > 1 || m ? '' : names[0], word, tints, sure: !asks && (eyes || !rest) };
}
