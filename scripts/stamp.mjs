// Run before publishing: node scripts/stamp.mjs
// Puts a fingerprint of all app files into sw.js (so iPads pick up the new version)
// and the same fingerprint into index.html (shown in Settings as the app version).
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const sw = readFileSync('sw.js', 'utf8');
const list = [...sw.matchAll(/'([^']+\.(?:html|css|js|json|png|woff2|webmanifest))'/g)].map((m) => m[1]);
const hash = createHash('sha256');
for (const f of list) {
  let b = readFileSync(f);
  if (f === 'index.html') b = Buffer.from(b.toString('utf8').replace(/const APP_VERSION='[^']*';/, ''));
  hash.update(b);
}
const v = hash.digest('hex').slice(0, 10);
const d = new Date().toISOString().slice(0, 10);
writeFileSync('sw.js', sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${v}';`));
const html = readFileSync('index.html', 'utf8');
writeFileSync('index.html', html.replace(/const APP_VERSION='[^']*';/, `const APP_VERSION='${d} · ${v}';`));
console.log('version', v, d);
