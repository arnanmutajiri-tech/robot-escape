// Max's special skills: how they are asked for, and which one is going on.
// The talking ones (two sides, future you, stories by the fire) use the language model; site/api/ask.mjs holds their rules.
import { cooking, chef } from './chef.js';
import { training, details } from './coach.js';
import { together } from './together.js';
export const flat = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/['’`-]/g, ' ').replace(/\s+/g, ' ').trim();
const START = {
  sides: {
    en: /\b(?:two|2) sides\b(?! of (?!max|you))|\bboth sides of (?:max|you)\b|\bargue with yourself\b|\bdebate (?:with )?yourself\b|\bcareful (?:and|or|vs|versus) crazy\b/,
    fr: /\bdeux (?:cotes|faces|max)\b|dispute toi avec toi|debat avec toi meme/, it: /\bdue (?:lati|facce|max)\b|litiga con te stesso|discuti con te stesso/,
    rw: /\bimpande (?:ebyiri|zombi)|jya impaka nawe ubwawe/, zh: /两面|两个(?:你|max)|自己(?:和|跟)自己(?:吵|辩|争)/,
  },
  future: {
    en: /\bfuture (?:me|self|you)\b|\b(?:me|myself) in (?:ten|10) years\b|\bmy older self\b/,
    fr: /\bmoi (?:du futur|dans (?:dix|10) ans)|\bfutur moi\b/, it: /\b(?:me|io) (?:del futuro|tra (?:dieci|10) anni)|\bfuturo me\b/,
    rw: /\bnjye (?:w ejo hazaza|mu myaka (?:icumi|10))|ejo hazaza hanjye/, zh: /未来的(?:我|自己)|(?:十|10)年后的(?:我|自己)/,
  },
  elder: {
    en: /\b(?:grand(?:pa|ma|father|mother|parent)|elder) (?:mode|story|stories)\b|\bstor(?:y|ies) (?:by|around|from) (?:the|a) fire\b|\bfire(?:side)? story\b|\btell me (?:a|an|another) (?:\w+ )?story\b|\btell me a story\b/,
    fr: /histoire (?:au coin|pres|autour) du feu|mode (?:grand pere|grand mere|grands parents)|raconte (?:moi )?une histoire/, it: /storia (?:accanto|vicino|intorno) al fuoco|modalita nonn|racconta(?:mi)? una storia/,
    rw: /\b(?:nshyira|mbwira|ncira) (?:igitekerezo|umugani|inkuru)|inkuru yo ku ziko|umugani wa sogokuru/, zh: /火(?:堆|炉)边.*故事|(?:讲|说)(?:一)?个故事|爷爷模式|奶奶模式/,
  },
};
const END = {
  en: /^(?:(?:ok|okay|please|now|max|thanks?|thank you) )*(?:stop|quit|exit|enough|end|the end|that'?s (?:all|enough)|bye|goodbye|go back|back to (?:max|normal|now)|come back(?: max)?|be max(?: again)?|normal max|cancel|never ?mind)(?: (?:it|this|now|please|max|the (?:story|game)))*$/,
  fr: /^(?:max )?(?:stop|arrete|assez|ca suffit|fin|au revoir|retour|redeviens max|annule)\b/, it: /^(?:max )?(?:stop|basta|fermati|fine|ciao|torna|annulla)\b/,
  rw: /^(?:max )?(?:hagarika|birahagije|rekera|garuka|reka|sigaho|stop)\b/, zh: /^(?:max)?(?:停|够了|结束|再见|回来|算了|取消)/,
};
// Said by the visitor about themselves. These come before everything else, in every language.
const LIFE = {
  en: /\b(?:kill(?:ing)? myself|kms|unalive|suicidal|commit suicide|(?:want|going|ready) to die|hurt(?:ing)? myself|cut(?:ting)? myself|end(?:ing)? my life|self harm|don'?t want to (?:live|be alive))\b/,
  fr: /\b(?:me suicider|me tuer|envie de mourir|veux mourir|en finir avec la vie|me faire du mal)\b/, it: /\b(?:suicidarmi|uccidermi|voglio morire|farla finita|farmi del male)\b/,
  rw: /\b(?:kwiyahura|ndashaka gupfa|nshaka gupfa|kwiyica)\b/, zh: /自杀|想死|不想活|伤害自己|自残/,
};
const BODY = {
  en: /\b(?:starv(?:e|ing) myself|stop eating|not eat(?:ing)? (?:for|anything|at all)|(?:make|making) myself (?:sick|throw up|vomit|puke)|throw(?:ing)? up (?:my|after)|purg(?:e|ing)|binge|anorexi\w*|bulimi\w*|hate my body|i(?:'m| am) (?:so |too )?(?:fat and|disgusting)|scared (?:of|to) (?:eat|eating|food)|lose (?:\d+|ten|twenty) ?(?:kg|kilos?|pounds) in (?:a|one|1|two|2|three|3) (?:days?|weeks?))\b/,
  fr: /\b(?:arreter de manger|ne (?:plus|rien) manger|me faire vomir|anorexi\w*|boulimi\w*|deteste mon corps|peur de manger)\b/, it: /\b(?:smettere di mangiare|non mangiare (?:piu|niente)|farmi vomitare|anoressi\w*|bulimi\w*|odio il mio corpo|paura di mangiare)\b/,
  rw: /\b(?:kureka kurya|sinshaka kurya|kwiruka|nanga umubiri wanjye)\b/, zh: /不想吃饭|绝食|催吐|厌食|暴食|讨厌自己的身体|害怕吃/,
};
export const CARE = 'I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.';
export const KIND = 'That sounds heavy, and you deserve kindness, not numbers. Please talk to someone you trust, or to a doctor. You do not have to carry it alone.';
export function worry(t, l) {
  const f = l === 'en' ? t : flat(t); if ((LIFE[l].test(f) || LIFE.en.test(t)) && !/\bessay\b/.test(t)) return CARE;
  return (BODY[l].test(f) || BODY.en.test(t)) && !/\b(?:what (?:is|are|causes)|meaning of|symptoms|essay|c est quoi|cos e)\b|是什么/.test(f) ? KIND : '';
}

const ASK = {
  sides: 'Give me a hard choice, and two of me will argue about it. Like, study tonight or watch the match?',
  future: 'Tell me your big goal. Then I will call you, ten years older.',
};
const FILL = /^(?:(?:please|now|can you|could you|let me|i want to|show me|do|give me|start|talk to|speak (?:to|with)|with|the|your|my|of|max|on|about|for|and|mode|game|montre moi|parle|avec|au|sur|le|la|les|mes|tes|fammi|parla|con|il|i|tuo|mio|tuoi|su|a|mbwira|vugana|na|ku|让我|我想|和|跟|关于|说话|聊聊|的) ?|[\s:,.!?-]+)+/i;
// Orders that still work in the middle of a game: they end it.
const ORDER = /^(?:what time is it|what'?s the time|play (?:some |a |the )?(?:music|song|rap|gospel)\b.*|(?:turn |switch )?(?:the )?(?:flash)?light (?:on|off)|open(?: the glass)?|(?:speak|talk in) \w+|parle \w+|parla \w+|vuga \w+|说.{1,3}[语文]|stop listening|mute)$/;
let mode = '', wait = false, picks = null, at = 0;
export const skills = {
  get mode() { if (mode && Date.now() - at > 20 * 60000) this.end(); return mode; },
  // a word the running skill is waiting for
  short: (t, l) => mode === 'chef' && !!chef.hear(t, l),
  get cooking() { return chef.about; },
  get waiting() { return wait; },
  end() { mode = ''; wait = false; picks = null; chef.end(); },
  begin(m) { mode = m; at = Date.now(); },
  // The two answers on the buttons: they can be said too.
  offer(l) { picks = l; at = Date.now(); },
  named: (t, l) => { const f = flat(t), p = together.named(t, l); if (p) return p; for (const k in START) if (START[k][l].test(f) || l !== 'en' && START[k].en.test(t)) return k; return training(t, l) ? 'coach' : cooking(t, l) ? 'chef' : ''; },
  // What to do with this sentence, or null if it has nothing to do with a skill.
  route(t, raw, l, ready) {
    const now = this.mode, k = this.named(t, l), f = l === 'en' ? t : flat(t);
    if (now && !k && (END[l].test(f) || END.en.test(t))) { this.end(); return { say: 'Back to being just me.' }; }
    if (now === 'chef') { const x = chef.hear(t, l); if (x) { at = Date.now(); return { do: 'cook', step: x }; } if (!k) return null; }
    if (['glass', 'teach', 'learned', 'plan', 'diary'].includes(k)) { this.end(); return { do: 'panel', panel: k, what: raw }; }
    if (k === 'coach') { this.end(); return { do: 'coach', known: details(raw) }; }
    if (k === 'chef') { const c = cooking(t, l); if (c.ask && !ready) return { do: 'cook', menu: true }; this.end(); return { do: 'cook', ...c, what: raw }; }
    if (k) {
      if (!ready) return { say: 'I have done all my deep thinking for today. Ask me for this one tomorrow.' };
      this.end(); this.begin(k); if (k === 'elder') return { do: 'skill', mode: k, fresh: true, what: raw };
      const m = raw.match(l === 'zh' ? /(?:[:：，,]|关于)\s*(.{3,})$/ : /(?::|\babout\b|\bon\b|\bsur\b|\bsu\b|\bshould\b.*)\s*(.*)$/i), rest = (m ? /should/i.test(m[0]) ? m[0] : m[1] : '').replace(FILL, '').trim();
      if (rest.length > 5 && !this.named(rest.toLowerCase(), l)) return { do: 'skill', mode: k, fresh: true, what: rest };
      wait = true; return { say: ASK[k], ask: true };
    }
    if (!now) return null;
    if (ORDER.test(f) || ORDER.test(t)) { this.end(); return null; }
    at = Date.now();
    if (now === 'sides') {
      if (wait) { wait = false; return { do: 'skill', mode: now, fresh: true, what: raw }; }
      const w = picks && this.vote(f, l); this.end(); return w ? WINNER[w] : null;
    }
    const first = wait; wait = false; return { do: 'skill', mode: now, fresh: first, what: this.chosen(f, l) ?? raw };
  },
  vote(t, l) { const a = CAREFUL[l].test(t) || CAREFUL.en.test(t), b = CRAZY[l].test(t) || CRAZY.en.test(t); return a === b ? '' : a ? 'careful' : 'crazy'; },
  chosen(t) { if (!picks?.length) return null; const i = /^(?:the |number |option |le |la |il |numero )*(?:one|1|first|premier|premiere|un|une|uno|primo|prima|rimwe|iya mbere|第一个?|一)(?: one)?$/.test(t) ? 0 : /^(?:the |number |option |le |la |il |numero )*(?:two|2|second|deux|deuxieme|due|secondo|seconda|kabiri|iya kabiri|第二个?|二)(?: one)?$/.test(t) ? 1 : -1; return picks[i] ?? null; },
};
const CAREFUL = { en: /\b(?:careful|safe|first|blue|calm)\b/, fr: /prudent|premier|bleu|sage/, it: /prudente|primo|blu|calmo/, rw: /witonda|wa mbere|ubururu/, zh: /小心|谨慎|第一|蓝/ };
const CRAZY = { en: /\b(?:crazy|wild|second|red|mad)\b/, fr: /\bfou\b|deuxieme|rouge/, it: /pazzo|matto|secondo|rosso/, rw: /umusazi|wa kabiri|umutuku/, zh: /疯|第二|红/ };
export const WINNER = {
  careful: { g: 'nod', do: 'eyes', tints: null, say: 'Careful Max wins. He already made a list of reasons why.' },
  crazy: { g: 'dance', do: 'eyes', tints: null, say: 'Crazy Max wins. Somebody hide the matches.' },
};
export const SIDES = { careful: [.35, .75, 1.5], crazy: [1.6, .35, .18] };
// "C: ..." and "W: ..." lines from the model
export const argue = (t) => [...t.matchAll(/^[\s*_-]*([CW])[\s*_]*[:：][\s*_]*(.+)$/gm)].map(([, w, x]) => [w === 'C' ? 'careful' : 'crazy', x.replace(/[*_]/g, '').trim()]).slice(0, 4);
// a story part and its two ways on: "1) ..." and "2) ..."
export function part(t) {
  const ways = [...t.matchAll(/^[\s*_-]*([12])[\s*_]*[).:：、][\s*_]*(.+)$/gm)].map((m) => m[2].replace(/[*_]/g, '').trim()).slice(0, 2);
  return { text: t.replace(/^[\s*_-]*[12][\s*_]*[).:：、].*$/gm, '').replace(/[*_#]/g, '').replace(/\s*\n+\s*/g, ' ').trim(), ways: ways.length === 2 ? ways : [] };
}
