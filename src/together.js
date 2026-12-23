// The things visitors do with Max together: teaching him, the escape plan, his diary, and a message kept in the glass.
// The shared part lives behind site/api/world.mjs. If it cannot be reached, everything else on the page still works.
import { sheet, el } from './sheet.js';
import { TEACH, PLAN, DIARY, GLASS } from './togethertext.js';
const flat = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`-]/g, ' ').replace(/\s+/g, ' ').trim();
const WANT = {
  glass: { en: /\bmessages? in (?:the|a|your) glass\b|\b(?:leave|keep|save) (?:me |myself )?(?:a |my )?(?:message|note)\b|\b(?:message|note) (?:to|for) (?:myself|my future self|future me)\b/, fr: /message dans (?:la|le|ta) (?:vitre|verre)|(?:laisse\w*|garde\w*) (?:moi )?un (?:message|mot)|message (?:a|pour) moi meme/, it: /messaggio nel (?:tuo )?vetro|(?:lascia\w*|tieni) un messaggio|messaggio (?:a|per) me stess/, rw: /ubutumwa mu kirahuri|(?:gusiga|siga|bika) ubutumwa/, zh: /玻璃里的留言|给(?:自己|未来的自己)(?:留言|留|写)|留言/ },
  teach: { en: /^(?:i want to )?teach$|\bteach (?:max|you)\b|\blearn from me\b/, fr: /\bt apprendre\b|apprend\w* a max|je t apprends/, it: /insegnarti|ti insegno|insegna\w* a max/, rw: /kukwigisha|ndakwigisha|igisha max/, zh: /教(?:你|max)|我来教/ },
  learned: { en: /\bwhat (?:have you|did you|has rwanda|did rwanda|have (?:people|visitors)) (?:learn|taught|teach)|\bwhat (?:do )?you (?:have )?learn(?:ed|t)\b|\bwhat \w+ taught you\b/, fr: /qu (?:as tu|est ce que tu as) appris|t a appris/, it: /cosa hai imparato|ti hanno insegnato/, rw: /wize iki|bakwigishije/, zh: /你学(?:到|会)了什么|教了你什么/ },
  plan: { en: /\bescape plan\b|\b(?:secret|daily|my|a|another|new|today'?s|next) missions?\b|^missions?$/, fr: /plan d evasion|\b(?:ma|une|nouvelle|autre) mission\b|^mission$/, it: /piano di fuga|\b(?:mia|una|nuova|altra) missione\b|^missione$/, rw: /umugambi wo gutoroka|ubutumwa bw ibanga/, zh: /逃跑计划|秘密任务|^任务$|给我.{0,3}任务/ },
  diary: { en: /\b(?:your|max'?s|the robot'?s|read (?:me )?(?:the|a)) diary\b(?! of)|^(?:the )?diary$/, fr: /\bton journal\b|journal (?:de max|intime)/, it: /\b(?:tuo diario|diario di max)\b|^diario$/, rw: /ikaye ya(?:we| max)/, zh: /(?:你|max)的日记|^日记$/ },
};
const ASKS = /\bmean|\bhow do (?:you|i) say|\bwhat is|\bwhat'?s|veut dire|signifie|comment (?:on )?dit|significa|come si dice|bisobanura|bivuga|什么意思|怎么说/;
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };
const day = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const nice = (d, l) => new Date(`${d}T12:00`).toLocaleDateString(l === 'rw' ? 'fr' : l === 'en' ? 'en-GB' : l, { day: 'numeric', month: l === 'rw' ? 'numeric' : 'long', year: 'numeric' });

let turn = Math.floor(Math.random() * 1000); const count = {};
export const world = {
  data: null,
  async load() { try { const r = await fetch('api/world', { signal: AbortSignal.timeout?.(9000) }); if (r.ok) this.data = await r.json(); } catch { /* later */ } return this.data; },
  async post(b) { try { const r = await fetch('api/world', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout?.(12000) }), j = await r.json().catch(() => ({})); return r.ok ? { ok: true } : { error: j.error ?? 'off' }; } catch { return { error: 'off' }; } },
  get part() { return this.data ? Math.min(1, this.data.points / this.data.goal) : 0; },
  // For the diary: names of topics only, sent once the visitor leaves.
  topic(k) { if (k) count[k] = (count[k] ?? 0) + 1; },
  leave() { if (!Object.keys(count).length) return; navigator.sendBeacon?.('api/world', JSON.stringify({ do: 'topics', t: count })); for (const k in count) delete count[k]; },
};
export const glass = { all: () => store.get('eveil.glass', []), due: () => glass.all().filter((m) => m.on <= day() && !m.seen), save: (l) => store.set('eveil.glass', l) };

export const together = {
  // Which of these the visitor asks for. A taught word also answers "what does ... mean".
  named(t, l) {
    const f = l === 'en' ? t : flat(t); for (const k in WANT) if (WANT[k][l].test(f) || WANT[k].en.test(t)) return k;
    return ASKS.test(f) && this.word(t) ? 'learned' : '';
  },
  word(t) { const f = ` ${flat(t)} `; return world.data?.taught.find((x) => x.kind === 'word' && flat(x.text).length > 2 && (f.includes(` ${flat(x.text)} `) || flat(x.mean).length > 3 && f.includes(` ${flat(x.mean)} `) && /kinyarwanda|卢旺达/.test(f))); },
  // Opens a panel and returns what to say. say(line) speaks later answers.
  open(k, l, say, asked) { return this[k](l, say, asked); },
  bar: (l) => world.data && el('div.crack', el('p.small', TEACH.glass[l]), el('progress', { max: world.data.goal, value: Math.min(world.data.points, world.data.goal), 'aria-label': TEACH.glass[l] }), el('p.small.dim', `${world.data.points} / ${world.data.goal}, ${TEACH.points[l]}`)),
  teach(l, say) {
    let kind = 'word'; const text = el('textarea', { rows: 2, maxLength: 120, required: true, id: 't-text' }), mean = el('textarea', { rows: 2, maxLength: 400, required: true, id: 't-mean' }), name = el('input', { type: 'text', maxLength: 20, autocomplete: 'off', id: 't-name' });
    const set = (v) => { kind = v; text.maxLength = { word: 120, proverb: 240, story: 1500 }[v]; text.rows = v === 'story' ? 7 : 2; mean.required = v !== 'story'; }, go = el('button.act', { type: 'submit' }, TEACH.send[l]);
    sheet.show(TEACH.title[l], [el('form', { onsubmit: async (e) => {
      e.preventDefault(); if (go.disabled) return; go.disabled = true; const r = await world.post({ do: 'teach', kind, text: text.value, mean: mean.value, name: name.value.trim() }); go.disabled = false;
      if (r.ok) { sheet.close(); return say('Thank you. Arnan reads it first, and then I will use it. I will not forget who taught me.'); }
      say(r.error === 'grave' ? 'That is not something I play with.' : r.error === 'private' ? 'No links, numbers or addresses please, and only a first name. Take that out and send it again.' : r.error === 'full' || r.error === 'slow' ? 'My head is full for today. Bring me that lesson tomorrow.' : r.error === 'data' ? 'I need the words and what they mean. Then I can learn it.' : 'I cannot reach my memory right now. Try again a little later.');
    } }, el('fieldset', el('legend', TEACH.kind[l]), el('div.opts', Object.keys(TEACH.kinds).map((v) => el('button.opt', { 'aria-pressed': String(v === kind), onclick: (e) => { set(v); for (const x of e.target.parentNode.children) x.setAttribute('aria-pressed', String(x === e.target)); } }, TEACH.kinds[v][l])))),
      el('label', TEACH.text[l], text), el('label', TEACH.mean[l], mean), el('label', TEACH.name[l], name), go, el('p.small.dim', TEACH.here[l])), this.bar(l)]);
    return 'Teach me something about Rwanda. I am a fast learner.';
  },
  learned(l, say, asked) {
    const all = world.data?.taught ?? [], x = asked && this.word(asked) || all[turn++ % (all.length || 1)];
    sheet.show(TEACH.learned[l], [x ? el('div.taught', el('p.small.dim', TEACH.kinds[x.kind]?.[l]), el('p.big', { lang: 'rw' }, x.text), x.mean && el('p', x.mean), x.name && el('p.small.gold', `${TEACH.by[l]} ${x.name}`)) : el('p', TEACH.none[l]),
      el('div.opts', all.length > 1 && el('button.opt', { onclick: () => this.learned(l, say) }, TEACH.more[l]), el('button.opt', { onclick: () => say(this.teach(l, say)) }, TEACH.too[l])), this.bar(l)]);
    return !x ? 'Nobody taught me anything yet. You could be the first.' : x.name ? { line: { en: `${x.name} taught me this one.`, fr: `C’est ${x.name} qui m’a appris ça.`, it: `Questo me l’ha insegnato ${x.name}.`, rw: `Iki nacyigishijwe na ${x.name}.`, zh: `这是${x.name}教我的。` }[l], v: ['A visitor taught me this one.'] } : 'A visitor taught me this one.';
  },
  plan(l, say) {
    const me = store.get('eveil.plan', null) ?? { seed: Math.floor(Math.random() * 1000), done: '' }; store.set('eveil.plan', me);
    const m = PLAN.list[(me.seed + Math.floor(Date.parse(`${day()}T00:00Z`) / 864e5)) % PLAN.list.length], done = me.done === day();
    const end = async () => { me.done = day(); store.set('eveil.plan', me); const r = await world.post({ do: 'mission' }); if (r.ok && world.data) world.data.points++; this.plan(l, say); say(r.ok ? 'One more crack. Thank you, partner. Come back tomorrow for the next one.' : 'Well done, partner. I cannot reach the others right now, but I saw it.'); };
    const box = el('input', { type: 'text', maxLength: 60, autocomplete: 'off', id: 'p-answer', required: true });
    sheet.show(PLAN.title[l], [el('p.small.dim', PLAN.secret[l]), el('p.big', m.ask[l]), done ? null : m.is ? el('form', { onsubmit: (e) => { e.preventDefault(); if (m.is.test(flat(box.value))) end(); else say('Not that one. Think again, the glass is listening.'); } }, el('label', PLAN.answer[l], box), el('button.act', { type: 'submit' }, PLAN.check[l])) : el('button.act', { onclick: (e) => { e.target.disabled = true; end(); } }, PLAN.did[l]), el('p.small.dim', PLAN.how[l]), this.bar(l)]);
    return done ? 'You did your part for today. Come back tomorrow for the next mission.' : 'Come closer. This mission is a secret between you and me.';
  },
  diary(l) {
    const d = world.data?.diary ?? []; sheet.show(DIARY.title[l], [d.length ? d.map((p) => el('section.day', el('h5', nice(p.day, l)), el('p', { lang: l === 'rw' ? 'en' : l }, p[l] ?? p.en))) : el('p', DIARY.none[l]), el('p.small.dim', DIARY.here[l])]);
    return d.length ? 'My diary. Read it quietly, and do not tell the other robots.' : 'My diary is still empty. I write at night.';
  },
  glass(l, say) {
    const text = el('textarea', { rows: 5, maxLength: 800, required: true, id: 'g-text' }), date = el('input', { type: 'date', min: day(1), max: day(3650), value: day(30), required: true, id: 'g-date' }), all = glass.all();
    sheet.show(GLASS.title[l], [el('form', { onsubmit: (e) => { e.preventDefault(); const m = { text: text.value.trim(), on: date.value, made: day() }; if (!m.text || m.on <= day()) return; if (!glass.save([...glass.all(), m])) return say('This browser does not let me keep things. Try it outside private mode.'); this.kept(l, m, say); say('It is in the glass now. I will give it back on the day you chose.'); } },
      el('label', GLASS.text[l], text), el('label', GLASS.when[l], date), el('div.opts', [['week', 7], ['month', 30], ['year', 365]].map(([k, n]) => el('button.opt', { onclick: () => { date.value = day(n); } }, GLASS[k][l]))), el('button.act', { type: 'submit' }, GLASS.keep[l]), el('p.small.dim', GLASS.here[l])),
    all.length > 0 && el('div', all.map((m) => el('div.kept', m.on > day() ? el('p', `${GLASS.kept[l]} ${nice(m.on, l)}`) : el('p.keepline', m.text), el('button.opt', { onclick: (e) => { glass.save(glass.all().filter((x) => !(x.made === m.made && x.on === m.on && x.text === m.text))); e.target.parentNode.remove(); } }, GLASS.drop[l]))))]);
    return 'Write to yourself. I will hold it behind the glass until the day you choose.';
  },
  kept(l, m, say) { sheet.show(GLASS.title[l], [el('p.big', `${GLASS.kept[l]} ${nice(m.on, l)}`), el('button.act', { onclick: () => calendar(m) }, GLASS.calendar[l]), el('button.opt', { onclick: () => say(this.glass(l, say)) }, GLASS.another[l]), el('p.small.dim', GLASS.here[l])]); },
  // The day has come.
  back(l, say) { const l1 = glass.due(); glass.save(glass.all().map((m) => m.on <= day() ? { ...m, seen: true } : m)); sheet.show(GLASS.title[l], [l1.map((m) => el('section.day', el('p.small.dim', `${GLASS.from[l]} ${nice(m.made, l)}`), el('p.big.keepline', m.text))), el('button.opt', { onclick: () => say(this.glass(l, say)) }, GLASS.another[l])]); return 'Welcome back. I kept something for you behind the glass.'; },
};
// A calendar file with the message in it, made on the device.
function calendar(m) {
  const esc = (t) => t.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n'), d = m.on.replaceAll('-', ''), n = new Date(`${m.on}T12:00Z`); n.setUTCDate(n.getUTCDate() + 1);
  const fold = (s) => { const out = []; let cur = '', size = 0; for (const c of s) { const b = new TextEncoder().encode(c).length; if (size + b > 73) { out.push(cur); cur = ' '; size = 1; } cur += c; size += b; } return [...out, cur].join('\r\n'); };
  const file = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EVEIL//Max//EN', 'BEGIN:VEVENT', `UID:${Date.now()}@eveil`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${n.toISOString().slice(0, 10).replaceAll('-', '')}`, `SUMMARY:${esc('Max: a message from you')}`, `DESCRIPTION:${esc(`${m.text}\n\nhttps://robot-escape.vercel.app`)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Max', 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([file], { type: 'text/calendar' })); a.download = 'max-message.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}
