// The part of Max that all visitors share. GET: approved lessons, diary and how far the glass is cracked.
// POST { do: 'teach' | 'mission' | 'topics' }: a lesson for Arnan to read, a mission done, or topic names for the diary.
import { on, read, change, today, greedy, ours, GOAL, LESSON, TOPICS } from './_store.mjs';
const send = (status, body, cache = 'no-store') => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'Vercel-CDN-Cache-Control': cache } });
const GRAVE = /g[eé]nocid|jenosid|tutsi|hutu|interahamwe|kwibuka|\b1994\b|种族灭绝|大屠杀|图西|胡图/i;
const PRIVATE = /https?:|www\.|\S@\S|\.(?:com|rw|net|org)\b|(?:\d[\s.-]?){7,}/i;
const MOST = { word: 120, proverb: 240, story: 1500 }, clean = (t) => typeof t === 'string' ? t.normalize('NFC').replace(/[\p{Cc}\p{Cf}<>]+/gu, ' ').replace(/\s+/g, ' ').trim() : '';

// Missions and topics wait here until they are worth a write: at once for the first 35 writes of a day, then ten at a time.
let wait = { m: 0, n: 0, t: {} }, spent = { day: '', w: 0 };
async function flush() {
  const day = today(); if (spent.day === day && spent.w >= 35 && wait.n < 10) return;
  const mine = wait; wait = { m: 0, n: 0, t: {} };
  try {
    await change('world', { missions: 0, days: {} }, (d) => {
      const x = d.days[day] ??= { w: 0, t: {} }; x.w++; d.missions += mine.m; for (const k in mine.t) x.t[k] = (x.t[k] ?? 0) + mine.t[k];
      for (const k of Object.keys(d.days).sort().slice(0, -4)) delete d.days[k]; spent = { day, w: x.w };
    });
  } catch (e) { wait.m += mine.m; wait.n += mine.n; for (const k in mine.t) wait.t[k] = (wait.t[k] ?? 0) + mine.t[k]; throw e; }
}
export default {
  async fetch(req) {
    if (!on()) return send(503, { error: 'off' });
    try {
      const trial = process.env.VERCEL_ENV === 'preview' && req.method === 'GET' && new URL(req.url).searchParams.get('try'); // on a preview a send can be tried by hand: ?try={"do":...}
      if (req.method === 'GET' && !trial) {
        const [t, w, d] = await Promise.all([read('taught', []), read('world', { missions: 0, days: {} }), read('diary', [])]);
        return send(200, { taught: t.data.slice(-200), diary: d.data.slice(-14).reverse(), lessons: t.data.length, missions: w.data.missions, points: t.data.length * LESSON + w.data.missions, goal: GOAL }, 's-maxage=600, stale-while-revalidate=86400');
      }
      if (req.method !== 'POST' && !trial) return send(405, { error: 'method' });
      if (!trial && !ours(req)) return send(403, { error: 'origin' });
      let b; try { const t = trial || await req.text(); if (t.length > 9000) throw 0; b = JSON.parse(t); } catch { return send(400, { error: 'data' }); }
      if (b?.do === 'teach') {
        const kind = Object.hasOwn(MOST, b.kind) ? b.kind : '', text = clean(b.text), mean = clean(b.mean), name = clean(b.name);
        if (!kind || text.length < 2 || text.length > MOST[kind] || mean.length > 400 || kind !== 'story' && !mean) return send(400, { error: 'data' });
        if (GRAVE.test(`${text} ${mean}`)) return send(400, { error: 'grave' });
        if (PRIVATE.test(`${text} ${mean}`) || name && !/^[\p{L}'’-]{2,20}$/u.test(name)) return send(400, { error: 'private' });
        if (greedy(req, 'teach', 6)) return send(429, { error: 'slow' });
        let full = false; const day = today();
        await change('pending', { day, n: 0, list: [] }, (d) => { if (d.day !== day) { d.day = day; d.n = 0; } if (d.n >= 20 || d.list.length >= 80) { full = true; return false; } d.n++; d.list.push({ id: crypto.randomUUID().slice(0, 8), kind, text, mean, name, day }); });
        return full ? send(429, { error: 'full' }) : send(200, { ok: true });
      }
      if (b?.do === 'mission') { if (greedy(req, 'mission', 6)) return send(429, { error: 'slow' }); wait.m++; wait.n++; await flush(); return send(200, { ok: true }); }
      if (b?.do === 'topics') {
        if (greedy(req, 'topics', 12)) return send(429, { error: 'slow' });
        let any = 0; for (const k of TOPICS) if (Object.hasOwn(b.t ?? {}, k) && b.t[k] > 0) { any++; wait.t[k] = (wait.t[k] ?? 0) + Math.min(9, Math.floor(b.t[k]) || 1); }
        if (any) { wait.n++; await flush(); } return send(200, { ok: true });
      }
      return send(400, { error: 'data' });
    } catch (e) { console.error('Max could not reach his memory:', e?.name); return send(503, { error: 'off' }); }
  },
};
