// Listening, speaking, the camera and the flashlight.
import { answer, ready, WAKE, NAME, spell, clock, language, tr, welcome, thought, visitor, serious } from './mind.js';
import { think, split, alike } from './think.js';
import { skills, argue, part, SIDES, WINNER } from './skills.js';
import { sheet, el, initSheet } from './sheet.js';
import { chef, read, cooking } from './chef.js';
import { coach } from './coach.js';
import { together, world, glass } from './together.js';
import { MENU, DAY } from './skilltext.js';
import { SAY as DAYS, plan, place as home, stamp, write1 } from './day.js';
import { PACKS } from './lang.js';
import { ROUGH, BARE } from './name.js';
import { voice } from './voice.js';
import { offline } from './offline.js';
import { allow } from './allow.js';
import { notes as memory, letter, DO, WORDS as W, TRY } from './errands.js';
import { INTRO, LIST, SKILLS, ASKED } from './intro.js';
import { hearClaps } from './clap.js';
import { canTape, listen, hear, caller, wouldAsk } from './tape.js';
import { sound, beat } from './sound.js';
import { tv, initTV } from './tv.js';
import { player, find, label, lookup, styleOf } from './music.js';
const $ = (q) => document.querySelector(q);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const touch = !tv && matchMedia('(pointer:coarse)').matches;

// Short lines, so the music starts quickly. The title is on the player.
const STYLES = { '': 'Something good. Coming up.', rap: 'Rap. Coming up.', afrobeats: 'Afrobeats. Coming up.', amapiano: 'Amapiano. Coming up.', rwandan: 'Rwandan music. Coming up.', gospel: 'Gospel. Coming up.', pop: 'Pop. Coming up.', 'R and B': 'R and B. Coming up.', reggae: 'Reggae. Coming up.', rock: 'Rock. Coming up.', chill: 'Something calm. Coming up.' };

// Without internet he still knows a lot by heart. The rest he puts off politely.
const WAITS = 'I have no internet in here right now, so this one has to wait. Ask me something I know by heart.', NO_MUSIC = 'Music lives outside, and I have no internet right now. Ask me for a rap. I brought my own beat.', NO_EARS = 'My ears need the internet, but my eyes do not. Type to me.';
const THINKING = ['Let me think.', 'Give me a second.', 'Good question. One moment.'];

