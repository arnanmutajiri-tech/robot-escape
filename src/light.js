// Max without 3D, for televisions: their graphics are too weak for the real scene and the page would stop answering.
// Pictures of him taken from that scene (tools/tvshots.mjs) fade into each other. It offers talk.js and tv.js the same R as main.js.
import { sound } from './sound.js';
import { initTalk } from './talk.js';
import { keep } from './offline.js';
import { voice } from './voice.js';
const $ = (q) => document.querySelector(q), root = document.documentElement, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// where the eyes are in each picture, in its 1280 x 720 points
const TALK = [[825, 287], [964, 285]], HOME = [[571, 285], [709, 284]], EYES = { front: TALK, say: TALK, loud: TALK, left: [[759, 295], [880, 294]], home: HOME, homeleft: [[504, 312], [628, 310]] };
const PALM = [1030, 385];

// step(name) is called before each part of the start and gives the television time to breathe
export async function startLight(step = async () => {}) {
  await step('pictures');
  const old = $('#stage'), box = document.createElement('div'), pics = {}; box.id = 'max'; box.setAttribute('aria-hidden', 'true'); old.after(box); old.remove();
  const body = document.createElement('div'), eyes = [0, 1].map(() => document.createElement('i')), veil = document.createElement('b'); body.className = 'body'; veil.className = 'veil'; box.append(body, veil);
  const get = (n) => pics[n] ??= new Promise((y) => { const im = new Image(); im.alt = ''; im.onload = () => { body.insertBefore(im, eyes[0]); y(im); }; im.onerror = () => { delete pics[n]; y(null); }; im.src = `img/tv/${n}.webp`; });
  body.append(...eyes);
  let shown = '', wanted = '', top = null, z = 1;
  // The new picture fades in over the last one, which then goes away.
  async function put(n, quick) {
    if (wanted === n) return; wanted = n; const im = await get(n); if (wanted !== n || !im) { if (!im && wanted === n) wanted = ''; return; }
    const was = top; top = im; shown = n; im.style.transition = quick ? 'none' : ''; im.style.zIndex = ++z; im.classList.add('in'); tint();
    if (was && was !== im) setTimeout(() => { if (top !== was) { was.style.transition = 'none'; was.classList.remove('in'); } }, quick ? 0 : 420);
  }

  const palm = $('#palm'), mood = $('#mood'), panels = [...document.querySelectorAll('.say:not(#sleep)')], bug = $('#bug'), title = document.title;
  let out = false, gaze = '', gazeAt = 0, show = '', breaking = 0, colour = '', loud = null, blinkAt = Date.now() + 4000, lastAct = 0;
  const at = () => { const u = scrollY / innerHeight; return u < .85 ? 0 : u < 2.35 ? 1 : u < 4.05 ? 2 : 3; };
  // the picture covers the screen; this is where one of its points lands
  const point = ([x, y]) => { const s = Math.max(innerWidth / 1280, innerHeight / 720); return [(innerWidth - 1280 * s) / 2 + x * s, (innerHeight - 720 * s) * .3 + y * s, s]; };
  function tint() {
    const e = R.tint && !out && EYES[shown], c = e ? `rgb(${R.tint.map((v) => Math.round(clamp(v) * 255))})` : ''; if (c !== colour) { colour = c; if (c) box.style.setProperty('--eye', c); }
    eyes.forEach((i, k) => { i.className = e ? 'in' : ''; if (!e) return; const [x, y, s] = point(e[k]); i.style.width = i.style.height = `${84 * s}px`; i.style.left = `${x - 42 * s}px`; i.style.top = `${y - 42 * s}px`; });
  }
  const act = (k) => { body.classList.remove('nod', 'no', 'bump', 'dance'); void body.offsetWidth; body.classList.add(k); lastAct = Date.now(); };
  body.addEventListener('animationend', (e) => { if (e.target === body) body.classList.remove('nod', 'no', 'bump', 'dance'); });
  const flash = () => { veil.classList.remove('flash'); void veil.offsetWidth; veil.classList.add('flash'); };

  const goTo = (vh) => { scrollTo(0, vh * innerHeight); draw(); };
  const tap = () => { if (out) return; act('bump'); setTimeout(() => sound.knock(), 160); };
  const R = { asleep: false, showUntil: -1, open: false, speaking: false, listening: false, tint: null, tints: null, flood: false, seen: null, pop: 0, hurt: 0, goTo, tap, isOut: () => out, flash,
    sleep: () => false,
    wake(on) { // the show before he introduces himself: dark, then light, then his hands on the glass
      if (!on) return; goTo(0); show = 'home'; veil.classList.add('dark'); draw();
      setTimeout(() => { veil.classList.remove('dark'); flash(); sound.wake(); }, 700); setTimeout(() => { show = 'crack'; draw(); tap(); }, 1900); setTimeout(() => { show = ''; draw(); }, 3900);
    },
    get auto() { return !!breaking; }, set auto(v) { if (v) crack(); },
    gesture(k) { act(k === 'nod' || k === 'down' ? 'nod' : k === 'no' || k === 'shake' ? 'no' : k === 'dance' ? 'dance' : 'bump'); if (k === 'left' || k === 'right') { gaze = k === 'left' ? 'left' : ''; gazeAt = Date.now(); } if (k === 'bump') setTimeout(() => sound.knock(), 160); },
    knock() { this.gesture('bump'); }, perk() { act('nod'); }, word(w) { if (/[.!?]$/.test(w) && Date.now() - lastAct > 2600) act('nod'); },
    look(x) { gaze = x < innerWidth * .5 ? 'left' : ''; gazeAt = Date.now(); draw(); },
    escape() { goTo(3); setTimeout(crack, 1200); }, lock() { goTo(0); }, stage() { goTo(out ? 5 : 0); },
    portrait(n) { const c = document.createElement('canvas'); c.width = c.height = n; get('front').then((im) => im && c.getContext('2d').drawImage(im, 534, 0, 720, 720, 0, 0, n, n)); return c; },
  };
  // OK on his palm: the glass goes in four blows, then he is out.
  function crack() {
    if (breaking || at() !== 2) return; const n = ++crack.n; breaking = 1; palm.classList.add('on'); crack.at = 0;
    const blow = (i) => { if (n !== crack.n) return; if (at() !== 2) return stop(); crack.at = i; palm.style.setProperty('--h', i / 4); mood.textContent = ['Feeling you', "Don't let go", 'Now'][Math.min(2, i - 1)]; sound.crack(.5 + i * .12); act('bump'); draw(); if (i < 4) setTimeout(blow, 620, i + 1); else setTimeout(() => { if (n === crack.n) { stop(); flash(); goTo(5); } }, 620); };
    setTimeout(blow, 250, 1);
  }
  crack.n = 0; crack.at = 0;
  const stop = () => { crack.n++; breaking = 0; crack.at = 0; palm.classList.remove('on'); palm.style.setProperty('--h', 0); };

  let sayAt = null;
  function draw() {
    const a = at(), isOut = a === 3;
    if (R.open && a && !out && !isOut) R.close?.();
    if (isOut !== out) { out = isOut; root.classList.toggle('out', out); document.title = out ? 'It got out' : title; if (out) sound.shatter(); }
    const look = gaze && Date.now() - gazeAt < 6000 && !R.speaking;
    put(show || (out ? 'out' : a === 2 ? (crack.at > 2 ? 'crack3' : crack.at ? 'crack2' : 'crack') : a === 1 ? 'reach' : R.open ? (R.speaking ? 'say' : look ? 'left' : 'front') : look ? 'homeleft' : 'home'), crack.at > 0);
    const s = R.open || show ? -1 : a; if (s !== sayAt) { sayAt = s; panels.forEach((p, i) => { p.classList.toggle('in', i === s); p.inert = i !== s; }); }
    const [x, y] = point(PALM); palm.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; palm.classList.toggle('live', a === 2 && !R.open); if (!breaking && mood.textContent !== 'Press OK') mood.textContent = 'Press OK';
    veil.classList.toggle('lamp', !!R.flood);
  }
  // Four times a second is plenty, and leaves the television free for the remote.
  setInterval(() => {
    if (document.hidden) return; const t = Date.now(); draw();
    if (R.tints?.length > 1) R.tint = R.tints[Math.floor(t / 900) % R.tints.length]; tint();
    if (t > blinkAt) { blinkAt = t + 3000 + Math.random() * 4500; const n = shown === 'front' ? 'blink' : shown === 'home' ? 'homeblink' : ''; if (n && !R.tint) get(n).then((im) => { if (!im || !EYES[shown]) return; im.style.transition = 'none'; im.style.zIndex = z + 1; im.classList.add('in'); setTimeout(() => im.classList.remove('in'), 130); }); }
    if (out) bug.style.transform = `translate(${innerWidth * (.55 + .3 * Math.sin(t / 2300))}px,${innerHeight * (.5 + .22 * Math.cos(t / 3100))}px)`;
  }, 250);
  // his voice lights him up
  setInterval(() => { const on = R.speaking && shown === 'say'; if (!on && !loud?.on) return; if (!loud) { loud = { on: false }; get('loud').then((im) => { loud.im = im; if (im) im.className = 'loud'; }); } if (!loud.im) return; loud.on = on; loud.im.style.zIndex = z + 1; loud.im.style.opacity = on ? clamp(R.loud?.() ?? Math.random()).toFixed(2) : 0; }, 90);
  addEventListener('scroll', draw, { passive: true }); addEventListener('resize', () => { draw(); tint(); });
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); goTo(+b.dataset.go); }));
  palm.addEventListener('click', crack);
  let heard = false; for (const n of ['pointerup', 'click', 'keydown']) addEventListener(n, () => { sound.start(); voice.loudly(); if (!heard) { heard = true; if (!out && at() === 0 && !show) sound.wake(); } }, true);
  if (location.hash === '#step') window.robot = { R, step() {} };
  await get('home'); await step('talking'); initTalk(R); draw(); await step('screen'); root.classList.add('ready');
  await step('offline'); keep(() => R.open || scrollY > 40); await step('voice'); setTimeout(() => voice.pack(), 6000);
  // the rest one after the other, the talk screen first
  (async () => { for (const n of ['front', 'say', 'left', 'loud', 'blink', 'homeleft', 'reach', 'crack', 'crack2', 'crack3', 'out', 'homeblink']) { if (n === 'loud') { loud ??= { on: false }; const im = await get(n); loud.im = im; if (im) im.className = 'loud'; } else await get(n); await new Promise((y) => setTimeout(y, 150)); } })();
}
