// Writes site/tv/<language>.json for the small television page (site/tv.html): the ready questions, Max's own answers
// and the recordings that go with them. Run by the build, bundled with esbuild.
import fs from 'fs';
globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
const { answer, language, tr } = await import('../src/mind.js'), { skills } = await import('../src/skills.js'), { INTRO } = await import('../src/intro.js'), { BOARD, TV } = await import('../src/tvdata.js'), { NAME } = await import('../src/name.js');
let seed = 7; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647; // the same file every time
const index = JSON.parse(fs.readFileSync('site/voice/index.json')), w = (en, fr, it, rw, zh) => ({ en, fr, it, rw, zh });
const UI = {
  hello: w('Pick something with the arrows and press OK.', 'Choisis avec les flèches, puis OK.', 'Scegli con le frecce e premi OK.', 'Hitamo ukoresheje imyambi, ukande OK.', '用方向键选择，按OK键。'),
  full: w('Full Max', 'Max complet', 'Max completo', 'Max wuzuye', '完整版Max'), back: TV.keys, more: TV.more,
  slow: w('The full Max stopped on this TV, at step: ', 'Max complet s’est arrêté sur cette télé, à l’étape : ', 'Max completo si è fermato su questa TV, al passo: ', 'Max wuzuye yahagaze kuri iyi televiziyo, ku ntambwe: ', '完整版Max在这台电视上停在了这一步：'),
  ask: w('You asked: ', 'Toi : ', 'Tu: ', 'Wowe: ', '你：'),
};
const said = (l, t) => tr(t).replaceAll('{N}', NAME), clip = (l, t) => index[l][said(l, t)] ?? index[l][tr(t)];
for (const l in BOARD) {
  language(l); const items = [], line = (a) => { const v = a.v ?? [a.say], c = v.map((x) => clip(l, x)); return a.say && c.every(Boolean) ? [said(l, a.say), c] : null; };
  const SKIP = /rap|quiz|scissors|fire|story|histoire|storia|inkuru|讲个故事|weather|temps|tempo|ikirere|天气|briefing|morning|mwaramutse|早上好|\bMusic|music|musi|umuziki|音乐|说唱|purr|ronronnent|fusa|呼噜|eyes|yeux|occhi|眼睛|show me|portfolio|progetti|imishinga|作品/i;
  BOARD[l].forEach((g, i) => {
    if (i === 0) { items.push({ t: g[0], all: [{ s: INTRO.map((x) => line({ say: x })).filter(Boolean) }] }); return; } // "introduce yourself"
    if (/open the glass|ouvre la vitre|apri il vetro|fungura ikirahure|打开玻璃/i.test(g[0])) { items.push({ t: g[0], do: 'glass' }); return; }
    if (SKIP.test(g[0])) return; const all = [], had = new Set(), riddle = /riddle|devinette/i.test(g[0]);
    for (let n = 0; n < 90 && all.length < 24; n++) {
      skills.end(); if (n % 6 === 0) answer(l === 'zh' ? '你好' : 'hello', {}); const a = answer(g[0], { typed: true }); if (!a || a.miss || !a.say) continue; const x = line(a); if (!x || had.has(x[0])) { if (riddle) answer(l === 'fr' ? 'je ne sais pas' : 'i give up', { typed: true }); continue; }
      const e = { s: [x] }; if (riddle) { const y = answer(l === 'fr' ? 'je ne sais pas' : 'what was the answer', { typed: true }), z = y && line(y); if (!z) continue; e.a = z; } had.add(x[0]); all.push(e);
    }
    if (all.length) items.push({ t: g[0], all, more: all.length > 1 ? g.find((x, k) => k && /another|encore|altra|ikindi|再来/i.test(x)) ?? g[0] : undefined, show: riddle ? (l === 'fr' ? 'La réponse' : 'What was the answer?') : undefined });
  });
  const ui = {}; for (const k in UI) ui[k] = UI[k][l];
  fs.writeFileSync(`site/tv/${l}.json`, JSON.stringify({ ui, items })); console.log(l, items.map((x) => `${x.t}:${x.all?.length ?? x.do}`).join(' | '));
}
process.exit();
