// Finds a song on YouTube with Google's official search (YouTube Data API v3) and returns what the player needs.
// The key is read from the YOUTUBE_API_KEY setting in Vercel. It never reaches the browser, the code or the logs.
// Google allows 100 searches a day, so every answer is kept at Vercel for up to 30 days (the longest YouTube allows).
const plain = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const send = (status, body, cache = 'no-store') => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'Vercel-CDN-Cache-Control': cache } });
const DAY = 86400, seen = new Map(); let rest = 0;

// Only our own pages may ask, and nobody more than 12 times a minute.
// Preview deployments sit behind the Vercel login, so there a search can be tried by hand.
const ours = (req, url) => {
  if (process.env.VERCEL_ENV === 'preview') return true;
  const site = req.headers.get('sec-fetch-site'); if (site) return site === 'same-origin';
  try { return new URL(req.headers.get('referer')).host === url.host; } catch { return false; }
};
const greedy = (req) => {
  const who = req.headers.get('x-real-ip') ?? '', now = Date.now(), l = (seen.get(who) ?? []).filter((t) => now - t < 60000);
  if (seen.size > 5000) seen.clear(); l.push(now); seen.set(who, l); return l.length > 12;
};
const text = (t) => String(t ?? '').replace(/&(amp|quot|lt|gt|#39);/g, (_, k) => ({ amp: '&', quot: '"', lt: '<', gt: '>', '#39': "'" })[k]);
// "Coldplay - Yellow (Official Video)" on the channel "Coldplay" becomes Coldplay, Yellow.
export const tidy = (title, channel) => {
  const by = channel.replace(/ - Topic$/, '').replace(/VEVO$/, '').replace(/([a-z])([A-Z])/g, '$1 $2').trim();
  const name = title.replace(/[([][^)\]]*\b(official|video|audio|lyrics?|visuali[sz]er|remaster(ed)?|hd|hq|4k|mv|m\/v|clip)\b[^)\]]*[)\]]/gi, '').replace(/\s*[|｜].*$/, '').replace(/[\p{Extended_Pictographic}\u200d\ufe0f]/gu, '').replace(/\s+/g, ' ').trim() || title;
  const m = name.match(/^(.+?)\s+[-–—]\s+(.+)$/); const short = (t) => t.length > 60 ? t.slice(0, 60).replace(/\s+\S*$/, '') : t; return m ? { artist: m[1].trim(), title: short(m[2].trim()) } : { artist: by, title: short(name) };
};

export default {
  async fetch(req) {
    const url = new URL(req.url), q = url.searchParams.get('q') ?? '', key = process.env.YOUTUBE_API_KEY;
    if (req.method !== 'GET') return send(405, { error: 'method' });
    if (!ours(req, url)) return send(403, { error: 'origin' });
    if (!q || q.length > 80 || q !== plain(q) || [...url.searchParams].length !== 1) return send(400, { error: 'question' });
    if (!key) return send(503, { error: 'off' });
    if (Date.now() < rest) return send(429, { error: 'limit' });
    if (greedy(req)) return send(429, { error: 'slow' });
    try {
      const ask = new URLSearchParams({ part: 'snippet', type: 'video', videoEmbeddable: 'true', videoSyndicated: 'true', videoCategoryId: '10', safeSearch: 'moderate', maxResults: '5', fields: 'items(id/videoId,snippet(title,channelTitle))', q });
      const r = await fetch(`https://www.googleapis.com/youtube/v3/search?${ask}`, { headers: { 'X-Goog-Api-Key': key }, signal: AbortSignal.timeout(6000) });
      if (!r.ok) {
        const why = (await r.json().catch(() => null))?.error?.errors?.[0]?.reason ?? ''; console.error('YouTube search refused:', r.status, why);
        if (r.status === 429 || /quota|limit/i.test(why)) { rest = Date.now() + 10 * 60000; return send(429, { error: 'limit' }); }
        return send(502, { error: 'youtube' });
      }
      const songs = ((await r.json()).items ?? []).filter((x) => /^[\w-]{11}$/.test(x.id?.videoId)).map((x) => ({ id: x.id.videoId, ...tidy(text(x.snippet?.title), text(x.snippet?.channelTitle)) }));
      const copy = (s) => !/karaoke|instrumental|cover/.test(q) && /karaoke|instrumental|\bcover\b/i.test(`${s.artist} ${s.title}`); songs.sort((a, b) => copy(a) - copy(b)); // the real song before karaoke versions
      return send(200, { songs }, `max-age=${songs.length ? 30 * DAY : DAY}`);
    } catch { return send(502, { error: 'youtube' }); }
  },
};
