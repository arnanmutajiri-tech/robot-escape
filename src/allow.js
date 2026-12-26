// The browser's own microphone question: a short reminder while it is open, and the way back for somebody who refused.
// People who have already allowed the microphone never see any of this.
const ua = navigator.userAgent, apple = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const home = navigator.standalone || matchMedia('(display-mode: standalone)').matches, where = !apple ? 'other' : home ? 'home' : /CriOS|FxiOS|EdgiOS/.test(ua) ? 'app' : 'safari';
const ASK = { en: 'Tap Allow, and we can talk.', fr: 'Touche Autoriser, et on pourra parler.', it: 'Tocca Consenti, e possiamo parlare.', rw: 'Kanda Allow, tuganire.', zh: '点“允许”，我们就能说话了。' };
const HOW = {
  safari: { en: 'To turn it on: tap Speak again, then Allow. If nothing comes up, open the page menu next to the address, then Website Settings, then Microphone, and choose Allow.', fr: "Pour l'activer : touche encore Speak, puis Autoriser. Si rien ne s'affiche, ouvre le menu de la page à côté de l'adresse, puis Réglages du site web, Micro, Autoriser.", it: "Per attivarlo: tocca di nuovo Speak, poi Consenti. Se non appare nulla, apri il menu della pagina accanto all'indirizzo, poi Impostazioni sito web, Microfono, Consenti.", rw: 'Kugira ngo uyifungure: ongera ukande Speak, hanyuma ukande Allow. Nibyanga, fungura menu iri iruhande rwa aderesi, Website Settings, Microphone, uhitemo Allow.', zh: '开启方法：再点一次 Speak，然后点“允许”。如果没有弹出提示，请打开地址旁的页面菜单，选“网站设置”，再把“麦克风”设为“允许”。' },
  home: { en: 'To turn it on: tap Speak again, then Allow. If nothing comes up, close me completely and open me again.', fr: "Pour l'activer : touche encore Speak, puis Autoriser. Si rien ne s'affiche, ferme-moi complètement et rouvre-moi.", it: 'Per attivarlo: tocca di nuovo Speak, poi Consenti. Se non appare nulla, chiudimi del tutto e riaprimi.', rw: 'Kugira ngo uyifungure: ongera ukande Speak, hanyuma ukande Allow. Nibyanga, mfunga neza maze wongere umfungure.', zh: '开启方法：再点一次 Speak，然后点“允许”。如果没有弹出提示，请完全关闭我，再重新打开。' },
  app: { en: "To turn it on: tap Speak again, then Allow. If nothing comes up, open your iPhone's Settings, find this browser, and turn Microphone on.", fr: "Pour l'activer : touche encore Speak, puis Autoriser. Si rien ne s'affiche, ouvre les Réglages de l'iPhone, cherche ce navigateur et active Micro.", it: "Per attivarlo: tocca di nuovo Speak, poi Consenti. Se non appare nulla, apri le Impostazioni dell'iPhone, cerca questo browser e attiva Microfono.", rw: 'Kugira ngo uyifungure: ongera ukande Speak, hanyuma ukande Allow. Nibyanga, fungura Settings za iPhone, ushake iyi browser, ufungure Microphone.', zh: '开启方法：再点一次 Speak，然后点“允许”。如果没有弹出提示，请打开 iPhone 的“设置”，找到这个浏览器，打开“麦克风”。' },
  other: { en: 'To turn it on: open the small icon next to the address, set Microphone to Allow, then press Speak again.', fr: "Pour l'activer : ouvre la petite icône à côté de l'adresse, mets Micro sur Autoriser, puis appuie encore sur Speak.", it: "Per attivarlo: apri la piccola icona accanto all'indirizzo, imposta Microfono su Consenti, poi premi di nuovo Speak.", rw: 'Kugira ngo uyifungure: fungura akamenyetso gato kari iruhande rwa aderesi, ushyire Microphone kuri Allow, hanyuma wongere ukande Speak.', zh: '开启方法：点地址旁的小图标，把“麦克风”设为“允许”，然后再按 Speak。' },
};
let state = '', heard = false; // heard: the microphone has worked during this visit
const line = document.querySelector('#allow'), put = (t) => { line.textContent = t; line.hidden = !t; };
let timer = 0, lang = () => 'en';
export const allow = {
  begin(language, changed) {
    lang = language;
    navigator.permissions?.query({ name: 'microphone' }).then((p) => { state = p.state; const f = () => { state = p.state; if (state === 'granted') allow.done(); changed(); }; p.addEventListener?.('change', f); changed(); }).catch(() => {});
  },
  get needed() { return state === 'prompt' && !heard; },
  // The browser is about to be asked for the microphone. If it answers at once, nothing is shown.
  ask() { clearTimeout(timer); if (heard || state === 'granted' || state === 'denied') return; timer = setTimeout(() => put(ASK[lang()]), 350); },
  done() { clearTimeout(timer); heard = true; put(''); },
  refused() { clearTimeout(timer); heard = false; put(HOW[where][lang()]); },
  note(t) { clearTimeout(timer); put(t); },
  clear() { clearTimeout(timer); put(''); },
};
