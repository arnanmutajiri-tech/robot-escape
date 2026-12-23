// Works sums out for real: words and signs become tokens, and a small parser reads them in the usual order
// (brackets, powers, times and divide, plus and minus). Nothing is looked up and nothing is run as code.
// Numbers are exact fractions as long as possible, so a third stays a third.

/* ---------- numbers ---------- */
const abs = (x) => (x < 0n ? -x : x), gcd = (a, b) => { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a || 1n; };
const Q = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const F = (f) => { if (!Number.isFinite(f)) throw new Error('big'); return { f }; };
export const val = (a) => { if (a.f !== undefined) return a.f; const big = Math.max(a.n.toString().length, a.d.toString().length) > 300 ? BigInt(10) ** BigInt(Math.max(0, a.d.toString().length - 20)) : 1n; return Number(a.n / big) / Number(a.d / big); };
const near = (a) => a.f !== undefined, zero = (a) => (near(a) ? a.f === 0 : a.n === 0n);
const add = (a, b) => (near(a) || near(b) ? F(val(a) + val(b)) : Q(a.n * b.d + b.n * a.d, a.d * b.d));
const mul = (a, b) => (near(a) || near(b) ? F(val(a) * val(b)) : Q(a.n * b.n, a.d * b.d));
const neg = (a) => (near(a) ? F(-a.f) : { n: -a.n, d: a.d });
const div = (a, b) => { if (zero(b)) throw new Error('zero'); return near(a) || near(b) ? F(val(a) / val(b)) : Q(a.n * b.d, a.d * b.n); };
export const read = (s) => { const [i, f = ''] = s.split('.'); return Q(BigInt((i || '0') + f), 10n ** BigInt(f.length)); };
const rootOf = (x, k) => { let r = BigInt(Math.round(Math.pow(Number(x), 1 / k))); for (const c of [r - 1n, r, r + 1n]) if (c >= 0n && c ** BigInt(k) === x) return c; return null; };
const root = (a, k = 2) => {
  if (val(a) < 0) { if (k % 2) return neg(root(neg(a), k)); throw new Error('negative'); }
  if (!near(a)) { const n = rootOf(a.n, k), d = rootOf(a.d, k); if (n !== null && d !== null) return Q(n, d); } return F(Math.pow(val(a), 1 / k));
};
const pow = (a, b) => {
  if (!near(b) && b.d === 1n && !near(a)) {
    const e = Number(b.n); if (Math.abs(e) > 2000 || (a.n.toString().length + a.d.toString().length) * Math.abs(e) > 4000) throw new Error('big');
    if (e < 0) return div(Q(1n), Q(a.n ** BigInt(-e), a.d ** BigInt(-e))); return Q(a.n ** BigInt(e), a.d ** BigInt(e));
  }
  if (!near(b) && b.d <= 6n && b.d > 1n && !near(a)) return pow(root(a, Number(b.d)), Q(b.n));
  if (val(a) < 0) throw new Error('negative'); return F(Math.pow(val(a), val(b)));
};

/* ---------- expressions, also with an x in them: a list of [constant, x, x squared] ---------- */
const con = (a) => [a], O = Q(0n), I = Q(1n), trim = (p) => { p = p.slice(); while (p.length > 1 && zero(p.at(-1))) p.pop(); return p; };
const padd = (a, b, s = 1) => trim(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => add(a[i] ?? O, s < 0 ? neg(b[i] ?? O) : b[i] ?? O)));
const pmul = (a, b) => { const o = Array(a.length + b.length - 1).fill(O); a.forEach((x, i) => b.forEach((y, j) => { o[i + j] = add(o[i + j], mul(x, y)); })); if (o.length > 5) throw new Error('hard'); return trim(o); };
const one = (p) => { if (p.length > 1) throw new Error('hard'); return p[0]; };

