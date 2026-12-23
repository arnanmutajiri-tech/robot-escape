// The panel for the skills that need more room than a spoken line: a plan, a recipe, a form.
const $ = (q) => document.querySelector(q);
// el('p.small', 'text') or el('button', { onclick }, ...children)
export function el(tag, ...rest) {
  const [name, ...cls] = tag.split('.'), e = document.createElement(name); if (cls.length) e.className = cls.join(' '); if (name === 'button') e.type = 'button';
  for (const x of rest.flat(3)) if (x == null || x === false) continue; else if (x instanceof Node || typeof x !== 'object') e.append(x); else for (const k in x) if (k in e && k !== 'list') e[k] = x[k]; else e.setAttribute(k, x[k]);
  return e;
}
let from = null, closing = null;
export const sheet = {
  get open() { return !$('#sheet').hidden; },
  // onclose runs when the visitor or Max closes it, not when one page replaces another
  show(title, body, onclose) {
    const s = $('#sheet'); if (s.hidden) from = document.activeElement; closing = onclose; s.hidden = false; document.documentElement.classList.add('sheeted'); $('#chat').inert = true;
    $('#sheet h3').textContent = title; $('#sheet .in-sheet').replaceChildren(...[body].flat(3).filter(Boolean)); $('#sheet .in-sheet').scrollTop = 0; $('#shout').textContent = ''; $('#sheet h3').focus({ preventScroll: true });
  },
  close() { const s = $('#sheet'); if (s.hidden) return; s.hidden = true; document.documentElement.classList.remove('sheeted'); $('#chat').inert = false; const f = closing; closing = null; f?.(); from?.isConnected && from.focus?.({ preventScroll: true }); },
  // what Max is saying, at the foot of the panel
  line(t) { if (this.open) $('#shout').textContent = t; },
};
export function initSheet(speak) {
  $('#unsheet').addEventListener('click', () => sheet.close()); $('#shoutmic').addEventListener('click', speak);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.open) { e.stopPropagation(); sheet.close(); } }, true);
}
