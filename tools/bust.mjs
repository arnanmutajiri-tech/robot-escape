// Puts a content hash behind the script and stylesheet links, so visitors never mix old and new files.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const page = 'site/index.html', v = (f) => createHash('sha1').update(readFileSync(`site/${f}`)).digest('hex').slice(0, 8);
writeFileSync(page, readFileSync(page, 'utf8').replace(/(style\.css|tv\/go\.js|js\/main\.js)(\?v=\w+)?"/g, (_, f) => `${f}?v=${v(f)}"`));
// The two television pages: a small one, and the full Max without the 3D code.
writeFileSync('site/tvmax.html', readFileSync(page, 'utf8').replace(/js\/main\.js\?v=\w+/, `js/tvmax.js?v=${v('js/tvmax.js')}`).replace('<meta name="theme-color"', '<meta name="robots" content="noindex">\n<meta name="theme-color"'));
writeFileSync('site/tv.html', readFileSync('site/tv.html', 'utf8').replace(/tv\/(tv\.css|tv\.js)\?v=\w+/g, (_, f) => `tv/${f}?v=${v(`tv/${f}`)}`));
// The offline copy: everything the page needs except the voice, under a version of its own.
const list = ['about', 'about.css', 'favicon.svg', 'manifest.webmanifest', 'js/ear.js', 'fonts/anybody.woff2', 'voice/index.json', ...readdirSync('site/img').filter((f) => f !== 'tv').map((f) => `img/${f}`)];
const files = ['./', ...readFileSync(page, 'utf8').match(/(?:style\.css|tv\/go\.js|js\/main\.js)\?v=\w+/g), ...list], sw = readFileSync('tools/sw.js', 'utf8');
const version = createHash('sha1').update(sw); for (const f of ['index.html', ...list]) version.update(readFileSync(`site/${f === 'about' ? 'about.html' : f}`));
writeFileSync('site/sw.js', sw.replace('{FILES}', () => JSON.stringify(files)).replace('{VERSION}', version.digest('hex').slice(0, 8)));