// tokens: numbers, + - * / ^ ( ) = x, % , 'root' 'cbrt' '!' 'of' 'pi'
function tokens(s) {
  const out = []; s = s.replace(/\s+/g, ' ').trim();
  while (s) {
    const m = s.match(/^(\d+(?:\.\d+)?|\.\d+|[-+*/^()=x%!]|root|cbrt|of|pi|ans)(?: |(?=[^a-z])|(?<=[^a-z])|$)/); if (!m) return null;
    out.push(/^\.?\d/.test(m[1]) ? { v: read(m[1].replace(/^\./, '0.')) } : m[1]); s = s.slice(m[0].length).trim(); if (out.length > 160) return null;
  }
  return out;
}
function parse(ts, ans) {
  let i = 0, mixed = 0; const at = () => ts[i], eat = (t) => (ts[i] === t ? ++i : 0);
  const starts = (t) => t !== undefined && (typeof t === 'object' || ['(', 'x', 'root', 'cbrt', 'pi', 'ans'].includes(t));
  const sum = () => { let a = term(); while (at() === '+' || at() === '-') { const s = ts[i++] === '+' ? 1 : -1, b = term(); mixed |= 1; if (b.pct) { a = pmul(a, con(add(I, s < 0 ? neg(b.pct) : b.pct))); continue; } a = padd(a, b, s); } return a; };
  const term = () => {
    let a = power();
    for (;;) {
      if (eat('*') || eat('of')) { mixed |= 2; const b = power(); a = pmul(a, b); }
      else if (eat('/')) { mixed |= 2; const b = one(power()); if (zero(b)) throw new Error('zero'); a = a.map((c) => div(c, b)); }
      else if (starts(at()) && typeof at() !== 'object') a = pmul(a, power()); // 2x, 3(4 + 1)
      else return a;
    }
  };
  const power = () => { if (eat('-')) return power().map(neg); eat('+'); let a = post(); if (eat('^')) { const b = one(power()); if (a.length > 1) { const n = Number(b.n); if (b.f !== undefined || b.d !== 1n || n < 0 || n > 4) throw new Error('hard'); let o = con(I); for (let k = 0; k < n; k++) o = pmul(o, a); a = o; } else a = con(pow(a[0], b)); } return a; };
  const post = () => {
    let a = atom();
    for (;;) {
      if (at() === '%') { i++; const p = div(one(a), Q(100n)); a = con(p); if (!['*', 'of', '/', '^'].includes(at())) a.pct = p; }
      else if (eat('!')) { const n = one(a); if (near(n) || n.d !== 1n || n.n < 0n) throw new Error('hard'); if (n.n > 200n) throw new Error('big'); let r = 1n; for (let k = 2n; k <= n.n; k++) r *= k; a = con(Q(r)); }
      else return a;
    }
  };
  const atom = () => {
    const t = ts[i++]; if (t === undefined) throw new Error('end');
    if (typeof t === 'object') return con(t.v); if (t === 'x') return [O, I]; if (t === 'pi') return con(F(Math.PI)); if (t === 'ans') { if (!ans) throw new Error('end'); return con(ans); }
    if (t === '(') { const a = sum(); if (!eat(')') && i < ts.length) throw new Error('end'); return a; }
    if (t === 'root' || t === 'cbrt') { eat('of'); return con(root(one(power()), t === 'root' ? 2 : 3)); }
    throw new Error('end');
  };
  const left = sum(); let right = null; if (eat('=')) right = sum(); if (i < ts.length) throw new Error('end'); return { left, right, mixed: mixed === 3 && !ts.includes('(') };
}

