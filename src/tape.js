// Max's own ears, for iPhones and for browsers that cannot turn speech into text. An iPhone's own service starts late,
// ends when it likes and may go deaf after one sentence (WebKit bug 321436). Here the microphone is open from the first
// moment. Every time the visitor pauses, everything said so far goes to site/api/hear.mjs, so the words are often
// already there when it is clear that the sentence is over. Nothing is kept.
const PAUSE = 480, MOST = 20000, RATE = 16000, BEFORE = 500, AFTER = 250;
export const canTape = !!(navigator.mediaDevices?.getUserMedia && window.AudioWorkletNode && window.OfflineAudioContext);

// 16-bit mono sound at 16 kHz: small, and every speech model reads it.
function wav(d) {
  const b = new DataView(new ArrayBuffer(44 + d.length * 2)), put = (at, s) => { for (let i = 0; i < s.length; i++) b.setUint8(at + i, s.charCodeAt(i)); };
  put(0, 'RIFF'); b.setUint32(4, 36 + d.length * 2, true); put(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); put(36, 'data'); b.setUint32(40, d.length * 2, true);
  for (let i = 0; i < d.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true);
  return b.buffer;
}
async function pack(parts, rate) {
  const n = parts.reduce((s, p) => s + p.length, 0), off = new OfflineAudioContext(1, Math.ceil(n * RATE / rate), RATE), b = off.createBuffer(1, n, rate), d = b.getChannelData(0);
  let at = 0; for (const p of parts) { d.set(p, at); at += p.length; }
  const s = off.createBufferSource(); s.buffer = b; s.connect(off.destination); s.start(); return wav((await off.startRendering()).getChannelData(0));
}

// Finds the voice in the stream of pieces. Kept apart from the microphone, so that it can be tested.
// on.voice(): somebody begins to speak. on.pause(p): a pause. p.sound() is all that was said, p.still() is false once
// the voice goes on, p.silence() is how long it has been quiet, p.drop() forgets it all and starts anew.
export function finder(rate, on) {
  const ms = 2048 / rate * 1000; let floor = .006, parts = [], voiced = [], count = 0, speaking = false, quiet = 0, turn = 0, told = false;
  const reset = () => { parts = parts.slice(-Math.ceil(BEFORE / ms)); count = 0; speaking = told = false; quiet = 0; turn++; };
  return (d) => {
    let s = 0; for (const x of d) s += x * x; const v = Math.sqrt(s / d.length);
    floor = Math.max(.0005, Math.min(v, floor * (1 + ms * .00012))); // slowly up, at once down: the level of the room
    const loud = v > Math.min(.05, Math.max(.009, floor * 3));
    parts.push(d); voiced.push(loud); if (voiced.length > 6) voiced.shift();
    if (!speaking) {
      if (voiced.filter(Boolean).length >= 3) { speaking = true; count = 3; quiet = 0; on.voice(); } else if (parts.length > BEFORE / ms) parts.shift();
      return;
    }
    if (loud) { count++; if (told) { told = false; turn++; on.voice(); } quiet = 0; } else quiet += ms;
    const long = parts.length * ms > MOST;
    if (!told && (quiet > PAUSE || long)) {
      if (count < 4) return reset(); // a click or a cough
      told = true; const mine = ++turn, cut = parts.slice(0, parts.length - Math.max(0, Math.floor((quiet - AFTER) / ms)));
      on.pause({ sound: () => pack(cut, rate), still: () => mine === turn, silence: () => long ? 1e9 : quiet, drop: () => { if (mine === turn) reset(); } });
    }
  };
}

// Finds somebody calling over a song. What the phone leaves of its own music in the microphone goes on and on; a voice
// stands out from it for a moment. on.call(c): c.sound() is that moment, c.whole is true if it ended by itself.
// c.miss() says that it was only the song, and makes it harder to be taken for a voice again.
export function caller(rate, on) {
  const ms = 2048 / rate * 1000; let level = .02, hard = 1, last = [], parts = [], from = 0, taking = false, quiet = 0, x1 = 0, y1 = 0; const k = 1 / (1 + 2 * Math.PI * 350 / rate);
  return (d) => {
    let s = 0; for (const x of d) { y1 = k * (y1 + x - x1); x1 = x; s += y1 * y1; } const v = Math.sqrt(s / d.length), loud = v > Math.max(.008, level * 1.5 * hard); // without the drums and the bass
    level += (v - level) * (taking ? .006 : v < level ? .12 : .04); hard = Math.max(1, hard * (1 - ms * .00002));
    parts.push(d); last.push(loud); if (last.length > 5) last.shift();
    if (!taking) { if (last.filter(Boolean).length >= 3) { taking = true; quiet = 0; from = 0; } else if (parts.length > 700 / ms) parts.shift(); return; }
    from += ms; quiet = loud ? 0 : quiet + ms; if (quiet < 520 && from < 3600) return;
    const cut = parts, whole = quiet >= 520; parts = parts.slice(-Math.ceil(300 / ms)); taking = false; last = [];
    if (from - quiet > 90) on.call({ sound: () => pack(cut, rate), whole, miss: () => { hard = Math.min(1.5, hard * 1.08); } });
  };
}

let ready;
// When the microphone was last open. An iPhone asks for permission again when a page opens it by itself after a minute
// without it (after a tap: ten minutes), unless the visitor has set this site to Allow. So then a tap comes first.
let closed = 0, always = !/iP(hone|ad|od)/.test(navigator.userAgent) && !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (!always) navigator.permissions?.query({ name: 'microphone' }).then((p) => { if (!closed && p.state === 'granted') always = true; }).catch(() => {}); // asked before the first use: later it says granted for this visit alone
export const wouldAsk = () => !always && closed > 0 && Date.now() - closed > 50000;
// Listens until signal ends it. Throws when there is no microphone, or when an iPhone hands over nothing.
export async function listen(ctx, signal, on, kind = finder) {
  const end = new Promise((y) => signal.addEventListener('abort', y, { once: true }));
  const module = ready ??= ctx.audioWorklet.addModule('js/ear.js'); module.catch(() => { ready = null; });
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  let src, low, node;
  try {
    await module; if (signal.aborted) return; ctx.resume();
    src = ctx.createMediaStreamSource(stream); low = ctx.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 90; node = new AudioWorkletNode(ctx, 'ear', { channelCount: 1, channelCountMode: 'explicit' });
    const find = kind(ctx.sampleRate, on); let got = false; const first = new Promise((y) => { node.port.onmessage = (e) => { if (signal.aborted) return; if (!got) { got = true; y(true); on.open(); } find(e.data); }; });
    src.connect(low); low.connect(node); node.connect(ctx.destination); // it plays nothing; some browsers only run what is connected
    if (!await Promise.race([first, end, new Promise((r) => setTimeout(r, 2500))]) && !signal.aborted) throw new Error('silent');
    await Promise.race([end, new Promise((_, n) => { stream.getAudioTracks()[0].onended = () => n(new Error('ended')); })]);
  } finally { closed = Date.now(); stream.getTracks().forEach((t) => t.stop()); if (node) { node.port.onmessage = null; node.port.postMessage(0); src.disconnect(); low.disconnect(); node.disconnect(); } }
}
// Without sound it only wakes the server, so the first sentence does not have to.
export async function hear(sound, lang, talk) {
  const r = await fetch(`api/hear?lang=${lang}${talk ? '&talk=1' : ''}`, { method: 'POST', headers: { 'Content-Type': 'audio/wav' }, body: sound, signal: AbortSignal.timeout?.(12000) });
  if (!r.ok) throw r.status; return sound ? (await r.json()).text : '';
}
