// Listening, speaking, the camera and the flashlight.
import { answer, CALLED, NAME } from './mind.js';
import { sound, beat } from './sound.js';
import { player } from './music.js';
const $ = (q) => document.querySelector(q);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition, synth = window.speechSynthesis;
const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const touch = matchMedia('(pointer:coarse)').matches;
const COLOURS = { red: [1.1, .16, .1], blue: [.2, .45, 1.2], green: [.25, 1.1, .4], gold: [1.05, .66, .2], yellow: [1.1, .95, .2], purple: [.7, .3, 1.2], pink: [1.15, .4, .8], white: [1.05, 1.05, 1.05], orange: [1.15, .45, .1] };

export function initTalk(R) {
  const chat = $('#chat'), said = $('#said'), heard = $('#heard'), sign = $('#sign'), mic = $('#mic'), form = $('#ask'), box = $('#line'), open = $('#talk'), lens = $('#lens'), video = $('#lens video'), over = $('#lens canvas'), still = $('#lens img'), work = $('#work'), mute = $('#mute');
  let voiceOn = false, rec = null, quiet = 0, standby = 0, muted = !synth, saying = 0, stream = null, kind = '', timer = 0, timerEnd = 0, shot = null, busy = 0, ear = false;

  const tune = player($('#tune'), $('#song'));
  const playing = () => tune.on;

  /* ---------- speaking ---------- */
  let voice;
  const chooseVoice = () => { const v = synth?.getVoices() ?? []; const en = v.filter((x) => /^en/i.test(x.lang)); voice = en.find((x) => /Daniel|Arthur|Oliver|UK English Male|Ryan|George/i.test(x.name)) || en.find((x) => /GB/i.test(x.lang)) || en.find((x) => /male/i.test(x.name) && !/female/i.test(x.name)) || en[0]; };
  chooseVoice(); synth?.addEventListener?.('voiceschanged', chooseVoice);
  function say(text) {
    const id = ++saying, words = text.split(' '); let said0 = 0, exact = false;
    synth?.cancel(); said.textContent = ''; $('#live').textContent = text;
    const show = (n) => { if (id !== saying) return; said.textContent = words.slice(0, n).join(' '); while (said0 < Math.min(n, words.length)) { R.word(words[said0], said0, words.length); said0++; } };
    return new Promise((done) => {
      let over = false, tick, guard;
      const end = () => { if (over) return; over = true; clearInterval(tick); clearTimeout(guard); show(words.length); if (id === saying) { R.speaking = false; state(); } done(id === saying); };
      const begin = () => { if (over || id !== saying) return; R.speaking = true; state(); let n = 0; tick = setInterval(() => { if (exact) return; show(++n); if (n >= words.length) { clearInterval(tick); if (muted) setTimeout(end, 500); } }, muted ? 190 : 270); };
      guard = setTimeout(end, 2600 + text.length * 105);
      if (muted) return begin();
      const u = new SpeechSynthesisUtterance(text); if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
      u.pitch = .78; u.rate = .98; u.onstart = begin; u.onboundary = (e) => { if (e.name && e.name !== 'word') return; exact = true; show(text.slice(0, e.charIndex + 1).split(' ').length); }; u.onend = end; u.onerror = () => { if (id === saying && !R.speaking) { begin(); setTimeout(end, words.length * 270 + 300); } else end(); };
      say.u = u; // keep a reference, or some browsers drop the end event
      synth.speak(u);
    });
  }

  /* ---------- listening ---------- */
  // One short session at a time, started right after the robot has spoken and left to end by itself:
  // iPhones on iOS 27 go deaf if a session is cut short or started cold (WebKit bug 321436).
  function listen() {
    if (!voiceOn || rec || document.hidden) return;
    if (playing() && !ear) { if (apple) return hush(); standby ||= Date.now() + 120000; } // music would drown out everything but the name
    ear = false; const r = rec = new SR(); let text = '', failed = '';
    r.lang = /^en/i.test(navigator.language) ? navigator.language : 'en-US'; r.interimResults = true; r.continuous = false;
    if (local) r.processLocally = true;
    r.onresult = (e) => { text = [...e.results].map((x) => x[0].transcript).join(' ').trim(); if (voiceOn && (!standby || CALLED.test(text))) heard.textContent = text; };
    r.onerror = (e) => { failed = e.error; };
    r.onend = async () => {
      rec = null; if (!voiceOn) return state();
      if (/not-allowed|service|audio-capture|network|language/.test(failed)) {
        voiceOn = false; state();
        return say(failed === 'not-allowed' ? 'I need the microphone to hear you. You can also type.' : failed === 'network' ? 'This browser cannot turn speech into text. Type to me instead.' : 'I cannot hear anything here. Type to me instead.');
      }
      if (standby) { if (text && CALLED.test(text)) { standby = 0; quiet = 0; return reply(text); } if (Date.now() > standby && !playing()) return hush(); state(); return void setTimeout(listen, 250); }
      if (text) { quiet = 0; return reply(text); }
      if (++quiet >= 2) { if (apple) return hush(); standby = Date.now() + 120000; quiet = 0; heard.textContent = ''; state(); return void setTimeout(listen, 250); }
      await say('Still here.'); listen();
    };
    try { r.start(); } catch { rec = null; voiceOn = false; }
    state();
  }
  let local = false; try { SR?.available?.({ langs: ['en-US'], processLocally: true }).then((v) => { local = v === 'available' && /^en-US$/i.test(navigator.language); }).catch(() => {}); } catch { /* older browsers */ }
  function hush() { voiceOn = false; standby = 0; quiet = 0; if (rec) { const r = rec; if (apple) setTimeout(() => rec === r && r.abort(), 8000); else r.abort(); } state(); }
  function state() {
    const s = R.speaking ? 'speaking' : rec && voiceOn ? (standby ? 'standby' : 'listening') : rec ? 'closing' : 'off';
    chat.dataset.state = s; tune.volume(s === 'off' || s === 'closing' || s === 'standby' ? 75 : 22); R.listening = s === 'listening';
    sign.textContent = { speaking: 'Speaking', listening: 'Listening', standby: `Say "${NAME}"`, closing: 'Closing the microphone', off: 'Microphone off' }[s];
    mic.setAttribute('aria-pressed', voiceOn); mic.querySelector('span').textContent = voiceOn ? 'Stop' : 'Speak';
  }
  mic.addEventListener('click', async () => {
    if (voiceOn) { synth?.cancel(); return hush(); }
    if (!SR) return say('This browser cannot hear me out. Type to me instead.');
    if (rec) return;
    voiceOn = true; quiet = 0; standby = 0; heard.textContent = ''; state();
    R.show('offer', 1.2); await say('Go ahead. I am listening.'); listen();
  });

  /* ---------- answering ---------- */
  async function reply(text) {
    heard.textContent = text; work.hidden = true;
    const a = answer(text, { out: R.isOut() }); const n = ++busy; ear = !!a?.called && !standby;
    if (!a) return listen();
    if (a.g) R.gesture(a.g);
    if (a.s) R.show(a.s, a.hold);
    if (a.link) work.hidden = false;
    beat.stop();
    let line = a.say, then;
    $('#chips').classList.toggle('all', a.do === 'help'); $('#find').hidden = true;
    switch (a.do) {
      case 'play': { release(); const s = tune.pick(a.style); line = `${a.style ? `Some ${{ rwandan: 'Rwandan music', chill: 'calm music' }[a.style] ?? a.style}. ` : ''}${s[1]}.${apple ? ' Tap play if it stays quiet.' : ''}`; then = () => tune.start(s); break; }
      case 'next': if (playing()) { const s = tune.next(); line = `${s[1]}.`; } else line = 'Next what? Ask me to play something first.'; break;
      case 'music-off': line = playing() ? 'Music off.' : 'Quiet it is.'; tune.stop(); break;
      case 'search': { tune.stop(); const q = encodeURIComponent(a.what); $('#yt').href = `https://www.youtube.com/results?search_query=${q}`; $('#sp').href = `https://open.spotify.com/search/${q}`; $('#find').hidden = false; line = `I found the door to ${a.what}. Tap where you want to hear it.`; break; }
      case 'rap': tune.stop(); await say('Alright. Give me a beat. Never mind, I brought my own.'); if (n !== busy) return; beat.start(); R.show('rock', 60); R.gesture('dance'); await new Promise((r) => setTimeout(r, 2600)); for (const l of a.lines) { if (n !== busy) return beat.stop(); R.gesture('dance'); await say(l); } if (n !== busy) return; setTimeout(() => n === busy && beat.stop(), 2600); R.show('ups', 2.2); line = 'Thank you, Kigali.'; break;
      case 'light-on': line = await light(true); break;
      case 'light-off': line = await light(false); break;
      case 'camera-on': line = await camera() ? 'There you are. Move, and my eyes will follow you.' : lost(); break;
      case 'camera-off': line = kind === 'face' ? 'Eyes closed. The camera is off.' : 'The camera is already off.'; if (kind === 'face') release(); break;
      case 'photo': if (await camera()) { line = 'Move a little to the left. Three. Two. One.'; then = snap; } else line = lost(); break;
      case 'timer': clearTimeout(timer); timerEnd = Date.now() + a.secs * 1000; timer = setTimeout(ring, a.secs * 1000); break;
      case 'timer-off': clearTimeout(timer); timerEnd = 0; break;
      case 'eyes': R.tint = COLOURS[a.colour] ?? null; break;
      case 'knock': R.knock(); break; case 'wave': R.wave(); break;
      case 'escape': then = () => { voiceOn && hush(); release(); show(false); R.escape(); }; break;
      case 'lock': then = () => R.lock(); break;
      case 'sound-on': case 'sound-off': if (sound.on !== (a.do === 'sound-on')) $('#sound').click(); break;
      case 'bye': then = () => { hush(); }; break;
    }
    const mine = await say(line); if (n !== busy) return;
    if (mine) await then?.();
    if (voiceOn && mine) listen();
  }
  const send = (t) => { if (!t.trim()) return; busy++; synth?.cancel(); if (rec && !apple) { rec.onend = null; rec.abort(); rec = null; } standby = 0; reply(t.trim()); };
  form.addEventListener('submit', (e) => { e.preventDefault(); const t = box.value; box.value = ''; send(t); });
  $('#chips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) send(b.dataset.say || b.textContent); });
  function ring() { if (R.speaking) return void setTimeout(ring, 400); timerEnd = 0; R.gesture('nod'); R.flash(); navigator.vibrate?.([200, 100, 200]); if (!R.open) show(true, true); if (rec) { said.textContent = "Time's up."; $('#live').textContent = "Time's up."; } else say("Time's up.").then((ok) => { if (ok && voiceOn) listen(); }); }

  /* ---------- camera and flashlight ---------- */
  let why = '';
  const lost = () => why === 'NotAllowedError' ? 'I need your permission for the camera. You can allow it in the browser settings.' : 'I cannot find a camera here.';
  async function take(video, k) { release(); try { stream = await navigator.mediaDevices.getUserMedia({ video, audio: false }); } catch (e) { why = e?.name; stream = null; return false; } if (!R.open) { release(); return false; } kind = k; stream.getVideoTracks()[0].addEventListener('ended', release); return true; }
  function release() { stream?.getTracks().forEach((t) => t.stop()); stream = null; if (kind === 'face') { video.srcObject = null; lens.hidden = true; R.seen = null; } kind = ''; R.flood = false; lamp.setAttribute('aria-pressed', false); chat.classList.remove('cam'); if (shot) { URL.revokeObjectURL(still.src); shot = null; } }
  const lamp = $('#lamp');
  async function light(on) {
    if (!on) { const was = kind === 'torch' || R.flood; if (kind !== 'face') release(); R.flood = false; lamp.setAttribute('aria-pressed', false); return was ? 'Light off. Back to the dark.' : 'It is already off.'; }
    if (touch && navigator.mediaDevices?.getUserMedia && await take({ facingMode: { exact: 'environment' } }, 'torch')) {
      const t = stream.getVideoTracks()[0];
      for (let i = 0; i < 4; i++) { // phones need a moment before the lamp answers
        await new Promise((r) => setTimeout(r, 250));
        if (t.getCapabilities?.().torch) { try { await t.applyConstraints({ advanced: [{ torch: true }] }); lamp.setAttribute('aria-pressed', true); return 'Light on. Your phone counts it as camera use, but I am not looking.'; } catch { /* try again */ } }
      }
      release();
    }
    if (kind === 'face') release();
    R.flood = true; lamp.setAttribute('aria-pressed', true);
    return R.isOut() ? 'No flashlight on this device. I will glow instead.' : 'No flashlight on this device, so use my eyes.';
  }
  async function camera() {
    tune.stop();
    if (kind === 'face' && stream) { retake(); return true; }
    if (!navigator.mediaDevices?.getUserMedia) { why = ''; return false; }
    if (!await take({ facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, 'face')) return false;
    video.srcObject = stream; lens.hidden = false; chat.classList.add('cam'); retake(); try { await video.play(); } catch { /* starts by itself */ }
    const c = R.portrait(900); over.width = 1080; over.height = 1350; over.getContext('2d').drawImage(c, 330, 520, 830, 830);
    watch(); return true;
  }
  // follow movement in front of the camera: compare tiny frames, on this device only
  const small = document.createElement('canvas'); small.width = 40; small.height = 30; const sx = small.getContext('2d', { willReadFrequently: true });
  function watch() {
    let before; const mine = stream;
    const go = () => { if (stream !== mine || kind !== 'face') return; if (video.videoWidth && !document.hidden) { sx.drawImage(video, 0, 0, 40, 30); const d = sx.getImageData(0, 0, 40, 30).data; let s = 0, x = 0, y = 0; const g = new Uint8Array(1200); for (let i = 0; i < 1200; i++) { g[i] = (d[i * 4] + d[i * 4 + 1] * 2 + d[i * 4 + 2]) >> 2; if (before) { const v = Math.abs(g[i] - before[i]); if (v > 16) { s += v; x += v * (i % 40); y += v * Math.floor(i / 40); } } } before = g; if (s > 260) R.seen = { x: 1 - 2 * x / s / 39, y: 1 - 2 * y / s / 29, at: performance.now() }; } setTimeout(go, 90); };
    go();
  }
  const retake = () => { still.hidden = true; if (shot) { URL.revokeObjectURL(still.src); shot = null; } $('#keep').hidden = true; $('#shoot').textContent = 'Take our photo'; };
  async function snap() {
    if (kind !== 'face' || !video.videoWidth) return;
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d'), vw = video.videoWidth, vh = video.videoHeight, k = Math.max(1080 / vw, 1350 / vh);
    g.save(); g.translate(1080, 0); g.scale(-1, 1); g.drawImage(video, (1080 - vw * k) / 2, (1350 - vh * k) / 2, vw * k, vh * k); g.restore(); g.drawImage(over, 0, 0);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', .92)); if (!blob || kind !== 'face') return;
    retake(); shot = new File([blob], 'me-and-arnan.jpg', { type: 'image/jpeg' }); still.src = URL.createObjectURL(blob); still.hidden = false; $('#keep').hidden = false; $('#shoot').textContent = 'Again'; R.flash(); R.gesture('wink');
    await say('Got it. I did not blink.');
  }
  $('#shoot').addEventListener('click', () => still.hidden ? snap() : retake());
  $('#keep').addEventListener('click', async () => { if (!shot) return; if (touch && navigator.canShare?.({ files: [shot] })) { try { await navigator.share({ files: [shot] }); } catch { /* closed */ } return; } const a = document.createElement('a'); a.href = still.src; a.download = shot.name; a.click(); });
  $('#blind').addEventListener('click', () => release());
  lamp.addEventListener('click', () => send(lamp.getAttribute('aria-pressed') === 'true' ? 'light off' : 'flashlight on'));

  /* ---------- the panel ---------- */
  function show(v, silent) {
    if (R.open === v) return; R.open = v; document.documentElement.classList.toggle('talking', v); chat.inert = !v; open.setAttribute('aria-expanded', v);
    if (v) { try { beat.prime(); } catch { /* no audio */ } R.stage(); $('#find').hidden = true; $('#chips').classList.remove('all'); heard.textContent = ''; work.hidden = true; state(); if (!silent) { say(R.isOut() ? 'You called? I am right here.' : (R.show('wave', 1.8), "I'm Arnan. Ask me something. It gets quiet in here.")); if (!touch) box.focus({ preventScroll: true }); } }
    else { hush(); busy++; R.show('offer', 0); tune.stop(); beat.stop(); saying++; synth?.cancel(); R.speaking = false; release(); if (chat.contains(document.activeElement)) open.focus({ preventScroll: true }); }
  }
  open.addEventListener('click', () => show(!R.open)); $('#shut').addEventListener('click', () => show(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && R.open) show(false); });
  mute.addEventListener('click', () => { muted = !muted; if (muted) synth?.cancel(); mute.setAttribute('aria-pressed', muted); mute.textContent = muted ? 'Unmute' : 'Mute'; });
  if (!synth) mute.hidden = true; if (!SR) mic.hidden = true;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (voiceOn) hush(); beat.stop(); if (kind !== 'torch') release(); } }); addEventListener('pagehide', release);
  setInterval(() => { const l = timerEnd ? Math.max(0, Math.round((timerEnd - Date.now()) / 1000)) : 0; $('#left').textContent = l ? `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}` : ''; }, 500);
  $('#next').addEventListener('click', () => tune.next()); $('#hold').addEventListener('click', () => { tune.stop(); state(); });
  R.close = () => show(false); state();
}