/* ---------- words to signs ---------- */
const UNITS = { en: 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen', fr: 'zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize', it: 'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove', rw: 'zeru rimwe kabiri gatatu kane gatanu gatandatu karindwi umunani icyenda icumi' };
const TENS = { en: 'twenty thirty forty fifty sixty seventy eighty ninety', fr: 'vingt trente quarante cinquante soixante septante huitante nonante', it: 'venti trenta quaranta cinquanta sessanta settanta ottanta novanta', rw: 'makumyabiri mirongo-itatu mirongo-ine mirongo-itanu mirongo-itandatu mirongo-irindwi mirongo-inani mirongo-icyenda' };
const BIG = { en: { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 }, fr: { cent: 100, cents: 100, mille: 1e3, million: 1e6, millions: 1e6, milliard: 1e9, milliards: 1e9 }, it: { cento: 100, mille: 1e3, mila: 1e3, milione: 1e6, milioni: 1e6, miliardo: 1e9, miliardi: 1e9 }, rw: { ijana: 100, igihumbi: 1e3, miliyoni: 1e6 } };
const WORDS = {};
for (const l in UNITS) { const w = WORDS[l] = {}; UNITS[l].split(' ').forEach((x, i) => { w[x] = i; }); TENS[l].split(' ').forEach((x, i) => { w[x] = (i + 2) * 10; }); }
WORDS.fr.une = 1; Object.assign(WORDS.rw, { rumwe: 1, umwe: 1, kabili: 2, cumi: 10 });
{ const t = TENS.it.split(' '), u = UNITS.it.split(' '); t.forEach((x, i) => { for (let k = 1; k < 10; k++) WORDS.it[(k === 1 || k === 8 ? x.slice(0, -1) : x) + u[k]] = (i + 2) * 10 + k; }); }
// "twenty five", "three hundred and two", "two million" become figures.
function figures(t, l) {
  if (l === 'zh') return hanzi(t); if (l === 'fr') t = t.replace(/quatre[ -]vingts?/g, 'huitante').replace(/-/g, ' '); if (l === 'rw') t = t.replace(/mirongo (itatu|ine|itanu|itandatu|irindwi|inani|icyenda)/g, 'mirongo-$1');
  const w = WORDS[l], b = BIG[l], join = { en: 'and', fr: 'et', rw: 'na' }[l], out = []; let tot = 0, cur = 0, on = false, room = 0;
  const flush = () => { if (on) out.push(String(tot + cur)); tot = cur = 0; on = false; };
  const list = t.replace(/(\d)([a-z]{3,})/g, '$1 $2').split(' ');
  list.forEach((x, i) => {
    const y = l === 'en' ? x.replace(/^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-/, '') : x;
    if (y !== x) { if (on && room < 100) flush(); on = true; cur += w[x.split('-')[0]] + (w[y] ?? 0); room = 0; return; }
    if (Object.hasOwn(w, x)) { const n = w[x]; if (on && !(n < room || (l === 'fr' && room === 10 && n < 20 && [60, 80].includes(cur % 100)))) flush(); on = true; cur += n; room = n >= 20 || (l === 'fr' && n === 10) ? 10 : 0; return; }
    if (Object.hasOwn(b, x)) { const n = b[x]; if (!on && /^\d+(\.\d+)?$/.test(out.at(-1) ?? '')) { out.push(String(+out.pop() * n)); return; } on = true; if (n === 100) cur = (cur || 1) * 100; else { tot += (cur || 1) * n; cur = 0; } room = n === 100 ? 100 : n; return; }
    if (on && x === join && room && Object.hasOwn(w, list[i + 1] ?? '')) return;
    flush(); out.push(x);
  }); flush(); return out.join(' ').replace(/(\d+) (?:point|virgule|virgola) ((?:\d ?)+)/g, (_, a, c) => `${a}.${c.replace(/ /g, '')} `).replace(/\s+/g, ' ').trim();
}
function hanzi(t) {
  const D = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }, U = { 十: 10, 百: 100, 千: 1000 };
  return t.replace(/[零〇一二两三四五六七八九十百千万亿]+(点[零〇一二三四五六七八九]+)?/g, (m) => {
    const [i, f] = m.split('点'); let tot = 0, sec = 0, d = 0; if (!/[十百千万亿]/.test(i)) return [...i].map((c) => D[c]).join('') + (f ? `.${[...f].map((c) => D[c]).join('')}` : '');
    for (const c of i) if (c in D) d = D[c]; else if (c in U) { sec += (d || 1) * U[c]; d = 0; } else { tot = (tot + sec + d) * (c === '万' ? 1e4 : 1e8); sec = d = 0; } return String(tot + sec + d) + (f ? `.${[...f].map((c) => D[c]).join('')}` : '');
  });
}
const SIGNS = {
  en: [[/\b(?:one|1|a) half\b/g, '( 1 / 2 )'], [/\bhalf of\b/g, '( 1 / 2 ) of'], [/\b(\d+|a|an) (half|halves|thirds?|quarters?|fourths?|fifths?|sixths?|sevenths?|eighths?|ninths?|tenths?|hundredths?)\b/g, (_, n, k) => `( ${/\d/.test(n) ? n : 1} / ${{ hal: 2, thi: 3, qua: 4, fou: 4, fif: 5, six: 6, sev: 7, eig: 8, nin: 9, ten: 10, hun: 100 }[k.slice(0, 3)]} )`],
    [/\b(?:the )?sum of (.+?) and (.+)/g, '( $1 ) + ( $2 )'], [/\b(?:the )?product of (.+?) and (.+)/g, '( $1 ) * ( $2 )'], [/\b(?:the )?difference between (.+?) and (.+)/g, '( $1 ) - ( $2 )'], [/^add (.+?) (?:and|to) (.+)/, '( $1 ) + ( $2 )'], [/^subtract (.+?) from (.+)/, '( $2 ) - ( $1 )'], [/^multiply (.+?) (?:by|and|with|times) (.+)/, '( $1 ) * ( $2 )'], [/^divide (.+?) by (.+)/, '( $1 ) / ( $2 )'],
    [/\b(?:the )?cube root\b/g, ' cbrt '], [/\b(?:the )?(?:square root|sqrt|root)\b/g, ' root '], [/\b(?:to the power(?: of)?|raised to(?: the power(?: of)?)?|power of|to the)\b/g, ' ^ '], [/\bsquared\b/g, ' ^ 2 '], [/\bcubed\b/g, ' ^ 3 '], [/\b(?:multiplied by|times|multiply by|multiply)\b/g, ' * '], [/\b(?:divided by|divide by|divided|over)\b/g, ' / '], [/\b(?:plus|added to|add)\b/g, ' + '], [/\b(?:minus|take away|subtract|less)\b/g, ' - '], [/\b(?:negative)\b/g, ' - '], [/\bper ?cent\b/g, ' % '], [/\b(?:open|left) (?:the )?(?:brackets?|parenthes[ie]s)\b/g, ' ( '], [/\bclose[ds]? (?:the )?(?:brackets?|parenthes[ie]s)\b|\bright (?:bracket|parenthesis)\b/g, ' ) '], [/\bfactorial\b/g, ' ! '], [/\b(?:equals?(?: to)?|is equal to|makes)\b/g, ' = '], [/\b(?:that|it|the (?:result|answer))\b/g, ' ans '], [/\b(?:double|twice)\b/g, ' 2 * ']],
  fr: [[/\bla moitie d[eu']?\b/g, '( 1 / 2 ) of'], [/\ble tiers d[eu']?\b/g, '( 1 / 3 ) of'], [/\ble quart d[eu']?\b/g, '( 1 / 4 ) of'], [/\b(?:un|1) demi\b/g, '( 1 / 2 )'], [/\b(\d+|un) (tiers|quarts?|cinquiemes?|dixiemes?)\b/g, (_, n, k) => `( ${/\d/.test(n) ? n : 1} / ${{ ti: 3, qu: 4, ci: 5, di: 10 }[k.slice(0, 2)]} )`], [/\b(?:la )?racine cubique\b/g, ' cbrt '], [/\b(?:la )?racine(?: carree)?\b/g, ' root '], [/\b(?:a la )?puissance\b/g, ' ^ '], [/\bau carre\b/g, ' ^ 2 '], [/\bau cube\b/g, ' ^ 3 '], [/\b(?:fois|multiplie par)\b/g, ' * '], [/\b(?:divise par|sur)\b/g, ' / '], [/\bplus\b/g, ' + '], [/\bmoins\b/g, ' - '], [/\bpour ?cent\b/g, ' % '], [/\bouvre la parenthese\b|\bparenthese ouvrante\b/g, ' ( '], [/\bferme la parenthese\b|\bparenthese fermante\b/g, ' ) '], [/\bfactorielle\b/g, ' ! '], [/\b(?:egale?|font|fait)\b/g, ' = '], [/\b(?:de|d)\b/g, ' of ']],
  it: [[/\bla meta di\b/g, '( 1 / 2 ) of'], [/\bun terzo\b/g, '( 1 / 3 )'], [/\bun quarto\b/g, '( 1 / 4 )'], [/\bun mezzo\b/g, '( 1 / 2 )'], [/\b(?:la )?radice cubica\b/g, ' cbrt '], [/\b(?:la )?radice(?: quadrata)?\b/g, ' root '], [/\b(?:elevato (?:alla|a)|alla potenza(?: di)?)\b/g, ' ^ '], [/\bal quadrato\b/g, ' ^ 2 '], [/\bal cubo\b/g, ' ^ 3 '], [/\b(?:diviso(?: per)?|fratto)\b/g, ' / '], [/\bper ?cento\b/g, ' % '], [/\b(?:per|moltiplicato per)\b/g, ' * '], [/\bpiu\b/g, ' + '], [/\bmeno\b/g, ' - '], [/\bfattoriale\b/g, ' ! '], [/\b(?:uguale(?: a)?|fa)\b/g, ' = '], [/\b(?:di|del|dei)\b/g, ' of ']],
  rw: [[/\b(?:kimwe cya kabiri cya|igice cya)\b/g, '( 1 / 2 ) of'], [/\b(?:guteranya(?: na)?|teranyaho|wongeyeho|kongeraho|plus)\b/g, ' + '], [/\b(?:gukuramo|ukuyemo|kuvanamo|uvanyemo|minus)\b/g, ' - '], [/\b(?:gukuba(?: na)?|ukubye(?: na)?|inshuro)\b/g, ' * '], [/\b(?:kugabanya(?: na)?|ugabanyije(?: na)?|gabanya(?: na)?)\b/g, ' / '], [/\bku ijana(?: bya| rya| cya)?\b/g, ' % of '], [/\b(?:bingana(?: na)?|ni kangahe)\b/g, ' = ']],
  zh: [[/(\d+)分之(\d+)/g, '( $2 / $1 )'], [/百分之(\d+(?:\.\d+)?)/g, ' $1 % '], [/的?平方根/g, ' rootafter '], [/的?平方/g, ' ^ 2 '], [/的?立方/g, ' ^ 3 '], [/根号/g, ' root '], [/的(\d+)次方/g, ' ^ $1 '], [/加上?/g, ' + '], [/减去?/g, ' - '], [/乘以?/g, ' * '], [/除以/g, ' / '], [/左括号/g, ' ( '], [/右括号/g, ' ) '], [/等于/g, ' = '], [/的一半/g, ' / 2 '], [/的/g, ' of ']],
};
const ASK = {
  en: /^(?:(?:please|okay|ok|so|now|then|and|max|hey|can you|could you|would you|help me|to|me|do you know|tell me|quickly|just|the answer to|answer|what'?s|whats|what (?:is|are|does|would)|how much (?:is|are|does)|how many (?:is|are)|calculate|compute|work out|evaluate|simplify|solve(?: for x)?|find(?: the value of)?|the (?:value|result) of|if|for|let'?s say) )+/,
  fr: /^(?:(?:s il te plait|combien|font|fait|ca fait|est ce que|c est|quoi|quel est|quelle est|le resultat de|calcule|resous|combien font|tu peux|peux tu|calculer|dis moi|et|alors) )+/, it: /^(?:(?:quanto|fa|fanno|calcola|risolvi|qual e|quant e|il risultato di|puoi|calcolare|dimmi|e|allora) )+/,
  rw: /^(?:(?:ni|kangahe|bara|mbarira|mbwira|teranya|ese|ngahe|angahe|bingahe) )+/, zh: /^(?:请|帮我|算一下|算|计算|告诉我|解方程|解)+/,
};
const TAIL = { en: /(?: (?:please|equals?|is(?: what| equal to)?|=|make|max|exactly|now|for me|\?|find x|what is x|solve for x))+$/, fr: /(?: (?:s il te plait|=|egale?(?: combien| a combien)?|font combien|fait combien|ca fait combien|combien))+$/, it: /(?: (?:per favore|=|uguale(?: a)?|quanto fa|fa))+$/, rw: /(?: (?:=|ni angahe|ni bingahe|angahe|bingahe|ni kangahe|bingana iki|ni ngahe))+$/, zh: /(?:是多少|等于多少|等于几|等于|多少|是几)+$/ };
function signs(t, l) {
  t = t.replace(/√/g, ' root ').replace(/[×✕]|(?<=\d) ?x ?(?=\(?-?\d)/g, ' * ').replace(/÷|:/g, ' / ').replace(/[−–]/g, '-').replace(/²/g, ' ^ 2 ').replace(/³/g, ' ^ 3 ').replace(/\*\*/g, '^').replace(/π/g, ' pi ');
  for (const [re, to] of SIGNS[l]) t = t.replace(re, to); return t.replace(/(\d+(?:\.\d+)?) rootafter/g, 'root $1').replace(/([-+*/^()=%!])/g, ' $1 ').replace(/(\d)(x)\b/g, '$1 $2').replace(/\s+/g, ' ').trim();
}
export const flatten = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const ready = (t, l) => { t = flatten(t); if (l === 'fr' || l === 'it') t = t.replace(/(?<=[a-z])'/g, ' '); return t; };

/* ---------- showing and saying a number ---------- */
export function show(a, l = 'en') { // [text, value for the voice, is it rounded]
  const dot = l === 'fr' || l === 'it' ? ',' : '.', gap = l === 'fr' ? '\u202f' : l === 'it' ? '.' : ',', whole = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, gap);
  if (!near(a) && a.d === 1n) { const s = a.n.toString(); if (abs(a.n).toString().length <= 21) return [whole(s), Number(a.n), false]; }
  const v = val(a), m = Math.abs(v); if (!Number.isFinite(v)) throw new Error('big');
  if (m >= 1e15 || (m && m < 1e-5)) { const [x, e] = v.toExponential(3).split('e'); return [`${String(+x).replace('.', dot)} × 10^${+e}`, null, true, +x, +e]; }
  const r = m >= 1 ? Number(v.toFixed(m >= 1000 ? 2 : 3)) : Number(v.toPrecision(3)), exact = !near(a) && (() => { let d = a.d; for (const p of [2n, 5n]) while (d % p === 0n) d /= p; return d === 1n && (v.toString().split('.')[1] ?? '').length <= 6; })();
  const x = exact ? v : r, [i, f] = Math.abs(x).toString().split('.'); return [`${x < 0 ? '-' : ''}${whole(i)}${f ? dot + f : ''}`, x, !exact && !(near(a) && Math.abs(v - r) < 1e-9)];
}

/* ---------- shapes ---------- */
const SHAPES = [
  ['circle', /circle|cercle|cerchio|uruziga|圆(?!柱|锥)/], ['sphere', /sphere|sfera|\bball\b|球/], ['cylinder', /cylind|cilindr|圆柱/], ['cone', /\bcones?\b|\bcono\b|圆锥/], ['cube', /\bcube\b|\bcubo\b|立方体|正方体/], ['rectangle', /rectang|rettang|urukiramende|长方形|矩形/], ['box', /\bbox\b|cuboid|\bpave\b|parallelepiped|长方体/], ['triangle', /triang|mpandeshatu|三角形/], ['square', /square|\bcarre\b|quadrato|kare\b|正方形/],
];
const WHAT = [['area', /\barea\b|surface|\baire\b|superficie|ubuso|面积/], ['perimeter', /perimet|circumference|circonference|circonferenza|umuzenguruko|周长/], ['volume', /volume|umubumbe|体积/], ['hypotenuse', /hypotenuse|ipotenusa|斜边/]];
const PI = F(Math.PI), n2 = (x) => mul(x, x);
const FORMULAS = {
  'area circle': [1, (r) => mul(PI, n2(r)), 'Pi times the radius squared.'], 'perimeter circle': [1, (r) => mul(mul(Q(2n), PI), r), 'Two times pi times the radius.'], 'area square': [1, n2, 'Side times side.'], 'perimeter square': [1, (a) => mul(Q(4n), a), 'Four times the side.'], 'area rectangle': [2, mul, 'Length times width.'], 'perimeter rectangle': [2, (a, b) => mul(Q(2n), add(a, b)), 'Two times length plus width.'], 'area triangle': [2, (a, b) => div(mul(a, b), Q(2n)), 'Half of the base times the height.'], 'perimeter triangle': [3, (a, b, c) => add(a, add(b, c)), 'Add the three sides.'],
  'volume cube': [1, (a) => mul(a, n2(a)), 'Side times side times side.'], 'volume box': [3, (a, b, c) => mul(a, mul(b, c)), 'Length times width times height.'], 'volume sphere': [1, (r) => mul(div(mul(Q(4n), PI), Q(3n)), mul(r, n2(r))), 'Four thirds of pi times the radius cubed.'], 'volume cylinder': [2, (r, h) => mul(mul(PI, n2(r)), h), 'Pi times the radius squared, times the height.'], 'volume cone': [2, (r, h) => div(mul(mul(PI, n2(r)), h), Q(3n)), 'A third of pi times the radius squared, times the height.'],
};
function shape(t) {
  const w = WHAT.find(([, re]) => re.test(t))?.[0]; if (!w) return null; const nums = (t.match(/\d+(?:\.\d+)?/g) ?? []).map(read);
  if (w === 'hypotenuse') return nums.length === 2 ? { value: root(add(n2(nums[0]), n2(nums[1]))), why: 'Pythagoras. Square both sides, add them, take the root.' } : { rule: 'pythagoras' };
  let s = SHAPES.find(([, re]) => re.test(t))?.[0]; if (!s) return null; if (s === 'rectangle' && w === 'volume') s = 'box'; const f = FORMULAS[`${w} ${s}`]; if (!f) return null;
  if (/diamet|直径/.test(t) && nums.length) nums[0] = div(nums[0], Q(2n)); if (nums.length !== f[0]) return nums.length ? null : { why: f[2] }; return { value: f[1](...nums), why: f[2] };
}

/* ---------- units ---------- */
// name: [kind, size, English, French, Italian, Chinese, Kinyarwanda] and what people say
const U = [
  ['mm', 'l', .001, 'millimetres', 'millimètres', 'millimetri', '毫米', 'milimetero', /\bmm\b|millimet\w+|milimetero|毫米/], ['cm', 'l', .01, 'centimetres', 'centimètres', 'centimetri', '厘米', 'santimetero', /\bcm\b|centimet\w+|santimetero|厘米|公分/], ['km', 'l', 1000, 'kilometres', 'kilomètres', 'chilometri', '公里', 'kilometero', /\bkms?\b(?! ?(?:\/|per|h\b))|kilomet\w+(?! (?:per|par|all|an) )|chilometr\w+(?! all)|kilometero|公里|千米/],
  ['mi', 'l', 1609.344, 'miles', 'miles', 'miglia', '英里', 'mayilo', /\bmiles?\b(?! (?:per|an) )|\bmiglia\b|英里/], ['ft', 'l', .3048, 'feet', 'pieds', 'piedi', '英尺', 'feet', /\bfeet\b|\bfoot\b|\bft\b|\bpieds?\b|\bpiedi\b|英尺/], ['in', 'l', .0254, 'inches', 'pouces', 'pollici', '英寸', 'inches', /\binch(?:es)?\b|\bpouces?\b|\bpollic[ie]\b|英寸/], ['yd', 'l', .9144, 'yards', 'yards', 'iarde', '码', 'yards', /\byards?\b/],
  ['mg', 'm', 1e-6, 'milligrams', 'milligrammes', 'milligrammi', '毫克', 'miligarama', /\bmg\b|milligram\w*|毫克/], ['kg', 'm', 1, 'kilograms', 'kilos', 'chili', '公斤', 'ibiro', /\bkgs?\b|kilogram\w*|\bkilos?\b|\bchil[io]\b|chilogramm\w|ibiro|公斤|千克/], ['g', 'm', .001, 'grams', 'grammes', 'grammi', '克', 'garama', /\bg\b|\bgram(?:me)?s?\b|\bgramm[io]\b|garama|克/], ['t', 'm', 1000, 'tonnes', 'tonnes', 'tonnellate', '吨', 'toni', /\btonn?es?\b|\btons?\b|tonnellat\w|吨/], ['lb', 'm', .45359237, 'pounds', 'livres', 'libbre', '磅', 'pounds', /\bpounds?\b|\blbs?\b|\blivres?\b|\blibbr[ae]\b|磅/], ['oz', 'm', .028349523125, 'ounces', 'onces', 'once', '盎司', 'ounces', /\bounces?\b|\boz\b|\bonces?\b|盎司/],
  ['ml', 'v', .001, 'millilitres', 'millilitres', 'millilitri', '毫升', 'mililitiro', /\bml\b|millilit\w+|毫升/], ['cl', 'v', .01, 'centilitres', 'centilitres', 'centilitri', '厘升', 'santilitiro', /\bcl\b|centilit\w+/], ['L', 'v', 1, 'litres', 'litres', 'litri', '升', 'litiro', /\bl\b|\blit(?:re|er)s?\b|\blitr[io]\b|litiro|升/], ['gal', 'v', 3.785411784, 'gallons', 'gallons', 'galloni', '加仑', 'galoni', /\bgallon\w?\b|加仑/],
  ['kmh', 's', 1 / 3.6, 'kilometres per hour', 'kilomètres par heure', 'chilometri all’ora', '公里每小时', 'kilometero ku isaha', /\bkm ?\/ ?h\b|\bkmh\b|\bkph\b|kilomet\w+ (?:per|an|par) (?:hour|heure)|chilometri all|公里每小时/], ['mph', 's', .44704, 'miles per hour', 'miles par heure', 'miglia all’ora', '英里每小时', 'miles ku isaha', /\bmph\b|miles? (?:per|an) hour/], ['ms', 's', 1, 'metres per second', 'mètres par seconde', 'metri al secondo', '米每秒', 'metero ku isegonda', /\bm ?\/ ?s\b|met(?:re|er)s? per second|metres? par seconde|metri al secondo|米每秒/],
  ['m', 'l', 1, 'metres', 'mètres', 'metri', '米', 'metero', /\bm\b|\bmet(?:re|er)s?\b(?! (?:per|par) )|\bmetr[io]\b(?! al)|\bmetero\b|米(?!每)/],
  ['s', 't', 1, 'seconds', 'secondes', 'secondi', '秒', 'amasegonda', /\bseconds?\b|\bsecondes?\b|\bsecond[io]\b|amasegonda|isegonda|秒/], ['min', 't', 60, 'minutes', 'minutes', 'minuti', '分钟', 'iminota', /\bminutes?\b|\bminut[io]\b|iminota|umunota|分钟/], ['h', 't', 3600, 'hours', 'heures', 'ore', '小时', 'amasaha', /\bhours?\b|\bheures?\b|\bor[ae]\b|amasaha|isaha|小时/], ['d', 't', 86400, 'days', 'jours', 'giorni', '天', 'iminsi', /\bdays?\b|\bjours?\b|\bgiorn[io]\b|iminsi|umunsi|天/], ['w', 't', 604800, 'weeks', 'semaines', 'settimane', '周', 'ibyumweru', /\bweeks?\b|\bsemaines?\b|\bsettiman[ae]\b|ibyumweru|icyumweru|星期|周/],
  ['C', 'T', 0, 'degrees Celsius', 'degrés Celsius', 'gradi Celsius', '摄氏度', 'dogere Celsius', /celsius|centigrade|摄氏/], ['Fh', 'T', 0, 'degrees Fahrenheit', 'degrés Fahrenheit', 'gradi Fahrenheit', '华氏度', 'dogere Fahrenheit', /fahrenheit|华氏/], ['K', 'T', 0, 'kelvin', 'kelvins', 'kelvin', '开尔文', 'kelvin', /\bkelvins?\b|开尔文/],
  ['byte', 'b', 1, 'bytes', 'octets', 'byte', '字节', 'bytes', /\bbytes?\b|\boctets?\b|(?<![千兆])字节/], ['kB', 'b', 1e3, 'kilobytes', 'kilooctets', 'kilobyte', '千字节', 'kilobytes', /kilobytes?|\bkb\b|kilooctets?/], ['MB', 'b', 1e6, 'megabytes', 'mégaoctets', 'megabyte', '兆字节', 'megabytes', /megabytes?|\bmb\b|megaoctets?/], ['GB', 'b', 1e9, 'gigabytes', 'gigaoctets', 'gigabyte', '千兆字节', 'gigabytes', /gigabytes?|\bgb\b|gigaoctets?/], ['bit', 'b', .125, 'bits', 'bits', 'bit', '比特', 'bits', /\bbits?\b/],
  ['ha', 'a', 1e4, 'hectares', 'hectares', 'ettari', '公顷', 'hegitari', /hectares?|\bettar[io]\b|hegitari|公顷/], ['m2', 'a', 1, 'square metres', 'mètres carrés', 'metri quadrati', '平方米', 'metero kare', /square met(?:re|er)s?|metres? carres?|metri quadrat[io]|metero kare|平方米/], ['km2', 'a', 1e6, 'square kilometres', 'kilomètres carrés', 'chilometri quadrati', '平方公里', 'kilometero kare', /square kilomet\w+|kilometres? carres?|chilometri quadrat[io]|平方公里/], ['ac', 'a', 4046.8564224, 'acres', 'acres', 'acri', '英亩', 'acres', /\bacres?\b|英亩/],
];
const COL = { en: 3, fr: 4, it: 5, zh: 6, rw: 7 };
export const UNIT_LINES = (l) => U.map((u) => u[COL[l]]);
function units(t, l) {
  let s = t; const found = []; for (const u of [...U].sort((a, b) => ('as'.includes(b[1]) ? 1 : 0) - ('as'.includes(a[1]) ? 1 : 0))) { let m; while ((m = s.match(u[8]))) { found.push([m.index, u]); s = s.slice(0, m.index) + '#'.repeat(m[0].length) + s.slice(m.index + m[0].length); } }
  if (found.length !== 2) return null; found.sort((a, b) => a[0] - b[0]); let [a, b] = found.map((x) => x[1]); if (a[1] !== b[1] || a === b) return null;
  const n = s.match(/-?\d+(?:\.\d+)?/), many = /how many|how much|combien|quant[ie]|zingahe|bingahe|angahe|多少|几/.test(t);
  if (many && n && n.index > found[0][0] || many && !n) [a, b] = [b, a]; else if (!many && !/\b(in|to|into|as|en|a|mu|muri)\b|换算|等于|是/.test(s)) return null;
  if (!n && !many) return null; const x = n ? read(n[0]) : I;
  if (a[1] === 'T') { const v = val(x), c = a[0] === 'C' ? v : a[0] === 'K' ? v - 273.15 : (v - 32) / 1.8; if (c < -273.15001) return { rule: 'coldest' }; return { value: F(+(b[0] === 'C' ? c : b[0] === 'K' ? c + 273.15 : c * 1.8 + 32).toFixed(6)), unit: b[COL[l]] }; }
  return { value: div(mul(x, read(a[2].toFixed(12))), read(b[2].toFixed(12))), unit: b[COL[l]], from: `${show(x, l)[0]} ${a[COL[l]]}` };
}

/* ---------- whole numbers ---------- */
function whole(t) {
  const n = (t.match(/\d+/g) ?? []).map(Number); let m;
  if (/\bprime\b|premier|\bprimo\b|质数|素数/.test(t) && n.length === 1 && n[0] < 1e12) { let f = 0; if (n[0] > 1) for (let i = 2; i * i <= n[0]; i++) if (n[0] % i === 0) { f = i; break; } return n[0] < 2 ? { yes: false, text: `${n[0]}` } : f ? { yes: false, text: `${n[0]} = ${f} × ${n[0] / f}`, parts: [f, n[0] / f] } : { yes: true }; }
  if ((m = /\b(even|odd|pair|impair|pari|dispari)\b|偶数|奇数/.exec(t)) && n.length === 1) return { yes: /even|^pair|^pari|偶/.test(m[0]) === (n[0] % 2 === 0) };
  if (/average|\bmean of\b|moyenne|\bmedia\b|平均/.test(t) && n.length > 1) return { value: div((t.match(/\d+(?:\.\d+)?/g)).map(read).reduce(add), Q(BigInt(t.match(/\d+(?:\.\d+)?/g).length))), why: 'Add them all, then divide by how many there are.' };
  if (n.length > 1 && n.every((x) => x > 0) && /(greatest|highest) common|\b(gcd|hcf|pgcd|mcd)\b|最大公约数/.test(t)) return { value: Q(n.map(BigInt).reduce(gcd)) };
  if (n.length > 1 && n.every((x) => x > 0) && /(least|lowest) common|\b(lcm|ppcm|mcm)\b|最小公倍数/.test(t)) return { value: Q(n.map(BigInt).reduce((a, b) => a / gcd(a, b) * b)) };
  if ((m = t.match(/(\d+) times table|table (?:of|de|del) (\d+)|times table (?:of|for) (\d+)/))) { const k = +(m[1] ?? m[2] ?? m[3]); if (k <= 1000) return { list: Array.from({ length: 10 }, (_, i) => k * (i + 1)) }; }
  if (/factors? of|diviseurs? de|divisori di/.test(t) && n.length === 1 && n[0] > 0 && n[0] <= 1e6) { const o = []; for (let i = 1; i <= n[0]; i++) if (n[0] % i === 0) o.push(i); return o.length < 25 ? { list: o } : null; }
  return null;
}
function percent(t) {
  const swap = /what (?:%|percent(?:age)?) of \S+ is/.test(t); let m = t.match(/(\d+(?:\.\d+)?) is what (?:%|percent(?:age)?) of (\d+(?:\.\d+)?)/) ?? t.match(/what (?:%|percent(?:age)?) (?:is|of) (\d+(?:\.\d+)?) (?:of|out of|is) (\d+(?:\.\d+)?)/) ?? t.match(/(\d+(?:\.\d+)?) (?:of|out of|over) (\d+(?:\.\d+)?) (?:as|in) (?:a )?(?:%|percent(?:age)?)/);
  if (m) { const [a, b] = swap ? [m[2], m[1]] : [m[1], m[2]]; return { value: mul(div(read(a), read(b)), Q(100n)), unit: 'percent' }; }
  m = t.match(/(\d+(?:\.\d+)?) ?(?:%|percent) off(?: of)? (\d+(?:\.\d+)?)/); if (m) return { value: mul(read(m[2]), div(add(Q(100n), neg(read(m[1]))), Q(100n))) };
  m = t.match(/(increase|raise|decrease|reduce) (\d+(?:\.\d+)?) by (\d+(?:\.\d+)?) ?(?:%|percent)/); return m ? { value: mul(read(m[2]), div(add(Q(100n), /in|ra/.test(m[1].slice(0, 2)) ? read(m[3]) : neg(read(m[3]))), Q(100n))) } : null;
}
function solve(p) { // p = 0
  p = trim(p); if (p.length === 1) return { roots: [], all: zero(p[0]) }; if (p.length === 2) return { roots: [div(neg(p[0]), p[1])] }; if (p.length > 3) throw new Error('hard');
  const [c, b, a] = p, disc = add(n2(b), neg(mul(Q(4n), mul(a, c)))); if (val(disc) < 0) return { roots: [] }; const r = root(disc), two = mul(Q(2n), a);
  return { roots: zero(disc) ? [div(neg(b), two)] : [div(add(neg(b), neg(r)), two), div(add(neg(b), r), two)].sort((x, y) => val(x) - val(y)) };
}

/* ---------- the way in ---------- */
const ARTICLE = /\b(?:un|une|uno|una) (?=cerc|carr|quadr|rect|rett|tria|cub|sph|sfer|cyl|cil|con[eo])/g; // "un cercle" is not the number one
let ans = null;
const FINE = new Set(['9 / 11', '24 / 7', '50 / 50', '1 / 1', '20 / 20']);
// null when it is not a sum. error: zero, negative, big, hard. part: true when it stops in the middle ("12 plus").
export function calc(raw, l) {
  let t = ready(raw, l); if (l === 'fr' || l === 'it') t = t.replace(/(\d),(?=\d)/g, '$1.'); if (l !== 'en') t = t.replace(/(\d) (?=\d{3}\b)/g, '$1'); if (l === 'en') t = t.replace(/\ban? (?=(?:hundred|thousand|million|billion|trillion)\b)/g, ''); t = t.replace(/\bpour ?cent\b|\bper ?cento\b/g, '%').replace(ARTICLE, ''); t = figures(t, l);
  if (!/\d|how many|combien|quant[ie] |多少|\bx\b|pi\b|area|aire|volume|perim|面积|circum|hypot/.test(t) || /timer|minuteur|alarm|remind|:\d\d|song|play |\bverse\b/.test(t)) return null;
  try {
    const direct = units(t, l) ?? shape(t) ?? percent(t) ?? whole(t); if (direct) { if (direct.value) ans = direct.value; return direct; }
    t = signs(t.replace(ASK[l], '').replace(TAIL[l], ''), l); if (/=/.test(t)) t = t.replace(/^is /, ''); t = t.replace(ASK[l], '').replace(TAIL[l], '').replace(TAIL[l], '').trim(); const eq = t.match(/^x (?:if|when|si|quand|se) (.+)/); if (eq) t = eq[1]; if (/=/.test(t)) t = t.replace(/\b[yn]\b/g, 'x').replace(/^what(?: number)?\b/, 'x');
    if (FINE.has(t)) return null; const ts = tokens(t); if (!ts?.length) return null;
    const ops = ts.filter((x) => typeof x === 'string' && !['(', ')', 'x', 'pi', 'ans'].includes(x)).length; if (!ops || !ts.some((x) => typeof x === 'object' || x === 'pi')) return null;
    if (typeof ts.at(-1) === 'string' && !['x', ')', '%', '!', 'pi', 'ans'].includes(ts.at(-1))) return { part: true };
    if (/^[-+*/^]$/.test(ts[0]) && ts[0] !== '-' && ans) ts.unshift('ans');
    const r = parse(ts, ans), nice = (o) => t.replace(/\*/g, '×').replace(/\bof\b/g, '×').replace(/\bcbrt\b/g, '∛').replace(/\broot\b/g, '√').replace(/ans/g, () => (o ? show(o, l)[0] : 'x')).replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ ([%!])/g, '$1').replace(/ \^ 2(?!\d)/g, '²').replace(/ \^ 3(?!\d)/g, '³').replace(/ \^ /g, '^').replace(/([√∛]) /g, '$1').replace(/(\d) x/g, '$1x'), sum = nice(ans);
    if (r.right) { const d = padd(r.left, r.right, -1); if (d.length === 1 && !ts.includes('x')) return { yes: near(d[0]) ? Math.abs(d[0].f) < 1e-9 : zero(d[0]), sum }; return { ...solve(d), sum }; }
    if (r.left.length > 1) return ts.some((x) => x === 'x') && l === 'en' ? { error: 'half', sum } : null;
    ans = r.left[0]; const frac = !near(ans) && ans.d > 1n && ans.d < 1000n && ts.includes('/') ? `${ans.n}/${ans.d}` : ''; return { value: ans, sum, frac, mixed: r.mixed };
  } catch (e) { return e.message === 'end' ? (ends(t) ? { part: true } : null) : { error: e.message }; }
}
const ends = (t) => /[-+*/^(=]$|\b(root|cbrt|of)$/.test(t);
