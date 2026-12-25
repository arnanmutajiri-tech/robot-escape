// Music plays in YouTube's own player, inside the page. If a song is blocked where the visitor lives, the next one plays.
import { SONGS } from './songs.js';
export const styleOf = (t) => [[/\brap\b|hip.?hop|\bwrap\b/, 'rap'], [/afro ?beats?|naija|nigerian/, 'afrobeats'], [/ama ?piano|\bpiano (music|songs?)|^piano$/, 'amapiano'], [/rwanda|kinyarwanda|kigali/, 'rwandan'], [/gospel|worship|church|praise/, 'gospel'], [/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/, 'R and B'], [/reggae|dance ?hall|jamaica/, 'reggae'], [/chill|lo.?fi|study|relax|calm music|focus/, 'chill'], [/\bpop\b/, 'pop'], [/\brock\b(?! (on|sign))/, 'rock']].find(([r]) => r.test(t))?.[1];

/* ---------- finding a song by name ---------- */
// What speech recognition tends to write for names it does not know.
const HEARD = [[/\b(maddie|medi|meddie|maddy|mehdi|mary|betty) ?$/, 'meddy'], [/bruce melod(y|ies)/, 'bruce melodie'], [/\b(m?boni|bonnie|bony|m ?bonyi|imbonyi|mbonye)\b/, 'mbonyi'], [/chris (easy|eazy|izi)/, 'chriss eazy'], [/\b(yvonne|ivan|evan) (buravan|bravan|bra van)/, 'yvan buravan'], [/whiz ?kid|wiz kid/, 'wizkid'], [/bernard? boy|burner boy/, 'burna boy'], [/\b(tyler|taila)\b/, 'tyla'], [/\btems|times$/, 'tems'], [/two ?pac|tupac/, '2pac'], [/fifty cent/, '50 cent'], [/jeru?salem\b/, 'jerusalema'], [/ed sharon|ed sheran/, 'ed sheeran'], [/the week ?end\b/, 'the weeknd'], [/beyonce/, 'beyonce']];
const plain = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').replace(/&/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const words = (t) => plain(t).split(' ').filter((w) => w && !/^(the|a|an|and|by|of|song|songs|music|from|with|ft|feat|please|now|me|some|any)$/.test(w));
const near = (a, b) => { // the same word, allowing one wrong letter in longer ones
  if (a === b) return true; if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (a[i] === b[i] && i < a.length) i++; let x = a.length - 1, y = b.length - 1; while (x >= i && y >= i && a[x] === b[y]) { x--; y--; } return x - i < 1 && y - i < 1;
};
const ALL = Object.entries(SONGS).flatMap(([style, l]) => l.map(([id, artist, title, named]) => ({ id, artist, title, style, named, a: words(artist), t: words(title) })));
const has = (list, w) => list.some((x) => near(x, w));
// Returns the song asked for, or one by the artist asked for, or nothing.
export const find = (ask) => search(ask) ?? (/\bby\b|\bsongs?\b/.test(plain(ask)) ? search(plain(ask).replace(/\b(rap|afro ?beats?|amapiano|gospel|pop|reggae|rock|rwandan|hip ?hop|worship)\b/g, '')) : null);
function search(ask) {
  let q = plain(ask); for (const [re, to] of HEARD) q = q.replace(re, to); q = words(q); if (!q.length) return null;
  let best = null, top = 0;
  for (const s of ALL) {
    const hit = q.filter((w) => has(s.t, w)).length, by = q.filter((w) => !has(s.t, w) && has(s.a, w)).length, got = s.t.filter((w) => has(q, w)).length / (s.t.length || 1);
    if (!hit || got < .6 || (hit + by) / q.length < .74) continue;
    const score = got * 2 + (hit + by) / q.length + by * .5; if (score > top) { top = score; best = s; }
  }
  if (best) return best;
  const who = ALL.filter((s) => q.every((w) => has(s.a, w)) && (q.length > 1 || s.a.length < 3 || q[0].length > 5)); if (!who.length) return null;
  const safe = who.filter((s) => !s.named), l = safe.length ? safe : who; return l[Math.floor(Math.random() * l.length)];
}

// What to type into Spotify: the proper name when we know the song, the visitor's own words otherwise.
export const label = (ask) => { const s = find(ask), q = words(ask); return s && s.t.some((w) => has(q, w)) ? `${s.artist} ${s.title}` : ask; };

