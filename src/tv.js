// Max on a television: everything with the arrows, OK and Back of the remote, and big letters (the ".tele" part of style.css).
// A television is known by its browser's name, or by Android without a touch screen. Some browsers pretend to be a
// computer: for those there is the address /tv.
import { BOARD, TV as T } from './tvdata.js';
const nav = globalThis.navigator, ua = nav?.userAgent ?? '', noTouch = !nav?.maxTouchPoints, page = globalThis.location, here = nav?.platform ?? '';
const asked = page ? /^\/tv(?:max)?\/?$/.test(page.pathname) || /[?&]tv\b(?!=0)/.test(page.search) : false;
// A box or television dressed up as a computer: Linux on a phone's processor or graphics, without touch.
const maybe = !!page && !/CrOS|iPhone|iPad|Mobile|Windows/.test(ua) && (/Linux/.test(ua) && noTouch || /Android/.test(ua) && screen.width > screen.height);
const chip = () => { try { const c = document.createElement('canvas').getContext('webgl'), x = c?.getExtension('WEBGL_debug_renderer_info'), n = x ? c.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; c?.getExtension('WEBGL_lose_context')?.loseContext(); return !c || /mali|adreno|powervr|videocore|vivante/i.test(n); } catch { return false; } };
// If the 3D scene did not survive its first seconds here, the next visits get the light one for a week.
const KEY = 'max-heavy', stuck = () => { try { const t = +localStorage.getItem(KEY); return t > 0 && Date.now() - t < 6048e5; } catch { return false; } };
export function watch() {
  if (!maybe) return; const clear = () => { try { localStorage.removeItem(KEY); } catch { /* private mode */ } };
  try { localStorage.setItem(KEY, Date.now()); } catch { return; }
  let n = 0, last = 0; const tick = (t) => { if (t - last < 120) n++; last = t; if (n < 90) requestAnimationFrame(tick); else clear(); }; requestAnimationFrame(tick);
  addEventListener('pagehide', () => { if (performance.now() < 4000) clear(); });
}
export const tv = asked || /smart-?_? ?tv|hbbtv|web0s|netcast|googletv|android ?tv|aquos|bravia|\baft[a-z]\w*|vidaa|vewd|opera tv|nettv|tv ?bro|browsehere|\broku\b|crkey/i.test(ua) || noTouch && /android|tizen|\btv\b/i.test(ua) || maybe && (stuck() || noTouch && (/arm|aarch/i.test(here) || chip()));
const $ = (q) => document.querySelector(q), root = globalThis.document?.documentElement;
if (tv) root.classList.add('tele');

