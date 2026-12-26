// Two quick claps wake Max on a computer. All of this happens on the device: nothing is recorded or sent, and it only
// runs while the visitor has the microphone switched on (talk.js decides that).
// A clap is a sharp, bright bang that is gone at once. One can be a door or a cup, three or more are applause or typing.
const HOP = .005, avg = (l) => l.reduce((s, v) => s + v, 0) / (l.length || 1);
// Takes sound in pieces of any size and calls on() for a double clap. Kept apart from the microphone, so it can be tested.
export function clapper(rate, on) {
  const size = Math.round(rate * HOP), k = 1 / (1 + 2 * Math.PI * 900 / rate); let x1 = 0, y1 = 0, high = 0, all = 0, n = 0, t = 0; const h = [], w = []; let hits = [];
  const hop = (a, b) => {
    h.push(a); w.push(b); if (h.length > 110) { h.shift(); w.shift(); } t++;
    // Look at the moment 100 ms ago, when it is known what came after it.
    const i = h.length - 21, v = h[i]; if (i < 40) return;
    const before = h.slice(i - 40, i - 3), room = [...before].sort((a, b) => a - b)[18], top = Math.max(...before.slice(-14));
    if (v > .012 && v > room * 5 && v > top * 2.2 && v >= Math.max(...h.slice(i - 3, i + 11)) && avg(h.slice(i + 12)) < v * .28 && v > w[i] * .45) {
      const at = t - 21; if (!hits.length || at - hits.at(-1).at > 17) hits.push({ at, v });
    }
    hits = hits.filter((c) => t - c.at < 300);
    // Exactly two, with nothing like it for half a second before and a third of a second after.
    const [o, p, q] = hits.length > 2 ? hits.slice(-3) : [null, ...hits]; if (!q || t - q.at !== 72) return;
    const gap = q.at - p.at; if (gap > 23 && gap < 140 && (!o || p.at - o.at > 110) && Math.max(p.v, q.v) < Math.min(p.v, q.v) * 6) on();
  };
  return (d) => { for (const x of d) { const y = k * (y1 + x - x1); x1 = x; y1 = y; high += y * y; all += x * x; if (++n >= size) { hop(Math.sqrt(high / n), Math.sqrt(all / n)); high = all = n = 0; } } };
}
// Its own ear on the microphone, without noise suppression, because that is made to remove claps. Ends with signal.
export async function hearClaps(ctx, signal, on) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } }), track = stream.getAudioTracks()[0], end = () => track.stop();
  if (signal.aborted) return end(); signal.addEventListener('abort', end, { once: true });
  if (window.MediaStreamTrackProcessor) { // works before the first click on the page, when no sound may be played yet; the long buffer is for a slow computer
    const r = new window.MediaStreamTrackProcessor({ track, maxBufferSize: 200 }).readable.getReader(); let c, b;
    for (;;) { const { value: v, done } = await r.read(); if (done || signal.aborted) return v?.close(); c ??= clapper(v.sampleRate, on); if (b?.length !== v.numberOfFrames) b = new Float32Array(v.numberOfFrames); v.copyTo(b, { planeIndex: 0, format: 'f32-planar' }); v.close(); c(b); }
  }
  await ctx.audioWorklet.addModule('js/ear.js'); if (signal.aborted) return;
  const src = ctx.createMediaStreamSource(stream), node = new AudioWorkletNode(ctx, 'ear', { channelCount: 1, channelCountMode: 'explicit' }), c = clapper(ctx.sampleRate, on);
  node.port.onmessage = (e) => c(e.data); src.connect(node); node.connect(ctx.destination);
  signal.addEventListener('abort', () => { node.port.onmessage = null; node.port.postMessage(0); src.disconnect(); node.disconnect(); }, { once: true });
}
