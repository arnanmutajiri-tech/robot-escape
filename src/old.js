// What browsers on older televisions lack (Chrome 70 to 92). Newer ones skip all of it. The build turns newer syntax into older.
const add = (o, k, value) => { if (o && !o[k]) Object.defineProperty(o, k, { value, writable: true, configurable: true }); };
const at = function (n) { n = Math.trunc(n) || 0; return this[n < 0 ? this.length + n : n]; };
for (const p of [Array.prototype, String.prototype]) add(p, 'at', at);
add(Array.prototype, 'findLast', function (f) { for (let i = this.length - 1; i >= 0; i--) if (f(this[i], i, this)) return this[i]; });
add(String.prototype, 'replaceAll', function (a, b) { return a instanceof RegExp ? this.replace(a, b) : this.split(a).join(typeof b === 'function' ? b(a) : b); });
add(String.prototype, 'matchAll', function* (r) { const x = new RegExp(r.source, r.flags); let m; while ((m = x.exec(this))) { yield m; if (!m[0]) x.lastIndex++; } });
add(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k));
add(Object, 'fromEntries', (l) => { const o = {}; for (const [k, v] of l) o[k] = v; return o; });
add(Promise, 'allSettled', (l) => Promise.all([...l].map((p) => Promise.resolve(p).then((value) => ({ status: 'fulfilled', value }), (reason) => ({ status: 'rejected', reason })))));
if (globalThis.Element) add(Element.prototype, 'replaceChildren', function (...l) { while (this.firstChild) this.removeChild(this.firstChild); this.append(...l); });
if (globalThis.HTMLElement && !('inert' in HTMLElement.prototype)) Object.defineProperty(HTMLElement.prototype, 'inert', { get() { return this.hasAttribute('inert'); }, set(v) { this.toggleAttribute('inert', !!v); }, configurable: true });
if (!globalThis.FinalizationRegistry) globalThis.FinalizationRegistry = class { register() {} unregister() {} }; // three.js only tidies up with it
if (!globalThis.WeakRef) globalThis.WeakRef = class { constructor(x) { this.x = x; } deref() { return this.x; } };
