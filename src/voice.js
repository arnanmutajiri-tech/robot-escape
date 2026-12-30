// Its voice. Every fixed line is a recording made once by tools/voice.py, so it sounds the same on every computer
// and Android phone and starts at once. New sentences are spoken by the same voice on the site's own server
// (site/api/voice.py), one sentence at a time; the device's voice only steps in when that is out of reach. iPhones too: talk.js lets the phone say one silent
// letter before it listens again, because there the browser only keeps hearing after its own speech (WebKit bug 321436).
import { tv } from './tv.js';
import { offline, kept } from './offline.js';
const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const synth = window.speechSynthesis, wait = (n) => new Promise((r) => setTimeout(r, n));
// An iPhone with its ringer switched off would keep him silent. As playback he is heard, like a video. Not while the
// microphone is in use: then the phone has to choose by itself.
let using = false;
const loudly = () => { const a = navigator.audioSession; if (apple && a) try { a.type = using ? 'auto' : 'playback'; } catch { /* older */ } };
let ctx, out, ana, buf, list, listing, nodes = [], stream, ears, ebuf, turn = 0, all;
const clips = new Map(), small = tv || matchMedia('(pointer: coarse)').matches;
const graph = () => { if (ctx) return ctx; ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); out = ctx.createGain(); ana = ctx.createAnalyser(); ana.fftSize = 512; buf = new Float32Array(512); out.connect(ana); ana.connect(ctx.destination); return ctx; };
const index = () => listing ??= fetch('voice/index.json').then((r) => r.json()).then((j) => { list = j; }).catch(() => { listing = null; });
const file = (t) => list?.[tongue]?.[t] ?? list?.en[t];
const clip = (t) => { const f = file(t); if (!f) return Promise.reject(); if (!clips.has(f)) { const p = fetch(`voice/${f}.mp3`).then((r) => { if (!r.ok) throw r; return r.arrayBuffer(); }).then((b) => new Promise((y, n) => graph().decodeAudioData(b, y, n))); p.catch(() => clips.delete(f)); clips.set(f, p); if (clips.size > 220) clips.delete(clips.keys().next().value); } return clips.get(f); };
const quick = () => Object.keys(list[tongue] ?? {}).filter((n) => n.length < 24 && /[.?!。？]$/.test(n));
// Through the service worker, which keeps them (tools/sw.js). What is already there costs nothing.
async function store(names, on) {
  const had = new Set(await caches?.open('eveil-voice').then((c) => c.keys()).then((l) => l.map((r) => r.url.match(/voice\/(.+)\.mp3/)?.[1])).catch(() => []));
  for (const n of names) { const f = file(n); if (!on() || offline()) return; if (had.has(f)) continue; if (document.hidden) await wait(3000); await fetch(`voice/${f}.mp3`).then((r) => r.arrayBuffer()).catch(() => {}); await wait(60); }
}
// ---------- new sentences ----------
const SAFE = 9000, DEEP = { fr: .88 }; // how long the first sentence may take; how much deeper than the model's own voice
let chain = Promise.resolve(), rest = 0, touchUp; const fresh = new Map();
// Gives the sound the same last touch as the recordings: a little presence, no rumble.
const polish = () => { if (touchUp) return touchUp; const c = graph(), h = c.createBiquadFilter(), k = c.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 70; k.type = 'peaking'; k.frequency.value = 3000; k.Q.value = 1; k.gain.value = 2; h.connect(k); k.connect(out); return touchUp = h; };
const deep = (pitch) => (DEEP[tongue] ?? .95) * (pitch > 1 ? 1.14 : pitch < 1 ? .92 : 1);
// Cuts an answer into pieces: the first one short, so he starts soon, the next ones a little longer. The server
// needs about two thirds of the time a piece lasts, so each one is ready before the one before it ends.
export function pieces(text) {
  const cut = (t, most) => { // at the last comma that fits, else at the last space
    const l = []; while (t.length > most) { const p = t.slice(0, most), i = Math.max(p.lastIndexOf(', '), p.lastIndexOf('; '), p.lastIndexOf(': '), p.lastIndexOf('，'), p.lastIndexOf('；')), at = i > 24 ? i + 1 : p.lastIndexOf(' ') > 24 ? p.lastIndexOf(' ') : most; l.push(t.slice(0, at)); t = t.slice(at); }
    return [...l, t];
  };
  const zh = /[\u4e00-\u9fff]/.test(text), k = zh ? .4 : 1, l = [];
  for (const s of text.match(/[\s\S]+?(?:[.!?…]+["”’»)]*(?=\s|$)|[。！？]+[”’」）]*|$)\s*/g) ?? []) if (/[\p{L}\p{N}]/u.test(s)) for (const p of cut(s, [70, 105, 150][Math.min(l.length, 2)] * k)) l.length && (l.length > 1 || l[0].length < 14 * k) && l.at(-1).length + p.length < 120 * k ? l[l.length - 1] += p : l.push(p);
  return l;
}
// The visitor's name was promised to stay on the device, so new sentences are spoken without it.
let hidden = () => '';
const nameless = (t) => { const n = hidden(); return n && !/^(?:arnan|max)$/i.test(n) ? t.replace(new RegExp(`[,，]? ?${n.replace(/[^\p{L}\p{N} ]/gu, '.')}(?![\\p{L}])`, 'gu'), '') : t; };
// One at a time, because the server speaks one at a time too.
function make(text, pitch) {
  const t = nameless(text).trim(), l = tongue, r = deep(pitch), id = `${l} ${r} ${t}`;
  if (!fresh.has(id)) {
    const p = chain.then(async () => {
      if (Date.now() < rest || offline()) throw 0;
      const a = await fetch('api/voice', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t, l, r }), signal: AbortSignal.timeout?.(25000) });
      if (!a.ok) { if (a.status === 429 || a.status === 404) rest = Date.now() + 6e5; throw a.status; }
      const b = await a.arrayBuffer(); return new Promise((y, n) => graph().decodeAudioData(b, y, n));
    });
    chain = p.catch(() => fresh.delete(id)); fresh.set(id, p); if (fresh.size > 60) fresh.delete(fresh.keys().next().value);
  }
  return fresh.get(id);
}
const rms = (a, b) => { a.getFloatTimeDomainData(b); let s = 0; for (const x of b) s += x * x; return Math.sqrt(s / b.length); };

// the device's voice: always the same male one, best first
let man, tongue = 'en'; const MEN = ['Daniel', 'Arthur', 'Oliver', 'Google UK English Male', 'Ryan', 'Thomas', 'George', 'Aaron', 'Gordon', 'Alex', 'Guy', 'Christopher', 'Eric', 'David', 'Mark', 'Rishi', 'Fred'];
const OTHERS = { fr: /Thomas|Nicolas|Paul|Henri|Claude/, it: /Luca|Diego|Cosimo|Giuseppe/, zh: /Yunxi|Yunyang|Yunjian|Kangkang|Li.?mu/ };
const pickMan = () => { if (tongue !== 'en') { const v = (synth?.getVoices() ?? []).filter((x) => x.lang.toLowerCase().startsWith(tongue)); return v.find((x) => OTHERS[tongue]?.test(x.name)) ?? v[0] ?? null; } if (man) return man; const v = (synth?.getVoices() ?? []).filter((x) => /^en/i.test(x.lang)); for (const n of MEN) { const f = v.find((x) => new RegExp(`\\b${n}\\b`).test(x.name)); if (f) return man = f; } return null; };
pickMan(); synth?.addEventListener?.('voiceschanged', pickMan);
let keepU;
function device(text, o) {
  return new Promise((done) => {
    if (!synth || tongue === 'rw') return done(pretend(text, o));
    const u = keepU = new SpeechSynthesisUtterance(text), m = pickMan(); let over = false, begun = 0, exact = false;
    if (m) { u.voice = m; u.lang = m.lang; } else u.lang = tongue === 'en' ? 'en-GB' : tongue; u.pitch = (m ? .92 : .6) * (o.pitch ?? 1); u.rate = 1.06;
    const len = 300 + text.length * 62, tick = setInterval(() => { if (begun && !exact) o.show(Math.min(.98, (performance.now() - begun) / len)); if (!o.live()) end(); }, 60), guard = setTimeout(() => { if (!begun) { synth.cancel(); pretend(text, o).then(end); } }, 2200), late = setTimeout(() => end(), 4000 + text.length * 110);
    const end = () => { if (over) return; over = true; clearInterval(tick); clearTimeout(guard); clearTimeout(late); talkingTo = 0; done(); };
    u.onstart = () => { begun = performance.now(); talkingTo = 1; }; u.onend = end; u.onerror = () => { if (begun || !o.live()) return end(); clearTimeout(guard); pretend(text, o).then(end); };
    u.onboundary = (e) => { if (e.name && e.name !== 'word') return; exact = true; o.show((e.charIndex + 1) / (text.length + 1)); };
    synth.cancel(); synth.speak(u);
  });
}
// no sound allowed: the words and the mouth still move
let talkingTo = 0;
async function pretend(text, o) { const t0 = performance.now(), len = 250 + text.length * 42; talkingTo = 1; while (o.live() && performance.now() - t0 < len) { o.show((performance.now() - t0) / len); await wait(50); } talkingTo = 0; await wait(250); }

export const voice = {
  // which language it speaks; clip says if the last line was a recording
  clip: false,
  hide(f) { hidden = f; },
  tongue(l) { if (tongue === l) return; tongue = l; all = false; },
  // The microphone is about to be used, or free again.
  mode(v) { if (using !== v) { using = v; loudly(); } },
  // null tells the face to move its mouth by itself
  level() { if (nodes.length && ctx?.state === 'running') return Math.min(1, rms(ana, buf) * 5.2); return talkingTo ? undefined : 0; },
  mic() { return ears ? Math.min(1, rms(ears, ebuf) * 9) : 0; },
  // The microphone with this page's own music taken out, if the browser can do that.
  get track() { const t = ears && stream?.getAudioTracks()[0]; return t?.readyState === 'live' && t.getSettings?.().echoCancellation ? t : null; },
  unlock() { graph().resume?.(); loudly(); },
  context: () => graph(),
  loudly,
  // Opens the microphone for the ring. It also lets a returning visitor hear the first answer without a tap.
  async hear(brief) {
    if (stream || !navigator.mediaDevices?.getUserMedia) return;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: { ideal: 'all' }, noiseSuppression: true, autoGainControl: true } }); } catch (e) { return e?.name; }
    const c = graph(); await Promise.race([c.resume(), wait(400)]); if (brief || !stream) return;
    ears = c.createAnalyser(); ears.fftSize = 512; ebuf = new Float32Array(512); c.createMediaStreamSource(stream).connect(ears);
  },
  deaf() { stream?.getTracks().forEach((t) => t.stop()); stream = ears = null; },
  // Gets the short answers ready first, then keeps the rest for a visit without internet, one by one: every line on a
  // computer or a phone on Wi-Fi, the shorter ones on a phone that may be paying for its data.
  async load() {
    if (all) return; all = true; await index(); if (!list) { all = false; return; }
    const mine = tongue; await Promise.allSettled(quick().slice(0, tv ? 16 : small ? 50 : 120).map(clip)); await kept;
    const l = navigator.connection, names = Object.keys(list[mine] ?? {}).sort((a, b) => a.length - b.length);
    await store(l?.saveData ? [] : tv ? names.filter((n) => n.length < 60).slice(0, 120) : small && l?.type !== 'wifi' ? names.filter((n) => n.length < 60).slice(0, 260) : names, () => tongue === mine);
  },
  // A visitor who never opened the talk screen should still find a voice there when the internet is gone.
  async pack() { if (navigator.connection?.saveData) return; await kept; await index(); if (list && !all) await store(quick().slice(0, small ? 50 : 120), () => !all); },
  async say(text, o) {
    const me = ++turn, live = o.live; this.clip = false; o.live = () => live() && me === turn;
    if (o.muted) return pretend(text, o);
    loudly();
    await Promise.race([index(), wait(1500)]); if (!o.live()) return;
    // Recorded parts are ready at once; the rest is made while he speaks.
    const jobs = (o.v ?? [text]).flatMap((p) => list && file(p) ? [{ t: p, b: clip(p) }] : pieces(p).map((t) => ({ t, fresh: true }))); for (const j of jobs) j.b?.catch(() => {});
    const all = jobs.reduce((n, j) => n + j.t.length, 0); let at = 0, done = 0, spans = [], ticking, ended = false;
    const show = () => { const now = ctx.currentTime, x = spans.findLast((y) => now >= y.at); if (x) o.show(Math.min(.999, (x.from + x.size * Math.min(1, (now - x.at) / x.long * 1.04)) / all)); };
    try {
      let next = jobs[0].fresh ? make(jobs[0].t, o.pitch) : jobs[0].b;
      for (let i = 0; i < jobs.length; i++) {
        const j = jobs[i], b = await Promise.race([next, wait(j.fresh ? i ? 15000 : SAFE : 3000).then(() => Promise.reject())]); if (!o.live()) break;
        if (!i) { if (ctx.state !== 'running') { await Promise.race([ctx.resume(), wait(apple ? 600 : 150)]); if (ctx.state !== 'running') { ctx.suspend(); return apple ? device(text, o) : pretend(text, o); } } this.clip = true; ticking = setInterval(show, 33); }
        const n = jobs[i + 1]; if (n) { next = n.fresh ? make(n.t, o.pitch) : n.b; next.catch(() => {}); }
        const s = ctx.createBufferSource(), rate = j.fresh ? deep(o.pitch) : 1, long = b.duration / rate; s.buffer = b; s.playbackRate.value = rate; s.connect(j.fresh ? polish() : out);
        at = Math.max(at, ctx.currentTime + .02); s.start(at); nodes.push(s); spans.push({ at, long, from: done, size: j.t.length }); done += j.t.length;
        at += long + (/[.?!。？！]["”’)]*\s*$/.test(j.t) ? .16 : .02);
      }
      while (o.live() && ctx.state === 'running' && ctx.currentTime < at - .1) await wait(33);
      ended = true;
    } catch { while (o.live() && at && ctx.state === 'running' && ctx.currentTime < at - .1) await wait(33); }
    clearInterval(ticking); if (me === turn) nodes = [];
    if (ended || !o.live()) return;
    const left = jobs.map((j) => j.t).join('').slice(done), before = done / all; // out of reach: the device says what is left
    return device(o.v || !done ? (done ? left : text) : left, { ...o, show: (f) => o.show(before + (1 - before) * f) });
  },
  // Asked for early, while he still says "let me think", so the answer starts at once.
  ready(text, pitch) { if (!file(text)) { for (const p of pieces(text).slice(0, 2)) make(p, pitch).catch(() => {}); } },
  wake() { if (Date.now() > rest) fetch('api/voice', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"warm":1}' }).then((r) => { if (r.status === 429 || r.status === 404) rest = Date.now() + 6e5; }).catch(() => {}); },
  // A phrase nobody hears, which iPhones need before each listening session.
  hush(then) { if (!apple || !synth) return then(); let done = false; const go = () => { if (!done) { done = true; then(); } }, u = keepU = new SpeechSynthesisUtterance('a'); u.volume = .01; u.rate = 2; const m = pickMan(); if (m) u.voice = m; u.onend = u.onerror = go; setTimeout(go, 3500); synth.speak(u); },
  quiet() { this.stop(); },
  stop() { turn++; for (const n of nodes) try { n.stop(); } catch { /* not started */ } nodes = []; talkingTo = 0; synth?.cancel(); },
};