/* ---------- any other song ---------- */
// Our own small server function asks YouTube (site/api/song.mjs). Answers are kept on the device for 30 days, YouTube's
// limit, so the same song never costs a second search. Gives the songs, or 'limit' when today's searches are used up, or nothing.
const KEPT = 'max-songs', MONTH = 30 * 864e5;
export async function lookup(ask) {
  const q = ask.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().slice(0, 80).trim(); if (!q) return null;
  let kept = {}; try { kept = JSON.parse(localStorage.getItem(KEPT)) ?? {}; } catch { /* storage is off */ }
  for (const k in kept) if (Date.now() - kept[k].at > MONTH) delete kept[k];
  if (kept[q]) return kept[q].songs;
  try {
    const r = await fetch(`/api/song?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout?.(8000) }), d = await r.json();
    if (d.error === 'limit') return 'limit'; if (!d.songs?.length) return null;
    kept[q] = { at: Date.now(), songs: d.songs }; const all = Object.entries(kept).sort((a, b) => b[1].at - a[1].at).slice(0, 60);
    try { localStorage.setItem(KEPT, JSON.stringify(Object.fromEntries(all))); } catch { /* storage is off */ }
    return d.songs;
  } catch { return null; }
}

/* ---------- the player ---------- */
// One player is kept for the whole visit. Where a browser wants a press on play first (iPhones), one press is
// enough and later songs start by themselves.
const HOST = 'https://www.youtube-nocookie.com';
export function player(box, title, tap) {
  let frame, up = false, on = false, style = '', now = null, bag = [], loud = 80, tries = 0, late = 0, playing = false, spare = [], still = false;
  const post = (func, args = []) => (up || func === 'addEventListener') && frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), HOST);
  const draw = () => {
    if (!bag.length) { bag = ALL.filter((s) => !s.named && (style ? s.style === style : s.style !== 'chill')); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (bag.length > 1 && bag.at(-1) === now) bag.reverse(); }
    return bag.pop();
  };
  // Chrome only lets a song start after one click somewhere on the page. iPhones want the press on the player itself.
  const cold = () => navigator.userActivation?.hasBeenActive === false;
  const hint = (t) => { tap.textContent = t; tap.hidden = false; };
  const watch = () => { clearTimeout(late); tap.hidden = true; playing = false; if (cold()) return hint('Click anywhere and it starts.'); late = setTimeout(() => { if (on && !playing) hint('Your browser wants you to press play once. After that, songs start by themselves.'); }, 4500); };
  for (const ev of ['pointerup', 'keyup']) addEventListener(ev, () => { if (on && !playing && !tap.hidden) { post('playVideo'); post('setVolume', [loud]); } });
  const p = {
    get on() { return on; }, cold,
    // Really sounding now, and paused by Max to hear somebody.
    get sounding() { return on && playing; }, get held() { return on && still; },
    hold() { if (on && !still) { still = true; post('pauseVideo'); } },
    resume() { if (!on || !still) return; still = false; watch(); post('playVideo'); },
    pick(s) { if (style !== (s || '')) { style = s || ''; bag = []; } tries = 0; return draw(); },
    // Several finds for one request: the first plays, the others step in if it is blocked where the visitor lives.
    found([song, ...others]) { p.pick(''); p.start(song); spare = others; return song; },
    start(song = draw()) {
      spare = [];
      now = song; on = true; still = false; if (!style) bag = []; title.textContent = `${song.artist}, ${song.title}`; box.hidden = false; watch();
      if (frame && up) { post('loadVideoById', [song.id]); post('setVolume', [loud]); frame.title = `YouTube player: ${song.title}`; return song; }
      frame?.remove(); up = false; const f = frame = document.createElement('iframe'); f.title = `YouTube player: ${song.title}`; f.allow = 'autoplay; encrypted-media; fullscreen'; f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.addEventListener('load', () => { if (f !== frame) return; f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), HOST); post('addEventListener', ['onError']); post('addEventListener', ['onStateChange']); });
      f.src = `${HOST}/embed/${song.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
      box.querySelector('.tv').append(f); return song;
    },
    next() { return p.start(draw()); },
    stop() { if (!on) return; on = still = playing = false; clearTimeout(late); if (up) post('stopVideo'); else { frame?.remove(); frame = null; } box.hidden = true; },
    volume(v) { if (v !== loud) { loud = v; post('setVolume', [v]); } },
  };
  addEventListener('message', (e) => {
    if (!frame || e.origin !== HOST || e.source !== frame.contentWindow) return;
    let d; try { d = JSON.parse(e.data); } catch { return; }
    if (d.event === 'onReady') { up = true; post('setVolume', [loud]); if (on) post('playVideo'); else post('stopVideo'); }
    if (!on) return;
    const s = d.event === 'onStateChange' ? d.info : d.event === 'infoDelivery' ? d.info?.playerState : undefined;
    if (s === 2) playing = false;
    if (s === 1 && still && d.event === 'onStateChange') still = false; // the visitor pressed play
    if (s === 1) { playing = true; tries = 0; clearTimeout(late); tap.hidden = true; }
    if (d.event === 'onError' && spare.length) { const l = spare.slice(1); p.start(spare[0]); spare = l; }
    else if ((d.event === 'onError' && tries++ < 5) || (d.event === 'onStateChange' && s === 0)) p.next();
  });
  return p;
}
