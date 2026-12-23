// Official uploads, played in YouTube's own player. If one is blocked where the visitor lives, the next one plays.
const LIST = {
  rap: [['fPO76Jlnz6c', "Coolio, Gangsta's Paradise"], ['2zNSgSzhBfM', "Macklemore & Ryan Lewis, Can't Hold Us"], ['i58IH2D8sWQ', 'Lecrae, Blessings'], ['fnlJw9H0xAM', 'NF, The Search'], ['VrurenhpPxE', "K'naan, Wavin' Flag"], ['3JcmQONgXJM', "Will Smith, Gettin' Jiggy Wit It"], ['IwBS6QGsH_4', 'Will Smith, Miami'], ['Jv8IqJm6q7w', "Lecrae, I'll Find You"], ['ZZjrSOaCHxA', 'Riderman, Warikiniraga']],
  afrobeats: [['CQLsdm1ZYAw', 'Rema, Calm Down'], ['D-YDEyuDxWU', 'CKay, Love Nwantiti'], ['crtQSTYWtqE', 'Ayra Starr, Rush'], ['OSBan_sH_b8', 'Davido, Unavailable'], ['Ecl8Aod0Tl0', 'Burna Boy, On The Low'], ['pekzpzNCNDQ', 'Fireboy DML and Ed Sheeran, Peru']],
  amapiano: [['fCZVL_8D048', 'Master KG, Jerusalema'], ['XoiOOiuH8iI', 'Tyla, Water'], ['WvxADzZMkEI', 'Uncle Waffles, Tanzania'], ['Uf05LcydF7o', 'Kabza De Small, Sponono'], ['oQKKCXXRcKE', 'Focalistic and Davido, Ke Star']],
  rwandan: [['GYQ1I0-TcTI', 'Meddy, Slowly'], ['WrIZRfv7n78', 'The Ben, Naremeye'], ['2vDsy_5nQ7g', 'Bruce Melodie, Katerina'], ['ojFQLTLVG3c', "Bruce Melodie and Shaggy, When She's Around"], ['nn8WTBH1OdQ', 'Element Eleéeh, Kashe'], ['lUHcnoIA43s', 'Yvan Buravan, Gusaakaara'], ['7NxPIduCBQs', 'Chriss Eazy, Inana']],
  gospel: [['v5nfmtFzvvk', 'Israel Mbonyi, Nina Siri'], ['xlSxTvUiJgw', 'Israel Mbonyi, Baho'], ['Z8SPwT3nQZ8', 'Kirk Franklin, I Smile'], ['mC-zw0zCCtg', 'Elevation Worship and Maverick City, Jireh']],
  pop: [['ZbZSe6N_BXs', 'Pharrell Williams, Happy'], ['OPf0YbXqDm0', 'Mark Ronson and Bruno Mars, Uptown Funk'], ['JGwWNGJdvx8', 'Ed Sheeran, Shape of You'], ['4NRXx6U8ABQ', 'The Weeknd, Blinding Lights'], ['QtXby3twMmI', 'Coldplay, Adventure of a Lifetime'], ['N000qglmmY0', 'Dua Lipa, Levitating']],
  'R and B': [['rywUS-ohqeE', 'Alicia Keys, No One'], ['450p7goxZqg', 'John Legend, All of Me'], ['vBy7FaapGRo', 'Daniel Caesar and H.E.R., Best Part'], ['x3bfa3DZ8JM', 'Khalid, Better'], ['Ju8Hr50Ckwk', "Alicia Keys, If I Ain't Got You"]],
  reggae: [['HNBCVM4KbUM', 'Bob Marley, Three Little Birds'], ['1ti2YCFgCoI', 'Bob Marley, Could You Be Loved'], ['-SvridcLD-I', 'Inner Circle, Sweat'], ['p8HoEvDh70Y', 'Koffee, Toast'], ['LfeIfiiBTfY', 'Chronixx, Here Comes Trouble']],
  chill: [['lTRiuFIWV54', 'Lofi Girl, 1 A.M Study Session'], ['wAPCSnAhhC8', 'Lofi Girl, 2 A.M Study Session'], ['BTYAsjAVa3I', 'Lofi Girl, 3 A.M Study Session'], ['TURbeWK2wwg', 'Lofi Girl, 4 A.M Study Session']],
};
export const styleOf = (t) => [[/\brap\b|hip.?hop|\bwrap\b/, 'rap'], [/afro ?beats?|naija|nigerian/, 'afrobeats'], [/ama ?piano|\bpiano (music|songs?)|^piano$/, 'amapiano'], [/rwanda|kinyarwanda|kigali/, 'rwandan'], [/gospel|worship|church|praise/, 'gospel'], [/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/, 'R and B'], [/reggae|dance ?hall|jamaica/, 'reggae'], [/chill|lo.?fi|study|relax|calm music|focus/, 'chill'], [/\bpop\b/, 'pop']].find(([r]) => r.test(t))?.[1];

export function player(box, title) {
  let frame, style = '', at = -1, bag = [], loud = 80, tries = 0;
  const post = (func, args = []) => frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), 'https://www.youtube-nocookie.com');
  const draw = () => { if (!bag.length) { bag = (style ? LIST[style] : Object.values(LIST).flat()).slice(); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (bag.at(-1)[0] === at) bag.reverse(); } return bag.pop(); };
  const p = {
    get on() { return !!frame; },
    pick(s) { style = s || ''; bag = []; tries = 0; return p.line = draw(); },
    start(song = draw()) {
      at = song[0]; p.stop(); frame = document.createElement('iframe'); frame.title = `YouTube player: ${song[1]}`; frame.allow = 'autoplay; encrypted-media; fullscreen'; frame.referrerPolicy = 'strict-origin-when-cross-origin';
      const f = frame; f.addEventListener('load', () => { if (f !== frame) return; f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), 'https://www.youtube-nocookie.com'); post('addEventListener', ['onError']); post('addEventListener', ['onStateChange']); post('setVolume', [loud]); });
      frame.src = `https://www.youtube-nocookie.com/embed/${song[0]}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
      title.textContent = song[1]; box.querySelector('.tv').append(frame); box.hidden = false; return song;
    },
    next() { return p.start(draw()); },
    stop() { frame?.remove(); frame = null; box.hidden = true; },
    volume(v) { if (v !== loud) { loud = v; post('setVolume', [v]); } },
  };
  addEventListener('message', (e) => {
    if (!frame || e.origin !== 'https://www.youtube-nocookie.com' || e.source !== frame.contentWindow) return;
    let d; try { d = JSON.parse(e.data); } catch { return; }
    if (d.event === 'onReady') post('setVolume', [loud]);
    if (d.event === 'onStateChange' && d.info === 1) tries = 0;
    if ((d.event === 'onError' && tries++ < 5) || (d.event === 'onStateChange' && d.info === 0)) p.next();
  });
  return p;
}
