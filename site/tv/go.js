// Runs before the big script. Known televisions go to their own small page at once. Any screen where the page keeps dying
// or loading again (a television that crashes on Max, and a browser that opens him again each time) goes there too.
(function () {
  var u = navigator.userAgent, full = /^\/tvmax/.test(location.pathname), now = Date.now(), l = [], small = function () { location.replace('/tv'); };
  if (!full && /smart-?_? ?tv|hbbtv|web0s|netcast|googletv|android ?tv|aquos|bravia|\baft[a-z]\w*|vidaa|vewd|opera tv|nettv|tv ?bro|browsehere|\broku\b|crkey/i.test(u)) return small();
  if (!full && (/iphone|ipad|ipod/i.test(u) || /android/i.test(u) && innerHeight > innerWidth)) return; // a phone
  try {
    var k = full ? 'max-loads-tv' : 'max-loads', heavy = +localStorage.getItem('max-heavy');
    if (!full && heavy < 0 && now + heavy < 6048e5) return small(); // it kept dying here during the last week
    l = JSON.parse(localStorage.getItem(k) || '[]').filter(function (t) { return now - t < 15000 && t <= now; }); l.push(now);
    if (l.length >= (full ? 2 : 4)) { localStorage.removeItem(k); if (!full) localStorage.setItem('max-heavy', -now); return small(); }
    localStorage.setItem(k, JSON.stringify(l));
  } catch (e) { /* private mode */ }
})();
