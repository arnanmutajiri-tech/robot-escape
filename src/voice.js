// Its voice. Every fixed line is a recording made once by tools/voice.py, so it sounds the same on every computer
// and Android phone and starts at once. iPhones use the phone's own male voice, because there the browser only
// keeps listening properly after its own speech (WebKit bug 321436).
const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const synth = window.speechSynthesis, wait = (n) => new Promise((r) => setTimeout(r, n));
let ctx, out, ana, buf, list, listing, nodes = [], stream, ears, ebuf, turn = 0, all;
const clips = new Map(), small = matchMedia('(pointer: coarse)').matches;
const graph = () => { if (ctx) return ctx; ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); out = ctx.createGain(); ana = ctx.createAnalyser(); ana.fftSize = 512; buf = new Float32Array(512); out.connect(ana); ana.connect(ctx.destination); return ctx; };
const index = () => listing ??= fetch('voice/index.json').then((r) => r.json()).then((j) => { list = j; }).catch(() => { listing = null; });
const file = (t) => list?.[tongue]?.[t] ?? list?.en[t];
const clip = (t) => { const f = file(t); if (!f) return Promise.reject(); if (!clips.has(f)) { const p = fetch(`voice/${f}.mp3`).then((r) => { if (!r.ok) throw r; return r.arrayBuffer(); }).then((b) => new Promise((y, n) => graph().decodeAudioData(b, y, n))); p.catch(() => clips.delete(f)); clips.set(f, p); if (clips.size > 220) clips.delete(clips.keys().next().value); } return clips.get(f); };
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
  tongue(l) { if (tongue === l) return; tongue = l; all = false; },
  // null tells the face to move its mouth by itself
  level() { if (nodes.length && ctx?.state === 'running') return Math.min(1, rms(ana, buf) * 5.2); return talkingTo ? undefined : 0; },
  mic() { return ears ? Math.min(1, rms(ears, ebuf) * 9) : 0; },
  // The microphone with this page's own music taken out, if the browser can do that.
  get track() { const t = ears && stream?.getAudioTracks()[0]; return t?.readyState === 'live' && t.getSettings?.().echoCancellation ? t : null; },
  unlock() { if (!apple || tongue !== 'en') graph().resume?.(); else if (ctx) ctx.resume(); },
  // Opens the microphone for the ring. It also lets a returning visitor hear the first answer without a tap.
  async hear(brief) {
    if (stream || !navigator.mediaDevices?.getUserMedia) return;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: { ideal: 'all' }, noiseSuppression: true, autoGainControl: true } }); } catch { return; }
    const c = graph(); await Promise.race([c.resume(), wait(400)]); if (brief || !stream) return;
    ears = c.createAnalyser(); ears.fftSize = 512; ebuf = new Float32Array(512); c.createMediaStreamSource(stream).connect(ears);
  },
  deaf() { stream?.getTracks().forEach((t) => t.stop()); stream = ears = null; },
  // Gets the short answers ready first. Computers then fetch the rest quietly; phones fetch a line when it is needed, to save data.
  async load() {
    if ((apple && tongue === 'en') || all) return; all = true; await index(); if (!list) { all = false; return; }
    const names = Object.keys(list[tongue] ?? {}), mine = tongue, quick = names.filter((n) => n.length < 24 && /[.?!。？]$/.test(n)).slice(0, small ? 50 : 120); await Promise.allSettled(quick.map(clip));
    if (small || navigator.connection?.saveData) return;
    for (const n of names) { if (tongue !== mine) return; if (document.hidden) await wait(3000); if (!clips.has(file(n))) await fetch(`voice/${file(n)}.mp3`).then((r) => r.arrayBuffer()).catch(() => {}); await wait(60); }
  },
  async say(text, o) {
    const me = ++turn, live = o.live; this.clip = false; o.live = () => live() && me === turn;
    if (o.muted) return pretend(text, o);
    if (apple && tongue === 'en') return device(text, o);
    if (!o.own) {
      await Promise.race([index(), wait(1500)]);
      const parts = o.v ?? [text];
      if (list && parts.every(file)) try {
        const b = await Promise.race([Promise.all(parts.map(clip)), wait(3000).then(() => Promise.reject())]); if (!o.live()) return;
        if (ctx.state !== 'running') { await Promise.race([ctx.resume(), wait(150)]); if (ctx.state !== 'running') { ctx.suspend(); return pretend(text, o); } }
        this.clip = true; let at = ctx.currentTime + .02; const t0 = at;
        nodes = b.map((x, i) => { const s = ctx.createBufferSource(); s.buffer = x; s.connect(out); s.start(at); at += x.duration + (/[.?!]$/.test(parts[i]) ? .16 : .02); return s; });
        while (o.live() && ctx.currentTime < at - .1) { o.show(Math.min(.999, Math.max(0, (ctx.currentTime - t0) / (at - t0) * 1.04))); await wait(33); if (ctx.state !== 'running') break; }
        if (me === turn) nodes = []; return;
      } catch { if (!o.live()) return; }
    }
    return device(text, o);
  },
  // A phrase nobody hears, which iPhones need before each listening session.
  hush(then) { if (!apple || !synth) return then(); let done = false; const go = () => { if (!done) { done = true; then(); } }, u = keepU = new SpeechSynthesisUtterance('a'); u.volume = .01; u.rate = 2; const m = pickMan(); if (m) u.voice = m; u.onend = u.onerror = go; setTimeout(go, 3500); synth.speak(u); },
  quiet() { this.stop(); },
  stop() { turn++; for (const n of nodes) try { n.stop(); } catch { /* not started */ } nodes = []; talkingTo = 0; synth?.cancel(); },
};
