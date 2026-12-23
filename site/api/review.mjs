// Arnan's private page: read, correct, approve or refuse what visitors taught Max.
// It only answers on a preview deployment (the "review" branch), where Vercel asks for his login first. On the live site it does not exist.
import { on, read, change, ours } from './_store.mjs';
const e = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), NONE = { day: '', n: 0, list: [] };
const page = (body, status = 200) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Max's lessons</title><link rel="stylesheet" href="/review.css"></head><body><main>${body}</main></body></html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
export default {
  async fetch(req) {
    if (process.env.VERCEL_ENV !== 'preview') return new Response('Not found', { status: 404 });
    if (!on()) return page('<h1>Max has no memory yet</h1><p>The storage is not connected.</p>', 503);
    const url = new URL(req.url), test = url.searchParams.has('test') ? 'test/' : '';
    if (req.method === 'POST') {
      if (!ours(req)) return page('<h1>No</h1>', 403);
      const f = await req.formData(), id = String(f.get('id')), act = f.get('act'), get = (k, n) => String(f.get(k) ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
      if (act === 'yes') {
        const { data } = await read('pending', NONE, { fresh: true, test }), x = data.list.find((p) => p.id === id);
        if (x) await change('taught', [], (d) => { if (d.some((p) => p.id === id)) return false; d.push({ id, kind: x.kind, text: get('text', 1500) || x.text, mean: get('mean', 400), name: get('name', 20) }); }, test);
      }
      if (act === 'remove') await change('taught', [], (d) => { const i = d.findIndex((p) => p.id === id); if (i < 0) return false; d.splice(i, 1); }, test);
      if (act === 'yes' || act === 'no') await change('pending', NONE, (d) => { const i = d.list.findIndex((p) => p.id === id); if (i < 0) return false; d.list.splice(i, 1); }, test);
      return new Response(null, { status: 303, headers: { Location: `/api/review${test ? '?test' : ''}` } });
    }
    const [p, t] = await Promise.all([read('pending', NONE, { fresh: true, test }), read('taught', [], { fresh: true, test })]), wait = p.data.list, l = t.data;
    return page(`<h1>${wait.length ? `${wait.length} to read` : 'Nothing to read'}</h1><p>Visitors taught Max these. Nobody sees one until you approve it. You can correct the words first.</p>
${wait.map((x) => `<form method="post"><input type="hidden" name="id" value="${e(x.id)}"><p class="k">${e(x.kind)}, ${e(x.day)}</p><label>Kinyarwanda<textarea name="text" rows="${x.kind === 'story' ? 8 : 2}">${e(x.text)}</textarea></label><label>Meaning<textarea name="mean" rows="2">${e(x.mean)}</textarea></label><label>First name<input name="name" maxlength="20" value="${e(x.name)}"></label><p class="b"><button name="act" value="yes">Approve</button><button name="act" value="no" class="no">Refuse</button></p></form>`).join('')}
<h2>Max knows ${l.length}</h2>${l.slice().reverse().map((x) => `<form method="post" class="row"><input type="hidden" name="id" value="${e(x.id)}"><p><b>${e(x.text.slice(0, 140))}</b> ${e(x.mean)}${x.name ? ` <i>${e(x.name)}</i>` : ''}</p><button name="act" value="remove" class="no">Remove</button></form>`).join('')}<p>Changes reach the live site in about ten minutes.</p>`);
  },
};
