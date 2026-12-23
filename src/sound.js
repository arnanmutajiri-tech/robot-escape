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
