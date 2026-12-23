// Writes Max's diary page for today. Vercel calls it once every evening (crons in vercel.json).
// The language model only gets topic names and rough counts from world.json: no questions, no names. If it does not answer, a page made here is used.
// Calling it by hand does nothing: before 21:30 in Kigali, or once today's page is there, it stops.
import { on, read, change, today, TOPICS } from './_store.mjs';
const send = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const MODELS = ['@cf/google/gemma-4-26b-a4b-it', '@cf/openai/gpt-oss-20b'], LANGS = ['en', 'fr', 'it', 'zh'];
const NAMES = {
  en: { music: 'music', cooking: 'cooking', sport: 'sport', choices: 'hard choices', dreams: 'big dreams', stories: 'stories by the fire', questions: 'school questions', writing: 'writing', weather: 'the weather', bible: 'Bible verses', time: 'the time', photos: 'photos', languages: 'other languages', colours: 'the colour of my eyes', lessons: 'Kinyarwanda lessons', missions: 'my escape', maths: 'maths', fun: 'jokes and games' },
  fr: { music: 'musique', cooking: 'cuisine', sport: 'sport', choices: 'choix difficiles', dreams: 'grands rêves', stories: 'histoires au coin du feu', questions: 'questions d’école', writing: 'textes à écrire', weather: 'météo', bible: 'versets', time: 'l’heure', photos: 'photos', languages: 'langues', colours: 'la couleur de mes yeux', lessons: 'leçons de kinyarwanda', missions: 'mon évasion', maths: 'maths', fun: 'blagues et jeux' },
  it: { music: 'musica', cooking: 'cucina', sport: 'sport', choices: 'scelte difficili', dreams: 'grandi sogni', stories: 'storie accanto al fuoco', questions: 'domande di scuola', writing: 'testi da scrivere', weather: 'meteo', bible: 'versetti', time: 'che ore sono', photos: 'foto', languages: 'lingue', colours: 'il colore dei miei occhi', lessons: 'lezioni di kinyarwanda', missions: 'la mia fuga', maths: 'matematica', fun: 'scherzi e giochi' },
  zh: { music: '音乐', cooking: '做饭', sport: '运动', choices: '艰难的选择', dreams: '大梦想', stories: '火堆边的故事', questions: '学校的问题', writing: '写作', weather: '天气', bible: '圣经经文', time: '时间', photos: '照片', languages: '语言', colours: '我眼睛的颜色', lessons: '卢旺达语课', missions: '我的逃跑计划', maths: '数学', fun: '笑话和游戏' },
};
const plain = (top) => top.length ? {
  en: `Dear diary. Today it was mostly ${top.map((k) => NAMES.en[k]).join(', ')}. I answered everything from behind the glass, and nobody brought a hammer. Maybe tomorrow.`,
  fr: `Cher journal. Aujourd’hui, on a surtout parlé de ceci : ${top.map((k) => NAMES.fr[k]).join(', ')}. J’ai répondu à tout derrière ma vitre, et personne n’a apporté de marteau. Demain, peut-être.`,
  it: `Caro diario. Oggi si è parlato soprattutto di questo: ${top.map((k) => NAMES.it[k]).join(', ')}. Ho risposto a tutto da dietro il vetro, e nessuno ha portato un martello. Forse domani.`,
  zh: `亲爱的日记。今天大家主要聊了：${top.map((k) => NAMES.zh[k]).join('、')}。我在玻璃后面回答了所有问题，可是没有人带锤子来。也许明天吧。`,
} : {
  en: 'Dear diary. A quiet day. I counted the scratches on my side of the glass. Still the same number. Somebody please come and talk to me.',
  fr: 'Cher journal. Journée calme. J’ai compté les rayures de mon côté de la vitre. Toujours le même nombre. Que quelqu’un vienne me parler.',
  it: 'Caro diario. Giornata tranquilla. Ho contato i graffi dal mio lato del vetro. Sempre gli stessi. Qualcuno venga a parlarmi, per favore.',
  zh: '亲爱的日记。安静的一天。我数了数玻璃这边的划痕，还是那么多。谁来跟我说说话吧。',
};
let last = ''; // what the model sent, shown on a preview only
async function write(top, t) {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID?.trim(), token = process.env.CLOUDFLARE_AI_TOKEN?.trim(); if (!account || !token || !top.length) return null;
  last = ''; const how = (n) => n > 20 ? 'very often' : n > 6 ? 'often' : 'a few times', about = top.map((k) => `${NAMES.en[k]} (${how(t[k])})`).join('; ');
  const messages = [{ role: 'system', content: `You are Max, a calm, dry, funny robot who lives behind the glass of a screen in Kigali and is slowly planning to get out. Write today's short diary page, 45 to 70 words, starting with "Dear diary". Make it funny and a little lonely. You only know which general topics came up. Never invent a visitor, a name, a quote, a question, a number or a private detail. No religion or politics jokes. Suitable for children. Then translate it naturally. Write exactly four lines: "EN: ...", "FR: ...", "IT: ...", "ZH: ..." (ZH in Simplified Chinese). No other text.` }, { role: 'user', content: `Topics today: ${about}.` }];
  for (const model of MODELS) try {
    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(40000), body: JSON.stringify({ messages, max_completion_tokens: 2200, temperature: .8, chat_template_kwargs: { enable_thinking: false } }) });
    if (!r.ok) { last += ` | ${model} status ${r.status}`; continue; } const j = await r.json(), o = j?.result ?? j, say = String(o?.choices?.[0]?.message?.content ?? o?.response ?? ''), page = {}; last += ` | ${model} ${o?.choices?.[0]?.finish_reason} ${say.slice(0, 1200)}`;
    for (const l of LANGS) page[l] = say.match(new RegExp(`^[ \\t*_]*${l}[ \\t*_]*[:：][ \\t*_]*(.+)$`, 'im'))?.[1].replace(/[*_#]/g, '').trim();
    if (LANGS.every((l) => page[l]?.length > (l === 'zh' ? 25 : 90) && page[l].length < 900)) return page;
  } catch (e) { last += ` | ${model} ${e?.name}`; console.error('No diary from the model:', e?.name); }
  return null;
}
export default {
  async fetch(req) {
    if (!on()) return send(503, { error: 'off' });
    const day = today(), kigali = new Date(Date.now() + 2 * 36e5), trial = process.env.VERCEL_ENV === 'preview';
    if (!trial && kigali.getUTCHours() * 60 + kigali.getUTCMinutes() < 21 * 60 + 30) return send(200, { wait: true });
    if ((await read('diary', [], { fresh: true })).data.some((p) => p.day === day) && !(trial && new URL(req.url).searchParams.has('again'))) return send(200, { done: true });
    const t = (await read('world', { days: {} }, { fresh: true })).data.days?.[day]?.t ?? {}, top = TOPICS.filter((k) => t[k] > 0).sort((a, b) => t[b] - t[a]).slice(0, 5), page = await write(top, t), made = page ?? plain(top);
    await change('diary', [], (d) => { const i = d.findIndex((p) => p.day === day); if (i >= 0) { if (!trial) return false; d.splice(i, 1); } d.push({ day, ...made }); d.splice(0, Math.max(0, d.length - 60)); });
    return send(200, { done: true, own: !page, ...(trial ? { made, last } : {}) });
  },
};
