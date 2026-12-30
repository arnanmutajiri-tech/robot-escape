// Takes the pictures of Max for televisions (site/img/tv) from the real 3D scene. Run after a change to his looks:
// node tools/tvshots.mjs http://localhost:PORT/  (any local server showing site/), then npm run build.
import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process'; import { rmSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire('/')('playwright'), url = process.argv[2];
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let p; const only = process.argv.slice(3); // names, to take only some of them
// calm: with "reduced motion" he holds still, so the pictures of one pose fit exactly on each other
const load = async (calm) => { await p?.close(); p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, reducedMotion: calm ? 'reduce' : 'no-preference', serviceWorkers: 'block' }); await p.goto(`${url}#step`); await p.waitForFunction(() => document.documentElement.classList.contains('ready'), null, { timeout: 60000 }); };
// open: the talk screen; x, y: where he looks; say: how loud he speaks; lid: eyes closed; u: the scene; hold: how far the glass has cracked
const at = (o) => p.evaluate((o) => {
  const r = robot, R = r.R, dt = 1 / 15; R.open = !!o.open; R.since = 1e9; R.speaking = o.say !== undefined; R.loud = () => o.say ?? 0; R.word = () => {};
  const go = (n) => { for (let i = 0; i < n; i++) { r.setNow(o.x, o.y); r.step(dt, o.u ?? 0); } };
  go(45); if (o.hold) { r.grab(true); go(Math.round(o.hold * 2.3 / dt)); r.grab(false); }
  r.setNow(o.x, o.y); r.shut(o.lid ? .01 : 9); r.step(.01, o.u ?? 0); return document.querySelector('#stage').toDataURL('image/png');
}, o);
const F = { front: { open: 1, x: .33, y: .06 }, left: { open: 1, x: -.55, y: -.05 }, blink: { open: 1, x: .33, y: .06, lid: 1 }, say: { open: 1, x: .33, y: .06, say: .15 }, loud: { open: 1, x: .33, y: .06, say: 1.6 },
  home: { x: 0, y: .02 }, homeleft: { x: -.6, y: -.2 }, homeblink: { x: 0, y: .02, lid: 1 }, reach: { x: .15, y: 0, u: 1.7 }, crack: { x: .2, y: 0, u: 3 }, crack2: { x: .2, y: 0, u: 3, hold: .5 }, crack3: { x: .2, y: 0, u: 3, hold: .93 }, out: { x: 0, y: 0, u: 5 } };
const STILL = ['front', 'blink', 'say', 'loud', 'home', 'homeblink'];
for (const calm of [true, false]) { const todo = Object.keys(F).filter((n) => STILL.includes(n) === calm && (!only.length || only.includes(n))); if (!todo.length) continue; await load(calm); for (const n of todo) {
  const f = `/tmp/${n}.png`; writeFileSync(f, Buffer.from((await at(F[n])).split(',')[1], 'base64'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', f, '-pix_fmt', 'yuv420p', '-quality', '82', `site/img/tv/${n}.webp`]); rmSync(f); console.log(n);
} }
await b.close();