const SIDE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], Left: [-1, 0], Right: [1, 0], Up: [0, -1], Down: [0, 1] }, CODE = { 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown', 13: 'Enter' };
const BACK = /^(?:Escape|GoBack|BrowserBack|XF86Back|Back)$/, BACKS = [461, 10009, 166];
const seen = (e) => e && !e.closest('[hidden],[inert]') && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .05;
const STOPS = [0, 1.7, 3, 5]; // the four scenes

// o: R (the robot), goTo, tap (a knock), look (where his eyes go), sheet, show, say (an order), end (leaves a game or a story), language, mic
export function initTV(o) {
  if (!tv) return null;
  let follow = [], from = 0, typing = false, lastBack = 0;
  const { R } = o, l = () => o.language(), chat = $('#chat'), form = $('#ask'), pick = $('#pick');
  const board = document.createElement('div'); board.id = 'board'; chat.insertBefore(board, form);
  const keys = document.createElement('p'); keys.id = 'keys'; document.body.append(keys);
  const type = document.createElement('button'); type.type = 'button'; type.id = 'type'; $('#menu').before(type);
  type.addEventListener('click', () => { typing = !typing; root.classList.toggle('tvtype', typing); if (typing) $('#line').focus(); });
  const button = (t, f, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (c) b.className = c; b.addEventListener('click', f); return b; };
  const SIX = 5; // and the button for more
  function fill() {
    const all = BOARD[l()], some = Array.from({ length: Math.min(SIX, all.length) }, (_, i) => all[(from + i) % all.length]); board.lang = l();
    board.replaceChildren(...some.map((g) => button(g[0], () => { o.end(); follow = g.slice(1); o.choices(); o.say(g[0], true); })), button(T.more[l()], () => { from = (from + SIX) % all.length; fill(); board.lastChild.focus(); }, 'next'));
    type.textContent = T.type[l()]; keys.textContent = T.keys[l()];
  }
  fill();

  /* ---------- where the remote is ---------- */
  const layer = () => o.sheet.open ? 'sheet' : R.open ? 'chat' : 'home';
  const scene = () => { const u = scrollY / innerHeight; return STOPS.reduce((a, s, i) => Math.abs(s - u) < Math.abs(STOPS[a] - u) ? i : a, 0); };
  const list = () => [...(layer() === 'sheet' ? $('#sheet') : layer() === 'chat' ? chat : document.body).querySelectorAll('a[href],button,input,textarea,select,summary,[tabindex="0"]')].filter((e) => seen(e) && !e.disabled && !(layer() === 'home' && e.closest('#chat,#sheet,nav,footer,h1')));
  const first = () => { const all = list(), k = layer(); return k === 'chat' ? all.find((e) => e.closest('#board')) ?? all[0] : k === 'home' ? all.find((e) => e.id === 'palm') ?? all.find((e) => e.closest('.say.in')) ?? all.find((e) => e.id === 'talk') : all.find((e) => e.closest('.in-sheet')) ?? all[0]; };
  function focus(e) {
    if (!e) return; e.focus({ preventScroll: layer() === 'home' }); if (layer() !== 'home') e.scrollIntoView?.({ block: 'nearest' });
    const r = e.getBoundingClientRect(); o.look(r.left + r.width / 2, r.top + r.height / 2); // Max looks at what you are about to pick
  }
  function move([x, y]) {
    const now = document.activeElement, all = list(); if (!all.includes(now)) return focus(first());
    if (y && now.matches('#page>div') && (y > 0 ? now.scrollTop + now.clientHeight < now.scrollHeight - 2 : now.scrollTop > 2)) return void now.scrollBy(0, y * now.clientHeight * .6);
    const a = now.getBoundingClientRect(); let best = null, low = 1e9;
    for (const e of all) if (e !== now) {
      const b = e.getBoundingClientRect(), gap = x ? (x > 0 ? b.left - a.right : a.left - b.right) : (y > 0 ? b.top - a.bottom : a.top - b.bottom); if (gap < -6) continue;
      const off = x ? Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) : Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right)); if (x && off > 0 && layer() !== 'home') continue; // sideways stays on the line
      const n = Math.max(0, gap) + off * 2 + Math.abs(x ? (a.top + a.bottom - b.top - b.bottom) : (a.left - b.left)) * .05; if (n < low) { low = n; best = e; }
    }
    const pane = $('#sheet .in-sheet');
    if (layer() === 'sheet' && y) { // text between two buttons is not skipped
      const h = pane.clientHeight, b = best?.getBoundingClientRect(), far = !best || !best.closest('.in-sheet') || (y > 0 ? b.top - a.bottom : a.top - b.bottom) > h * .6, more = y > 0 ? pane.scrollTop + h < pane.scrollHeight - 4 : pane.scrollTop > 4;
      if (far && more) return void pane.scrollBy(0, y * h * .5);
    }
    if (best) focus(best);
  }
  function chapter(d) { const i = Math.max(0, Math.min(STOPS.length - 1, scene() + d)); if (i === scene()) return; document.activeElement?.blur(); o.goTo(STOPS[i], 1.8); if (i === 1) setTimeout(o.tap, 700); setTimeout(() => { if (layer() === 'home') focus(first()); }, 500); }
  // One step out: the panel, the writing line, the talk, then the first scene. False when there is nothing left to close.
  function back() {
    if (o.sheet.open) { o.sheet.close(); return true; }
    if (typing) { typing = false; root.classList.remove('tvtype'); focus(type); return true; }
    if (R.open) { o.show(false); return true; }
    if (scene()) { chapter(-3); return true; }
    return false;
  }
  addEventListener('keydown', (e) => {
    const k = SIDE[e.key] ? e.key : CODE[e.keyCode] ?? e.key, t = e.target, text = t.matches?.('input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea');
    if (BACK.test(k) || BACKS.includes(e.keyCode) || k === 'Backspace' && !text) { if (e.cancelBubble) { lastBack = Date.now(); return; } /* the panel closed itself */ if (Date.now() - lastBack < 350) return e.preventDefault(); if (back()) { lastBack = Date.now(); e.preventDefault(); e.stopImmediatePropagation(); } return; }
    if (k === 'Enter' && t === $('#palm')) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) R.auto = true; return; } // a remote cannot hold a button on every television
    if (k === 'Enter' && (t === document.body || !seen(t))) { e.preventDefault(); const f = first(); focus(f); if (layer() === 'home') f?.click(); return; }
    const s = SIDE[k]; if (!s) return;
    if (text && s[0] && t.value) return; // inside a line of text
    if (t.matches?.('select') && s[0]) { e.preventDefault(); t.selectedIndex = Math.max(0, Math.min(t.length - 1, t.selectedIndex + s[0])); return void t.dispatchEvent(new Event('change', { bubbles: true })); }
    e.preventDefault(); if (layer() === 'home' && s[1]) return chapter(s[1]); move(s);
  }, true);
  // The Back button of most televisions is the browser's own "one page back": a step to spare, so it closes what is open instead.
  let spare = false; const guard = () => { if (!spare && (layer() !== 'home' || scene())) { spare = true; history.pushState({ max: 1 }, ''); } };
  addEventListener('popstate', () => { spare = false; if (Date.now() - lastBack < 350) return; lastBack = Date.now(); if (back()) guard(); else history.back(); });
  // The remote is never lost: when what it was on goes away, it lands on the next best thing.
  let was = '';
  setInterval(() => {
    if (document.hidden) return; const k = layer(), a = document.activeElement; guard();
    if (k !== was) { was = k; if (k === 'chat') { typing = false; root.classList.remove('tvtype'); } if (k !== 'sheet' || !a?.closest?.('.in-sheet')) focus(first()); } else if (a === document.body || a?.tagName === 'IFRAME' || !seen(a)) { if (k === 'home' && root.classList.contains('lenis-scrolling')) return; focus(first()); }
    if (board.lang !== l()) fill(); document.querySelectorAll('iframe').forEach((f) => { f.tabIndex = -1; });
  }, 250);
  // Speaking only where there really is a microphone.
  $('#mic').hidden = true; root.classList.add('nomic'); setTimeout(() => { navigator.mediaDevices?.enumerateDevices?.().then((d) => { if (d.some((x) => x.kind === 'audioinput')) { $('#mic').hidden = false; root.classList.remove('nomic'); } }).catch(() => {}); }, 4000); // not during the start
  return {
    get follow() { return follow; },
    typed() { follow = []; if (typing) { typing = false; root.classList.remove('tvtype'); focus(first()); } },
    offer() { if (!follow.length || !pick.hidden) return; o.choices(follow.map((t) => [t, () => o.say(t, true)])); if (document.activeElement?.closest?.('#board')) focus(pick.querySelector('button')); },
  };
}
