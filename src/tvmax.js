// The full Max on a television, reached from the small page (site/tv.html). He starts in steps, and each step is written
// down before it begins: if the television stops, the small page can say where.
import './old.js';
import { startLight } from './light.js';
import { kept } from './offline.js';
const root = document.documentElement, load = document.querySelector('#load span');
try { sessionStorage.setItem('max-back', '1'); } catch { /* private mode */ }
let at = 0, fine = false; const trail = (t) => { try { localStorage.setItem('max-trail', t === 'ok' ? 'ok' : `${++at} ${t}`); } catch { /* private mode */ } if (load) load.textContent = `Waking Max: ${at} ${t}`; };
// long enough for the step to be on the screen before the work starts
const step = (t) => { trail(t); return new Promise((y) => setTimeout(y, 350)); };
root.classList.add('lite'); step('code').then(() => startLight(step)).then(() => step('running')).then(() => setTimeout(() => { fine = true; trail('ok'); save(); try { localStorage.removeItem('max-loads-tv'); } catch { /* private mode */ } }, 8000));
// Leaving early is not a stop.
addEventListener('pagehide', () => { if (!fine && performance.now() > 2500) try { localStorage.removeItem('max-loads-tv'); localStorage.removeItem('max-trail'); } catch { /* private mode */ } });
// He runs well here, so both television pages are kept for days without internet (tools/sw.js keeps what is fetched).
async function save() {
  try {
    await kept; const html = await (await fetch('/tv')).text(), files = [...html.matchAll(/(?:src|href)="(\/(?:tv|img)\/[^"]+)"/g)].map((m) => m[1]), v = (files.find((f) => f.includes('tv.js')) ?? '').split('?')[1] ?? '';
    const mine = document.querySelector('script[src*="tvmax.js"]').src;
    for (const f of ['/tvmax', mine, ...files, `/tv/${localStorage.getItem('max-tv-lang') || 'en'}.json?${v}`, ...['front', 'say', 'left', 'blink', 'loud', 'home', 'homeleft', 'homeblink', 'reach', 'crack', 'crack2', 'crack3', 'out'].map((n) => `/img/tv/${n}.webp`)]) await fetch(f).then((r) => r.blob());
  } catch { /* the next visit tries again */ }
}
