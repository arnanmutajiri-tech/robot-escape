// The small television page: Max's own answers and recordings behind a few buttons, in the plainest code there is,
// so that it opens on any television. The full Max is one button away; if he stops there, this page says at which step.
(function () {
  var $ = function (i) { return document.getElementById(i); }, said = $('said'), you = $('you'), list = $('list'), langs = $('langs'), note = $('note'), a = $('a'), b = $('b');
  var LANGS = [['en', 'English'], ['rw', 'Kinyarwanda'], ['fr', 'Français'], ['it', 'Italiano'], ['zh', '中文']];
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  var lang = get('max-tv-lang') || 'en', data = null, page = 0, turn = 0, sound = null, turns = {}, out = false, V = (document.querySelector('script[src*="tv.js"]').src.split('?')[1] || '');
  // Loaded again and again: something here is still too much for this television, so the pictures go and the numbers show.
  var loads = [], now = Date.now(); try { loads = JSON.parse(get('max-loads-0') || '[]').filter(function (t) { return now - t < 15000 && t <= now; }); } catch (e) { /* damaged */ }
  loads.push(now); set('max-loads-0', JSON.stringify(loads.slice(-9))); var plain = loads.length > 3; if (plain) { a.parentNode.removeChild(a); b.parentNode.removeChild(b); }
  function pic(n) { if (plain) return; var u = '/img/tv/' + n + '.webp'; if (b.getAttribute('src') === u) return; b.onload = function () { b.style.display = 'block'; a.src = u; }; b.src = u; }
  function button(box, t, f, c) { var e = document.createElement('button'); e.type = 'button'; e.className = c || ''; e.appendChild(document.createTextNode(t)); e.onclick = f; box.appendChild(e); return e; }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function show(t) { said.className = t.length > 90 || /[\u4e00-\u9fff]{30}/.test(t) ? 'long' : ''; said.textContent = t; }
  function play(id, done) {
    var over = false, end = function () { if (!over) { over = true; done(); } };
    try { if (!sound) sound = new Audio(); sound.onended = end; sound.onerror = end; sound.src = '/voice/' + id + '.mp3'; var p = sound.play(); if (p && p.catch) p.catch(function () { setTimeout(end, 1800); }); } catch (e) { setTimeout(end, 1800); }
  }
  // lines: [the words, the recordings] one after the other
  function say(lines, asked, then) {
    var me = ++turn, i = 0, k = 0; if (sound) try { sound.pause(); } catch (e) { /* nothing was playing */ }
    you.textContent = asked ? data.ui.ask + asked : ''; pic('say');
    (function next() {
      if (me !== turn) return; if (i >= lines.length) { if (!out) pic('front'); if (then) then(); return; }
      if (!k) show(lines[i][0]); var id = lines[i][1][k]; if (++k >= lines[i][1].length) { k = 0; i++; } play(id, next);
    })();
  }
  function pick(it, i) {
    if (it.do === 'glass') return glass(it); out = false; var n = turns[lang + i] = ((turns[lang + i] === undefined ? Math.floor(Math.random() * it.all.length) : turns[lang + i] + 1)) % it.all.length, e = it.all[n]; say(e.s, it.t);
    follow = []; if (e.a) follow.push([it.show, function () { say([e.a], it.show); }]); if (it.more) follow.push([it.more, function () { pick(it, i); }]); if (follow.length) menu(0);
  }
  function glass(it) {
    var me = ++turn, l = ['crack', 'crack2', 'crack3', 'out']; you.textContent = data.ui.ask + it.t; show(''); out = true;
    (function next(i) { if (me !== turn) return; pic(l[i]); if (i < 3) setTimeout(function () { next(i + 1); }, 1100); })(0); follow = []; menu(0);
  }
  var follow = [], SIX = 5;
  function menu(at) {
    clear(list); var all = data.items, n, i;
    if (follow.length) { for (i = 0; i < follow.length; i++) button(list, follow[i][0], follow[i][1]); button(list, data.ui.more, function () { follow = []; menu(0); }, 'gold'); }
    else {
      for (n = 0; n < Math.min(SIX, all.length); n++) (function (i) { button(list, all[i].t, function () { pick(all[i], i); }); })((page + n) % all.length);
      if (all.length > SIX) button(list, data.ui.more, function () { page = (page + SIX) % all.length; menu(-1); });
      button(list, data.ui.full, full, 'gold');
    }
    var l = list.getElementsByTagName('button'); if (at !== null) l[at < 0 ? l.length - 2 : at].focus();
  }
  function full() { set('max-trail', 'open'); set('max-loads-tv', '[]'); if (sound) sound.pause(); note.textContent = '...'; setTimeout(function () { location.href = '/tvmax'; }, 60); }
  function speak(l) {
    lang = l; set('max-tv-lang', l); var x = new XMLHttpRequest(); x.open('GET', '/tv/' + l + '.json?' + V); x.onload = function () {
      if (x.status !== 200) return; data = JSON.parse(x.responseText); page = 0; follow = []; document.documentElement.lang = l; clear(langs);
      for (var i = 0; i < LANGS.length; i++) (function (g) { button(langs, g[1], function () { speak(g[0]); }, g[0] === l ? 'on' : ''); })(LANGS[i]);
      show(data.items[0].all[0].s[0][0]); you.textContent = ''; menu(0); var t = get('max-trail'); note.textContent = plain ? loads.length + ' loads · ' + about() : t && t !== 'ok' ? data.ui.slow + t + ' · ' + about() : data.ui.back;
    }; x.send();
  }
  function about() { var m = /Chrome\/(\d+)/.exec(navigator.userAgent); return 'Chrome ' + (m ? m[1] : '?') + ', ' + innerWidth + 'x' + innerHeight + ' x' + (window.devicePixelRatio || 1) + (navigator.deviceMemory ? ', ' + navigator.deviceMemory + ' GB' : ''); }
  // the remote: the nearest button in the direction of the arrow
  var CODE = { 37: [-1, 0], 38: [0, -1], 39: [1, 0], 40: [0, 1] };
  document.addEventListener('keydown', function (e) {
    var d = CODE[e.keyCode], now = document.activeElement, l = document.getElementsByTagName('button'), best = null, low = 1e9, i;
    if ((e.keyCode === 461 || e.keyCode === 10009 || e.keyCode === 27 || e.keyCode === 8) && data && follow.length) { e.preventDefault(); follow = []; menu(0); return; }
    if (!d || !l.length) return; e.preventDefault(); if (!now || now.tagName !== 'BUTTON') { l[0].focus(); return; }
    var p = now.getBoundingClientRect(); for (i = 0; i < l.length; i++) if (l[i] !== now) {
      var q = l[i].getBoundingClientRect(), gap = d[0] ? (d[0] > 0 ? q.left - p.right : p.left - q.right) : (d[1] > 0 ? q.top - p.bottom : p.top - q.bottom); if (gap < -4) continue;
      var off = d[0] ? Math.abs(q.top - p.top) * 9 : Math.max(0, Math.max(p.left, q.left) - Math.min(p.right, q.right)); if (gap + off < low) { low = gap + off; best = l[i]; }
    }
    if (best) best.focus();
  });
  // Until the full Max has run here, no offline copy works in the background: an older one could be what stops the television.
  if (get('max-trail') !== 'ok') try { navigator.serviceWorker.getRegistrations().then(function (r) { r.forEach(function (x) { x.unregister(); }); }, function () { /* not allowed here */ }); } catch (e) { /* none on this browser */ }
  // A television that has run the full Max before goes straight to him, but not when it has just come back from there.
  var back = false; try { back = sessionStorage.getItem('max-back') === '1'; } catch (e) { back = true; }
  if (get('max-trail') === 'ok' && !back && !plain) full(); else speak(lang);
})();
