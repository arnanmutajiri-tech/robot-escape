// Keeps ÉVEIL working without internet after one visit. tools/bust.mjs fills in FILES and VERSION and writes site/sw.js.
// The page itself always comes from the network when there is one, so nobody stays on an old version; the saved copy
// is one complete set, exchanged as a whole. Voice recordings have their content in their name and are kept between versions.
const VERSION = '29221eb1', FILES = ["./","style.css?v=50e1d484","tv/go.js?v=b1547909","js/main.js?v=4fc18a5d","about","about.css","favicon.svg","manifest.webmanifest","js/ear.js","fonts/anybody.woff2","voice/index.json","img/body.webp","img/cables.webp","img/hand-fist.webp","img/hand-open.webp","img/hand.bin","img/head-down.webp","img/head-front.webp","img/head-left.webp","img/head-right.webp","img/head.bin","img/share.jpg","img/working.jpg"], CORE = `eveil-${VERSION}`, VOICE = 'eveil-voice', SLOW = 5000;
const saved = (r) => caches.open(CORE).then((c) => c.match(r));
self.addEventListener('install', (e) => e.waitUntil(caches.open(CORE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('eveil-') && k !== CORE && k !== VOICE) await caches.delete(k);
  await self.clients.claim();
  const list = await (await saved('voice/index.json')).json(), now = new Set(Object.values(list).flatMap((l) => Object.values(l))), v = await caches.open(VOICE);
  for (const r of await v.keys()) if (!now.has(r.url.match(/voice\/(.+)\.mp3/)?.[1])) await v.delete(r); // lines he no longer says
})()));
const recording = async (r) => {
  const v = await caches.open(VOICE), had = await v.match(r.url); if (had) return had;
  const got = await fetch(r); if (got.status === 200) v.put(r.url, got.clone()).catch(() => {}); return got; // no room left: he still speaks
};
// The network first; the saved copy when it fails or takes too long.
const fresh = async (r, key) => {
  const net = fetch(r), late = new Promise((y) => setTimeout(y, SLOW)); net.catch(() => {});
  try { const got = await Promise.race([net, late]); if (got && got.status < 500) return got; } catch { /* offline */ }
  return await saved(key) ?? net;
};
// Only a television asks for these, so they are kept when they are first used.
const TV = /^\/(?:tv|tvmax|tv\/(?!go).+|js\/tvmax\.js|img\/tv\/.+)$/;
const tele = async (r) => { const x = await fresh(r, r.url); if (x?.status === 200) (await caches.open(CORE)).put(r.url, x.clone()).catch(() => {}); return x; };
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  if (r.mode === 'navigate') { if (u.pathname === '/') e.respondWith(fresh(r, './')); else if (u.pathname === '/about') e.respondWith(fresh(r, 'about')); else if (TV.test(u.pathname)) e.respondWith(tele(r)); return; }
  if (/^\/voice\/.+\.mp3$/.test(u.pathname)) return e.respondWith(recording(r));
  if (TV.test(u.pathname)) return e.respondWith(tele(r));
  if (u.search) return e.respondWith(saved(r).then((x) => x ?? fetch(r))); // the script and the styles: a new version has a new address
  e.respondWith(fresh(r, r.url));
});
