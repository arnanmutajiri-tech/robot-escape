// What Max does for the visitor outside this page: he opens sites, already filled in, and keeps notes on this device.
// He never sends anything. Every message, mail or appointment waits for the visitor to press send or save.
const w = (en, fr, it, rw, zh) => ({ en, fr, it, rw, zh }), q = encodeURIComponent;
export const DO = {
  open: 'Opening it now.', mail: 'It is ready. Read it first, then you press send.', prompt: 'I wrote it in for you. Read it, then you press send.', day: 'I filled it in. Check it, then you press save.', way: 'I found you the way.', find: 'I am looking there for you.',
  no: 'I cannot open programs from inside a website, only other sites.', kept: 'Got it. I will remember that, on this device only.', told: 'This is what you told me.', all: 'This is everything I remember.', none: 'You have not given me anything to remember yet.', gone: 'Done. I forgot it.', wiped: 'Done. I forgot everything you told me.',
  secret: 'Not that one. Never tell me passwords, codes or card numbers.', full: 'My memory is full. Take something out first.', show: 'Tell me what to do, or pick one of these.', unknown: 'I do not remember anything about that.',
};
// [what people call it, its name, where it lives, how to search there]
const SITES = [
  [/you ?tube|油管/, 'YouTube', 'https://www.youtube.com/', (s) => `https://www.youtube.com/results?search_query=${s}`],
  [/g ?mail|google mail|(?:my |mes |mon |la mia |le mie )?(?:e ?mails?|inbox|courriels?|boite mail)|谷歌邮箱|邮箱/, 'Gmail', 'https://mail.google.com/'],
  [/(?:google )?maps?|google map|carte|mappe?|ikarita|地图/, 'Google Maps', 'https://www.google.com/maps', (s) => `https://www.google.com/maps/search/?api=1&query=${s}`],
  [/(?:google )?(?:calend(?:ar|rier|ario)|agenda|kalindari)|日历/, 'Google Calendar', 'https://calendar.google.com/'],
  [/what ?s ?app|watsapp/, 'WhatsApp', 'https://web.whatsapp.com/'], [/spotify/, 'Spotify', 'https://open.spotify.com/', (s) => `https://open.spotify.com/search/${s}`],
  [/insta(?:gram)?|\big\b/, 'Instagram', 'https://www.instagram.com/'], [/tik ?tok|抖音/, 'TikTok', 'https://www.tiktok.com/', (s) => `https://www.tiktok.com/search?q=${s}`], [/face ?book|脸书/, 'Facebook', 'https://www.facebook.com/'],
  [/twitter|x(?:\.com)?/, 'X', 'https://x.com/', (s) => `https://x.com/search?q=${s}`], [/snap ?chat/, 'Snapchat', 'https://web.snapchat.com/'], [/telegram/, 'Telegram', 'https://web.telegram.org/'], [/linked ?in/, 'LinkedIn', 'https://www.linkedin.com/'],
  [/pinterest/, 'Pinterest', 'https://www.pinterest.com/', (s) => `https://www.pinterest.com/search/pins/?q=${s}`], [/reddit/, 'Reddit', 'https://www.reddit.com/', (s) => `https://www.reddit.com/search/?q=${s}`], [/discord/, 'Discord', 'https://discord.com/app'],
  [/netflix/, 'Netflix', 'https://www.netflix.com/'], [/amazon|亚马逊/, 'Amazon', 'https://www.amazon.com/', (s) => `https://www.amazon.com/s?k=${s}`],
  [/claude/, 'Claude', 'https://claude.ai/new'], [/chat ?gpt|gpt/, 'ChatGPT', 'https://chatgpt.com/'], [/gemini/, 'Gemini', 'https://gemini.google.com/app'],
  [/git ?hub/, 'GitHub', 'https://github.com/', (s) => `https://github.com/search?q=${s}`], [/canva/, 'Canva', 'https://www.canva.com/'], [/figma/, 'Figma', 'https://www.figma.com/'],
  [/(?:google )?drive|谷歌云盘/, 'Google Drive', 'https://drive.google.com/'], [/(?:google )?docs?(?:ument)?/, 'Google Docs', 'https://docs.google.com/document/'], [/(?:google )?(?:sheets?|spreadsheets?)/, 'Google Sheets', 'https://docs.google.com/spreadsheets/'], [/(?:google )?slides?/, 'Google Slides', 'https://docs.google.com/presentation/'],
  [/google photos?/, 'Google Photos', 'https://photos.google.com/'], [/google translate|(?:google )?traduction|traduttore|谷歌翻译|翻译/, 'Google Translate', 'https://translate.google.com/'], [/google classroom|classroom/, 'Google Classroom', 'https://classroom.google.com/'], [/google meet|meet/, 'Google Meet', 'https://meet.google.com/'], [/zoom/, 'Zoom', 'https://zoom.us/'],
  [/wiki ?pedia|维基百科/, 'Wikipedia', 'https://www.wikipedia.org/', (s, l) => `https://${l}.wikipedia.org/w/index.php?search=${s}`], [/irembo/, 'Irembo', 'https://irembo.gov.rw/'],
  [/google|谷歌/, 'Google', 'https://www.google.com/', (s) => `https://www.google.com/search?q=${s}`],
];
const ANY = SITES.map(([r]) => r.source).join('|'), whole = (t) => SITES.find(([r]) => new RegExp(`^(?:${r.source})$`).test(t));
// The same text without accents and capitals, letter for letter, so a piece found here can be cut out of the real words.
export const bare = (t) => [...t.normalize('NFC')].map((c) => { const b = c.normalize('NFD')[0].toLowerCase(); return /['’`-]/.test(c) ? ' ' : b.length === c.length ? b : c; }).join('');
// Where each part begins: older browsers do not say, so there it is looked up, part after part.
const spots = (() => { try { return !!new RegExp('a', 'd'); } catch { return false; } })();
export function cut(raw, re) {
  const m = new RegExp(re.source, spots ? 'd' : '').exec(bare(raw)); if (!m) return m; let from = m.index;
  const at = m.indices ?? m.map((x, i) => { if (x === undefined) return; const k = i ? m.input.indexOf(x, from) : m.index; if (i && k >= 0) from = k; return [k, k + x.length]; });
  return m.map((x, i) => x === undefined || at[i][0] < 0 ? undefined : raw.slice(...at[i]).trim());
}
const first = (raw, l) => { for (const re of l) { const m = cut(raw, re); if (m) return m; } return null; };
export const up = (t) => t ? t[0].toUpperCase() + t.slice(1) : t, end = (t) => t.replace(/[\s,]*(?:please|for me|s il te pla[iî]t|per favore|nyamuneka)?[\s.,!。！]*$/i, '').trim();
export const PRE = '^(?:(?:please|can you|could you|will you|would you|now|okay|ok|and|then|i want you to|peux tu|tu peux|puoi|ushobora|nyamuneka|请|帮我|你能) ?)*', TAIL = '(?: ?(?:app|application|website|site|page|please|for me|now|right now|s il te plait|per favore|nyamuneka|吧|一下))*$';
const OPEN = new RegExp(`${PRE}(?:open(?: up)?|launch|go to|take me to|bring up|pull up|start|ouvre(?: moi)?|ouvrir|lance|va sur|apri(?:mi)?|avvia|vai su|m?fungura|nfungurira|jya kuri|打开|开启|启动) ?(?:my |the |a |an |mon |ma |mes |le |la |les |l |il |lo |i )?(.+?)${TAIL}`);
const MACHINE = /^(?:calculator|notepad|paint|terminal|(?:my )?files?|file explorer|finder|settings|control panel|task manager|(?:microsoft )?(?:word|excel|power ?point)|photoshop|premiere(?: pro)?|vs ?code|visual studio(?: code)?|steam|blender|calculatrice|parametres|calcolatrice|impostazioni|计算器|设置)$/;
const LOOK = [
  new RegExp(`${PRE}(?:search|look|check|go)(?: up| on| in)? (?:on |in )?(${ANY}) (?:and search )?(?:for |about )?(.+)`), new RegExp(`${PRE}(?:open|ouvre|apri|fungura) (${ANY}) (?:and|et|e|maze) (?:search(?: for)?|look for|find|cherche|cerca|ushakishe) (.+)`), new RegExp(`${PRE}在? ?(${ANY})(?:上|里)?(?:搜索|搜一下|搜|查找|查|找) ?(.+)`),
];
const LOOK2 = new RegExp(`${PRE}(?:search|find|look|show me|cherche|trouve|cerca|trova|shakisha)(?: up| for)? (.+?) (?:on|in|sur|su|kuri) (?:the |la |le )?(${ANY})${TAIL}`), PLAY = new RegExp(`${PRE}(?:open|ouvre|apri|fungura) (you ?tube|spotify) (?:and|et|e|maze) (?:play|mets|joue|metti|suona|ucurange) (.+)`);
const PICS = new RegExp(`${PRE}(?:show me|find(?: me)?|search(?: for)?|look for|i want to see|montre moi|cherche|mostrami|cerca|nyereka) (?:some |a few |des |delle |le )?(?:pictures?|photos?|images?|pics|immagini|foto|amafoto(?: ya| y)?) (?:of|de|d|di) ?(?:the |a )?(?!me\\b|us\\b|you\\b)(.+)`);
const WAY = [
  /(?:directions?|navigate(?: me)?|the way|route) (?:to|for) (.+)/, /^(?:.* )?how (?:do|can|would|should) (?:i|we) (?:get|go|drive|walk) to (?!(?:sleep|bed|know|heaven|hell|space|mars|the (?:moon|sun|next|gym)|university|college|work\b.*\bfaster)\b)(.+)/, /(?:itineraire|chemin|route) (?:pour|vers|jusqu a|jusqu au) (.+)/, /comment (?:aller|je vais|on va|se rendre) (?:a|au|aux|en|jusqu a) (.+)/,
  /(?:indicazioni|strada) per (.+)/, /come (?:arrivo|si arriva|vado|si va) (?:a|al|alla|allo|in) (.+)/, /inzira (?:ijya|igana) (?:i|kuri|ku|mu) (.+)/, /(?:怎么去|导航去|导航到|带我去) ?(.+)/, /^(?:去|到)? ?(.+?) ?(?:怎么走|的路线)/,
];
const ONMAP = new RegExp(`${PRE}(?:where is|show me|find|open|ou est|montre moi|dov e|mostrami|nyereka)? ?(.+?) (?:on|sur|su|sulla|ku) (?:the |a |la |le )?(?:google )?(?:maps?|carte|mappa|ikarita)${TAIL}`);
const TEXT = [
  /(?:send|write|text|draft)(?: me)? (?:a |an |the )?(?:quick |short )?(?:whats ?app|text|sms|message)(?: message)?(?: on whats ?app)?(?: to (.+?))?(?: on whats ?app)? (?:saying|that says|that|to say|and say) (?:that )?(.+)/, /^(?:.* )?(?:text|whats ?app|message) (my \w+|\w+) (?:saying|that|to say|and say) (?:that )?(.+)/,
  /(?:envoie|ecris)(?: un)? (?:message|whats ?app|sms)(?: whats ?app)?(?: sur whats ?app)?(?: a (.+?))? (?:disant|pour dire|qui dit) (?:que )?(.+)/, /(?:manda|invia|scrivi)(?: un)? (?:messaggio|whats ?app|sms)(?: whats ?app)?(?: su whats ?app)?(?: a (.+?))? (?:dicendo|che dice|per dire) (?:che )?(.+)/,
  /(?:ohereza|andika) (?:ubutumwa|whats ?app|message)(?: kuri whats ?app)?(?: kuri (.+?))? (?:buvuga|bubwira|uvuga) (?:ko )?(.+)/, /(?:给(.+?))?发(?:一?条|个)?(?:whatsapp|短信|消息|信息)(?:说|：|:| )(.+)/,
];
const MAIL = [/(?:send|write|draft|compose)(?: me)? (?:an? )?e ?mail(?: to (.+?))? (?:saying|that says|to say|and say) (?:that )?(.+)/, /(?:envoie|ecris)(?: un)? (?:e ?mail|mail|courriel)(?: a (.+?))? (?:disant|pour dire|qui dit) (?:que )?(.+)/, /(?:manda|invia|scrivi)(?: una)? (?:e ?mail|mail)(?: a (.+?))? (?:dicendo|che dice|per dire) (?:che )?(.+)/, /(?:给(.+?))?发(?:一?封)?(?:邮件|邮箱)(?:说|：|:| )(.+)/];
const MIND = [/^(?:.* )?(?:ask|prompt|tell) (claude|chat ?gpt|gemini) (?:to |:)?(.+)/, /demande a (claude|chat ?gpt|gemini) (?:de |d )?(.+)/, /chiedi a (claude|chat ?gpt|gemini) (?:di )?(.+)/, /(?:baza|bwira) (claude|chat ?gpt|gemini) (.+)/, /(?:问|让)(?:一下)? ?(claude|chat ?gpt|gemini) ?(.+)/];

/* ---------- the calendar ---------- */
const DAYS = [/\b(?:sunday|dimanche|domenica|ku cyumweru)\b|(?:星期|周)[日天]/, /\b(?:monday|lundi|lunedi|ku wa mbere)\b|(?:星期|周)一/, /\b(?:tuesday|mardi|martedi|ku wa kabiri)\b|(?:星期|周)二/, /\b(?:wednesday|mercredi|mercoledi|ku wa gatatu)\b|(?:星期|周)三/, /\b(?:thursday|jeudi|giovedi|ku wa kane)\b|(?:星期|周)四/, /\b(?:friday|vendredi|venerdi|ku wa gatanu)\b|(?:星期|周)五/, /\b(?:saturday|samedi|sabato|ku wa gatandatu)\b|(?:星期|周)六/];
const MONTHS = ['jan|janvier|gennaio|mutarama', 'feb|fevrier|febbraio|gashyantare', 'mar|mars|marzo|werurwe', 'apr|avril|aprile|mata', 'may|mai|maggio|gicurasi', 'jun|juin|giugno|kamena', 'jul|juillet|luglio|nyakanga', 'aug|aout|agosto|kanama', 'sep|septembre|settembre|nzeri', 'oct|octobre|ottobre|ukwakira', 'nov|novembre|novembre|ugushyingo', 'dec|decembre|dicembre|ukuboza'];
const HOURS = 'one two three four five six seven eight nine ten eleven twelve'.split(' ');
// Finds the day and the hour in a sentence and gives back what is left of it.
export function when(raw, now = new Date()) {
  let t = bare(raw), rest = raw, day = null, h = null, m = 0; const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), plus = (n) => new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + n);
  const take = (re) => { const x = re.exec(t); if (!x) return null; t = t.slice(0, x.index) + ' ' + t.slice(x.index + x[0].length); rest = rest.slice(0, x.index) + ' ' + rest.slice(x.index + x[0].length); return x; };
  let x = take(/\b(?:at |a |alle |ore |by |from )?(\d{1,2})(?:[:.h](\d{2}))? ?(am|pm|a\.m\.?|p\.m\.?)(?![a-z])/) ?? take(/\b(?:at |by |from |a |alle ore |alle |all |vers )(\d{1,2})(?: ?(?:[:.]|h|heures?) ?(\d{2})?)?(?: ?o ?clock)?(?![\d/a-z])/) ?? take(/\b(\d{1,2})(?::| ?h ?)(\d{2})?(?![\da-z])/);
  if (x) { h = +x[1]; m = +(x[2] ?? 0); const p = x[3]?.[0]; if (p === 'p' && h < 12) h += 12; else if (p === 'a' && h === 12) h = 0; else if (!p && h > 0 && h < 7 && !/\bmorning\b|\bmatin\b|\bmattina\b/.test(t)) h += 12; }
  else if ((x = take(new RegExp(`\\b(?:at |by )(${HOURS.join('|')})(?: ?(thirty|fifteen))?(?: ?o ?clock)?(?: ?(am|pm))?\\b`)))) { h = HOURS.indexOf(x[1]) + 1; m = { thirty: 30, fifteen: 15 }[x[2]] ?? 0; if (x[3] === 'pm' && h < 12 || !x[3] && h < 7) h += 12; }
  else if ((x = take(/(上午|早上|下午|晚上|中午)?(\d{1,2}|[一二两三四五六七八九十]{1,2})点(半)?/))) { h = +x[2] || ({ 两: 2, 十: 10, 十一: 11, 十二: 12 }[x[2]] ?? '一二三四五六七八九'.indexOf(x[2]) + 1); m = x[3] ? 30 : 0; if (/下午|晚上/.test(x[1] ?? '') && h < 12 || !x[1] && h < 7) h += 12; }
  else if (take(/\b(?:at )?(?:noon|midday)\b|\ba midi\b|\ba mezzogiorno\b|中午/)) h = 12;
  if (h > 23 || m > 59) h = null, m = 0;
  const night = take(/\b(?:in the )?(?:morning|afternoon|evening)\b|\b(?:du |le )?(?:matin|soir)\b|\bapres midi\b|\bdi (?:mattina|sera|pomeriggio)\b/); if (night && h === null) h = /morning|matin/.test(night[0]) ? 9 : /afternoon|apres|pomeriggio/.test(night[0]) ? 15 : 19; else if (night && /evening|soir|sera|afternoon|apres|pomeriggio/.test(night[0]) && h < 12) h += 12;
  if (take(/\b(?:the )?day after tomorrow\b|\bapres demain\b|\bdopodomani\b|\bejo bundi\b|后天/)) day = plus(2);
  else if (take(/\btomorrow\b|\bdemain\b|\bdomani\b|\bejo\b|明天/)) day = plus(1);
  else if ((x = take(/\btonight\b|\bce soir\b|\bstasera\b|今晚/))) { day = plus(0); if (h === null) h = 20; else if (h < 12) h += 12; }
  else if (take(/\btoday\b|\baujourd hui\b|\boggi\b|\buyu munsi\b|今天/)) day = plus(0);
  else {
    for (let i = 0; i < 12 && !day; i++) { const n = `(?:${MONTHS[i]})[a-z]*`, y = take(new RegExp(`\\b(?:on |le |il )?(?:the )?(\\d{1,2})(?:st|nd|rd|th|er)? (?:of )?${n}\\b`)) ?? take(new RegExp(`\\b(?:on )?${n} (?:the )?(\\d{1,2})(?:st|nd|rd|th)?\\b`)); if (y) { day = new Date(d0.getFullYear(), i, +y[1]); if (day < d0) day = new Date(d0.getFullYear() + 1, i, +y[1]); } }
    if (!day && (x = take(/(\d{1,2})月(\d{1,2})[日号]?/))) { day = new Date(d0.getFullYear(), x[1] - 1, +x[2]); if (day < d0) day.setFullYear(day.getFullYear() + 1); }
    for (let i = 0; i < 7 && !day; i++) if (take(new RegExp(`(?:\\b(?:on|this|next|le|il) )?(?:${DAYS[i].source})(?: prochain| prossimo)?`))) day = plus((i - d0.getDay() + 7) % 7 || 7);
  }
  if (!day && h === null) return null; if (!day) { day = plus(0); if (new Date(+day).setHours(h, m) <= +now) day = plus(1); }
  return { day, h, m, rest: rest.replace(/\s+/g, ' ').trim() };
}
const two = (n) => String(n).padStart(2, '0'), stamp = (d) => `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}`;
const CAL = /\b(?:calendar|calendrier|agenda|calendario|kalindari)\b|日历|日程/, ADD = /^(?:(?:please|can you|could you|max|ok|okay) )*(?:add|put|schedule|create|set up|book|save|write|plan|ajoute|mets|note|planifie|programme|aggiungi|metti|segna|pianifica|programma|ongera|shyira|andika)\b|加|添加|安排|记/;
function date(raw, now) {
  const t = bare(raw), nudge = cut(raw, /^(?:.* )?(?:remind me|rappelle moi|ricordami|nyibutsa) (?:to |that |about |of |de |d |che |di )?(.+)/); if (nudge ? /\bin (?:an?|\d+|\w+) (?:second|minute|hour)|\bdans \w+ (?:seconde|minute|heure)|\b(?:tra|fra) \w+ (?:second|minut|or)/.test(t) : !(ADD.test(t) && (CAL.test(t) || /^(?:please )?(?:schedule|planifie|pianifica)\b/.test(t)))) return null;
  const at = when(nudge ? nudge[1] : raw, now); if (nudge && !at) return null; let s = (at ? at.rest : raw), b;
  const drop = (re) => { b = re.exec(bare(s)); if (b) s = `${s.slice(0, b.index)} ${s.slice(b.index + b[0].length)}`.replace(/\s+/g, ' ').trim(); };
  drop(/\b(?:to |in |on |into |a |dans |sur |al |nel |sul |kuri |muri )?(?:my |the |mon |l |le |mio |il )?(?:google )?(?:calendar|calendrier|agenda|calendario|kalindari)(?: yanjye)?\b|(?:加|放|写|添加)?(?:到|在|进)?(?:我的)?(?:日历|日程)(?:里|上|中)?/); if (!nudge) { drop(/^(?:(?:please|can you|could you|max|ok|okay) )+/); drop(/^(?:add|put|schedule|create|set up|book|save|write|plan|ajoute|mets|note|planifie|programme|aggiungi|metti|segna|pianifica|programma|ongera|shyira|andika)(?:mo)?\b|(?:请|帮我)?(?:添加|加上|加|安排|记下|记)|^把/); drop(/^(?:an? event|event|an? appointment|un evenement|un evento)(?: (?:for|called|named|pour|per))?\b/); drop(/^(?:an?|the|un|une|le|la|il|lo|uno|una)\b/); }
  s = up(end(s.replace(/^[\s,.:，。]+|[\s，。]+$|(?:\s(?:at|on|for|a|le|il|al|the|pour|per))+$/gi, ''))) || 'Event'; const d = at?.day ?? new Date(now.getFullYear(), now.getMonth(), now.getDate()), n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  const e = at && at.h !== null ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), at.h + 1, at.m) : null, dates = e ? `${stamp(d)}T${two(at.h)}${two(at.m)}00/${stamp(e)}T${two(e.getHours())}${two(e.getMinutes())}00` : `${stamp(d)}/${stamp(n)}`;
  return { do: 'errand', job: 'day', name: 'Google Calendar', about: s, url: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${q(s)}&dates=${dates}`, say: DO.day };
}

/* ---------- his notes ---------- */
// They stay in this browser: never sent to the model, the voice server or anybody else.
const KEY = 'arnan-notes'; let mem = null;
export const notes = {
  get list() { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) ?? '[]').filter((x) => typeof x === 'string'); } catch { mem = []; } return mem; },
  set(l) { mem = l; try { l.length ? localStorage.setItem(KEY, JSON.stringify(l)) : localStorage.removeItem(KEY); } catch { /* private mode: until the page closes */ } },
  add(t) { this.set([...this.list.filter((x) => bare(x) !== bare(t)), t]); }, drop(t) { this.set(this.list.filter((x) => x !== t)); },
};
export const SECRET = /pass ?word|passcode|\bpin\b|\bcvv\b|card number|credit card|\botp\b|mot de passe|code secret|carte bancaire|ijambo ?banga|umubare w ?ibanga|carta di credito|密码|卡号|验证码|(?:\d[ -]?){12,}/;
const KEEP = [/^(?:(?:please|can you|could you|i want you to|max|ok|okay) )*(?:remember|memori[sz]e|note|keep in mind|don t forget)(?: that| this| down)?:? (?!me$|my name|when|the time|to\b|you\b|what|how|who|if|us$|it$|that$|this$)(.+)/, /(?:souviens toi|rappelle toi|retiens|n oublie pas|note)(?: bien)? (?:que |qu |:)(.+)/, /(?:ricordati|ricorda|memorizza|non dimenticare|segnati) (?:che |:)(.+)/, /^(?:.* )?(?:uzirikane|wibuke|zirikana|ibuka) (?:ko |:)(.+)/, /(?:请)?(?:记住|帮我记住|别忘了)[:：，, ]?(.+)/];
const LIST = /^(?:.* )?what (?:do|did|can) you (?:remember|have in your memory)(?: about me| so far| for me)?$|^what (?:did|have) i (?:tell|told|asked?) you(?: to remember)?$|^(?:show|open|read)(?: me)? (?:your memory|my notes|your notes)$|^what do you know about me$|de quoi (?:tu te souviens|te souviens tu)|qu est ce que tu (?:as )?(?:retiens|retenu)|(?:cosa|che cosa) (?:ricordi|ti ricordi)|(?:wibuka|uribuka) iki|你(?:都)?记(?:得|住)(?:了)?(?:什么|哪些)/;
const WIPE = /^(?:.* )?(?:forget|delete|erase|clear) (?:everything|all (?:of it|that|my notes|your notes)|my notes|your memory)(?: (?:i told you|about me|you remember))*$|oublie tout|efface (?:tout|ta memoire)|dimentica tutto|cancella tutto|ibagirwa byose|siba byose|忘(?:了|掉)(?:一切|所有|全部)/;
const DROP = [/^(?:please )?forget (?:that |about |what i said about |the note about )(.+)/, /^oublie (?:que |qu )(.+)/, /^dimentica (?:che )(.+)/, /^ibagirwa (?:ko )(.+)/, /^(?:忘(?:了|掉|记))(.+)/];
const SMALL = new Set("i me my mine you your the a an is are was were am be do does did have has had to of in on at for and or it its that this what where when who which how whose with from s m re name tell about remember get got put can could would will please je tu mon ma mes ton ta le la les un une des est suis ai as a au aux ou quand qui que quel quelle quoi comment dans sur il lo gli io mi mio mia miei di del della dove chi che cosa come sono ho hai e ni ko mu ku i cyanjye yanjye wanjye hehe he iki ryari nde".split(' '));
const stem = (x) => x.replace(/(?:ing|ed|es|s|e)$/, ''), keys = (t) => /[\u4e00-\u9fff]/.test(t) ? [...bare(t).replace(/[我的你在是了吗呢什么哪里谁时候,，。？\s]/g, '')] : bare(t).replace(/[^\p{L}\p{N} ]/gu, ' ').split(' ').filter((x) => x.length > 1 && !SMALL.has(x)).map(stem);
const MINE = /^(?:(?:so|and|hey|do you (?:remember|know)|can you tell me|tell me|tu te souviens|ti ricordi|sais tu) )*(?:where|when|what|which|who|how|ou|quand|quel\w*|qui|comment|dove|quando|qual\w?|chi|come)\b.*\b(?:i|my|me|je|j|mon|ma|mes|ho|mio|mia|miei|mie)\b|\b(?:nde|he|hehe|ryari|iki|angahe)$|我.*(?:哪|什么|谁|几|吗)/;
// The notes that share the most words with the question.
function recall(t) { const k = new Set(keys(t)); if (!k.size) return []; const zh = /[\u4e00-\u9fff]/.test(t), s = notes.list.map((n) => [n, keys(n).filter((x) => k.has(x)).length]).filter(([, c]) => c >= (zh ? 2 : Math.max(1, Math.ceil(k.size / 2)))); const top = Math.max(0, ...s.map((x) => x[1])); return s.filter((x) => x[1] === top).map((x) => x[0]); }

const way = (to, from) => ({ do: 'errand', job: 'way', name: 'Google Maps', about: up(to), url: `https://www.google.com/maps/dir/?api=1${from ? `&origin=${q(from)}` : ''}&destination=${q(to)}`, say: DO.way });
// An order for the world outside, or null. raw: the words as they were said, without his name.
export function errand(raw, lang, grave, now = new Date()) {
  raw = end(raw.normalize('NFC').replace(/[?？!！]+$/, '')); const t = bare(raw).replace(/\s+/g, ' ').trim(); if (t.length < 3 || t.length > 600) return null; let m;
  if ((m = cut(raw, ONMAP)) && !whole(bare(m[1]))) return { do: 'errand', job: 'way', name: 'Google Maps', about: up(m[1]), url: `https://www.google.com/maps/search/?api=1&query=${q(m[1])}`, say: DO.way };
  if ((m = cut(raw, /(?:directions?|navigate|the way|route|itineraire|indicazioni) (?:from|de|da) (.+?) (?:to|a|au|al) (.+)/))) return way(m[2], m[1]);
  if ((m = first(raw, WAY)) && !whole(bare(m[1]))) { const x = cut(m[1], /^(.+?) from (.+)$/); return x ? way(x[1], x[2]) : way(m[1]); }
  if (grave) return null;
  if (WIPE.test(t)) { notes.set([]); return { say: DO.wiped }; }
  if (LIST.test(t)) return notes.list.length ? { do: 'notes', say: DO.all } : { say: DO.none };
  if ((m = first(raw, DROP))) { const l = recall(m[1]); if (l.length) { l.forEach((x) => notes.drop(x)); return { say: DO.gone }; } return notes.list.length ? { say: DO.unknown } : null; }
  if ((m = date(raw, now))) return m;
  if ((m = first(raw, KEEP))) { if (SECRET.test(t)) return { say: DO.secret }; if (notes.list.length >= 60) return { do: 'notes', say: DO.full }; notes.add(up(m[1]).slice(0, 240)); return { g: 'nod', job: 'note', say: DO.kept }; }
  if (notes.list.length && MINE.test(t)) { const l = recall(t); if (l.length) return { do: 'told', notes: l.slice(0, 3), say: DO.told }; }
  if ((m = first(raw, MIND))) { const s = SITES.find(([r]) => new RegExp(`^(?:${r.source})$`).test(bare(m[1]))), x = up(end(m[2]).replace(/^about (?=.)/i, 'tell me about ')); return { do: 'errand', job: 'prompt', name: s[1], about: x, ...(s[1] === 'Gemini' ? { copy: x, url: s[2], say: DO.open } : { url: `${s[2]}?q=${q(x)}`, say: DO.prompt }) }; }
  if ((m = first(raw, MAIL))) return { do: 'errand', job: 'mail', name: 'Gmail', who: m[1], ...mail('', up(end(m[2]))), say: DO.mail };
  if ((m = first(raw, TEXT))) return { do: 'errand', job: 'chat', name: 'WhatsApp', who: m[1], about: up(end(m[2])), url: chat(up(end(m[2]))), say: DO.mail };
  if ((m = cut(raw, PLAY))) return { do: 'search', what: m[2].replace(/(^|\s)\p{Ll}/gu, (c) => c.toUpperCase()), where: bare(m[1])[0] === 'y' ? 'youtube' : 'spotify' };
  if ((m = cut(raw, PICS))) return { do: 'errand', job: 'find', name: 'Google', about: m[1], url: `https://www.google.com/search?udm=2&safe=active&q=${q(m[1])}`, say: DO.find };
  { const two = cut(raw, LOOK2), one = !two && first(raw, LOOK), [site, what] = two ? [two[2], two[1]] : one ? [one[1], one[2]] : [], s = site && what && whole(bare(site)); if (s?.[3]) return { do: 'errand', job: 'find', name: s[1], about: what, url: s[3](q(what), lang), say: DO.find }; }
  if ((m = cut(raw, OPEN))) {
    const x = bare(m[1]).replace(/^google (?=x$)/, ''), s = whole(x); if (s) return { do: 'errand', job: 'open', name: s[1], url: s[2], say: DO.open };
    if (/^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|org|net|rw|io|app|dev|ai|edu|gov|co|fr|it|cn|uk|tv|me)(?:\/\S*)?$/.test(m[1].toLowerCase().replace(/ dot /g, '.'))) { const u = m[1].toLowerCase().replace(/ dot /g, '.'); return { do: 'errand', job: 'open', name: u, url: `https://${u}`, say: DO.open }; }
    if (MACHINE.test(x)) return { say: DO.no };
  }
  if (/^(?:.* )?what (?:else )?can you (?:open|do for me)$|^(?:errands|run an errand)$|^que peux tu ouvrir|^cosa puoi aprire|^wafungura iki|^你能打开什么/.test(t)) return { do: 'errands', say: DO.show };
  return null;
}
// Links that arrive filled in. Very long texts do not fit in a link, so those are copied instead.
export const mail = (subject, body) => { const long = q(body).length > 5000, b = long ? '' : body; return { about: subject || body, copy: long ? body : '', url: `https://mail.google.com/mail/u/0/?tf=cm&su=${q(subject)}&body=${q(b)}`, app: `mailto:?subject=${q(subject)}&body=${q(b)}` }; };
export const chat = (body) => `https://wa.me/?text=${q(body.slice(0, 1500))}`;
// What the model just wrote: is it a mail or a message, and which part is the subject?
export function letter(asked, text) {
  const t = bare(asked), m = text.match(/^\W*(?:subject|objet|oggetto|impamvu|主题)\s*[:：]\s*(.+?)\W*\n+([\s\S]+)/i), clean = (x) => x.replace(/\*\*(.+?)\*\*/g, '$1').trim();
  if (/\be ?mails?\b|\bcourriel|\bimeri\b|邮件/.test(t)) return { mail: mail(m ? clean(m[1]) : '', clean(m ? m[2] : text)) };
  return /\b(?:message|text|sms|whats ?app|messaggio|ubutumwa)\b|短信|消息/.test(t) ? { chat: { name: 'WhatsApp', url: chat(clean(text)) } } : null;
}
export const WORDS = {
  working: w('Max is working', 'Max travaille', 'Max lavora', 'Max arimo gukora', 'Max正在做'), ready: w('Ready', 'Prêt', 'Pronto', 'Byiteguye', '准备好了'), done: w('Done', 'Fait', 'Fatto', 'Byakozwe', '完成了'),
  job: {
    open: w('Opening {x}', 'J’ouvre {x}', 'Apro {x}', 'Ndafungura {x}', '打开{x}'), find: w('Searching {x}', 'Je cherche sur {x}', 'Cerco su {x}', 'Ndashakisha kuri {x}', '在{x}搜索'), way: w('Finding the way', 'Je cherche le chemin', 'Cerco la strada', 'Ndashaka inzira', '查找路线'),
    mail: w('Writing your email', 'J’écris ton e-mail', 'Scrivo la tua email', 'Ndandika imeri yawe', '写邮件'), chat: w('Writing your message', 'J’écris ton message', 'Scrivo il tuo messaggio', 'Ndandika ubutumwa bwawe', '写消息'), day: w('Filling in your calendar', 'Je remplis ton agenda', 'Compilo il calendario', 'Ndandika muri kalindari', '填写日历'),
    prompt: w('Prompting {x}', 'J’écris à {x}', 'Scrivo a {x}', 'Ndandikira {x}', '给{x}写提示'), note: w('Saving it on this device', 'Je le garde sur cet appareil', 'Lo salvo su questo dispositivo', 'Ndabibika kuri iki gikoresho', '保存在这台设备上'),
    write: w('Writing', 'J’écris', 'Scrivo', 'Ndandika', '正在写'), think: w('Thinking', 'Je réfléchis', 'Ci penso', 'Ndatekereza', '思考中'), song: w('Looking for your song', 'Je cherche ta chanson', 'Cerco la tua canzone', 'Ndashaka indirimbo yawe', '找歌'), sky: w('Checking the weather', 'Je regarde la météo', 'Guardo il meteo', 'Ndareba ikirere', '查看天气'),
  },
  go: w('Open {x}', 'Ouvrir {x}', 'Apri {x}', 'Fungura {x}', '打开{x}'), app: w('Open in my mail app', 'Ouvrir dans mon appli mail', 'Apri nella mia app di posta', 'Fungura muri porogaramu yanjye ya imeri', '用我的邮件应用打开'), copied: w('Copied. Paste it there.', 'Copié. Colle-le là-bas.', 'Copiato. Incollalo lì.', 'Byakoporowe. Bishyireyo.', '已复制，去那里粘贴。'),
  title: w('Max does it for you', 'Max le fait pour toi', 'Max lo fa per te', 'Max arabigukorera', 'Max帮你做'), try: w('Say it, or press one', 'Dis-le, ou appuie', 'Dillo, o premi', 'Bivuge, cyangwa ukande', '说出来，或点一个'), mine: w('What Max remembers', 'Ce que Max retient', 'Cosa ricorda Max', 'Ibyo Max yibuka', 'Max记住的事'),
  safe: w('Max fills things in. He never sends or saves anything by himself: you press the last button. What he remembers stays in this browser.', 'Max remplit tout. Il n’envoie et n’enregistre jamais rien seul : c’est toi qui appuies à la fin. Ce qu’il retient reste dans ce navigateur.', 'Max compila tutto. Non invia e non salva mai nulla da solo: l’ultimo tasto lo premi tu. Quello che ricorda resta in questo browser.', 'Max arabyuzuza. Nta kintu yohereza cyangwa abika wenyine: ni wowe ukanda bwa nyuma. Ibyo yibuka biguma muri iyi porogaramu.', 'Max只帮你填好，绝不会自己发送或保存，最后一步由你来按。他记住的内容只留在这个浏览器里。'),
  drop: w('Forget', 'Oublier', 'Dimentica', 'Ibagirwa', '忘掉'), nothing: w('Nothing yet.', 'Rien pour l’instant.', 'Ancora niente.', 'Nta kintu kirimo.', '还没有。'),
};
export const TRY = {
  en: ['Open Gmail', 'Directions to Kigali Convention Centre', 'Send a WhatsApp message saying I am on my way', 'Add volleyball practice to my calendar tomorrow at 5 pm', 'Ask Claude to explain black holes simply', 'Search YouTube for volleyball drills', 'Remember that I parked on level 3', 'What do you remember?'],
  fr: ['Ouvre Gmail', 'Itinéraire pour Kigali Convention Centre', "Envoie un message WhatsApp pour dire que j'arrive", 'Ajoute volley à mon agenda demain à 17h', "Demande à Claude d'expliquer les trous noirs", 'Cherche des exercices de volley sur YouTube', 'Souviens-toi que je suis garé au niveau 3', 'De quoi tu te souviens ?'],
  it: ['Apri Gmail', 'Indicazioni per Kigali Convention Centre', 'Manda un messaggio WhatsApp per dire che arrivo', 'Aggiungi pallavolo al mio calendario domani alle 17', 'Chiedi a Claude di spiegare i buchi neri', 'Cerca esercizi di pallavolo su YouTube', 'Ricordati che ho parcheggiato al piano 3', 'Cosa ricordi?'],
  rw: ['Fungura Gmail', 'Inzira ijya kuri Kigali Convention Centre', 'Ohereza ubutumwa kuri WhatsApp buvuga ko ndi mu nzira', 'Ongera volleyball muri kalindari yanjye ejo', 'Baza Claude icyo umwobo wirabura ari cyo', 'Shakisha volleyball kuri YouTube', 'Wibuke ko imodoka iri muri etaje ya 3', 'Wibuka iki?'],
  zh: ['打开Gmail', '基加利会议中心怎么走', '发WhatsApp说我在路上了', '把排球训练加到日历，明天下午5点', '问Claude什么是黑洞', '在YouTube搜索排球训练', '记住我的车停在三楼', '你记得什么？'],
};
export const MENU_ITEM = { say: w('what can you open', 'que peux-tu ouvrir', 'cosa puoi aprire', 'wafungura iki', '你能打开什么'), name: WORDS.title, what: w('He opens sites, writes messages, finds the way, fills in your calendar and remembers things.', 'Il ouvre des sites, écrit des messages, trouve le chemin, remplit ton agenda et retient des choses.', 'Apre siti, scrive messaggi, trova la strada, compila il calendario e ricorda le cose.', 'Afungura imbuga, yandika ubutumwa, ashaka inzira, yandika muri kalindari kandi akibuka ibintu.', '他会打开网站、写消息、找路线、填日历，还会帮你记事。') };
