// What Max remembers for everybody, as a few small private files in Vercel Blob:
//   pending.json  lessons waiting for Arnan      taught.json  lessons he approved
//   world.json    missions done, topics per day  diary.json   Max's diary
// The free plan allows about 2,000 writes a month, so writes are counted and grouped (see world.mjs).
// A preview deployment works on its own copy under test/, except the review page.
import { get, put } from '@vercel/blob';
const TEST = process.env.VERCEL_ENV === 'production' ? '' : 'test/';
export const on = () => !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
export async function read(name, init, { fresh = false, test = TEST } = {}) {
  const r = await get(`${test}${name}.json`, { access: 'private', useCache: !fresh });
  return r?.stream ? { data: await new Response(r.stream).json(), etag: r.blob.etag } : { data: structuredClone(init), etag: null };
}
// fn changes the data in place; false means leave it. Two writers at once: the second one reads again and repeats.
export async function change(name, init, fn, test = TEST) {
  for (let i = 0; ; i++) {
    const { data, etag } = await read(name, init, { fresh: true, test }); if (fn(data) === false) return data;
    try { await put(`${test}${name}.json`, JSON.stringify(data), { access: 'private', contentType: 'application/json', cacheControlMaxAge: 60, ...(etag ? { ifMatch: etag, allowOverwrite: true } : {}) }); return data; }
    catch (e) { if (i > 3 || !/precondition|already exists|conflict/i.test(`${e?.name} ${e?.message}`)) throw e; await new Promise((r) => setTimeout(r, 80 + Math.random() * 200)); }
  }
}
export const today = () => new Date(Date.now() + 2 * 36e5).toISOString().slice(0, 10); // the day in Kigali
export const GOAL = 500, LESSON = 10;
export const TOPICS = ['music', 'cooking', 'sport', 'choices', 'dreams', 'stories', 'questions', 'writing', 'weather', 'bible', 'time', 'photos', 'languages', 'colours', 'lessons', 'missions', 'maths', 'fun'];
const seen = new Map();
export const greedy = (req, what, most) => { const k = `${what} ${req.headers.get('x-real-ip') ?? ''}`, now = Date.now(), l = (seen.get(k) ?? []).filter((t) => now - t < 864e5); if (seen.size > 5000) seen.clear(); l.push(now); seen.set(k, l); return l.length > most; };
export const ours = (req) => { const site = req.headers.get('sec-fetch-site'); if (site) return site === 'same-origin'; try { return new URL(req.headers.get('origin')).host === new URL(req.url).host; } catch { return false; } };
