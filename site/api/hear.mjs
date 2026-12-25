// Turns one short recording into text, for browsers that cannot do that themselves (src/tape.js).
// Whisper on Cloudflare Workers AI, on the same free plan and settings as ask.mjs: about 47 neurons for a minute of sound.
// The recording is passed on, never stored and never logged.
const MODEL = '@cf/openai/whisper-large-v3-turbo', LANGS = ['en', 'fr', 'it', 'zh'], MOST = 700_000; // 20 seconds at 16 kHz
// Names from here that Whisper spells better once it has seen them. Only while somebody talks with Max: over a song or
// in a noisy room it could take one of them from the list instead of from the sound.
const WORDS = 'Max, Kigali, Musanze, Rubavu, Nyamirambo, Nyungwe, isombe, ubugari, Meddy, Bruce Melodie, Israel Mbonyi.';
const send = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const seen = new Map(); let rest = 0;
const ours = (req, url) => {
  if (process.env.VERCEL_ENV === 'preview') return true; // behind the Vercel login
  const site = req.headers.get('sec-fetch-site'); if (site) return site === 'same-origin';
  try { return new URL(req.headers.get('origin') ?? req.headers.get('referer')).host === url.host; } catch { return false; }
};
// At most 30 recordings a minute and 250 a day for one visitor.
const greedy = (req) => {
  const who = req.headers.get('x-real-ip') ?? '', now = Date.now(), l = (seen.get(who) ?? []).filter((t) => now - t < 864e5);
  if (seen.size > 5000) seen.clear(); l.push(now); seen.set(who, l); return l.length > 250 || l.filter((t) => now - t < 60000).length > 30;
};
// What Whisper writes when it hears only noise.
const NOISE = /^(?:thank(?:s| you)(?: (?:so|very) much)?(?: for watching)?|you|bye|\.+|sous-titr.*|sottotitoli.*|字幕.*|谢谢观看)[.!。]?$/i;

export default {
  async fetch(req) {
    const url = new URL(req.url), account = process.env.CLOUDFLARE_ACCOUNT_ID?.trim(), token = process.env.CLOUDFLARE_AI_TOKEN?.trim(), lang = url.searchParams.get('lang') ?? 'en';
    const trial = process.env.VERCEL_ENV === 'preview' && req.method === 'GET'; // on a preview, one of Max's own recordings can be tried: ?clip=name
    if (req.method !== 'POST' && !trial) return send(405, { error: 'method' });
    if (!ours(req, url)) return send(403, { error: 'origin' });
    if (req.method === 'POST' && req.headers.get('content-length') === '0') return new Response(null, { status: 204 }); // only woken up
    if (!token || !/^[0-9a-f]{32}$/i.test(account ?? '')) return send(503, { error: 'off' });
    if (!LANGS.includes(lang) || +(req.headers.get('content-length') ?? 0) > MOST) return send(400, { error: 'sound' });
    let sound; if (trial) { const c = url.searchParams.get('clip') ?? ''; if (!/^[\w-]+$/.test(c)) return send(400, { error: 'sound' }); sound = await (await fetch(`https://robot-escape.vercel.app/voice/${c}.mp3`)).arrayBuffer(); } else sound = await req.arrayBuffer();
    if (sound.byteLength < 2000 || sound.byteLength > MOST) return send(400, { error: 'sound' });
    if (Date.now() < rest) return send(429, { error: 'limit' });
    if (!trial && greedy(req)) return send(429, { error: 'slow' });
    try {
      // Usually an answer takes half a second. When it takes longer, a second try overtakes the first.
      const body = JSON.stringify({ audio: Buffer.from(sound).toString('base64'), language: lang, vad_filter: true, ...(url.searchParams.has('talk') && { initial_prompt: WORDS }) });
      const ask = () => fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${MODEL}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(10000), body });
      const first = ask(), slow = await Promise.race([first.then(() => false, () => true), new Promise((y) => setTimeout(y, 900, true))]), r = slow ? await Promise.any([first, ask()]) : await first;
      const j = await r.json().catch(() => null);
      if (!r.ok) {
        const code = j?.errors?.[0]?.code; console.error('Whisper refused:', r.status, code ?? '');
        if (r.status === 429) { if (code === 4006 || /daily|neurons/i.test(j?.errors?.[0]?.message ?? '')) rest = Date.now() + 10 * 60000; return send(429, { error: 'limit' }); }
        return send(502, { error: 'model' });
      }
      const text = String((j?.result ?? j)?.text ?? '').trim(); return send(200, { text: NOISE.test(text) ? '' : text.slice(0, 600) });
    } catch (e) { console.error('Whisper did not answer:', e?.name); return send(502, { error: 'model' }); }
  },
};
