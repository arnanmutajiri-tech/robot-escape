// Puts a content hash behind the script and stylesheet links, so visitors never mix old and new files.
import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const page = 'site/index.html', v = (f) => createHash('sha1').update(readFileSync(`site/${f}`)).digest('hex').slice(0, 8);
writeFileSync(page, readFileSync(page, 'utf8').replace(/(style\.css|js\/main\.js)(\?v=\w+)?"/g, (_, f) => `${f}?v=${v(f)}"`));
