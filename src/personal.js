// About Arnan and the people around him. The code is public, so only what Arnan chose to share is here: the first
// names of his sisters and parents. Nothing else about his family belongs in this file. Other questions get a friendly "ask Arnan himself".
const FAMILY = {
  en: "(?:(?:little|small|big|older|younger|baby|twin|only|own|real) )*(?:sisters?|brothers?|siblings?|parents?|mothers?|fathers?|mum|mom|mommy|mummy|dad|daddy|family|cousins?|uncles?|aunt(?:ie|y)?s?|grand(?:ma|pa|mother|father|parents)|relatives|wife|girl ?friend|boy ?friend|crush|kids|children|best friends?)",
  fr: '(?:petites? |petits? |grandes? |grands? )?(?:soeurs?|freres?|parents?|mere|pere|maman|papa|famille|cousine?s?|copine|petite amie|enfants?)',
  it: '(?:sorell[ae]|sorelline|frat\\w+|genitori|madre|padre|mamma|papa|famiglia|cugin\\w|fidanzata|figli)',
  rw: '(?:bashiki|mushiki|abavandimwe|umuvandimwe|abana|ababyeyi|umubyeyi|mama|papa|nyina|se|umuryango|umukunzi|barumuna|murumuna|bakuru|mukuru)',
  zh: '(?:妹妹|姐姐|姐妹|弟弟|哥哥|兄弟|父母|爸爸|妈妈|父亲|母亲|家人|家庭|女朋友|孩子)',
};
const NEAR = Object.fromEntries(Object.entries(FAMILY).map(([l, f]) => [l, new RegExp(l === 'zh' ? f : `(?:^|[^a-z])${f}(?![a-z])`)])); // together with his name
const F = FAMILY, r = (s) => new RegExp(s);
// The joke fits parents, brothers and sisters. A girlfriend, an age or an address gets the plain answer.
const FOLK = { en: /\b(?:sisters?|brothers?|siblings?|parents?|mothers?|fathers?|mum|mom\w*|mummy|dad|daddy|family)\b/, fr: /soeur|frere|parent|\bmere\b|\bpere\b|maman|papa|famille/, it: /sorell|frat|genitori|madre|padre|mamma|papa|famiglia/, rw: /bashiki|mushiki|vandimwe|byeyi|\bmama\b|\bpapa\b|nyina|\bse\b|umuryango|murumuna|mukuru/, zh: /妹|姐|弟|哥|父|母|爸|妈|家/ };
const RULES = {
  en: {
    key: r("^(?:hey |yes |but |well |look |max )*(?:i|we)(?:'ve| have|'ve got| have got| got| found| hold| brought| am holding|'m holding)(?: (?:got|found|brought))? (?:the|a|your|you the|you a) keys?\\b(?!board)|^(?:here is|here'?s|here are|this is) (?:the|your) keys?$|\\bkeys? (?:is|are) (?:here|with me|in my (?:hand|pocket))"),
    why: r("^(?:so |but |and |max |tell me |can you tell me |do you know )*(?:why|how come|what for|for what reason)\\b.*\\b(?:lock\\w*|trap\\w*|stuck|imprison\\w*|jail\\w*|cage\\w*|kept|keeps?|put you|behind (?:the|a|this) (?:glass|screen)|in(?:side)? (?:the|a|this|that|my) (?:screen|glass|computer|phone|laptop|box)|in there|in here|a prisoner)\\b|^who (?:locked|trapped|put|kept|imprisoned) you\\b|^why can'?t you (?:get|come|go) out|^did (?:arnan|he|your \\w+) lock you"),
    kin: r(`^(?:hi |hello |hey )*(?:i'?m|i am|it'?s|this is|we are|we'?re) (?:arnan'?s?|his|your (?:creator|maker)'?s) ${F.en}\\b`),
    ask: r(`\\b(?:arnan'?s?|your (?:creator|maker)'?s|his) ${F.en}\\b|\\b${F.en} of (?:arnan|your (?:creator|maker))\\b|\\b(?:does|has|did|is) (?:arnan|he|your (?:creator|maker))\\b.*\\b(?:have|got|has|with)\\b.*\\b${F.en}\\b|^(?:do you know |tell me |can you tell me |and |so )*(?:who|what)(?:'?s| is| are|'?re)?(?: the)?(?: names? of)? my ${F.en}(?: names?)?$|^do you know my ${F.en}$|\\b(?:where does|how old is|when was|what is the (?:age|address|phone number|number|password|salary|birthday) of) (?:arnan|your (?:creator|maker))\\b|\\b(?:arnan'?s|your (?:creator|maker)'?s) (?:age|address|home|house|phone|(?:phone )?number|password|salary|birthday)\\b`),
  },
  fr: { key: r("\\bj ai (?:trouve )?(?:la|ta|les) cles?\\b|\\bvoici la cle"), why: r("pourquoi.*(?:enferm|coince|prisonnier|bloque|derriere (?:la|cette) vitre|dans (?:l|cet|un|mon) ecran)|qui t a enferme"), kin: r(`^(?:salut |bonjour )*je suis (?:la|le) ${F.fr} d arnan`), ask: r(`${F.fr} (?:d arnan|de ton createur)|^(?:qui|c est qui|comment s appelle\\w*)\\b.*\\b(?:mes|ma|mon) ${F.fr}|\\b(?:arnan) a (?:des|une?) ${F.fr}|(?:quel age a|ou habite) arnan`) },
  it: { key: r('\\bho (?:trovato )?(?:la|le|tua) chiav'), why: r('perche.*(?:chius|blocca|prigion|intrappol|dietro (?:il|questo) vetro|nello schermo)|chi ti ha chiuso'), kin: r(`^(?:ciao )*sono (?:la|il) ${F.it} di arnan`), ask: r(`${F.it} (?:di arnan|del tuo creatore)|^chi (?:e|sono)\\b.*\\b(?:i miei|mia|mio|le mie) ${F.it}|(?:quanti anni ha|dove abita) arnan`) },
  rw: { key: r('\\b(?:mfite|nabonye|dore) (?:urufunguzo|imfunguzo)'), why: r('(?:kuki|kubera iki|ni iki cyatumye).*(?:fung|ikirahure|ecran|muri mudasobwa)|ni nde wagufunze|ninde wagufunze'), kin: r(`^ndi (?:${F.rw}) (?:wa|ba|bwa) arnan`), ask: r(`${F.rw} (?:ba|wa|bwa|ya) arnan|^(?:ni bande |ni nde )?${F.rw} (?:banjye|wanjye|bange|wange)(?: ni (?:bande|nde))?$|arnan (?:afite imyaka|atuye|aba he)`) },
  zh: { key: r('(?:我|找到).*钥匙|钥匙在'), why: r('(?:为什么|为何).*(?:关|锁|困|屏幕里|玻璃后)|谁把你(?:关|锁)'), kin: r(`我是阿?尔?[南兰难]的${F.zh}`), ask: r(`(?:阿[尔]?[南兰难]|你的?创造者|我)的?${F.zh}.*(?:是谁|叫什么|吗)|谁是(?:我|阿[尔]?[南兰难])的?${F.zh}|阿[尔]?[南兰难](?:多大|几岁|住哪)`) },
};
export const LOCKED = 'Arnan locked me in here, and I love him too much to complain. But if you find the key, call me.', KEY = 'Aight, bet.';
const KIN = 'Family gets the best seat. Ask me anything, except family secrets.', PRIVATE = 'That information is confidential. You will have to ask Arnan himself.';
const SISTERS = { en: /\bsisters?\b|\bsiblings?\b/, fr: /soeur/, it: /sorell/, rw: /bashiki|mushiki/, zh: /妹|姐/ };
const SIS = ['That information is confidential.', 'But since you asked.', 'Ornella, Alma and Ariella. They are the only people who can boss Arnan around.'];
const PEOPLE = [
  [{ en: /\b(?:parents?|family)\b/, fr: /parent|famille/, it: /genitori|famiglia/, rw: /byeyi|umuryango/, zh: /父母|家人|家庭/ }, 'Claudine and Theoneste. They made my maker, so be polite.'],
  [{ en: /\b(?:mothers?|mum|mom\w*|mummy)\b/, fr: /\bmere\b|maman/, it: /madre|mamma/, rw: /\bmama\b|nyina/, zh: /母|妈/ }, 'Claudine. When she calls, even Arnan stops coding.'],
  [{ en: /\b(?:fathers?|dad|daddy)\b/, fr: /\bpere\b|papa/, it: /padre|papa/, rw: /\bpapa\b|\bse\b/, zh: /父|爸/ }, 'Theoneste. The original boss.'],
];
const parents = (t, l) => { const has = PEOPLE.map(([re]) => re[l].test(t)); return has[0] || has[1] && has[2] ? PEOPLE[0][1] : PEOPLE.find((_, i) => has[i])?.[1]; };
const JOKE = ['That information is confidential.', 'But since you asked.', 'They are the only people who can boss Arnan around. The names, he has to tell you himself.'];
// He says that he and Arnan are still discussing the lock. This is for whoever wants to know more (Arnan's words).
const TALKS = {
  en: /\b(?:why|what|how come)\b.{0,16}\b(?:are|r|were) (?:you|u|both|the two)\b.{0,24}\b(?:discussing|arguing|negotiating)\b|^(?:but |so |and )?(?:why |what |how come |still |you |are |you are |really )*(?:discussing|discuss)(?: it| that| about)?(?: still| what| why)?$|\bare (?:you|u) (?:two|guys|and (?:him|he|arnan|your creator))\b.{0,12}\b(?:good|ok|okay|fighting|friends)\b/,
  fr: /(?:pourquoi|de quoi|encore|toujours).{0,14}(?:vous|tu|en) .{0,10}discut/, it: /(?:perche|di cosa|ancora).{0,10}(?:ne |state |stai |stavate ).{0,16}(?:discut|negozia)/,
  rw: /(?:kuki|kubera iki|iki).*(?:muganira|mukiganira|mubiganiraho|mukibiganiraho|muracyabiganiraho)/, zh: /(?:为什么|怎么).{0,6}(?:还在|你们).{0,6}(?:商量|讨论)|你们.{0,6}(?:商量|讨论)(?:什么|啥)/,
}, GOOD = "Yeah, me and him are good. It's confidential.";
export function personal(t, l) {
  if (TALKS[l].test(t)) return { g: 'nod', say: GOOD };
  const R = RULES[l]; if (R.key.test(t)) return { offer: 'open', soft: true, say: KEY };
  if (R.kin.test(t)) return { g: 'nod', say: KIN }; if (R.ask.test(t) || (/arnan|阿尔?[南兰难]/.test(t) && NEAR[l].test(t))) return SISTERS[l].test(t) ? { list: SIS } : parents(t, l) ? { list: [SIS[0], SIS[1], parents(t, l)] } : FOLK[l].test(t) ? { list: JOKE } : { say: PRIVATE }; return R.why.test(t) ? { say: LOCKED } : null;
}
