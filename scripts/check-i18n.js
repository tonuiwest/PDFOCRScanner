// Verifies every src/i18n/packs/*.ts: correct line count and the same {placeholders} as English.
// Run: node scripts/check-i18n.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..', 'src', 'i18n');

const keysSrc = fs.readFileSync(path.join(root, 'lines.ts'), 'utf8');
const keys = [...keysSrc.split('LINE_KEYS')[1].split('];')[0].matchAll(/'(\w+)'/g)].map((m) => m[1]);
const enSrc = fs.readFileSync(path.join(root, 'en.ts'), 'utf8');
const en = {};
for (const m of enSrc.matchAll(/(\w+): '((?:[^'\\]|\\.)*)'/g)) en[m[1]] = m[2];
const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

let bad = 0;
const files = fs.readdirSync(path.join(root, 'packs')).filter((f) => f.endsWith('.ts'));
for (const f of files) {
  const src = fs.readFileSync(path.join(root, 'packs', f), 'utf8');
  const block = src.split('`')[1] || '';
  const lines = block.trim().split('\n').map((l) => l.trim());
  if (lines.length !== keys.length) { console.log(`${f}: ${lines.length} lines, expected ${keys.length}`); bad++; continue; }
  keys.forEach((k, i) => {
    if (ph(lines[i]) !== ph(en[k] || '')) { console.log(`${f}:${k} placeholders "${lines[i]}"`); bad++; }
  });
}
console.log(`${files.length} packs checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
