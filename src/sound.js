// Small synthesised sounds, off until the visitor asks for them.
let ctx, out, hum;
const noise = (len) => { const b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; return s; };
const env = (peak, t, dur) => { const g = ctx.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(out); return g; };
export const sound = {
  on: false,
  toggle() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination);
      hum = ctx.createGain(); hum.gain.value = .05; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 190; hum.connect(f); f.connect(out);
      for (const [hz, type] of [[48, 'sawtooth'], [48.4, 'sawtooth'], [96.7, 'square']]) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = hz; o.connect(hum); o.start(); }
    }
    this.on = !this.on; ctx.resume(); out.gain.linearRampToValueAtTime(this.on ? .8 : 0, ctx.currentTime + .3); return this.on;
  },
  hum(v) { if (this.on) hum.gain.setTargetAtTime(v, ctx.currentTime, .1); },
  knock(p = 1) { if (!this.on) return; const t = ctx.currentTime, o = ctx.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .13); o.connect(env(.7 * p, t, .24)); o.start(t); o.stop(t + .3); },
  crack(p = 1) { if (!this.on) return; const t = ctx.currentTime; for (let i = 0; i < 4; i++) { const s = noise(.09), f = ctx.createBiquadFilter(), at = t + Math.random() * .09; f.type = 'bandpass'; f.frequency.value = 2400 + Math.random() * 4200; f.Q.value = 3; s.connect(f); f.connect(env(.5 * p, at, .06)); s.start(at); } },
  shatter() { if (!this.on) return; const t = ctx.currentTime, s = noise(1.4), f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1500; s.connect(f); f.connect(env(.5, t, 1.1)); s.start(t); this.knock(1.2); for (let i = 0; i < 26; i++) { const o = ctx.createOscillator(), at = t + .05 + Math.random() * 1.1; o.frequency.value = 2200 + Math.random() * 5200; o.connect(env(.05, at, .16)); o.start(at); o.stop(at + .2); } },
};

// A drum machine for when the robot raps. A new pattern every time.
let bctx, beatOn;
export const beat = {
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
