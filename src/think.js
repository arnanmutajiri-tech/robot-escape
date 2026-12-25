// Which questions go to the language model behind site/api/ask.mjs, and the talk with it so far.
// Orders, jokes, maths, Bible verses and everything else Max knows by heart are answered on the page, at once and with his own voice.
import { lost } from './offline.js';
const GRAVE = /g[eé]nocid|jenosid|tutsi|hutu|interahamwe|kwibuka|\b1994\b|\b[gj](?:e|i|ea)nn?[aeoiy]{0,2}[ -]?[aeo]?[ -]?(?:side|cide)s?\b|rwanda\w*.{0,40}(?:massacre|killing|civil war)|种族灭绝|大屠杀|图西|胡图/i;
// "Write a short message to my teacher": these always go there, even if a word in them is also one of Max's orders.
const WRITE = {
  en: /^(?:(?:please|now|okay|ok|so|and|max|can you|could you|will you|would you|i want you to|i need you to|help me(?: to)?|try to) )*(?:(?:write|draft|compose|rewrite|proofread|summari[sz]e|translate|paraphrase|correct|fix)\b(?! (?:it|that|this) down)(?= .)|(?:make|create|generate|give me|prepare|do|i need|i want) (?:me |up )?(?:an?|some|the|my) (?:\w+ ){0,4}(?:essay|message|letter|e-?mail|paragraph|speech|poem|caption|summary|article|introduction|conclusion|bio|biography|apology|invitation|cover letter|report|plan|schedule|timetable|recipe|dialogue|script|code|program|function|text (?:to|for))\b)/,
  fr: /^(?:(?:s il te plait|peux tu|tu peux|aide moi a|max) )*(?:m )?(?:ecris|ecrire|redige|rediger|traduis|traduire|resume|resumer|corrige|corriger|compose)\b.+/,
  it: /^(?:(?:per favore|puoi|aiutami a|max) )*(?:scriv\w+|tradu\w+|riassum\w+|corregg\w+|componi|prepara)\b.+/,
  rw: /^(?:(?:max|nyamuneka|mbabarira|ushobora) )*(?:ku)?(?:nyandikira|andika|ndikira|hindura mu|sobanura mu|incamake)\b.+/,
  zh: /(?:写|起草|翻译|总结|改写|润色)(?:一|个|篇|封|段|首|成|给|关于|下|这|我).+/,
};
const LONG = /\b(?:essay|letter|e-?mail|speech|article|poem|story|report|plan|recipe|code|program|function|script|message|paragraph|summary|dialogue|caption|bio\w*|lettre|dissertation|redaction|discours|poeme|recette|lettera|tema|discorso|poesia|ricetta|ibaruwa|umwandiko|umuvugo|ubutumwa)\b|作文|文章|信|诗|代码|程序|演讲|短信/;
const ASKS = {
  en: /^(?:(?:so|and|but|okay|ok|hey|please|well|um+|uh+|actually|now) )*(?:who|whom|whose|what|what'?s|where|when|which|why|how|is|are|was|were|does|do|did|has|have|can|could|would|should|will|if|tell me|define|explain|describe|compare|teach me|help me|give me|list|name|suggest|recommend|solve|i want to (?:know|learn|understand)|i need|i don'?t understand|do you know)\b/,
  fr: /^(?:(?:et|mais|alors|dis moi) )*(?:qui|que|quoi|quel\w*|ou|quand|pourquoi|comment|combien|est ce|qu est|c est quoi|explique|decris|compare|donne|peux tu|tu connais|parle moi|aide moi|dis moi|j ai besoin)\b/,
  it: /^(?:(?:e|ma|allora|dimmi) )*(?:chi|che|cosa|cos e|qual\w*|dove|quando|perche|come|quant\w+|spieg\w+|descrivi|confronta|dammi|puoi|conosci|parlami|aiutami|dimmi|ho bisogno)\b/,
  rw: /\b(?:ni iki|iki|ni nde|nde|ninde|ryari|kuki|gute|he|hehe|angahe|bangahe|zingahe|ese|sobanura|mbwira|nsobanurira|igisobanuro|bisobanura|mfasha|nigute|ute)\b/,
  zh: /什么|谁|哪|为什么|怎么|如何|多少|几|吗|呢|解释|告诉我|介绍|帮我|比较|教我/,
};
// Real questions that also hold one of Max's order words: "how do I play chess", "weather and climate", "teach me physics".
const BIG = /^(?:(?:so|and|but|okay|ok|please|now|can you|could you) )*(?:teach me (?!(?:a|some) (?:joke|rap|riddle|trick)|kinyarwanda|french|italian|chinese)|(?:what(?:'?s| is| are) )?(?:the )?(?:difference|relationship) between |how (?:do|does|did|can|should|would) (?:i|we|people|you) (?!do$|do today|doing|feel|know|like|work|look|sleep|see|hear|(?:open|break|knock|stop|start|turn|talk|speak|call|get out|escape|play (?:music|a song|songs|rap|gospel))\b|.*\b(?:glass|your|yourself)\b)\w+ \w+|(?:what|how) (?:is|does|big is)(?: the)? time (?:complexity|zones?|travel|dilation)|what should i (?:\w+ )(?:\w+ )*(?:before|after|for|if|when)\b|should i \w+ .* or |(?:can you )?help me (?:with|to|understand|study|prepare)\b(?! .*\bmusic\b))/;
const MORE = /^(?:(?:and|but|so|okay|ok|wait|et|mais|e|ma) )*(?:why|how|how come|what about|explain|tell me more|more|go on|continue|keep going|shorter|longer|simpler|for example|give me (?:an|another) example|(?:the |give me the |go to the )?next (?:lesson|topic|chapter|part|step)|lecon suivante|prossima lezione|isomo rikurikira|下一课|make it (?:shorter|longer|simpler|better|funnier|formal|polite|more|less)|say it (?:simpler|differently)|i (?:do not|don'?t) (?:understand|get it)|what do you mean|pourquoi|comment|explique|encore|plus|perche|come|spiega|ancora|kuki|gute|sobanura|komeza|为什么|怎么|继续|解释|再)(?![a-z])/;
let past = [], at = 0, noted = 0, off = 0;
const flat = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’-]/g, ' ');
const words = (t) => /[\u4e00-\u9fff]/.test(t) ? t.replace(/\s/g, '').length / 2 : t.split(' ').length;
export const think = {
  get ready() { return Date.now() > off; },
  grave: (t) => GRAVE.test(t),
  writes: (t, l) => (WRITE[l].test(l === 'en' ? t : flat(t)) || l !== 'en' && WRITE.en.test(t)) && words(t) > 2,
  asks: (t, l) => (ASKS[l].test(l === 'en' ? t : flat(t)) || l !== 'en' && ASKS.en.test(t)) && words(t) > 1.4,
  big: (t, l) => l === 'en' && BIG.test(t),
  // "Why?" or "make it shorter", soon after one of its answers
  follows: (t) => think.after(t) || Date.now() - at < (/lesson|lecon|lezione|isomo|课/.test(flat(t)) ? 1800000 : 120000) && MORE.test(flat(t)) && words(t) < 12,
  after: (t) => Date.now() - noted < 120000 && MORE.test(flat(t)) && words(t) < 4.5 && (words(t) < 2.6 || !/^(?:(?:and|but|so|et|mais|e|ma) )*(?:why (?!(?:is|was|would|not) (?:that|it)$)|pourquoi |perche |kuki |为什么)/.test(flat(t))) && !/^(?:how (?!come|so)|(?:e |ma )?come .|(?:et )?comment .)/.test(flat(t)),
  forget() { past = []; at = noted = 0; },
  // An answer Max knew by heart, so "why?" or "tell me more" can go on from there.
  note(q, say) { past = [...past, [q.slice(0, 700), say]].slice(-3); noted = Date.now(); },
  // spoken: { alts } when the words came through a speech recogniser. Then the answer may hold heard, the words as they were meant.
  async ask(q, lang, mode, fresh, spoken) {
    if (fresh) this.forget();
    const long = !mode && LONG.test(flat(q.toLowerCase())) && !/^(?:what|who|why|how|when|where|is|are)\b/i.test(q);
    try {
      const r = await fetch('api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q.slice(0, 700), lang, long, mode, ...(spoken && { heard: true, alts: spoken.alts }), past: Date.now() - Math.max(at, noted) < 30 * 60000 ? past : [] }), signal: AbortSignal.timeout?.(55000) });
      const j = await r.json(); if (!j.say && j.heard) return { heard: j.heard, say: '' };
      if (!j.say) { if (j.error === 'off') off = Date.now() + 36e5; else if (j.error === 'limit') off = Date.now() + 6e5; return { error: j.error ?? 'model' }; }
      past = [...past, [(j.heard ?? q).slice(0, 700), j.say.slice(0, 6000)]].slice(-3); at = Date.now(); return { say: j.say, heard: j.heard, long, cut: j.cut };
    } catch (e) { if (e instanceof TypeError) lost(); return { error: 'model' }; }
  },
};
// Can the one have been misheard as the other? Only then a correction is used without asking. Letters that sound alike
// count as the same. A number or a "not" that was clearly said may never disappear or turn up.
const sound = (t) => flat(t.toLowerCase()).replace(/ph/g, 'f').replace(/[^\p{L}\p{N}]/gu, '').replace(/[bp]/g, 'p').replace(/[dt]/g, 't').replace(/[gkcq]/g, 'k').replace(/[sz]/g, 's').replace(/[fv]/g, 'f').replace(/[mn]/g, 'n').replace(/[lr]/g, 'l').replace(/[aeiouyhw]+/g, 'a').replace(/(.)\1+/g, '$1');
const NOT = /\b(?:not|no|never|\w+n['’]?t|cannot|pas|jamais|non|mai|si|nta)\b|不|没/i, COUNT = /\b(?:one|won|two|to|too|three|four|for|five|six|seven|eight|ate|nine|ten|eleven|twelve|\w+teen|\w+ty|hundred|half|un|deux|trois|quatre|cinq|sept|huit|neuf|dix|due|tre|quattro|cinque|sei|sette|otto|nove|dieci)\b/i, digits = (t) => (t.match(/\d+/g) ?? []).join();
export function alike(a, b) {
  if (digits(a) !== digits(b) && (digits(a) || !COUNT.test(a)) || NOT.test(a) !== NOT.test(b)) return false; if (/[\u4e00-\u9fff]/.test(a + b)) return Math.min(a.length, b.length) / Math.max(a.length, b.length) > .5;
  const x = sound(a), y = sound(b); let row = [...Array(y.length + 1).keys()];
  for (let i = 1; i <= x.length; i++) { const n = [i]; for (let j = 1; j <= y.length; j++) n[j] = Math.min(row[j] + 1, n[j - 1] + 1, row[j - 1] + (x[i - 1] !== y[j - 1])); row = n; }
  return 1 - row[y.length] / Math.max(x.length, y.length, 1) >= .65;
}
// What is said aloud and what is put on the page. Short answers are only spoken.
export function split(say, long) {
  const code = /```/.test(say), text = say.replace(/^#+ */gm, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/^\* /gm, '- '), n = words(text.replace(/\s+/g, ' '));
  if (!code && !(long && n > 25) && n < 75) return { line: text.replace(/\s*\n+\s*/g, ' ').replace(/[*_`]/g, '') };
  if (long || code) return { page: text };
  const s = text.replace(/\s*\n+\s*/g, ' ').match(/[^.!?。！？]+[.!?。！？]+/g) ?? [text]; return { page: text, line: s.slice(0, 2).join('').trim() };
}
