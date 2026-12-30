import './old.js';
import { WebGLRenderer, Scene, PerspectiveCamera, Mesh, BufferGeometry, BufferAttribute, ShaderMaterial, PlaneGeometry, Texture, WebGLRenderTarget, Points, Group, Vector2, Color, LinearSRGBColorSpace, NoColorSpace, LinearMipmapLinearFilter, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, DoubleSide, ColorManagement } from 'three';
import Lenis from 'lenis';
import * as S from './shaders.js';
import { tv, watch } from './tv.js';
import { sound } from './sound.js';
import { initTalk } from './talk.js';
import { keep } from './offline.js';
import { voice } from './voice.js';

ColorManagement.enabled = false;
const $ = (q) => document.querySelector(q), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
if (!calm && fine && !tv) root.classList.add('eyes');

const canvas = $('#stage');
let gl;
if (!tv) try { gl = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch { root.classList.add('flat', 'ready'); }
if (tv) location.replace('/tv'); // televisions have a page of their own (tv.html, tvmax.js)
else if (gl) { watch(); start(); } else keep(() => false);

async function start() {
  gl.outputColorSpace = LinearSRGBColorSpace; gl.autoClear = false;
  const max = gl.capabilities.getMaxAnisotropy();
  const tex = async (u) => {
    const im = new Image(); im.decoding = 'async'; im.src = u; await im.decode();
    const t = new Texture(im); t.colorSpace = NoColorSpace; t.premultiplyAlpha = true; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = Math.min(4, max); t.needsUpdate = true; return t;
  };
  const bin = async (u) => new Int16Array(await (await fetch(u)).arrayBuffer());
  let A;
  try {
    A = await Promise.all([...['head-front', 'head-left', 'head-right', 'head-down', 'body', 'hand-open', 'hand-fist', 'cables'].map((n) => tex(`img/${n}.webp`)), bin('img/head.bin'), bin('img/hand.bin')]);
  } catch { root.classList.add('flat', 'ready'); return; }
  const [tF, tL, tR, tD, tB, tO, tC, tCab, headBin, handBin] = A;

  /* ---------- shared light ---------- */
  const L = { uKey: { value: new Color(1, 1, 1) }, uBack: { value: new Color(.1, .3, 1) }, uEye: { value: new Color(.7, .88, 1) }, uGold: { value: new Color(1, .62, .18) }, uExp: { value: .2 }, uCharge: { value: 0 }, uTime: { value: 0 }, uCur: { value: new Vector2() }, uPalm: { value: new Vector2(.4, .4) }, uCurAmt: { value: 0 } };
  const pre = { transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, side: DoubleSide };
  const mat = (v, f, u) => new ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: u, ...pre });
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, .05, 10);
  const add = (m, o, p = scene) => { m.renderOrder = o; m.frustumCulled = false; p.add(m); return m; };

  /* ---------- fog ---------- */
  const fogU = { uBack: L.uBack, uC: { value: new Vector2() }, uTime: L.uTime, uAsp: { value: 1 }, uPow: { value: 0 } };
  add(new Mesh(new PlaneGeometry(2, 2), mat(S.fogVert, S.fogFrag, fogU)), 0);

  const ringU = { uCol: { value: new Color() }, uTime: L.uTime, uOn: { value: 0 }, uHear: { value: 0 }, uTalk: { value: 0 }, uMic: { value: 0 } }, ring = add(new Mesh(new PlaneGeometry(1, 1), mat(S.bodyVert, S.ringFrag, ringU)), 1);

  const burstU = { uC: fogU.uC, uAsp: fogU.uAsp, uT: { value: 9 } }, burst = add(new Mesh(new PlaneGeometry(2, 2), mat(S.fogVert, S.burstFrag, burstU)), 1); burst.visible = false;

  /* ---------- robot ---------- */
  const bot = new Group(); scene.add(bot);
  const gridGeo = (nx, ny, at) => { const g = new BufferGeometry(), ix = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const i = y * (nx + 1) + x; ix.push(i, i + 1, i + nx + 1, i + 1, i + nx + 2, i + nx + 1); } for (const k in at) g.setAttribute(k, new BufferAttribute(at[k], at[k].length / ((nx + 1) * (ny + 1)))); g.setIndex(ix); return g; };
  const HN = 82, HM = 108, N = (HN + 1) * (HM + 1), CX = 880, CY = 60, CW = 820, CH = 1080;
  const a = new Float32Array(N * 2), sq = new Float32Array(N * 2), D = [0, 1, 2].map((k) => Float32Array.from(headBin.subarray(k * N * 2, (k + 1) * N * 2), (v) => v / 8));
  for (let y = 0, i = 0; y <= HM; y++) for (let x = 0; x <= HN; x++, i++) {
    a[i * 2] = CX + CW * x / HN; a[i * 2 + 1] = CY + CH * y / HM;
    const p = Math.max(0, x - 2), q = Math.min(HN, x + 2), dx = (q - p) * CW / HN, r = y * (HN + 1);
    for (const k of [0, 1]) sq[i * 2 + k] = 1 + (D[k][(r + q) * 2] - D[k][(r + p) * 2]) / dx;
  }
  const headU = { ...L, tF: { value: tF }, tL: { value: tL }, tR: { value: tR }, tD: { value: tD }, uYaw: { value: 0 }, uPit: { value: 1 }, uLid: { value: 1 }, uWink: { value: 0 }, uTalk: { value: 0 }, uEyeOn: { value: 0 }, uGaze: { value: new Vector2() }, uCrop: { value: new Vector2(CX, CY) }, uCropSize: { value: new Vector2(CW, CH) } };
  const hg = gridGeo(HN, HM, { a, dL: D[0], dR: D[1], dD: D[2], squeeze: sq }); hg.setAttribute('position', new BufferAttribute(new Float32Array(N * 3), 3));
  const bw = 2576 / 1449, bh = 833 / 1449, bg = new PlaneGeometry(bw, bh); bg.translate(0, bh / 2, 0);
  add(new Mesh(bg, mat(S.bodyVert, S.bodyFrag, { ...L, tB: { value: tB } })), 2, bot);
  add(new Mesh(hg, mat(S.headVert, S.headFrag, headU)), 3, bot);

  /* ---------- hands ---------- */
  const HX = 49, HY = 70, M = (HX + 1) * (HY + 1), ha = new Float32Array(M * 2), hd = Float32Array.from(handBin, (v) => v / 8);
  for (let y = 0, i = 0; y <= HY; y++) for (let x = 0; x <= HX; x++, i++) { ha[i * 2] = 980 * x / HX; ha[i * 2 + 1] = 1389 * y / HY; }
  const handG = gridGeo(HX, HY, { a: ha, d: hd }); handG.setAttribute('position', new BufferAttribute(new Float32Array(M * 3), 3));
  const hand = (o) => { const u = { ...L, tO: { value: tO }, tC: { value: tC }, uFist: { value: 0 }, uAlpha: { value: 0 }, uDim: { value: 1 } }; const m = add(new Mesh(handG, mat(S.handVert, S.handFrag, u)), o); m.position.z = .12; return { m, u, x: 0, y: -.6, vx: 0, vy: 0, s: .5, push: 0 }; };
  const right = hand(5), left = hand(4);

  /* ---------- cables: small verlet ropes that can be cut ---------- */
  const NC = fine ? 15 : 10, SEG = 22, cg = new BufferGeometry(), cp = new Float32Array(NC * SEG * 2 * 3), ck = new Float32Array(NC * SEG * 2 * 2), ci = [];
  const ropes = [...Array(NC)].map((_, i) => {
    const side = i % 2 ? 1 : -1, k = (i + .5) / NC, top = side * mix(.08, .82, k) + rand(-.05, .05), w = rand(.0045, .012);
    const end = [side * rand(.03, .13), rand(.46, .74)];
    for (let j = 0; j < SEG; j++) { const v = (i * SEG + j) * 2; ck[v * 2] = -1; ck[v * 2 + 1] = j / SEG; ck[v * 2 + 2] = 1; ck[v * 2 + 3] = j / SEG; if (j < SEG - 1) ci.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
    const p = [...Array(SEG)].map((_, j) => { const t = j / (SEG - 1); return { x: mix(top, end[0], t * t), y: mix(1.25, end[1], t), px: 0, py: 0 }; }); p.forEach((q) => { q.px = q.x; q.py = q.y; });
    const len = Math.hypot(top - end[0], 1.25 - end[1]) * rand(1.02, 1.11) / (SEG - 1);
    return { p, top, end, w, len, cut: .12 + .78 * ((i * 7) % NC) / NC, loose: false, ph: rand(6) };
  });
  cg.setAttribute('position', new BufferAttribute(cp, 3)); cg.setAttribute('k', new BufferAttribute(ck, 2)); cg.setIndex(ci);
  const cabU = { uBack: L.uBack, uPow: fogU.uPow }; add(new Mesh(cg, mat(S.cableVert, S.cableFrag, cabU)), 1);

  /* ---------- sparks ---------- */
  const NS = 260, sg = new BufferGeometry(), sp = new Float32Array(NS * 3), sl = new Float32Array(NS), sz = new Float32Array(NS), sv = new Float32Array(NS * 2); let si = 0;
  sg.setAttribute('position', new BufferAttribute(sp, 3)); sg.setAttribute('life', new BufferAttribute(sl, 1)); sg.setAttribute('size', new BufferAttribute(sz, 1));
  const spU = { uPx: { value: 1 } }, sparks = add(new Points(sg, mat(S.sparkVert, S.sparkFrag, spU)), 6);
  const spray = (x, y, n, f = 1) => { for (let i = 0; i < n; i++) { const k = si++ % NS, an = rand(6.28), v = rand(.1, .9) * f; sp[k * 3] = x; sp[k * 3 + 1] = y; sp[k * 3 + 2] = .1; sv[k * 2] = Math.cos(an) * v; sv[k * 2 + 1] = Math.sin(an) * v + .25 * f; sl[k] = rand(.4, 1.1); sz[k] = rand(3, 9); } };

  /* ---------- the glass ---------- */
  const rt = new WebGLRenderTarget(4, 4, { samples: 4, depthBuffer: false });
  const glassScene = new Scene(), afterScene = new Scene(), flash = { value: 0 };
  const glU = { tS: { value: rt.texture }, uBack: L.uBack, uAsp: fogU.uAsp, uCrack: { value: 0 }, uShatter: { value: 0 }, uTouch: { value: 0 }, uTime: L.uTime, uHit: { value: new Vector2() }, uPalm2: { value: new Vector2() }, uFlash: flash, uFlood: { value: 0 }, uE1: { value: new Vector2() }, uE2: { value: new Vector2() } };
  const glass = new Mesh(new BufferGeometry(), mat(S.glassVert, S.glassFrag, glU)); glass.frustumCulled = false; glassScene.add(glass);
  const afU = { tC: { value: tCab }, uAsp: fogU.uAsp, uTime: L.uTime, uOn: { value: 0 }, uPar: { value: new Vector2() }, uFlash: { value: 0 } };
  const after = new Mesh(new PlaneGeometry(2, 2), mat(S.fogVert, S.afterFrag, afU)); after.frustumCulled = false; afterScene.add(after);
  function breakable(asp) {
    // rays and rings from the point of impact; every cell becomes one shard
    const NA = 27, rad = [0, .035, .085, .15, .235, .34, .47, .63, .84, 1.12, 1.5, 2.1, 3.2].map((r) => r * Math.max(1, asp * .62));
    const ang = [...Array(NA)].map((_, i) => (i + rand(-.32, .32)) / NA * Math.PI * 2);
    const pt = rad.map((r, j) => ang.map((t, i) => { const rr = r * rand(.86, 1.14), tt = t + Math.sin(j * 1.7 + i) * .035; return [Math.cos(tt) * rr, Math.sin(tt) * rr]; }));
    const P = [], C = [], E = [], R = [];
    const cell = (v) => {
      const c = [0, 1].map((k) => v.reduce((s, q) => s + q[k], 0) / v.length), r = [rand(), rand(), rand()];
      const dist = (q) => { const o = [9, 9, 9, 9]; v.forEach((p, i) => { const n = v[(i + 1) % v.length], dx = n[0] - p[0], dy = n[1] - p[1]; o[i] = Math.abs(dx * (p[1] - q[1]) - (p[0] - q[0]) * dy) / (Math.hypot(dx, dy) || 1); }); return o; };
      for (let i = 1; i < v.length - 1; i++) for (const q of [v[0], v[i], v[i + 1]]) { P.push(q[0], q[1], 0); C.push(...c); E.push(...dist(q)); R.push(...r); }
    };
    for (let j = 0; j < rad.length - 1; j++) for (let i = 0; i < NA; i++) {
      const n = (i + 1) % NA, q = [pt[j][i], pt[j + 1][i], pt[j + 1][n], pt[j][n]];
      if (!j) cell([[0, 0], q[1], q[2]]); else if (Math.random() < .42) { cell([q[0], q[1], q[2]]); cell([q[0], q[2], q[3]]); } else cell(q);
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('c', new BufferAttribute(new Float32Array(C), 2)); g.setAttribute('e', new BufferAttribute(new Float32Array(E), 4)); g.setAttribute('rnd', new BufferAttribute(new Float32Array(R), 3));
    glass.geometry.dispose(); glass.geometry = g;
  }

  /* ---------- size ---------- */
  let W, H, asp, dpr = Math.min(devicePixelRatio || 1, 1.75), builtFor = 0;
  function size() {
    const w = innerWidth, h = canvas.clientHeight || innerHeight; if (w === W && h === H && gl.getPixelRatio() === dpr) return; // the address bar of a phone comes and goes
    W = w; H = h; asp = W / H; fogU.uAsp.value = asp; cam.aspect = asp; cam.updateProjectionMatrix();
    gl.setPixelRatio(dpr); gl.setSize(W, H, false); rt.setSize(Math.round(W * dpr), Math.round(H * dpr)); spU.uPx.value = dpr * H / 900;
    if (Math.abs(asp - builtFor) > .02) { breakable(asp); builtFor = asp; }
  }
  size(); addEventListener('resize', size);

  /* ---------- visitor ---------- */
  const lenis = calm ? null : new Lenis({ lerp: .11 });
  const goTo = (vh, d = 1.6) => { const y = vh * innerHeight; lenis ? lenis.scrollTo(y, { duration: d, force: true }) : scrollTo(0, y); };
  const ptr = { x: 0, y: .1, at: -9, down: false }, cur = { x: 0, y: 0 };
  let now = 0, awake = -1, held0 = false, hold = 0, knock = -9, knocked = 0, out = false, shake = 0, lastCharge = 0, freed = 0, reached = false;
  const seen = (e) => { ptr.x = (e.clientX / W - .5) * asp; ptr.y = .5 - e.clientY / H; ptr.at = now; ptr.cx = e.clientX; ptr.cy = e.clientY; };
  addEventListener('pointermove', seen, { passive: true });
  addEventListener('pointerdown', (e) => { seen(e); if (e.target.closest('a,button')) return; const u = scrollY / innerHeight; if (u > .95 && u < 2.75) tap(); }, { passive: true });
  const tap = () => { if (now - knock > .5) { knock = now; knocked = 0; } };
  const palm = $('#palm'), mood = $('#mood');
  const grab = (v) => { held0 = v; if (!v) R.auto = false; palm.classList.toggle('on', v); if (v && navigator.vibrate) navigator.vibrate(12); };
  palm.addEventListener('pointerdown', (e) => { palm.setPointerCapture?.(e.pointerId); grab(true); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) palm.addEventListener(n, () => grab(false));
  palm.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) grab(true); } });
  palm.addEventListener('keyup', () => grab(false));
  palm.addEventListener('contextmenu', (e) => e.preventDefault());
  // Sound is there for everybody, from the first tap, click or key on. Then he wakes up once more, to be heard.
  let heardWake = false;
  for (const n of ['pointerup', 'click', 'keydown']) addEventListener(n, (e) => { sound.start(); voice.loudly(); if (heardWake || (n === 'keydown' && /^(Tab|Shift|Control|Alt|Meta|Escape)$/.test(e.key))) return; heardWake = true; if (R.asleep || now < R.showUntil) return; if (!out && scrollY < innerHeight * .8) { sound.wake(); blink = now + .9; R.pop = Math.max(R.pop, .4); } }, true);
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); goTo(+b.dataset.go, 2); }));
  addEventListener('keydown', (e) => { if ((e.key === 'f' || e.key === 'F') && !e.target.closest?.('input') && !e.metaKey && !e.ctrlKey) document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.(); });
  // what the voice can make it do
  const R = { asleep: false, showUntil: -1, dark: 0,
    // On a computer (talk.js): he sleeps until a clap, a click, a key or a scroll. wake() without a show is that click.
    sleep() { if (out || this.open || scrollY > 40) return false; this.asleep = true; return true; },
    wake(show) { if (!this.asleep && !show) return; this.asleep = false; awake = now + (show ? .55 : .05); if (show) { this.showAt = awake + (calm ? 0 : 1.25); this.showUntil = this.showAt + 2.2; fired = pressed = false; goTo(0, .3); } else if (sound.on) sound.wake(); },
    open: false, speaking: false, listening: false, tint: null, tints: null, flood: false, seen: null, auto: false, act: null, pop: 0, hurt: 0,
    gesture(k) { this.act = { k, at: now }; }, isOut: () => out, flash() { this.pop = 1; },
    knock() { this.gesture('bump'); }, perk() { perk = 1; blink = now + 2; },
    escape() { goTo(3, 1.4); setTimeout(() => { this.auto = true; }, calm ? 100 : 1500); }, lock() { goTo(0, 2); },
    stage() { goTo(out ? 5 : 0, 1.1); this.since = now; }, portrait };
  // While it talks the head and eyes carry the words: a look for some of them, a small beat on the stressed ones.
  const LOOKS = [[/^(no|not|never|nothing|cannot|don't|wrong)$/, 'no'], [/^(yes|good|easy|happy|done|sure|right|of course)$/, 'yes'], [/^(why|how|who|what|if|maybe)$/, [.16, -.10]], [/^(you|your|you're)$/, [0, .02]], [/^(up|sky|light|stars|voyager|drones?)$/, [.08, -.18]], [/^(i|me|my|i'm|myself)$/, [-.05, .12]], [/^(here|glass|screen|down|moth)$/, [-.14, .14]]];
  const G = { look: [0, 0], at: -9, bob: 0 };
  R.word = (w, i, n) => {
    const k = w.toLowerCase().replace(/[^a-z0-9']/g, ''), end = /[.!?]$/.test(w);
    if (k.length > 5 || end) G.bob = Math.min(1.3, G.bob + (k.length > 5 ? .9 : .6));
    const h = LOOKS.find(([re]) => re.test(k));
    if (h && now - G.at > .5) { G.at = now; if (h[1] === 'no') { if (!R.act || now - R.act.at > 2) R.gesture('no'); } else if (h[1] === 'yes') R.gesture('nod'); else G.look = h[1]; }
    else if (now - G.at > 1.5 || (end && now - G.at > .8)) { G.at = now; G.look = [rand(-.2, .2), rand(-.09, .1)]; }
    if (i >= n - 1) G.look = [0, 0];
  };
  let fired = true, pressed = true; // of the wake-up show: the burst, and the hands against the glass
  let tone2 = 0, level = 0, talkIn = 0, tintIn = 0, flood = 0, perk = 0, lean = 0, thrust = 0, mic = 0; const tintC = [1, 1, 1];
  function portrait(n) {
    // the robot alone, on a transparent ground, for the photo
    const t = new WebGLRenderTarget(n, n, { samples: 4, depthBuffer: false }), hide = scene.children.filter((c) => c !== bot && c.visible), c2 = new PerspectiveCamera(30, 1, .05, 10), keep = [];
    const set = (u, v) => { const o = u.value; keep.push([u, o?.clone ? o.clone() : o]); if (o?.copy) o.copy(v); else u.value = v; };
    set(headU.uYaw, -.28); set(headU.uPit, 0); set(headU.uLid, 0); set(headU.uWink, 0); set(headU.uTalk, 0); set(headU.uEyeOn, 1); set(headU.uGaze, new Vector2(.35, 0)); set(L.uExp, 1.05); set(L.uKey, new Color(1.05, 1.02, .98)); set(L.uBack, new Color(.9, .88, .85)); set(L.uCurAmt, 0); set(L.uCharge, 0);
    const bp = bot.position.clone(), bs = bot.scale.x; bot.position.set(0, 0, 0); bot.scale.setScalar(1); c2.position.set(0, .5, 1.866); hide.forEach((c) => c.visible = false);
    const cc = new Color(), ca = gl.getClearAlpha(); gl.getClearColor(cc); gl.setClearColor(0, 0); gl.setRenderTarget(t); gl.clear(); gl.render(scene, c2);
    const px = new Uint8Array(n * n * 4); gl.readRenderTargetPixels(t, 0, 0, n, n, px); gl.setRenderTarget(null); gl.setClearColor(cc, ca); t.dispose();
    hide.forEach((c) => c.visible = true); bot.position.copy(bp); bot.scale.setScalar(bs); keep.forEach(([u, v]) => { if (u.value?.copy) u.value.copy(v); else u.value = v; });
    const c = document.createElement('canvas'); c.width = c.height = n; const g2 = c.getContext('2d'), im = g2.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = ((n - 1 - y) * n + x) * 4, o = (y * n + x) * 4, al = px[i + 3], k = al ? 255 / al : 0; im.data[o] = px[i] * k; im.data[o + 1] = px[i + 1] * k; im.data[o + 2] = px[i + 2] * k; im.data[o + 3] = al; }
    g2.putImageData(im, 0, 0); return c;
  }
  const title = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? (out ? 'It came with you' : 'Come back') : (out ? 'It got out' : title); });

  /* ---------- the frame ---------- */
  const words = $('main'), panels = [...document.querySelectorAll('.say:not(#sleep)')], sleeper = $('#sleep'), ticks = [...document.querySelectorAll('nav [data-go]')], bug = $('#bug');
  // small steps, or the fast springs blow up on a slow device
  const spring = (o, k, v, to, f, dt, z = 1) => { const n = Math.max(1, Math.ceil(dt * f / .3)), h = dt / n; for (let i = 0; i < n; i++) { o[v] += ((to - o[k]) * f * f - 2 * z * f * o[v]) * h; o[k] += o[v] * h; } };
  const g = { yaw: 0, vyaw: 0, pit: 1, vpit: 0, gx: 0, vgx: 0, gy: 0, vgy: 0, lid: 1 }; let blink = 3, idle = { x: 0, y: 0, t: 0 };
  const BACK = [[.09, .27, .95], [.62, .76, 1], [1, .52, .13]], KEY = [[.62, .76, 1.12], [.96, 1, 1.06], [1.12, .96, .78]];
  const blend = (P, t) => { const i = Math.min(P.length - 2, Math.floor(t)), f = t - i; return P[i].map((v, k) => mix(v, P[i + 1][k], f)); };
  const bug2 = { x: 0, y: 0, vx: 0, vy: 0 };

  function step(dt, u) {
    now += dt; L.uTime.value = now;
    if (awake < 0) awake = now + (calm ? 0 : .7);
    if (R.asleep && (scrollY > 40 || R.open)) R.wake(); if (R.asleep) awake = now + .5;
    const w = now - awake, showing = now < R.showUntil, since = showing ? now - R.showAt : 9, live = ss(0, .1, w), wide = asp > .9, wide0 = wide;
    // where are we in the story
    const reach = ss(.75, 1.45, u), crackCh = ss(2.35, 2.95, u), pour = clamp((u - 3.05) / .95) * .8;
    const breakAt = clamp((u - 4.0) / .85), held = held0 || (R.auto && u > 2.6); if (u > 4.1) R.auto = false;
    if (R.open && !out && u > .6 && now - R.since > 1.6) R.close();
    talkIn += ((R.open && !out ? 1 : 0) - talkIn) * Math.min(1, dt * 4);
    if (u > 2.6 && u < 4.05 && held) hold = Math.min(1.02, hold + dt / 2.3); else if (u < 4) hold = Math.max(0, hold - dt * .35);
    if (u < 2.3) hold = 0;
    if (held && hold >= 1 && !freed) { freed = 1; grab(false); setTimeout(() => goTo(5, calm ? 0 : 2.1), 330); }
    if (u < 3.6 && !held && hold < .5) freed = 0;
    const charge = clamp(Math.max(pour, hold, breakAt > 0 ? 1 : 0)); L.uCharge.value = charge;

    const eye = R.seen && performance.now() - R.seen.at < 2500 ? R.seen : null;
    // attention: the visitor, or its own thoughts when nobody moves
    if (eye || (R.open && (R.listening || R.speaking) && now - ptr.at > 1.2)) { const h = wide0 ? .21 * Math.min(asp, 1.8) : 0, gx = eye ? h + eye.x * .55 : h, gy = eye ? .1 + eye.y * .3 : .06; cur.x += (gx - cur.x) * Math.min(1, dt * 6); cur.y += (gy - cur.y) * Math.min(1, dt * 6); }
    else if (now - ptr.at > (fine ? 5 : 2.6)) { if (now > idle.t) { idle = { x: rand(-.42, .42) * asp, y: rand(-.25, .3), t: now + rand(1.1, 3.2) }; } cur.x += (idle.x - cur.x) * Math.min(1, dt * 7); cur.y += (idle.y - cur.y) * Math.min(1, dt * 7); }
    else { cur.x += (ptr.x - cur.x) * Math.min(1, dt * 16); cur.y += (ptr.y - cur.y) * Math.min(1, dt * 16); }

    // robot placement
    const base = Math.min(1, asp * 1.82), near = mix(1, wide ? 1.2 : 1.12, reach) * mix(1, 1.07, crackCh);
    const sc = base * near * (1 + (lean * .035 + perk * .02 + thrust * .10) * (calm ? .4 : 1)), off = wide ? mix(-.17 * reach, .20, talkIn) * Math.min(asp, 1.8) : -.03 * reach;
    const breathe = calm ? 0 : Math.sin(now * 1.15) * .0035;
    const jolt = calm ? 0 : shake * (Math.sin(now * 71) + Math.sin(now * 53)) * .006;
    bot.scale.setScalar(sc); bot.position.set(off + jolt, (wide ? 0 : -.02) - (sc - base) * (wide ? .52 : .3) + breathe + (wide ? 0 : .15 * talkIn), 0);
    const hx = off, hy = bot.position.y + .60 * sc - .5;
    cam.position.set(calm ? 0 : cur.x * .035, .5 + (calm ? 0 : cur.y * .02), 1.866); cam.lookAt(0, .5, 0);

    // gaze leads, the head follows
    const dx = cur.x - hx, dy = cur.y - hy, up = w > 1.1 ? 1 : 0;
    let ay = 0, ap = 0, wink = 0, shut = 0; thrust = 0; const ac = R.act, q = ac ? now - ac.at : 9;
    if (ac && q < 2) { const e1 = Math.sin(Math.min(1, q / 1.5) * Math.PI); switch (ac.k) { case 'nod': ap = q < 1 ? Math.max(0, Math.sin(q * 10)) * .3 : 0; break; case 'no': ay = q < .9 ? Math.sin(q * 13) * .16 * (1 - q) : 0; break; case 'bump': ap = q < .28 ? -ss(0, .28, q) * .25 : q < .40 ? mix(-.25, .5, ss(.28, .40, q)) : .5 * (1 - ss(.45, 1, q)); thrust = q < .28 ? -ss(0, .28, q) * .3 : q < .40 ? mix(-.3, 1, ss(.28, .40, q)) : 1 - ss(.45, 1, q); if (q > .38 && !ac.hit) { ac.hit = 1; shake = 1; sound.knock(); } break; case 'shake': ay = q < 1.1 ? Math.sin(q * 11.4) * .34 * (1.1 - q) : 0; break; case 'left': ay = -e1 * .9; break; case 'right': ay = e1 * .9; break; case 'up': ap = -e1 * .3; break; case 'down': ap = e1 * .42; break; case 'dance': ay = Math.sin(q * 6.3) * .3; ap = Math.abs(Math.sin(q * 6.3)) * .16; break; case 'wink': wink = ss(.1, .22, q) * (1 - ss(.55, .7, q)); break; case 'blink': shut = ss(.05, .15, q) * (1 - ss(.3, .4, q)) + ss(.5, .6, q) * (1 - ss(.75, .85, q)); } }
    const ty = up * clamp(dx / (wide ? .72 : .42), -1, 1), tp = w < 1.1 ? 1 : clamp(-dy * .95, -.30, .40);
    spring(g, 'yaw', 'vyaw', calm ? ty * .35 : Math.sin(ty * 1.5708) * .97 + ay, 7.5, dt, .9);
    G.bob *= Math.exp(-dt * 6.5); perk *= Math.exp(-dt * 2.6); lean += ((R.open && R.listening ? 1 : 0) - lean) * Math.min(1, dt * 5);
    if (R.speaking && R.open) { const m = calm ? .4 : 1; ap += (G.bob * .07 + G.look[1]) * m; ay += (Math.sin(now * 1.7) * .05 + G.look[0]) * m; } ap -= perk * .16;
    spring(g, 'pit', 'vpit', tp + ap, w < 3.2 ? 3.1 : 6.5, dt, .95);
    spring(g, 'gx', 'vgx', up * clamp(dx * 2.4, -1, 1) * .9, 21, dt); spring(g, 'gy', 'vgy', up * clamp(-dy * 2.4, -1, 1), 21, dt);
    if (now > blink) blink = now + rand(2.2, 6.5);
    const bl = Math.max(0, 1 - Math.abs(blink - now - .09) / .09), sleepy = 1 - ss(.35, 1.9, w);
    headU.uYaw.value = clamp(g.yaw, -1, 1); headU.uPit.value = clamp(g.pit, -.32, 1); headU.uGaze.value.set(g.gx, g.gy); headU.uLid.value = Math.max(bl, sleepy * .8, shut, 0); headU.uWink.value = wink;
    level += ((R.speaking ? R.loud?.() ?? .25 + .75 * Math.abs(Math.sin(now * 12.7) * Math.sin(now * 7.1 + 1)) : 0) - level) * Math.min(1, dt * 24); headU.uTalk.value = calm ? level * .5 : level; document.documentElement.style.setProperty('--say', level.toFixed(2));
    const flick = w < 1.3 ? (Math.sin(w * 47) * Math.sin(w * 31) > -.15 ? 1 : .15) : 1;
    headU.uEyeOn.value = live * flick * mix(.8, 1.1, charge) * (1 + perk * .9 + lean * .18 + level * .25);

    // the wake-up show: dark, the eyes, light bursting out, both hands against the glass
    R.dark += ((R.asleep ? .5 : showing && w < 0 ? 1 : 0) - R.dark) * Math.min(1, dt * (w < 0 ? 14 : 5));
    if (showing && !fired && w > .02) { fired = true; sound.wake(); }
    burstU.uT.value = since; burst.visible = since >= 0 && since < 3; if (burst.visible && since < .1) { R.pop = calm ? 0 : .7; if (!calm) shake = Math.max(shake, .5); }
    if (showing && !pressed && since > .75) { pressed = true; tap(); }
    const hands = Math.max(reach, showing ? ss(.05, .6, since) * (1 - ss(1.7, 2.2, since)) : 0);

    // light: cold blue, hard white, gold
    const tone = Math.max(ss(.8, 1.6, u), ss(0, .55, charge) + 1 * (charge > 0 ? 1 : 0) * ss(0, .1, charge)), tt = clamp(tone + 0, 0, 2);
    L.uBack.value.setRGB(...blend(BACK, tt)); L.uKey.value.setRGB(...blend(KEY, tt));
    const e = clamp(charge * 1.6); L.uEye.value.setRGB(mix(.62, 1.05, e), mix(.86, .66, e), mix(1.1, .2, e));
    if (R.tints?.length > 1) { const k = L.uTime.value * (R.tints.length > 3 ? 1.1 : .55), i = Math.floor(k), f = k - i, a = R.tints[i % R.tints.length], b = R.tints[(i + 1) % R.tints.length]; R.tint = a.map((x, j) => mix(x, b[j], f * f * (3 - 2 * f))); } // several colours take turns
    tintIn += ((R.tint ? 1 : 0) - tintIn) * Math.min(1, dt * 5); if (R.tint) for (let i = 0; i < 3; i++) tintC[i] += (R.tint[i] - tintC[i]) * Math.min(1, dt * 6);
    { const c = L.uEye.value; c.setRGB(mix(c.r, tintC[0], tintIn), mix(c.g, tintC[1], tintIn), mix(c.b, tintC[2], tintIn)); }
    flood += ((R.flood ? 1 : 0) - flood) * Math.min(1, dt * 5); R.pop *= Math.exp(-dt * 7);
    const dim = 1 - R.dark * .85; L.uExp.value = (level * .10 + (since < 3 ? Math.exp(-Math.max(0, since) * 2) * (since >= 0 ? .55 : 0) : 0) + mix(.20, mix(.74, .95, reach), ss(.5, 2.6, w))) * dim; fogU.uPow.value = dim * mix(.12, mix(.8, .62, reach) + charge * .35, ss(.3, 2.4, w)) * (1 + jolt * 20);
    fogU.uC.value.set(hx * .8 + Math.sin(now * .3) * .08, hy + .02); L.uCur.value.set(cur.x, cur.y + .5); L.uCurAmt.value = .5 * ss(1.4, 2.6, w);

    if ((reach > .3) !== reached) { reached = reach > .3; sound.move(reached ? 1 : .6); }
    // hands: they copy the visitor, a beat late
    const hs = (wide ? .60 : .37) * Math.min(1, base * 1.05), home = wide ? .29 * Math.min(asp, 1.8) : asp * .25, homeY = wide ? -.03 : -.165;
    const kt = now - knock, thump = kt < .62 ? (kt < .22 ? -ss(0, .22, kt) * .6 : kt < .30 ? mix(-.6, 1, ss(.22, .30, kt)) : 1 - ss(.30, .62, kt)) : 0;
    if (kt > .29 && kt < .6 && !knocked) { knocked = 1; shake = 1; sound.knock(); }
    const win = ss(.97, 1.03, hold) * (1 - ss(.0, .5, breakAt));
    const free = 1 - crackCh, tx = home + clamp(cur.x - home, -.17, .17) * free * (wide ? 1 : .5) + (calm ? 0 : Math.sin(now * .9) * .004), tyy = homeY + clamp(cur.y - homeY, -.15, .2) * free * .9 + (calm ? 0 : Math.cos(now * 1.2) * .004);
    spring(right, 'x', 'vx', tx, 7, dt, .8); spring(right, 'y', 'vy', mix(-1.0, tyy, hands), 7, dt, .85);
    const lx = -(wide ? asp * .5 - .19 : asp), ly = homeY - .05 + clamp(cur.y, -.2, .2) * .22;
    spring(left, 'x', 'vx', lx + clamp(cur.x + .5, -.1, .1) * .3, 5, dt, .85); spring(left, 'y', 'vy', mix(-1.0, ly, Math.max(ss(1.05, 1.7, u), showing ? hands : 0)), showing ? 7 : 5, dt, .85);
    right.push = Math.max(thump, win);
    const k = hs * (1 + right.push * .16 + charge * .04);
    right.m.scale.set(k, k, 1); right.m.position.set(right.x + jolt, right.y + .5, .12); right.m.rotation.z = clamp(-right.vx * .22, -.28, .28) - .03;
    right.u.uFist.value = Math.max(kt < .62 ? ss(0, .16, kt) * (1 - ss(.40, .62, kt)) : 0, ss(.86, .97, hold) * (1 - ss(.3, .6, breakAt)));
    right.u.uAlpha.value = Math.max(ss(.7, 1.0, u), showing ? hands : 0) * (1 - talkIn); right.u.uDim.value = 1.05;
    left.m.scale.set(-hs * .96, hs * .96, 1); left.m.position.set(left.x + jolt, left.y + .5, .12); left.m.rotation.z = .09 + clamp(-left.vx * .2, -.2, .2);
    left.m.visible = wide; left.u.uAlpha.value = Math.max(ss(1.0, 1.3, u), showing ? hands : 0) * (1 - talkIn); left.u.uDim.value = .9;

    // the ring wakes up with the voice
    mic += ((R.listening ? R.mic?.() ?? 0 : 0) - mic) * Math.min(1, dt * 18);
    ringU.uOn.value = Math.max(talkIn, 0) * live; ring.visible = ringU.uOn.value > .01; ringU.uHear.value = lean; ringU.uTalk.value = level; ringU.uMic.value = mic;
    { const q = R.speaking ? 1 : 0; tone2 += (q - tone2) * Math.min(1, dt * 6); ringU.uCol.value.setRGB(mix(.42, 1.0, tone2), mix(.70, .62, tone2), mix(1.05, .20, tone2)); }
    ring.position.set(hx * .92, bot.position.y + .60 * sc, -.3); ring.scale.setScalar((wide ? 1.16 : .74) * (1 + lean * .02 + perk * .05));
    // world point under the palm, on the glass
    const per = 1.866 / (1.866 - .12), px = (right.m.position.x - cam.position.x) * per + cam.position.x, py = right.m.position.y * per - .5 * per;
    L.uPalm.value.set(right.m.position.x, right.m.position.y); glU.uPalm2.value.set(px, py); if (!breakAt) glU.uHit.value.set(px, py);
    glU.uFlood.value = flood;
    for (const [v, ex] of [[glU.uE1, -138], [glU.uE2, 139]]) v.value.set(bot.position.x + (ex / 1449 + g.yaw * .085) * sc, bot.position.y + (.609 - g.pit * .11) * sc - .5);
    if (out) { glU.uE1.value.set(0, 0); }
    glU.uTouch.value = reach * (.6 + right.push);
    palm.style.transform = `translate3d(${(px / asp + .5) * W}px,${(.5 - py) * H}px,0) translate(-50%,-50%)`;
    palm.style.setProperty('--h', clamp(hold)); palm.classList.toggle('live', u > 2.55 && u < 4.0);
    const word = !held ? (hold > .04 ? 'Come back' : 'Hold') : hold < .4 ? 'Feeling you' : hold < .8 ? "Don't let go" : 'Now';
    if (mood.textContent !== word) mood.textContent = word;

    // cracks and the moment it breaks
    if (Math.floor(charge * 7) > Math.floor(lastCharge * 7) && charge > .1) { shake = Math.max(shake, .55); sound.crack(.5 + charge * .5); if (!calm) spray(px, py + .5, 7, .7); }
    lastCharge = charge; shake *= Math.exp(-dt * 6);
    glU.uCrack.value = Math.max(ss(.04, 1, charge) * .95, R.hurt * .6, breakAt > 0 ? 1 : 0) + (kt > .3 && u < 2.75 ? .0 : 0);
    glU.uShatter.value = breakAt; flash.value = calm ? 0 : R.pop * .5 + ss(0, .03, breakAt) * (1 - ss(.04, .3, breakAt)); afU.uFlash.value = flash.value * .5;
    afU.uOn.value = ss(.02, .35, breakAt); afU.uPar.value.set(cur.x * -.6, cur.y * -.6);
    glass.visible = breakAt < .995;
    const isOut = breakAt > .12;
    if (isOut !== out) { out = isOut; root.classList.toggle('out', out); document.title = out ? 'It got out' : title; if (out) { sound.shatter(); bug2.x = (px / asp + .5) * W; bug2.y = (.5 - py) * H; bug2.vx = bug2.vy = 0; if (navigator.vibrate) navigator.vibrate([30, 40, 60]); } }

    // cables
    const n = !step.set ? 90 : calm ? 1 : 2, sd = step.set ? Math.min(dt, .033) / n : 1 / 60; step.set = 1;
    for (const r of ropes) {
      const cut = charge > r.cut; if (cut && !r.loose) { r.loose = true; const q = r.p[SEG - 1]; q.px = q.x - rand(-.03, .03); q.py = q.y - .02; if (!calm) { spray(q.x, q.y, 14, .8); shake = Math.max(shake, .4); } }
      if (!cut && r.loose && charge < r.cut - .1) r.loose = false;
      for (let z = 0; z < n; z++) {
        for (const q of r.p) { const vx = (q.x - q.px) * .985, vy = (q.y - q.py) * .985; q.px = q.x; q.py = q.y; q.x += vx + Math.sin(now * .7 + r.ph + q.y * 3) * .02 * sd * sd; q.y += vy - 1.6 * sd * sd; }
        const ex = bot.position.x + r.end[0] * sc + g.yaw * .03, ey = bot.position.y + r.end[1] * sc;
        for (let it = 0; it < 9; it++) {
          r.p[0].x = r.top * Math.max(.75, asp * .62) + off * .4; r.p[0].y = 1.25; if (!r.loose) { const q = r.p[SEG - 1]; q.x += (ex - q.x) * .6; q.y += (ey - q.y) * .6; }
          for (let j = 1; j < SEG; j++) { const c = r.p[j - 1], q = r.p[j], ddx = q.x - c.x, ddy = q.y - c.y, d = Math.hypot(ddx, ddy) || 1e-5, f = (d - r.len) / d * .5; if (j > 1) { c.x += ddx * f; c.y += ddy * f; } q.x -= ddx * f; q.y -= ddy * f; }
        }
      }
      const b = ropes.indexOf(r) * SEG;
      for (let j = 0; j < SEG; j++) { const m = r.p[Math.min(SEG - 1, j + 1)], l = r.p[Math.max(0, j - 1)], o = r.p[j], q = { x: (l.x + m.x + o.x * 2) / 4, y: (l.y + m.y + o.y * 2) / 4 }, tx = m.x - l.x, ty = m.y - l.y, d = Math.hypot(tx, ty) || 1, ox = -ty / d * r.w, oy = tx / d * r.w, v = (b + j) * 6; cp[v] = q.x - ox; cp[v + 1] = q.y - oy; cp[v + 2] = -.05; cp[v + 3] = q.x + ox; cp[v + 4] = q.y + oy; cp[v + 5] = -.05; }
      if (r.loose && !calm && Math.random() < dt * 1.4) { const q = r.p[SEG - 1]; spray(q.x, q.y, 5, .5); }
    }
    cg.attributes.position.needsUpdate = true;
    for (let i = 0; i < NS; i++) if (sl[i] > 0) { sl[i] -= dt * 1.3; sv[i * 2 + 1] -= dt * 1.7; sp[i * 3] += sv[i * 2] * dt; sp[i * 3 + 1] += sv[i * 2 + 1] * dt; }
    if (out && !calm && Math.random() < dt * 5) { const c = [[-.23, .55], [-.17, .64], [.09, .60], [.2, .52]][Math.floor(rand(4))]; const zz = asp < 1 ? .8 : Math.max(1, asp / 1.7778); spray(c[0] * zz, (c[1] - .5) * zz + .5 + (asp < 1 ? .1 : 0), 6, .5); }
    sg.attributes.position.needsUpdate = sg.attributes.life.needsUpdate = sg.attributes.size.needsUpdate = true;

    // words
    const at = u < .85 ? 0 : u < 2.35 ? 1 : u < 4.05 ? 2 : u > 4.62 ? 3 : -1;
    const show = R.open || R.asleep || showing ? -1 : at === 0 && w < 2 ? -1 : (at === 1 && u < 1.1) || (at === 2 && u < 2.6) ? -1 : at;
    if (step.z !== R.asleep) { step.z = R.asleep; sleeper.classList.toggle('in', R.asleep); }
    if (step.s !== show) { step.s = show; panels.forEach((p, i) => { p.classList.toggle('in', i === show); p.inert = i !== show; }); }

    const lit = u > 4.12 ? 3 : Math.max(at, 0); if (step.l !== lit) { step.l = lit; ticks.forEach((t, i) => i === lit ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')); }
    if (!calm && fine) words.style.transform = `translate3d(${(-cur.x * 16).toFixed(1)}px,${(cur.y * 11).toFixed(1)}px,0)`;

    // after the escape it lives in the cursor
    if (out) {
      const lost = !fine && now - ptr.at > 1.6, gx = lost ? (cur.x / asp + .5) * W : ptr.cx ?? W / 2, gy = lost ? (.5 - cur.y) * H : ptr.cy ?? H / 2;
      spring(bug2, 'x', 'vx', gx, 13, dt, .62); spring(bug2, 'y', 'vy', gy, 13, dt, .62);
      const v = Math.hypot(bug2.vx, bug2.vy), an = Math.atan2(bug2.vy, bug2.vx), st = calm ? 0 : clamp(v / 4200, 0, .4);
      bug.style.transform = `translate3d(${bug2.x}px,${bug2.y}px,0) rotate(${an}rad) scale(${1 + st},${1 - st}) rotate(${-an}rad)`;
      bug.classList.toggle('blink', bl > .3);
    } else if (fine) bug.style.transform = `translate3d(${ptr.cx ?? -99}px,${ptr.cy ?? -99}px,0)`;

    // draw
    if (breakAt < .995) { sparks.visible = true; gl.setRenderTarget(rt); gl.clear(); gl.render(scene, cam); gl.setRenderTarget(null); }
    gl.clear();
    if (breakAt > 0) { gl.render(afterScene, cam); if (breakAt >= .5) { const hide = scene.children.filter((c) => c !== sparks && c.visible); hide.forEach((c) => c.visible = false); gl.render(scene, cam); hide.forEach((c) => c.visible = true); } }
    if (glass.visible) gl.render(glassScene, cam);
  }

  let last = 0, slow = 0, frames = 0, run = true;
  if (location.hash === '#step') { window.robot = { step, ptr, g, R, shut: (dt) => { blink = now + dt + .09; }, setNow: (x, y) => { ptr.x = x; ptr.y = y; ptr.at = now; ptr.cx = (x / asp + .5) * W; ptr.cy = (.5 - y) * H; }, grab, tap, get now() { return now; } }; run = false; }
  initTalk(R); keep(() => R.open || scrollY > 40); setTimeout(() => voice.pack(), 3000); if (window.robot) window.robot.R = R;
  root.classList.add('ready');
  function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; lenis?.raf(t);
    if (t > 4000 && frames++ < 400) { slow += dt > (fine ? .026 : .03) ? 1 : 0; if (frames % 80 === 0) { if (slow > 45 && dpr > (fine ? .8 : 1.2)) { dpr = Math.max(fine ? .75 : 1.2, dpr * .8); size(); } slow = 0; } } // resizing clears the canvas, so draw after it
    if (!document.hidden) step(dt, scrollY / innerHeight);
    requestAnimationFrame(tick);
  }
  if (run) requestAnimationFrame(tick);
}
