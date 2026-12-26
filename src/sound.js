// Small synthesised sounds for what the visitor sees: waking up, the hand, the knock, the glass. Browsers allow sound
// only after a first tap, click or key, so they begin there. Nothing plays on and on: no hum, no buzz.
let ctx, out;
const noise = (len) => { const b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; return s; };
const env = (peak, t, dur) => { const g = ctx.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(out); return g; };
// A small motor: air through a filter that climbs and falls, with a soft tone under it.
const motor = (t, long, from, to, loud) => {
  const g = ctx.createGain(), f = ctx.createBiquadFilter(), s = noise(long), o = ctx.createOscillator(), og = ctx.createGain(); f.type = 'bandpass'; f.Q.value = 5;
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(loud, t + long * .25); g.gain.setValueAtTime(loud, t + long * .6); g.gain.exponentialRampToValueAtTime(.0001, t + long); g.connect(out);
  f.frequency.setValueAtTime(from * 4, t); f.frequency.exponentialRampToValueAtTime(to * 4, t + long * .7); s.connect(f); f.connect(g);
  o.type = 'triangle'; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + long * .7); og.gain.value = .22; o.connect(og); og.connect(g); s.start(t); o.start(t); o.stop(t + long);
};
const click = (t, p) => { const s = noise(.03), f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 2; s.connect(f); f.connect(env(p, t, .028)); s.start(t); };
export const sound = {
  on: false,
  // From a tap. Gives true the first time sound is really there.
  start() {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = .8; out.connect(ctx.destination); this.on = true; }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  },
  set(v) { this.start(); this.on = v; out.gain.linearRampToValueAtTime(v ? .8 : 0, ctx.currentTime + .2); },
  // Waking up: two relays, the motors of the head, and the eyes coming on.
  wake() {
    if (!this.on) return; const t = ctx.currentTime + .03; click(t, .5); click(t + .13, .35); motor(t + .1, 1.25, 70, 210, .3); motor(t + .55, .7, 160, 330, .12); click(t + 1.2, .4);
    for (const [f, d] of [[392, 0], [587, .09], [784, .18]]) { const o = ctx.createOscillator(); o.frequency.value = f; o.connect(env(.1, t + 1.25 + d, .7)); o.start(t + 1.25 + d); o.stop(t + 2.1 + d); }
  },
  move(p = 1) { if (!this.on) return; const t = ctx.currentTime; motor(t, .55, 130, 240, .16 * p); click(t + .5, .2 * p); },
  knock(p = 1) { if (!this.on) return; const t = ctx.currentTime, o = ctx.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .13); o.connect(env(.7 * p, t, .24)); o.start(t); o.stop(t + .3); },
  crack(p = 1) { if (!this.on) return; const t = ctx.currentTime; for (let i = 0; i < 4; i++) { const s = noise(.09), f = ctx.createBiquadFilter(), at = t + Math.random() * .09; f.type = 'bandpass'; f.frequency.value = 2400 + Math.random() * 4200; f.Q.value = 3; s.connect(f); f.connect(env(.5 * p, at, .06)); s.start(at); } },
  shatter() { if (!this.on) return; const t = ctx.currentTime, s = noise(1.4), f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1500; s.connect(f); f.connect(env(.5, t, 1.1)); s.start(t); this.knock(1.2); for (let i = 0; i < 26; i++) { const o = ctx.createOscillator(), at = t + .05 + Math.random() * 1.1; o.frequency.value = 2200 + Math.random() * 5200; o.connect(env(.05, at, .16)); o.start(at); o.stop(at + .2); } },
};

// A drum machine for when the robot raps. A new pattern every time.
let bctx, beatOn;
export const beat = {
  get on() { return !!beatOn; },
  prime() { bctx ??= new (window.AudioContext || window.webkitAudioContext)(); bctx.resume(); },
  start(bpm = 92) {
    this.prime(); this.stop(); const c = bctx, g = c.createGain(); g.gain.value = .34; g.connect(c.destination);
    const nb = c.createBuffer(1, c.sampleRate * .3, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const e = (v, t, l) => { const n = c.createGain(); n.gain.setValueAtTime(v, t); n.gain.exponentialRampToValueAtTime(.0001, t + l); n.connect(g); return n; };
    const tone = (f0, f1, v, t, l, type = 'sine') => { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + l * .6); o.connect(e(v, t, l)); o.start(t); o.stop(t + l); };
    const hiss = (hz, v, t, l) => { const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = nb; f.type = 'highpass'; f.frequency.value = hz; s.connect(f); f.connect(e(v, t, l)); s.start(t); s.stop(t + l); };
    const kick = [0, 10, ...(Math.random() < .5 ? [7] : [3, 11])], root = [41.2, 43.65, 49, 36.7][Math.floor(Math.random() * 4)], bass = [1, 1, 1.189, .891], hats = Math.random() < .5 ? 2 : 1, s16 = 60 / bpm / 4;
    let n = 0, at = c.currentTime + .08; beatOn = { g, id: setInterval(() => {
      while (at < c.currentTime + .3) { const k = n % 16, bar = Math.floor(n / 16) % 4, t = at + (n % 2 ? s16 * .16 : 0);
        if (kick.includes(k)) { tone(130, 44, .95, t, .28); tone(root * bass[bar], root * bass[bar], .55, t, .4, 'triangle'); }
        if (k === 4 || k === 12) { hiss(1500, .5, t, .17); tone(210, 150, .3, t, .1); }
        if (k % hats === 0) hiss(7500, k % 4 === 2 ? .2 : .1, t, .05);
        n++; at += s16; } }, 60) };
  },
  stop() { if (!beatOn) return; clearInterval(beatOn.id); beatOn.g.gain.setTargetAtTime(0, bctx.currentTime, .12); const g = beatOn.g; setTimeout(() => g.disconnect(), 900); beatOn = null; },
};
