// One visit with internet is enough: tools/sw.js keeps the page, and voice.js the recordings.
const sw = navigator.serviceWorker;
let failed = 0;
export const offline = () => !navigator.onLine || Date.now() - failed < 20000;
export const lost = () => { failed = Date.now(); }; // the device says it is online, but nothing gets through
globalThis.addEventListener?.('online', () => { failed = 0; });
// Resolves once this page is looked after, so what is fetched from then on is kept.
export const kept = new Promise((y) => { if (sw?.controller) y(); else sw?.addEventListener('controllerchange', () => y(), { once: true }); });
export function keep(busy) {
  if (!sw) return;
  const had = !!sw.controller; let old = false;
  const renew = () => { if (old && (document.hidden || !busy())) location.reload(); };
  const go = () => sw.register('sw.js', { updateViaCache: 'none' }).then((r) => { addEventListener('online', () => r.update().catch(() => {})); }).catch(() => {});
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
  // Opened from the saved copy, and a newer version has arrived since: change over when it disturbs nobody.
  if (had) sw.addEventListener('controllerchange', async () => { const p = await caches.match('./').then((r) => r?.text()).catch(() => ''), me = document.querySelector('script[src*="main.js"]').getAttribute('src'); old = !!p && !p.includes(me); renew(); });
  addEventListener('visibilitychange', renew);
}