export function initTalk(R) {
  const chat = $('#chat'), said = $('#said'), heard = $('#heard'), sign = $('#sign'), mic = $('#mic'), form = $('#ask'), box = $('#line'), open = $('#talk'), lens = $('#lens'), video = $('#lens video'), over = $('#lens canvas'), still = $('#lens img'), work = $('#work'), mute = $('#mute');
  let remote = null; // on a television (tv.js)
  let loud = 75, muted = false, saying = 0, stream = null, kind = '', timer = 0, timerEnd = 0, shot = null, busy = 0;
  const tune = player($('#tune'), $('#song'), $('#tap'));
  voice.hide(visitor);
  const intro = {}; // the show after a double clap, further down
  const playing = () => tune.on, wait = (n) => new Promise((r) => setTimeout(r, n));

  /* ---------- speaking ---------- */
  // Makes room for the whole answer before the first word, so the lines stay where they are while he speaks,
  // and makes the letters smaller if it would not fit under the top of the page.
  let whole = '';
  function place(text = whole) {
    whole = text; const now = said.textContent, s = said.style; s.fontSize = s.minHeight = ''; said.textContent = text;
    const high = () => chat.offsetTop + heard.offsetTop < (visualViewport?.offsetTop ?? 0) + 78; let n = parseFloat(getComputedStyle(said).fontSize); while (n > 14 && high()) s.fontSize = `${n -= 1}px`;
    s.minHeight = `${said.offsetHeight}px`; said.textContent = now;
  }
  addEventListener('resize', () => place());
  // The keyboard of a phone lies over the page. Lift the talk screen (and the panel) above it.
  const view = window.visualViewport; let kb = 0;
  const lift = () => {
    const h = touch && view.scale < 1.05 && /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName) ? Math.max(0, Math.round(innerHeight - view.height - view.offsetTop)) : 0; if (Math.abs(h - kb) < 2) return;
    kb = h; document.documentElement.classList.toggle('typing', h > 100); document.documentElement.style.setProperty('--kb', `${h > 100 ? h : 0}px`); place();
  };
  if (view) for (const n of ['resize', 'scroll']) view.addEventListener(n, lift);
  for (const n of ['focusin', 'focusout']) addEventListener(n, () => setTimeout(() => view && lift(), 60));
  // Shows the words as they are said. v lists the recorded clips for answers that change every time.
  function say(text, v, own, quiet, pitch) {
    text = tr(text); v = v?.map(tr);
    const id = ++saying, words = text.split(' '), ends = []; let c = 0, shown = 0;
    for (const w of words) ends.push(c += w.length + 1);
    voice.stop(); ear.pause(); tape.halt(); said.textContent = ''; const wide = text.replace(/[\u4e00-\u9fff]/g, 'xx').length; said.className = wide > 200 ? 'longer' : wide > 100 ? 'long' : ''; $('#live').textContent = text; R.speaking = true; state(); place(text);
    const show = (f) => { if (id !== saying) return; const n = f >= 1 ? words.length : ends.findIndex((e) => e > f * c) + 1; if (n <= shown) return; said.textContent = words.slice(0, n).join(' '); intro.words?.(said.textContent); sheet.line(said.textContent); while (shown < n) R.word(words[shown], shown++, words.length); };
    return voice.say(text, { v, own, pitch, muted: muted || quiet, show, live: () => id === saying }).then(() => {
      if (id !== saying) return false;
      show(1); R.speaking = false; swap(); if (tape.on) tape.after(); else ear.after(); state(); return true;
    });
  }
  R.loud = () => voice.level(); R.mic = () => voice.mic();

  /* ---------- listening ---------- */
  // The visitor allows the microphone once. After that it waits for its name whenever the page is in front.
  // iPhones on iOS 27 go deaf if a session is cut short or started cold (WebKit bug 321436), so there each
  // session starts right after a spoken phrase and is left to end by itself.
  const ios = +(navigator.userAgent.match(/Version\/(\d+)/)?.[1] ?? 99), careful = apple && ios > 26, android = !tv && /Android/.test(navigator.userAgent), phone = apple || android;
  // Chrome on a computer can listen to a cleaned-up microphone (from version 135), so a song played here does not drown the name.
  let clean = !phone && +(navigator.userAgent.match(/Chrome\/(\d+)/)?.[1] ?? 0) >= 135 && !/Edg\//.test(navigator.userAgent);
  const KEY = 'arnan-mic', keep = (v) => { try { v ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch { /* private mode */ } }, kept = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
  let local = false; try { SR?.available?.({ langs: ['en-US'], processLocally: true }).then((x) => { local = x === 'available' && /^en-US$/i.test(navigator.language); }).catch(() => {}); } catch { /* older browsers */ }
  // The pieces of one sentence. After a pause the browser starts a new piece; Android repeats the earlier words in it.
  const joined = (l) => l.reduce((o, x) => { const p = o.at(-1); if (p && x.toLowerCase().startsWith(p.toLowerCase())) o[o.length - 1] = x; else if (x) o.push(x); return o; }, []).join(' ').replace(/\s+/g, ' ').trim();
  const pill = $('#ear');
  const ear = {
    on: false, rec: null, ear: 0, until: 0, held: false, text: '', act: 0, carry: '', rounds: 0, waits: false, due: 0, loudAt: 0, floor: .02, fails: 0, empty: 0, idle: 0, armed: false, dip: 0, over: .02, hot: 0, good: null, missedDips: 0,
    awake() { return Date.now() < this.until; },
    wake(ms = 9000) { this.until = Date.now() + ms; clearTimeout(this.doze); this.doze = setTimeout(() => state(), ms + 30); },
    async start(quiet) { // from a tap, or by itself when the browser already remembers the permission
      if (!SR) return false;
      this.on = true; allow.ask(); this.armed = false; this.fails = 0; this.slept = false; keep(true); voice.unlock(); this.asking = !touch; const no = this.asking && await voice.hear() === 'NotAllowedError'; this.asking = false; if (no) { this.stop(); allow.refused(); if (!quiet) say('I need the microphone to hear you. You can also type.'); return false; } state(); return true;
    },
    stop(forget = true) { this.on = false; this.until = 0; this.armed = false; clearTimeout(this.act); if (forget) keep(false); this.pause(); voice.deaf(); state(); },
    pause() { clearTimeout(this.act); this.waits = false; this.carry = ''; clearTimeout(this.again); const x = this.rec; if (!x) return; if (careful) { x.mute = true; return; } this.rec = null; x.onend = x.onresult = x.onerror = null; try { x.abort(); } catch { /* already over */ } },
    after() { if (this.on) { if (careful && this.rec) this.rec.mute = false; if (!this.sleepy) this.wake(); this.sleepy = false; careful && voice.clip ? voice.hush(() => this.open()) : this.open(); } },
    open() {
      if (!this.on || this.asking || this.rec || R.speaking || document.hidden || this.held || (careful && playing())) return;
      const x = this.rec = new SR(), born = Date.now(); let failed = ''; this.text = ''; this.whole = this.awake();
      const now = language(); x.lang = now !== 'en' ? PACKS[now].speech[Math.min(this.ear, PACKS[now].speech.length - 1)] : /^en/i.test(navigator.language) ? navigator.language : 'en-US'; x.interimResults = true; x.continuous = !careful; x.maxAlternatives = 5;
      if (local && now === 'en') { x.processLocally = true; try { x.phrases = [NAME, `hey ${NAME}`, 'Arnan', 'hey Arnan'].map((n) => new SpeechRecognitionPhrase(n, 8)); } catch { /* not supported */ } }
      x.onresult = (e) => {
        x.got = true; this.empty = 0;
        this.missedDips = 0;
        const l = [...e.results]; let t = joined(l.slice(-8).map((y) => y[0].transcript.trim()));
        if (x.mute || (careful && R.speaking)) { x.past = t.split(' ').length; return; } if (R.speaking) return; this.fails = 0;
        if (x.past) { t = t.split(' ').slice(x.past).join(' '); if (t) this.take(t, l.at(-1).isFinal); return; } // an iPhone session that ran on while it spoke: only the new words count
        const last = l[l.length - 1], head = last[0].transcript.trim(); if (playing() && !this.awake()) t = this.overMusic(t, [...last].map((y) => y.transcript.trim()), last.isFinal); this.take(t, last.isFinal, [...last].slice(1).map((y) => t.endsWith(head) ? t.slice(0, t.length - head.length) + y.transcript.trim() : y.transcript.trim())); };
      x.onaudiostart = () => allow.done(); x.onerror = (e) => { failed = e.error; };
      x.onend = () => {
        if (this.rec === x) this.rec = null; if (!this.on) return state();
        if (x.track && failed && !/no-speech|aborted|network/.test(failed)) { clean = false; this.again = setTimeout(() => this.open(), 60); return; } // the cleaned-up microphone does not work here
        if (/language/.test(failed) && language() !== 'en' && this.ear < PACKS[language()].speech.length - 1) { this.ear++; this.again = setTimeout(() => this.open(), 60); return; } // this browser lacks the language: try the next closest
        if (/not-allowed|service|audio-capture|language/.test(failed) || (failed === 'network' && ++this.fails > 2)) {
          const wasTap = Date.now() - this.tapped < 30000; this.stop(failed !== 'network'); if (!wasTap) return;
          if (failed !== 'not-allowed' && tape.can && !offline()) { plain = true; return tape.start(); }
          if (failed === 'not-allowed') allow.refused();
          return say(failed === 'not-allowed' ? 'I need the microphone to hear you. You can also type.' : failed === 'network' ? offline() ? NO_EARS : 'This browser cannot turn speech into text. Type to me instead.' : 'I cannot hear anything here. Type to me instead.');
        }
        if (this.queued) {
          const q = this.queued; this.queued = null; if (!/open|more|name/.test(q[2]) || ++this.rounds > 3) return this.fire(q);
          this.carry = q[0]; this.act = setTimeout(() => this.fire(q), q[2] === 'open' ? 4500 : 1500); // there may be more to come: listen once more
        }
        // Right after a tap somebody wants to talk. Two sessions without a single word: this iPhone has gone deaf (see above).
        if (careful && !x.got && R.open && Date.now() - this.tapped < 25000 && ++this.empty > 1 && tape.can && !offline()) { this.stop(); plain = true; return tape.start(); }
        if (R.speaking) return; if (this.waits) this.carry = this.text;
        state();
        if (careful) { if (Date.now() - this.idle > 300000) { this.slept = true; return this.stop(false); } return void voice.hush(() => this.open()); }
        this.again = setTimeout(() => this.open(), failed === 'network' ? 1500 : Date.now() - born < 1200 ? 900 : 60);
      };
      const track = clean && playing() ? voice.track : null; x.track = !!track;
      try { track ? x.start(track) : x.start(); } catch { if (track) clean = false; this.rec = null; this.again = setTimeout(() => this.open(), 600); }
      state();
    },
    // A song is on and the name was not caught as such: look for something close to it, or for an order that needs no name.
    overMusic(t, says = null, final) {
      says ??= [t];
      WAKE.lastIndex = 0; if (WAKE.test(t)) return t;
      for (const x of says) { const m = x.match(ROUGH); if (m && (final || m[0].length < x.length)) return `${NAME} ${x.slice(m[0].length)}`.trim(); }
      const order = final && says.find((x) => BARE.test(x)); return order ? `${NAME} ${order}` : t;
    },
    // Somebody speaks up over the song: turn it down at once, so the name and what follows are heard properly.
    duck() {
      if (!this.on || !playing() || R.speaking || !voice.track) { this.hot = 0; return; }
      const v = voice.mic(), loudNow = v > Math.max(.07, this.over * 2.4); this.hot = loudNow ? this.hot + 1 : 0;
      if (!loudNow) this.over += (v - this.over) * (v < this.over ? .3 : .03); else this.over += (v - this.over) * .008; // what is left of the song
      if (this.hot >= 2 || (loudNow && Date.now() < this.dip)) { const was = Date.now() < this.dip; this.dip = Date.now() + 2200; if (!was) { state(); this.missedDips++; } clearTimeout(this.undip); this.undip = setTimeout(() => state(), 2230); }
      if (this.missedDips > 3 && this.rec?.track) { clean = false; this.missedDips = 0; this.pause(); this.open(); } // it hears a voice but gets no words: back to the ordinary way
    },
    // Waits until the visitor has really stopped, then answers the whole sentence. How long depends on what was heard so
    // far: "stop" is complete, "can you tell me" is not. Every new word starts the wait again.
    // others are the browser's next best guesses, which often hold the right words for an accent.
    take(t, final, others = []) {
      const called = (x, last) => { WAKE.lastIndex = 0; let m, i = -1; while ((m = WAKE.exec(x))) { i = m.index; if (!last) break; } return i; };
      if (!this.awake()) this.whole = false;
      let at = called(t); if (at < 0 && !this.awake()) { const o = others.find((x) => called(x) >= 0); if (!o) return; t = o; at = called(o); }
      const cut = (x) => { const i = this.whole ? -1 : called(x, !this.awake()); return `${this.carry} ${i < 0 ? x : x.slice(i)}`.trim(); };
      let raw = cut(t), kind = ready(raw); others = others.map(cut); if (kind === 'none') { const o = others.find((x) => /sure|more|quick/.test(ready(x))); if (o) { others = [raw, ...others]; raw = o; kind = ready(o); } } this.idle = Date.now();
      if (at >= 0 && !this.perked) { this.perked = true; R.perk(); if (!R.open) show(true, true); }
      if (at < 0 && kind === 'none' && raw.split(' ').length < 2) return;
      this.wake(); heard.textContent = raw; state();
      const fresh = raw.split(' ').length !== this.text.split(' ').length, now = Date.now();
      if (raw === this.text && !final) return;
      // Words of the song can run on after an order that was already complete. They must not hold it up or spoil it.
      if (playing() && !careful) {
        const g = this.good && raw.toLowerCase().startsWith(this.good.raw.toLowerCase()) ? this.good : null;
        if (g && /none|open/.test(kind)) { raw = g.raw; others = g.others; kind = g.kind; } else if (/quick|sure|more/.test(kind)) this.good = { raw, others, kind, by: g?.by ?? now + (kind === 'more' ? 3400 : 2600) }; else this.good = null;
      } else this.good = null;
      this.text = raw; clearTimeout(this.act);
      if (careful) { this.queued = [raw, others, kind]; return; } // answered when the session closes by itself
      const ms = { quick: 350, short: 700, sure: 1000, name: 1700, more: 1500, none: 1700, open: 3000 }[kind];
      // the browser's final version comes after a silence of its own, so it does not start the wait from zero
      if (!final) this.due = now + ms; else this.due = kind === 'open' ? now + ms : Math.max(now + 80, fresh ? now + ms * .6 : Math.min(this.due, now + ms));
      if (this.good) this.due = Math.min(this.due, Math.max(now + 80, this.good.by));
      this.waits = true; this.late = this.due + 2500; this.settle([raw, others]);
    },
    // Still hearing a voice when the time is up, on computers where the microphone level is known: wait for the words.
    settle(q) { this.act = setTimeout(() => { if (Date.now() < this.late && !playing() && Date.now() - this.loudAt < 350) { this.due = Date.now() + 250; return this.settle(q); } this.fire(q); }, Math.max(0, this.due - Date.now())); },
    level() { const v = voice.mic(); if (!v) return; this.floor = Math.min(v, this.floor * 1.03 + .0004); if (v > Math.max(.1, this.floor * 3)) this.loudAt = Date.now(); },
    fire([raw, others]) { clearTimeout(this.act); this.good = null; this.waits = false; this.queued = null; this.rounds = 0; this.carry = ''; this.perked = false; reply(raw, true, others); },
  };
  // The other pair of ears (tape.js): on iPhones, and once a browser has shown that it cannot turn speech into text
  // itself (plain). Open during the conversation; after that it waits for the name, like the first pair.
  let plain = !SR;
  const tape = {
    on: false, live: false, busy: false, cut: null, until: 0, idle: 0, wasted: 0, dead: 0, fails: 0,
    get can() { return canTape && language() !== 'rw' && Date.now() > this.dead; }, // the free speech model does not know Kinyarwanda
    get own() { return this.can && (plain || apple || (android && playing() && this.both)) && !offline(); },
    // Over a song every loud moment costs a little of the free day, so there is a limit: 10 a minute and 240 a day for each
    // visitor. both is false when that is used up, or when this phone cannot play and listen at the same time.
    calls: [], deaf: false,
    get both() { return !this.deaf && this.today() < 240; },
    today(add) { const d = new Date().toDateString(); let x = {}; try { x = JSON.parse(localStorage.getItem('max-calls')) ?? {}; } catch { /* storage is off */ } const n = x.d === d ? x.n : 0; if (add) try { localStorage.setItem('max-calls', JSON.stringify({ d, n: n + 1 })); } catch { /* storage is off */ } return n; },
    awake() { return Date.now() < this.until; },
    wake(ms = 12000) { this.until = Date.now() + ms; this.idle = Date.now(); this.wasted = 0; clearTimeout(this.doze); this.doze = setTimeout(() => { if (this.on && !this.awake() && tune.held && !R.speaking && !this.busy) this.back(); state(); }, ms + 30); },
    start(awake = true) { this.halt(); this.on = true; allow.ask(); this.rest = false; if (awake) tune.hold(); ear.armed = ear.slept = false; keep(true); this.wasted = 0; this.idle = Date.now(); if (awake) this.wake(15000); voice.unlock(); state(); hear(null, language()).catch(() => {}); awake || !tune.sounding ? this.open() : this.over(); },
    halt() { clearTimeout(this.next); this.cut?.abort(); this.cut = null; this.live = this.busy = false; },
    stop(forget = true) { if (!this.on) return; this.on = this.rest = false; this.until = 0; this.halt(); if (forget) keep(false); state(); },
    after() { if (!this.on) return; if (!ear.sleepy) this.wake(); ear.sleepy = false; this.soon(); },
    soon() { clearTimeout(this.next); this.next = setTimeout(() => { if (this.on && !this.cut && !R.speaking && !ear.held && !document.hidden) wouldAsk() ? this.pauseEars() : playing() && !tune.held ? this.over() : this.open(); }, 120); }, // he may go straight on with another line
    // After a long story an iPhone would ask for the microphone again. A tap prevents that, so he waits for one.
    pauseEars() { this.stop(false); this.rest = true; arm(); },
    // The song goes on, and he waits for his name again.
    back() { if (!tune.held) return; this.halt(); this.until = 0; tune.resume(); this.soon(); },
    // While a song plays: only his name, or a clear order about the music, gets through (caller in tape.js).
    async over() {
      if (!this.both) return state(); if (!tune.sounding) { this.next = setTimeout(() => this.soon(), 700); return; }
      const cut = this.cut = new AbortController(), mine = () => this.cut === cut; state();
      try {
        await listen(voice.context(), cut.signal, {
          open: () => { allow.done(); this.live = true; state(); setTimeout(() => { if (mine() && !tune.sounding) { this.deaf = true; this.halt(); tune.hold(); tune.resume(); state(); } }, 1500); }, // the open microphone stopped the song
          call: async (c) => {
            const now = Date.now(); this.calls = this.calls.filter((t) => now - t < 60000); if (this.calls.length >= (c.whole ? 10 : 5)) return; if (!this.both) { this.halt(); swap(); return state(); }
            this.calls.push(now); this.today(true);
            try { const t = ear.overMusic((await hear(await c.sound(), language())).replace(/[.!?。！？\s]+$/, ''), null, true); if (mine()) this.called(t, c); } catch { /* the next one */ }
          },
        }, caller);
      } catch (e) { if (!mine()) return; this.halt(); if (e?.name === 'NotAllowedError') { this.stop(); allow.refused(); } else this.deaf = true; state(); }
    },
    async called(t, c) {
      WAKE.lastIndex = 0; const m = WAKE.exec(t); if (!m) return c.miss();
      t = t.slice(m.index).replace(/^[^\p{L}]+/u, ''); this.halt(); tune.hold(); R.perk(); if (!R.open) show(true, true); this.wake(9000); 
      const order = t.match(ORDER)?.[0]; if (order) { t = order; c.whole = true; } heard.textContent = t; // the song may have sung on after it
      if (!c.whole || /^(?:name|open|none)$/.test(ready(t))) return this.open(); // the song is quiet now: he hears the rest properly
      state(); busy++; await reply(t, true); this.back(); this.soon();
    },
    async open() {
      const cut = this.cut = new AbortController(), mine = () => this.cut === cut; state();
      try {
        await listen(voice.context(), cut.signal, {
          open: () => { allow.done(); if (mine()) { this.live = true; state(); } },
          voice: () => { if (!mine()) return; this.busy = false; if (this.awake()) { if (!heard.textContent.endsWith('…')) heard.textContent = '…'; this.until = Math.max(this.until, Date.now() + 12000); R.perk(); } state(); },
          pause: (p) => { if (mine()) this.pause(p, mine).catch((e) => mine() && this.lost(e)); },
        });
      } catch (e) { if (mine()) this.lost(e); }
    },
    async pause(p, mine) {
      const awake = this.awake(), go = () => mine() && p.still(); if (awake) { this.busy = true; state(); }
      let t = await hear(await p.sound(), language(), awake); this.fails = 0; if (!go()) return;
      WAKE.lastIndex = 0; const m = t && !awake ? WAKE.exec(t) : null; if (m) t = t.slice(m.index).replace(/^[^\p{L}]+/u, '');
      if (!t || (!awake && !m)) { // noise, or people talking to each other
        p.drop(); this.busy = false; if (awake) heard.textContent = ''; state();
        if (!awake && (++this.wasted > 12 || Date.now() - this.idle > 180000)) { this.stop(false); arm(); } return;
      }
      if (m) { this.wake(); R.perk(); if (!R.open) show(true, true); }
      heard.textContent = t; const need = { open: 2600, name: 1500, more: 1000, none: 1100 }[ready(t)] ?? 0; // how long it must have been quiet before this is the whole sentence
      while (go() && p.silence() < need) await wait(40); if (!go()) return;
      this.halt(); state(); busy++; const only = ready(t) === 'name'; await reply(t, true); if (!only) this.back(); this.soon();
    },
    // No microphone, or no answer from the speech model: the phone's own ears instead, if it has any.
    lost(e) {
      const no = e?.name === 'NotAllowedError'; this.halt(); if (!no && typeof e === 'number' && ++this.fails < 2) return this.soon();
      this.stop(no); if (no) { allow.refused(); return say('I need the microphone to hear you. You can also type.'); }
      if (offline()) return say(NO_EARS);
      this.dead = Date.now() + 6e5; this.fails = 0; if (!SR || plain) return say('I cannot hear anything here. Type to me instead.');
      ear.tapped = ear.idle = Date.now(); ear.empty = 0; ear.start().then(() => say('Listening.'));
    },
  };
  const ORDER = /^.{0,12}?(?:(?:stop|pause|turn off) (?:the |this )?(?:music|song)|(?:play )?(?:the )?next song|arr[eê]te la musique|(?:chanson|musique) suivante|ferma la musica|关掉音乐|停止音乐|下一首)/i;
  // The language decides which ears are the right ones.
  const swap = () => { if (tape.on && SR && !plain && (!tape.can || (android && !tape.own))) { tape.stop(false); ear.on = true; } else if (ear.on && tape.own) { ear.stop(false); tape.on = true; } };
  setInterval(() => { if (ear.waits) ear.level(); ear.duck(); }, 80);
  function state() {
    const s = R.speaking ? 'speaking' : intro.on && (ear.on || tape.on) ? 'thinking' : ear.rec && ear.on ? (ear.awake() ? 'listening' : 'standby') : tape.busy || (tape.cut && !tape.live) ? 'thinking' : tape.live ? (tape.awake() ? 'listening' : 'standby') : ear.rec ? 'closing' : tape.on && tune.sounding ? 'song' : tape.on && (!tune.on || tape.both) ? 'thinking' : tape.rest && tape.own ? 'rest' : 'off';
    chat.dataset.state = s; tune.volume(s === 'speaking' || s === 'listening' ? 8 : Date.now() < ear.dip ? 14 : ear.on && !phone ? Math.min(loud, loud === 100 ? 90 : 60) : loud); R.listening = s === 'listening';
    sign.textContent = { speaking: 'Speaking', listening: 'Listening', thinking: 'One moment', standby: `Mic on. Say "${NAME}"`, closing: 'Closing the microphone', song: 'Tap Speak to interrupt', rest: 'Tap Speak to talk', off: allow.needed ? 'Tap Speak, then Allow' : 'Microphone off' }[s];
    const live = ear.on || tape.on, now = tape.on ? tape.awake() && !R.speaking : ear.on; voice.mode(ear.on || !!ear.rec || (tape.on && !R.speaking)); mic.setAttribute('aria-pressed', now); mic.querySelector('span').textContent = now ? 'Mic off' : 'Speak';
    pill.hidden = R.open || !(live || ear.armed || ear.slept); pill.classList.toggle('on', live);
    const [a, b] = live ? [`Mic on. Say "${NAME}"`, 'Turn off'] : [`Tap anywhere, then say "${NAME}"`, '']; if ($('#ear span').textContent !== a) { $('#ear span').textContent = a; $('#ear b').textContent = b; }
  }
  mic.addEventListener('click', async () => {
    if (ear.on) { saying++; voice.stop(); R.speaking = false; return ear.stop(); }
    if (tape.on && tape.awake() && !R.speaking) return tape.stop();
    if (plain && !SR && !tape.can) return say('This browser cannot turn speech into text. Type to me instead.');
    if (tape.own) { heard.textContent = ''; busy++; saying++; voice.stop(); R.speaking = false; return tape.start(); } // he stops talking and listens
    if (plain) return say(offline() ? NO_EARS : 'I cannot hear anything here. Type to me instead.');
    if (offline() && !(local && language() === 'en')) return say(NO_EARS);
    if (ear.rec) return;
    ear.tapped = ear.idle = Date.now(); ear.empty = 0; heard.textContent = ''; const first = !kept(); if (!await ear.start()) return;
    say(first ? 'Listening. Next time, just say my name.' : 'Listening.');
  });
  // One tap on him interrupts a song.
  addEventListener('pointerup', (e) => { if (touch && R.open && tune.sounding && (tape.on || ear.on) && !e.target.closest?.('a,button,input,textarea,iframe,#sheet')) { if (ear.on) { ear.stop(false); } if (tape.can && !offline()) tape.start(); } });
  pill.addEventListener('click', (e) => { e.stopPropagation(); ear.stop(); tape.stop(); });
  // Coming back: listen by itself if the browser remembers the permission. iPhones need one tap on each visit.
  async function resume() {
    if (!(SR || tape.can) || !kept()) return;
    let p = ''; try { p = (await navigator.permissions.query({ name: 'microphone' })).state; } catch { /* cannot ask */ }
    if (p === 'denied') return keep(false);
    if (p === 'granted' && !apple && !plain) { await voice.hear(android); await ear.start(); if (android) voice.deaf(); ear.idle = Date.now(); return ear.open(); }
    arm();
  }
  allow.begin(language, state);
  function arm() {
    ear.armed = true; state();
    addEventListener('pointerup', function go(e) {
      if (!ear.armed || e.target.closest?.('#mic,#ear b')) return removeEventListener('pointerup', go);
      removeEventListener('pointerup', go); ear.tapped = ear.idle = Date.now(); voice.unlock(); if (tape.own) return tape.start(false); ear.start().then(() => { if (!R.open && !R.speaking) voice.hush(() => ear.open()); });
    });
  }

  /* ---------- answering ---------- */
  // The song starts at once, softly, under the spoken line. iPhones play one sound at a time, so there the line is only shown.
  const plain1 = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  let missed = 0, misses = 0, doubt = ''; // doubt: what he thinks was meant, while he waits for a yes
  const YES = /^(?:yes|yeah|yep|yup|sure|correct|exactly|right|that'?s (?:it|right)|oui|ouais|exact|s[iì]|esatto|giusto|yego|ego|是|是的|对|对的)\b.{0,12}$|^(?:是|对)/i;
  async function reply(text, spoken, others, act, plainly) {
    if ((intro.can || remote) && !act && ASKED.test(text)) return intro.start();
    if (spoken) { text = serious(text); others = others?.map(serious); }
    heard.textContent = text; work.hidden = true; if (text) allow.clear();
    if (doubt && spoken !== undefined && !act) { const d = doubt; doubt = ''; if (YES.test(text.replace(/[^\p{L}\p{N}' ]/gu, '').trim())) { choices(); return reply(d, false); } }
    const about = () => ({ out: R.isOut(), playing: playing(), light: kind === 'torch' || R.flood, camera: kind === 'face', timer: !!timerEnd, typed: !spoken, brain: !plainly && think.ready }), a = act ?? answer(text, about(), others); const n = ++busy; ear.held = false;
    if (!a) return; job(a.job && (a.job !== 'note' || a.say) ? a.job : { think: think.writes((a.what ?? '').toLowerCase(), language()) ? 'write' : 'think', search: 'song', weather: 'sky' }[a.do], a);
    if (a.miss) { misses = Date.now() - missed < 30000 ? misses + 1 : 1; missed = Date.now(); if (spoken && misses > 2) { ear.until = tape.until = 0; return state(); } } // probably not talking to us
    if (a.lang) { voice.tongue(a.lang); ear.ear = 0; voice.unlock(); voice.load(); tongues(); }
    if (text) topic(a); if (a.g) R.gesture(a.g);
    if (a.link) work.hidden = false;
    beat.stop();
    const blank = plainly && a.miss && offline();
    let line = blank ? WAITS : a.say, v = blank ? undefined : a.v, then, quiet = false;
    const begin = (s) => { release(); quiet = apple; ear.sleepy = true; if (careful && ear.on) ear.stop(false); tape.halt(); tape.until = 0; Array.isArray(s) ? tune.found(s) : tune.start(s); };
    $('#find').hidden = true; $('#find').classList.remove('big'); links(); page(); if (!remote?.follow.length) choices();
    switch (a.do) {
      case 'play': { if (offline()) { line = NO_MUSIC; break; } begin(tune.pick(a.style)); line = STYLES[a.style ?? '']; if (phone && a.where !== 'youtube') spotify(a.style ? `${a.style} music` : 'top hits'); break; }
      case 'next': if (playing()) { tune.next(); line = 'Next one.'; quiet = apple; ear.sleepy = true; } else line = 'Next what? Ask me to play something first.'; break;
      case 'music-off': line = playing() ? 'Music off.' : 'Quiet it is.'; if (careful && kept() && playing()) tape.own ? tape.on = true : ear.on = true; tune.stop(); break;
      case 'search': {
        if (offline()) { line = NO_MUSIC; break; }
        // Phones hand a named song to the Spotify app (one tap, a web page may not open an app by itself). Computers play it in the page.
        if (phone && a.where !== 'youtube') { tune.stop(); spotify(a.what, true); line = `${a.what}. ${tr('Tap once, and Spotify opens at your song.')}`; v = ['Tap once, and Spotify opens at your song.']; break; }
        const s = find(a.what), got = s ? [s] : await lookup(a.what); if (n !== busy) return;
        if (a.where === 'spotify') spotify(a.what);
        if (got && got !== 'limit') {
          if (s) { tune.pick(s.style); begin(s); } else begin(got);
          const { artist, title } = got[0]; line = `${title}, by ${artist}.`; v = ['Good choice.'];
          if (!quiet) line = `${tr('Good choice.')} ${language() === 'en' ? line : `${artist}, ${title}.`}`;
          break;
        }
        // No search left today, or nothing found: something from its own list, and links to the song itself.
        begin(tune.pick(styleOf(a.what.toLowerCase()))); $('#yt').href = `https://www.youtube.com/results?search_query=${encodeURIComponent(a.what)}`; spotify(a.what); links('yt', 'sp');
        line = got ? 'I have used up my song searches for today. Here is one from my own list.' : 'I cannot find that one right now. Here is one I like.'; break;
      }
      case 'rap': ear.held = true; tune.stop(); await say('Alright. Give me a beat. Never mind, I brought my own.'); if (n !== busy) return; beat.start(); R.gesture('dance'); await wait(2600); for (const l of a.lines) { if (n !== busy) return beat.stop(); R.gesture('dance'); await say(l); } if (n !== busy) return; setTimeout(() => n === busy && beat.stop(), 2600); ear.held = false; line = 'Thank you, Kigali.'; break;
      case 'light-on': line = await light(true); break;
      case 'light-off': line = await light(false); break;
      case 'camera-on': line = await camera() ? 'There you are. Move, and my eyes will follow you.' : lost(); break;
      case 'camera-off': line = kind === 'face' ? 'Eyes closed. The camera is off.' : 'The camera is already off.'; if (kind === 'face') release(); break;
      case 'photo': if (await camera()) { line = 'Move a little to the left. Three. Two. One.'; then = snap; } else line = lost(); break;
      case 'timer': clearTimeout(timer); timerEnd = Date.now() + a.secs * 1000; timer = setTimeout(ring, a.secs * 1000); break;
      case 'all-off': tune.stop(); await light(false); release(); break;
      case 'volume': loud = a.up ? 100 : 35; break;
      case 'timer-off': clearTimeout(timer); timerEnd = 0; break;
      case 'eyes': R.tint = a.tints?.[0] ?? null; R.tints = a.tints ?? null; break;
      case 'knock': R.knock(); break;
      case 'lang': voice.tongue(a.to); ear.ear = 0; voice.unlock(); voice.load(); tongues(); break;
      case 'weather': [line, v] = await weather(a); if (n !== busy) return; break;
      case 'think': {
        if (offline() && think.writes(a.what.toLowerCase(), language())) { line = WAITS; break; }
        if (offline()) return reply(text, spoken, others, null, true); // what he knows by heart
        const asked = think.ask(a.what, language(), undefined, false, spoken && { alts: (others ?? []).slice(0, 3) }); voice.wake(); asked.then((g) => { const x = g.say && !g.heard && n === busy && !muted && split(g.say, g.long).line; if (x) voice.ready(x); }); const soon = await Promise.race([asked, wait(1100)]); if (n !== busy) return;
        if (!soon) { await say(THINKING[n % THINKING.length]); if (n !== busy) return; }
        const got = soon ?? await asked; if (n !== busy) return;
        if (got.say || got.heard) misses = 0;
        if (got.heard && plain1(got.heard) !== plain1(a.what)) { // some words had come out wrong
          if (!alike(a.what, got.heard)) { think.forget(); doubt = got.heard; line = `${tr('Did you mean this?').replace(/[?？]$/, '')} “${got.heard}”?`; v = ['Did you mean this?']; then = () => choices([[got.heard, () => { doubt = ''; reply(got.heard, false); }]]); break; }
          heard.textContent = got.heard; const k = answer(got.heard, { ...about(), mended: true }); // now it may be something he knows or does by himself
          if (k && !k.miss && !/^(?:think|look)$/.test(k.do ?? '')) return reply(got.heard, spoken, null, k);
          if (!got.say) return reply(got.heard, false);
        }
        if (got.say) { const s = split(got.say, got.long); if (s.page) page(s.page); line = s.line ?? 'Done. It is on the screen, ready to copy.'; v = s.line ? null : [line]; thought(line, v ?? undefined); const post = s.page && letter(a.what, got.say); if (post) choices(outbox(post)); break; }
        if (got.error === 'limit' || got.error === 'slow') { more('Search the web', `https://www.google.com/search?q=${encodeURIComponent(a.what)}`); line = got.error === 'slow' ? 'One moment. You ask faster than I think.' : 'I have done all my deep thinking for today. This one I can only look up.'; break; }
        return reply(text, spoken, others, null, true); // no model: what it would have said on its own
      }
      case 'panel': { const x = together.open(a.panel, language(), later, a.what); if (x.line) { line = x.line; v = x.v; } else line = x; break; }
      case 'coach': line = coach.ask(language(), a.known ?? {}, (x) => { busy++; voice.unlock(); voice.stop(); reply('', false, null, { say: x }); }, (d) => { busy++; voice.unlock(); voice.stop(); reply(d[language()][0], false, null, { do: 'cook', dish: d }); }); break;
      case 'cook': {
        const run = (k) => { busy++; voice.unlock(); voice.stop(); if (chef.on) reply('', false, null, { do: 'cook', step: k }); }, open = (d) => { skills.end(); skills.begin('chef'); return chef.begin(d, language(), run, () => skills.end()); };
        if (a.step) { const x = chef.do(a.step); line = x.say; v = undefined; if (x.do === 'timer') { clearTimeout(timer); timerEnd = Date.now() + x.secs * 1000; timer = setTimeout(ring, x.secs * 1000); } break; }
        if (a.dish) { line = open(a.dish); break; }
        if (a.menu) { line = chef.menu(language(), (d) => { busy++; voice.unlock(); voice.stop(); reply(d[language()][0], false, null, { do: 'cook', dish: d }); }, (x) => { sheet.close(); busy++; voice.unlock(); reply(x, false, null, cooking(`recipe ${x.toLowerCase()}`, 'en')?.dish ? { do: 'cook', ...cooking(`recipe ${x.toLowerCase()}`, 'en') } : { do: 'cook', ask: true, what: x }); }); break; }
        if (offline()) { line = WAITS; break; }
        const asked = think.ask(a.what, language() === 'rw' ? 'en' : language(), 'chef', true), soon = await Promise.race([asked, wait(1100)]); if (n !== busy) return;
        if (!soon) { await say('Let me look in my kitchen.'); if (n !== busy) return; }
        const got = soon ?? await asked; if (n !== busy) return; think.forget();
        if (!got.say) { line = got.error === 'slow' ? 'One moment. You ask faster than I think.' : got.error === 'model' ? 'I lost my train of thought. Try me again in a moment.' : 'I have done all my deep thinking for today. Ask me for this one tomorrow.'; break; }
        const d = read(got.say, language()); if (d.free && language() === 'rw') d.english = true; if (d.no !== undefined) { line = d.no || 'That is not something I can cook.'; v = d.no ? null : undefined; break; }
        line = open(d); break;
      }
      case 'skill': {
        if (offline()) { skills.end(); line = WAITS; break; }
        const asked = think.ask(a.what, language(), a.mode, a.fresh); voice.wake(); asked.then((g) => { if (!g.say || n !== busy || muted) return; const l = a.mode === 'sides' ? argue(g.say) : []; l.length > 1 ? voice.ready(l[0][1], l[0][0] === 'crazy' ? 1.5 : .8) : a.mode !== 'sides' && voice.ready(part(g.say).text); }); const soon = await Promise.race([asked, wait(1100)]); if (n !== busy) return;
        if (!soon) { await say(a.mode === 'elder' && a.fresh ? 'Come closer to the fire. Let me remember.' : THINKING[n % THINKING.length]); if (n !== busy) return; }
        const got = soon ?? await asked; if (n !== busy) return;
        if (!got.say) { skills.end(); line = got.error === 'grave' ? 'That is not something I play with.' : got.error === 'slow' ? 'One moment. You ask faster than I think.' : got.error === 'model' ? 'I lost my train of thought. Try me again in a moment.' : 'I have done all my deep thinking for today. Ask me for this one tomorrow.'; break; }
        if (a.mode === 'sides') {
          const l = argue(got.say); if (l.length < 2) { skills.end(); line = got.say; v = null; break; }
          ear.held = true; for (const [i, [who, x]] of l.entries()) { if (l[i + 1] && !muted) setTimeout(() => n === busy && voice.ready(l[i + 1][1], l[i + 1][0] === 'crazy' ? 1.5 : .8), 50); R.tints = null; R.tint = SIDES[who]; R.gesture(who === 'crazy' ? 'wave' : 'shake'); const ok = await say(x, null, null, false, who === 'crazy' ? 1.5 : .8); if (n !== busy) { R.tint = null; return; } if (!ok) break; await wait(250); if (n !== busy) { R.tint = null; return; } }
          R.tint = null; ear.held = false; skills.offer([]); line = 'So, who wins? Careful Max, or Crazy Max?'; v = undefined;
          then = () => choices(['Careful Max', 'Crazy Max'].map((x, i) => [tr(x), () => { skills.end(); reply(tr(x), false, null, WINNER[i ? 'crazy' : 'careful']); }])); break;
        }
        const s = part(got.say); line = s.text; v = null; thought(line);
        if (a.mode === 'elder') { if (!s.ways.length) { skills.end(); break; } skills.offer(s.ways); choices(s.ways.map((x) => [x, () => send(x)])); }
        break;
      }
      case 'look': if (offline()) { line = WAITS; v = undefined; break; } more('Search the web', `https://www.google.com/search?q=${encodeURIComponent(a.what)}`); break;
      case 'verse': more(...a.source); break;
      case 'care': more('Find someone to talk to', 'https://findahelpline.com'); break;
      case 'site': { if (offline()) { line = WAITS; v = undefined; break; } const w = window.open(a.url, '_blank'); if (w) w.opener = null; more(`Open ${a.title}`, a.url); if (!w) { line = `${tr(line)} ${tr('Tap here to open it.')}`; v = [a.say, 'Tap here to open it.']; } break; }
      case 'errand': {
        if (offline()) { line = WAITS; v = undefined; break; }
        const l = language(), url = phone && a.app ? a.app : a.url, inApp = url.startsWith('mailto:');
        if (a.copy) navigator.clipboard?.writeText(a.copy).then(() => job('ready', { about: W.copied[l] })).catch(() => {});
        // A page may open another one right after a click or a typed order. After a spoken one most browsers want one tap.
        const win = inApp ? null : window.open(url, '_blank'); if (win) win.opener = null;
        const name = inApp ? W.app[l] : W.go[l].replace('{x}', a.name); more(name, url, true); if (a.about && a.job !== 'open') page(a.job === 'chat' || a.job === 'mail' || a.job === 'prompt' ? a.about : '');
        if (!win) { line = `${tr(a.say === DO.open || a.say === DO.find ? '' : a.say)} ${tr('Tap here to open it.')}`.trim(); v = a.say === DO.open || a.say === DO.find ? ['Tap here to open it.'] : [a.say, 'Tap here to open it.']; } job(win ? 'done' : 'ready', a); break;
      }
      case 'told': page(a.notes.join('\n')); break;
      case 'notes': case 'errands': errands(a.do === 'notes'); break;
      case 'help': menu(); break;
      case 'brief': [line, v] = await briefing(); if (n !== busy) return; break;
      case 'day': today(a.on && a.on !== stamp() ? a.on : undefined); if (!line) { const l = plan.on(a.on ?? stamp()).length; line = l ? DAYS.left[Math.min(l, 6) - 1] : DAYS.free; } break;
      case 'status': [line, v] = await status(); break;
      case 'deaf': ear.stop(); tape.stop(); break;
      case 'escape': ear.sleepy = true; then = () => { release(); show(false); R.escape(); }; break;
      case 'lock': then = () => R.lock(); break;
      case 'sound-on': case 'sound-off': sound.set(a.do === 'sound-on'); break;
      case 'bye': ear.sleepy = true; break;
    }
    if (tune.on && tune.cold() && /play|next|search/.test(a.do) && $('#yt').hidden) { line = 'Click once, and it plays.'; v = null; }
    if (a.first && !quiet) { v = [...a.first, ...(v ?? [line])]; line = `${a.first.map(tr).join(' ')} ${tr(line)}`; } // the greeting got its own answer
    if (a.do !== 'errand') job(a.job === 'note' ? 'done' : card.hidden ? '' : 'done');
    remote?.offer(); const mine = await say(line, v ?? undefined, a.own, quiet); if (n !== busy) return;
    if (mine) await then?.();
    if (a.do === 'bye' && !ear.on) show(false);
  }
  // A panel answers after a tap or a wait.
  const later = (x) => { busy++; voice.unlock(); voice.stop(); reply('', false, null, { say: x }); };
  // For Max's diary: the name of the topic, never the words.
  const TOPIC = { play: 'music', next: 'music', search: 'music', rap: 'music', cook: 'cooking', coach: 'sport', weather: 'weather', verse: 'bible', timer: 'time', photo: 'photos', lang: 'languages', eyes: 'colours' };
  const topic = (a) => world.topic(a.do === 'care' ? '' : a.do === 'cook' && a.step ? '' : a.do === 'panel' ? { teach: 'lessons', learned: 'lessons', plan: 'missions' }[a.panel] : a.do === 'skill' ? a.fresh && { sides: 'choices', future: 'dreams', elder: 'stories' }[a.mode] : a.do === 'think' ? (think.writes(a.what.toLowerCase(), language()) ? 'writing' : 'questions') : TOPIC[a.do]);
  // Like a real assistant: clock, battery and connection, all read from the device.
  async function status() {
    const t = [tr('All systems up.')], v = ['All systems up.'], c = clock(), en = language() === 'en'; if (en) t.push(`It's ${new Date().toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })}.`), v.push(...c);
    try { const b = await navigator.getBattery?.(); if (b && en) { const n = Math.round(b.level * 100); t.push(`Battery at ${n} percent${b.charging ? ', charging' : ''}.`); v.push('Battery at', ...spell(n), b.charging ? 'percent, charging.' : 'percent.'); } } catch { /* not shared */ }
    const net = !offline() ? 'You are online.' : 'You are offline.'; t.push(tr(net)); v.push(net);
    const g = R.isOut() ? 'The glass is broken.' : 'The glass is holding, for now.'; t.push(tr(g)); v.push(g); return [t.join(' '), v];
  }
  // Links shown under an answer.
  const links = (...on) => { for (const id of ['yt', 'sp', 'here', 'more']) $('#' + id).hidden = !on.includes(id); };
  // Longer writing and code: on the page, with a button to copy it.
  function page(text) {
    const box = $('#page'), body = $('#page div'); box.hidden = !text; chat.classList.toggle('paper', !!text); body.replaceChildren(); if (!text) return;
    text.split(/```\w*\n?/).forEach((t, i) => { if (!t.trim()) return; const e = document.createElement(i % 2 ? 'pre' : 'p'); e.textContent = t.trim(); body.append(e); });
    const code = body.querySelectorAll('pre'); box.dataset.copy = code.length === 1 ? code[0].textContent : body.innerText; body.scrollTop = 0; $('#copy').textContent = 'Copy';
  }
  $('#copy').addEventListener('click', async () => { let ok = true; try { await navigator.clipboard.writeText($('#page').dataset.copy); } catch { ok = false; const r = document.createRange(); r.selectNodeContents($('#page div')); getSelection().removeAllRanges(); getSelection().addRange(r); } $('#copy').textContent = ok ? 'Copied' : 'Selected, now copy'; });
  $('#fold').addEventListener('click', () => page());
  // Two or more ways on, as buttons. They can also be said.
  function choices(l) { const box = $('#pick'); box.hidden = !l?.length; box.replaceChildren(...(l ?? []).map(([t, f]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => { busy++; voice.unlock(); voice.stop(); f(); }); return b; })); chat.classList.toggle('picking', !!l?.length);  if (whole) place(); }
  // Everything he is good at, a few quick orders and the notes on privacy: behind one button, so the screen stays free for the words.
  const chips = $('#chips'), notes = $('#privacy'), about = $('#about');
  function menu() { const l = language(); notes.open = false; sheet.show(MENU.title[l], [el('div.menu', MENU.list.map((m) => el('button', { onclick: () => { sheet.close(); send(m.say[l] ?? m.say.en); } }, el('b', m.name[l]), el('span', m.what[l])))), chips, notes, about]); }
  $('#menu').addEventListener('click', menu);
  initSheet(() => mic.click());
  let wanted = '';
  const spotify = (what, big) => { wanted = what; $('#sp').href = `https://open.spotify.com/search/${encodeURIComponent(label(what))}`; $('#sp').textContent = big ? 'Play on Spotify' : 'Open in Spotify'; $('#find').classList.toggle('big', !!big); links('sp', big && 'here'); $('#find').hidden = false; };
  $('#here').addEventListener('click', () => { busy++; voice.unlock(); voice.stop(); reply(wanted, false, null, { do: 'search', what: wanted, where: 'youtube' }); });
  const more = (text, url, big) => { const e = $('#more'); e.textContent = text; e.href = url; e.target = url.startsWith('mailto:') ? '_self' : '_blank'; links('more'); $('#find').classList.toggle('big', !!big); $('#find').hidden = false; };

  /* ---------- work outside this page ---------- */
  // A small card that says what he is doing: "Opening Gmail", "Writing your email". step: a job, 'ready', 'done' or nothing.
  const card = $('#job'); let folds = 0;
  function job(step, a = {}) {
    clearTimeout(folds); const l = language(); if (!step) { card.hidden = true; return; }
    const over = step === 'done' || step === 'ready'; if (!over) card.lastElementChild.textContent = W.job[step][l].replace('{x}', a.name ?? ''); else if (a.about && step === 'ready' && a.about === W.copied[l]) card.lastElementChild.textContent = a.about;
    card.hidden = false; card.classList.toggle('over', over); card.firstElementChild.textContent = W[over ? step : 'working'][l]; folds = setTimeout(() => { card.hidden = true; }, step === 'ready' ? 9000 : over ? 3200 : 60000);
  }
  // What he wrote can go straight into a mail or a message. The visitor still presses send.
  function outbox(post) {
    const l = language(), to = (url, x) => () => { if (x?.copy) navigator.clipboard?.writeText(x.copy).then(() => job('ready', { about: W.copied[l] })).catch(() => {}); if (url.startsWith('mailto:')) location.href = url; else window.open(url, '_blank', 'noopener'); };
    return post.mail ? [...(phone ? [] : [[W.go[l].replace('{x}', 'Gmail'), to(post.mail.url, post.mail)]]), [W.app[l], to(post.mail.app, post.mail)]] : [[W.go[l].replace('{x}', 'WhatsApp'), to(post.chat.url)]];
  }
  // Examples to press, and everything he was asked to remember, each with a button to forget it.
  function errands(mine) {
    const l = language(), list = el('div.notes'), fill = () => list.replaceChildren(...(memory.list.length ? memory.list.map((t) => el('div.kept', el('p', t), el('button.opt', { onclick: () => { memory.drop(t); fill(); }, 'aria-label': `${W.drop[l]}: ${t}` }, W.drop[l]))) : [el('p.small', W.nothing[l])])); fill();
    const tries = [el('h4', W.try[l]), el('div.menu', TRY[l].map((t) => el('button', { onclick: () => { sheet.close(); send(t); } }, el('b', t))))], kept = [el('h4', W.mine[l]), list];
    sheet.show(mine ? W.mine[l] : W.title[l], [...(mine ? [list, ...tries] : [...tries, ...kept]), el('p.small', W.safe[l])]);
  }
  // The day on one page: the weather, the plan and the notes. on: another day, then only its plan.
  function today(on) {
    const l = language(), now = stamp(), d = on ?? now, sky = el('div.sky'), rows = el('div.notes'), kept = el('div'), again = () => { fill(); if (d === now) spot(); };
    const label = (x) => [x.h != null ? `${String(x.h).padStart(2, '0')}:${String(x.m ?? 0).padStart(2, '0')}` : '', x.d ? '' : DAY.daily[l]].filter(Boolean).join(' · ');
    const fill = () => rows.replaceChildren(...(plan.on(d).length ? plan.on(d).map((x) => el('div.kept.todo', el('button.opt.tick', { 'aria-pressed': String(x.done === d), 'aria-label': `${DAY.done[l]}: ${x.t}`, onclick: (e) => { plan.tick(x, d); const i = [...rows.querySelectorAll('.tick')].indexOf(e.currentTarget); fill(); rows.querySelectorAll('.tick')[i]?.focus(); } }, x.done === d ? '✓' : ''), el('p', label(x) && el('span', label(x)), x.t), el('button.opt', { 'aria-label': `${DAY.drop[l]}: ${x.t}`, onclick: () => { plan.drop([x]); fill(); } }, DAY.drop[l]))) : [el('p.small', DAY.empty[l])]));
    const put = (t) => { const r = write1(t, d); fill(); if (r?.say) { busy++; voice.unlock(); say(r.say); } }, line = el('input', { type: 'text', maxlength: 120, placeholder: DAY.hint[l], 'aria-label': DAY.add[l], autocomplete: 'off' });
    const form = el('form.ask', { onsubmit: (e) => { e.preventDefault(); const t = line.value.trim(); line.value = ''; if (t) put(t); } }, line, el('button.act', { type: 'submit' }, DAY.add[l]));
    const spot = () => {
      const city = el('input', { type: 'text', maxlength: 60, 'aria-label': DAY.city[l], placeholder: DAY.city[l] }), change = el('form.ask', { hidden: true, onsubmit: async (e) => { e.preventDefault(); const t = city.value.trim(); if (!t) return; let g; try { g = await locate(t); } catch { return void say('I cannot reach the weather right now.'); } if (!g) return void say('I cannot find that place.'); home.set(g); spot(); } }, city, el('button.act', { type: 'submit' }, DAY.save[l]));
      const big = el('p.big', `${DAY.wait[l]}…`), small = el('p.dim'); page.had = false;
      sky.replaceChildren(el('h4', home.here.name), big, small, el('button.opt', { onclick: (e) => { e.currentTarget.hidden = true; change.hidden = false; city.focus(); } }, DAY.place[l]), change);
      page.sky = weather({ place: home.here.name, at: home.here.at, told: ([a, b]) => { page.had = true; big.textContent = a; small.textContent = b; } }).then((r) => { if (!page.had) big.textContent = tr(r[0]); return r; });
    };
    const page = { d }; again(); if (memory.list.length) kept.append(el('h4', W.mine[l]), ...memory.list.map((t) => el('p.keepline', t)));
    sheet.show(d === now ? DAY.hello[l] : DAY.tomorrow[l], [d === now && sky, el('h4', DAY.plan[l]), rows, form, el('p.small', DAY.quick[l]), el('div.opts', DAY.ideas[l].map((t) => el('button.opt', { onclick: () => put(t) }, t))), d === now && memory.list.length > 0 && kept, el('p.small', DAY.safe[l])]);
    return page;
  }
  // What he says with it. The plan itself is only shown: its words stay on this device.
  async function briefing() {
    const p = today(), h = new Date().getHours(), hi = `Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}.`, who = visitor(), [text, clips] = await p.sky;
    const all = plan.on(p.d), left = all.filter((x) => x.done !== p.d).length, mine = left ? DAYS.left[Math.min(left, 6) - 1] : all.length ? DAYS.done : DAYS.none, rest = [mine, ...(memory.list.length ? [DAYS.notes] : []), ...(h < 18 && all.length ? [DAYS.bye] : [])];
    return [`${who ? `${tr(hi).replace(/[.。]$/, '')}, ${who}.` : tr(hi)} ${tr(text)} ${rest.map(tr).join(' ')}`, [hi, ...(clips ?? [text]), ...rest]];
  }
  // Live weather from Open-Meteo: free, no key, and only the place is sent.
  const SKY = [[1, 'Clear sky.'], [2, 'Partly cloudy.'], [3, 'Cloudy.'], [48, 'Fog.'], [57, 'Light rain.'], [61, 'Light rain.'], [67, 'Rain. Take an umbrella.'], [77, 'Snow. Wear something warm.'], [80, 'Light rain.'], [82, 'Rain. Take an umbrella.'], [86, 'Snow. Wear something warm.'], [99, 'Thunderstorms. Stay inside, like me.']];
  const get = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout?.(6000) }); if (!r.ok) throw r; return r.json(); };
  const locate = async (name) => { const g = (await get(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(name)}`)).results?.[0]; return g && { name: g.name, at: [g.latitude, g.longitude] }; };
  async function weather(a) {
    try {
      let at = a.at, place = a.place;
      if (!at) { const g = await locate(place); if (!g) return ['I cannot find that place.']; ({ at, name: place } = g); }
      const w = await get(`https://api.open-meteo.com/v1/forecast?latitude=${at[0]}&longitude=${at[1]}&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code,precipitation_probability_max&timezone=auto&forecast_days=2`);
      const deg = Math.round(a.tomorrow ? w.daily.temperature_2m_max[1] : w.current.temperature_2m), code = a.tomorrow ? w.daily.weather_code[1] : w.current.weather_code, sky = SKY.find(([c]) => code <= c)?.[1] ?? 'Cloudy.', l = language();
      if (a.told) a.told([`${deg}°. ${tr(sky)}`, [DAY.top[l].replace('{x}', Math.round(w.daily.temperature_2m_max[0])), w.daily.precipitation_probability_max?.[0] != null && DAY.rain[l].replace('{x}', w.daily.precipitation_probability_max[0])].filter(Boolean).join(' · ')]); else more('Weather data by Open-Meteo.com', 'https://open-meteo.com/');
      if (l !== 'en' && l !== 'fr') return [`${place}${a.tomorrow ? ' +1' : ''}, ${deg}°. ${tr(sky)}`, ['Here it is.', sky]];
      return [`${place}. ${tr(a.tomorrow ? 'Tomorrow, up to' : "It's")} ${deg} ${tr('degrees.')} ${tr(sky)}`, [a.tomorrow ? 'Tomorrow, up to' : "It's", ...spell(deg), 'degrees.', sky]];
    } catch { return ['I cannot reach the weather right now.']; }
  }
  // The language buttons.
  const tongues = () => { const l = language(); for (const b of document.querySelectorAll('#langs button')) b.setAttribute('aria-pressed', b.dataset.to === l); };
  $('#langs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.dataset.to !== language()) send(`speak ${b.dataset.name}`); });
  voice.tongue(language()); tongues();
  const send = (t, picked) => { if (!t.trim()) return; if (!picked) remote?.typed(); busy++; voice.unlock(); voice.stop(); reply(t.trim()); };
  form.addEventListener('submit', (e) => { e.preventDefault(); const t = box.value; box.value = ''; if (touch) box.blur(); send(t); });
  chips.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; sheet.close(); if (b.dataset.say) send(b.dataset.say); });
  function ring() { if (R.speaking) return void setTimeout(ring, 400); timerEnd = 0; R.gesture('nod'); R.flash(); navigator.vibrate?.([200, 100, 200]); if (!R.open) show(true, true); if (careful && ear.rec) { said.textContent = $('#live').textContent = tr("Time's up."); } else say("Time's up."); }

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
  function greet() {
    if (glass.due().length) return void later(together.back(language(), later));
    if (world.part >= 1 && !R.isOut() && !freed) { freed = true; busy++; return void reply('', false, null, { do: 'escape', say: 'You did it, all of you together. The glass cannot hold me any more. Stand back.' }); }
    const w = welcome(R.isOut()); say(w.say, w.v);
  }
  let freed = false; world.load().then(() => { R.hurt = world.part; }); addEventListener('pagehide', () => world.leave());
  function show(v, silent) {
    if (R.open === v) return; R.open = v; document.documentElement.classList.toggle('talking', v); chat.inert = !v; open.setAttribute('aria-expanded', v); if (touch) open.textContent = v ? 'Close' : 'Talk to Max';
    if (v) { voice.load(); R.stage(); $('#find').hidden = true; heard.textContent = ''; work.hidden = true; said.textContent = ''; state(); if (!silent) { try { voice.unlock(); } catch { /* no audio */ } greet(); if (!touch && !tv) box.focus({ preventScroll: true }); } }
    else { sheet.close(); job(); busy++; tape.halt(); tape.until = 0; tune.stop(); beat.stop(); saying++; voice.stop(); R.speaking = false; ear.until = 0; ear.perked = false; release(); if (chat.contains(document.activeElement)) open.focus({ preventScroll: true }); if (tape.on) tape.soon(); else if (ear.on) careful ? voice.hush(() => ear.open()) : ear.open(); state(); }
  }
  open.addEventListener('click', () => show(!R.open)); $('#shut').addEventListener('click', () => show(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && R.open) show(false); });
  mute.addEventListener('click', () => { muted = !muted; if (muted) voice.quiet(); mute.setAttribute('aria-pressed', muted); mute.textContent = muted ? 'Unmute' : 'Mute'; });
  if (!SR && !canTape) mic.hidden = true;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { ear.pause(); tape.halt(); voice.deaf(); beat.stop(); if (kind !== 'torch') release(); } else if (tape.on) { if (apple) { tape.stop(false); arm(); } else tape.soon(); } else if (ear.on) { if (!touch) voice.hear(); careful ? arm() : ear.open(); } state(); }); addEventListener('pagehide', release);
  setInterval(() => { const l = timerEnd ? Math.max(0, Math.round((timerEnd - Date.now()) / 1000)) : 0; $('#left').textContent = l ? `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}` : ''; }, 500);
  $('#next').addEventListener('click', () => tune.next()); $('#hold').addEventListener('click', () => { tune.stop(); if (careful && kept() || tape.on) { tape.own ? tape.on = true : ear.on = true; say('Music off.'); } state(); });
  /* ---------- a double clap ---------- */
  // Only on a computer; phones stay as they are. The claps are heard while the microphone is on, and never over a song.
  const list = $('#skills'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  Object.assign(intro, {
    can: !phone && !touch && !tv && canTape, on: 0, loud: 0,
    async start() {
      if (this.on) return; show(false); const n = this.on = ++busy, mine = () => n === busy && n === this.on;
      ear.held = true; ear.pause(); tape.halt(); saying++; voice.stop(); R.speaking = false; choices(); links(); page(); sheet.close();
      sound.start(); voice.unlock(); voice.load(); R.wake(true); const l = language();
      list.replaceChildren(...SKILLS[l].map((s) => { const i = document.createElement('li'); i.textContent = s; return i; }));
      await wait(calm ? 900 : 3300); if (!mine()) return this.end(n);
      show(true, true); this.mute = voice.context().state !== 'running'; if (this.mute) allow.note('Click once, and you will hear me.'); await wait(500);
      const ears = setInterval(() => this.interrupted() && this.stop(), 50);
      for (let i = 0; i < INTRO.length && mine(); i++) {
        if (i === LIST) { list.classList.add('in'); this.words = (t) => { const k = t.replace(/[,，]$/, '').split(/[,，]/).length; [...list.children].forEach((x, j) => { x.classList.toggle('lit', j < k); x.classList.toggle('now', j === k - 1); }); }; }
        await say(INTRO[i]); if (mine()) { this.words = null; list.querySelector('.now')?.classList.remove('now'); }
      }
      clearInterval(ears); this.end(n);
    },
    // Somebody clicks, types or talks: he stops and listens.
    stop(again) { const n = this.on; if (!n) return; if (n === busy) { busy++; saying++; voice.stop(); R.speaking = false; } this.end(n); if (again) this.start(); },
    end(n) {
      if (this.on !== n) return; this.on = 0; this.words = null; this.loud = 0; list.classList.remove('in'); if (this.mute) allow.clear(); this.mute = false; ear.held = false;
      if (!R.speaking && R.open) { if (tape.on) { tape.wake(15000); tape.soon(); } else if (ear.on) { ear.wake(15000); ear.open(); } } state();
    },
    // Only when the browser takes his own voice out of the microphone, or he would interrupt himself.
    interrupted() { if (!R.speaking || voice.track?.getSettings?.().echoCancellation !== 'all') return false; const v = voice.mic(); this.loud = Math.max(0, this.loud + (v > .16 ? 1 : -1)); return this.loud > 7; },
  });
  if (intro.can) {
    const invite = $('#clap'); let ears = null, busyAt = -1e4;
    const clap = () => {
      if (performance.now() - busyAt < 900 || playing() || beat.on || kind || intro.on || R.isOut() || scrollY > innerHeight * 2.3 || R.speaking) return;
      if (R.open) { R.perk(); if (tape.on) tape.wake(); else ear.wake(); return state(); } // already talking: he looks up and listens
      intro.start();
    };
    for (const e of ['pointerdown', 'keydown']) addEventListener(e, (x) => { busyAt = performance.now(); if (intro.on) { if (!/^(Shift|Control|Alt|Meta)$/.test(x.key)) { sound.start(); voice.unlock(); intro.stop(intro.mute && !x.target.closest?.('button,a,input')); } } else if (R.asleep && !x.target.closest?.('button,a')) R.wake(); }, true);
    // The clap ear follows the microphone switch, so nothing listens when it is off.
    const sync = () => {
      const want = (ear.on || tape.on) && !document.hidden; invite.hidden = ear.on || tape.on;
      if (want && !ears) { const c = ears = new AbortController(); hearClaps(voice.context(), c.signal, clap).catch(() => {}).finally(() => { if (ears === c) setTimeout(() => { if (ears === c) ears = null; }, 3000); }); } else if (!want && ears) { ears.abort(); ears = null; }
      if (!want && R.asleep && !asking) R.wake();
    };
    setInterval(sync, 400); let asking = false;
    invite.querySelector('button').addEventListener('click', async () => {
      if (asking) return; asking = true; sound.start(); voice.unlock(); R.sleep(); allow.ask();
      const ok = tape.own ? (tape.start(false), true) : await ear.start(true); asking = false;
      if (ok) { allow.done(); ear.idle = Date.now(); if (!tape.on) ear.open(); sync(); } else { R.wake(); intro.start(); } // no microphone: the same show from the click
    });
    // Somebody who allowed the microphone before finds him asleep, ready for the clap.
    if (kept() && !scrollY) { let tries = 0; const on = setInterval(() => { if (ear.on || tape.on) { if (!R.open && !intro.on && performance.now() - busyAt > 900) R.sleep(); } else if (++tries < 40) return; clearInterval(on); }, 100); }
  }
  remote = initTV({ R, goTo: R.goTo, tap: R.tap, look: (x, y) => R.look(x, y), sheet, show, say: send, end: () => skills.end(), choices, language });
  R.close = () => show(false); state(); resume();
}
