// Ears for browsers that cannot turn speech into text by themselves: Firefox, and an iPhone home screen app when
// Apple's own service does not answer. It records one question, stops when the visitor stops talking, and sends it
// to site/api/hear.mjs. Nothing is recorded unless the visitor turned the microphone on, and nothing is kept.
const START = 8000, END = 1300, MOST = 20000, RATE = 16000;
export const canTape = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

// 16-bit mono sound at 16 kHz: small, and every speech model reads it, whatever format the browser records in.
export function wav(d) {
  const b = new DataView(new ArrayBuffer(44 + d.length * 2)), put = (at, s) => { for (let i = 0; i < s.length; i++) b.setUint8(at + i, s.charCodeAt(i)); };
  put(0, 'RIFF'); b.setUint32(4, 36 + d.length * 2, true); put(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); put(36, 'data'); b.setUint32(40, d.length * 2, true);
  for (let i = 0; i < d.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true);
  return b.buffer;
}
async function small(ctx, blob) {
  const raw = await blob.arrayBuffer(), b = await new Promise((y, n) => ctx.decodeAudioData(raw, y, n));
  const off = new OfflineAudioContext(1, Math.ceil(b.duration * RATE), RATE), s = off.createBufferSource(); s.buffer = b; s.connect(off.destination); s.start();
  return wav((await off.startRendering()).getChannelData(0));
}
// Records until the visitor has finished. Gives null when nobody spoke, and throws when there is no microphone.
// signal ends it early, for example when the visitor turns the microphone off.
export async function record(ctx, signal, begun) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const over = () => stream.getTracks().forEach((t) => t.stop());
  if (signal.aborted) { over(); return null; }
  const src = ctx.createMediaStreamSource(stream), ana = ctx.createAnalyser(), buf = new Float32Array(1024); ana.fftSize = 1024; src.connect(ana);
  const rec = new MediaRecorder(stream), parts = []; rec.ondataavailable = (e) => parts.push(e.data);
  const ended = new Promise((y) => { rec.onstop = y; }); rec.start(); begun?.();
  const t0 = performance.now(); let floor = .02, voiced = 0, last = 0;
  while (!signal.aborted) {
    await new Promise((r) => setTimeout(r, 60)); const now = performance.now();
    ana.getFloatTimeDomainData(buf); let s = 0; for (const x of buf) s += x * x; const v = Math.sqrt(s / buf.length);
    floor = Math.min(v, floor * 1.02 + .00005); if (v > Math.max(.012, floor * 3)) { voiced++; last = now; }
    if (voiced < 4 ? now - t0 > START : now - last > END || now - t0 > MOST) break;
  }
  if (rec.state !== 'inactive') rec.stop(); await ended; over(); src.disconnect();
  return signal.aborted || voiced < 4 ? null : small(ctx, new Blob(parts, { type: rec.mimeType }));
}
export async function hear(sound, lang) {
  const r = await fetch(`api/hear?lang=${lang}`, { method: 'POST', headers: { 'Content-Type': 'audio/wav' }, body: sound, signal: AbortSignal.timeout?.(20000) });
  if (!r.ok) throw r.status; return (await r.json()).text;
}
