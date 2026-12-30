// Prints every line the robot can say, by language, for voice.py. Run through esbuild (voice.py does this).
import fs from 'fs';
import { NAME } from '../src/name.js';
import { VERSES } from '../src/verses.js';
import { NAMES } from '../src/sense.js';
import { EVERYDAY, FEEL, OPEN } from '../src/everyday.js';
import { PACKS } from '../src/lang.js';
import { LIFE, REST } from '../src/life.js';
import { CAPITALS } from '../src/talkdata.js';
import { NAMED } from '../src/colours.js';
import { UNIT_LINES } from '../src/maths.js';
import { RECIPES } from '../src/recipes.js';
import { QUIZ } from '../src/riddles.js';
const en = [], add = (...a) => en.push(...a);
for (const f of ['mind.js', 'talk.js', 'talkdata.js', 'riddles.js', 'maths.js', 'personal.js', 'intro.js', 'errands.js', 'day.js', 'skills.js', 'chef.js', 'coach.js', 'together.js', 'rwanda.js', 'slang.js']) for (const row of fs.readFileSync(`src/${f}`, 'utf8').split('\n')) {
  if (row.trim().startsWith('//')) continue;
  for (const [, , t] of row.matchAll(/(['"])((?:(?!\1)[^\\]|\\.)*?[.?!])\1/g)) if (/^[A-Z0-9]/.test(t) && !t.replace('{N}', '').includes('{') && t.length > 2) add(t.replaceAll("\\'", "'"));
}
for (const e of LIFE) add(e.say[0]);  add(REST[0]);
for (const x of [...[...EVERYDAY, ...FEEL].flatMap((e) => e.say), ...Object.values(OPEN)]) add(x[0]);
const nums = (n) => Array.from({ length: n }, (_, i) => String(i)), list = (t) => t.split(' ');
for (const c of Object.keys(NAMED)) add(`${c[0].toUpperCase()}${c.slice(1)}. It suits me.`);
add('degrees.', 'Good morning.', 'Good afternoon.', 'Good evening.', 'Any time.', 'Until next time.', 'Yes?', 'Hello. What do you need?');
add(...nums(100), ...list("hundred thousand million billion minus point oh o'clock second seconds minute minutes hour hours"), "It's", 'Battery at', 'percent.', 'percent, charging.', 'Tomorrow, up to', 'About', 'x is', 'or', 'times', 'percent', ...UNIT_LINES('en'), 'You got', 'out of 5.', 'A.', 'B.', 'C.');
for (const n of Object.values(NAMES)) add(`Do you mean ${n},`, `or ${n}?`);
for (let n = 1; n < 32; n++) add(`the ${n}`);
add(...list('Monday Tuesday Wednesday Thursday Friday Saturday Sunday'), ...list('January February March April May June July August September October November December').map((m) => `of ${m}`));
for (const q of QUIZ) add(...q[1].map((x) => `${x}.`)); for (const c of Object.values(CAPITALS)) add(`${c}.`);
for (const v of VERSES) add(`${v.en[0]} ${v.en[1]}.`);
const out = { en }; for (const [l, p] of Object.entries(PACKS)) out[l] = [p.hello, ...Object.values(p.say)];
for (const v of VERSES) for (const l of ['fr', 'it', 'zh']) out[l].push(l === 'zh' ? `${v.zh[0]}${v.zh[1]}。` : `${v[l][0]} ${v[l][1]}.`);
for (const r of RECIPES) for (const l of ['en', 'fr', 'it', 'zh']) out[l].push(...r[l][2]);
out.fr.push(...nums(60), 'Il est', 'heure', 'heures');
for (const l in out) out[l] = [...new Set(out[l].map((t) => t.replaceAll('{N}', NAME)))];
console.log(JSON.stringify(out));
