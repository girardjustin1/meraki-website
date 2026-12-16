// Leak check for a built folder (the Storybook or the website), run before publishing.
//
//   npx storybook build -o storybook-static && node scripts/leak-check.mjs storybook-static
//   npm run build && node scripts/leak-check.mjs dist
//
// Reads every text file in the folder, including the code bundles, so it also finds an address that is only in a
// mailto link or never shown on screen. It fails on Justin's own addresses (any address at girardjustin.com) and on
// the private phone number. Any other email address not on the known list below is printed for a person to check.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const dir = process.argv[2] || 'storybook-static';
const TEXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.txt', '.xml', '.md', '.svg', '.map', '.webmanifest']);

const BLOCK = [
  ['Justin’s own email address', /[\w.+-]+@girardjustin\.com/gi],
  ['private phone number', /781[\s.\-)]*502[\s.\-]*6250/g],
];

// Addresses that may appear: the business’s published addresses, and one inside a bundled library’s package details.
const KNOWN = new Set(['info@merakispainc.com', 'dixi@merakispainc.com', 'justin@merakispainc.com', 'utatane.tea@gmail.com']);
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

function* files(d) {
  for (const name of readdirSync(d)) {
    const p = join(d, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (TEXT.has(extname(name).toLowerCase())) yield p;
  }
}

const blocked = [];
const unknown = new Map();
let count = 0;
for (const f of files(dir)) {
  count++;
  const text = readFileSync(f, 'utf8');
  for (const [what, re] of BLOCK) for (const m of text.matchAll(re)) blocked.push(`${what}: ${f}`);
  for (const m of text.matchAll(EMAIL)) {
    const addr = m[0].toLowerCase().replace(/\.$/, '');
    if (!KNOWN.has(addr) && !/@girardjustin\.com$/.test(addr)) unknown.set(addr, f);
  }
}

console.log(`Checked ${count} files in ${dir}.`);
if (unknown.size) {
  console.log('Other email addresses to check by hand:');
  for (const [addr, f] of unknown) console.log(`  - ${addr} (${f})`);
}
if (blocked.length) {
  console.error(`Not safe to publish. Found:\n${[...new Set(blocked)].map((b) => `  - ${b}`).join('\n')}`);
  process.exit(1);
}
console.log('No blocked addresses or numbers found.');
