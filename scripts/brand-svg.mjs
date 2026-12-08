#!/usr/bin/env node
/**
 * Writes small web copies of the two logo files the header and footer show on
 * every page (Dec 8, 2026):
 *
 *   public/brand/meraki-swan-teal.svg      →  meraki-swan-teal.min.svg
 *   public/brand/meraki-wordmark-teal.svg  →  meraki-wordmark-teal.min.svg
 *   public/brand/meraki-swan-teal.svg      →  public/favicon.svg (the tab icon)
 *
 * The drawing is not changed. Each point of the path is kept to one decimal
 * place of the logo's own grid (406 × 533 for the swan), which is under a
 * tenth of a pixel at any size the site uses, and written relative to the
 * point before it, which takes fewer characters. The originals stay as the
 * brand files; only src/components/Logo/Logo.tsx reads the copies.
 *
 *   npm run brand:svg
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(new URL('..', import.meta.url).pathname, 'public/brand');
const round = (n) => Math.round(n * 10) / 10;
// 0.5 → .5, -0.5 → -.5; a difference of two one-decimal numbers is rounded again to drop float noise.
const fmt = (n) => String(round(n)).replace(/^(-?)0\./, '$1.');
/** Joins numbers with a space only where the next one does not start with a minus sign. */
const join_ = (nums) => nums.map(fmt).reduce((out, n) => out + (out && !n.startsWith('-') ? ' ' : '') + n, '');

function minifyPath(d) {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:[eE][-+]?\d+)?/g);
  const size = { M: 2, L: 2, H: 1, V: 1, C: 6, Z: 0 };
  let out = '';
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (!(cmd in size)) throw new Error(`Unexpected path command "${cmd}": this script handles absolute M, L, H, V, C and Z only.`);
    if (cmd === 'Z') {
      out += 'z';
      x = startX;
      y = startY;
      continue;
    }
    // A command letter can be followed by several sets of numbers.
    do {
      const n = tokens.slice(i, i + size[cmd]).map((t) => round(Number(t)));
      i += size[cmd];
      if (cmd === 'M') {
        // Keep "move to" absolute, so each shape starts exactly where it did.
        out += `M${join_(n)}`;
        [x, y] = n;
        [startX, startY] = n;
      } else if (cmd === 'L') {
        out += `l${join_([n[0] - x, n[1] - y])}`;
        [x, y] = n;
      } else if (cmd === 'H') {
        out += `h${join_([n[0] - x])}`;
        x = n[0];
      } else if (cmd === 'V') {
        out += `v${join_([n[0] - y])}`;
        y = n[0];
      } else {
        out += `c${join_([n[0] - x, n[1] - y, n[2] - x, n[3] - y, n[4] - x, n[5] - y])}`;
        x = n[4];
        y = n[5];
      }
    } while (i < tokens.length && !/[A-Za-z]/.test(tokens[i]));
  }
  return out;
}

for (const name of ['meraki-swan-teal', 'meraki-wordmark-teal']) {
  const source = readFileSync(join(dir, `${name}.svg`), 'utf8');
  const small = source
    .replace(/ d="([^"]*)"/g, (_, d) => ` d="${minifyPath(d)}"`)
    .replace(/>\s+</g, '><')
    .trim();
  writeFileSync(join(dir, `${name}.min.svg`), `${small}\n`);
  console.log(`✓ ${name}.min.svg  ${(source.length / 1024).toFixed(1)} KB → ${(small.length / 1024).toFixed(1)} KB`);
  // The favicon is the swan. Every page fetches it, so it gets the small copy too.
  if (name === 'meraki-swan-teal') {
    writeFileSync(join(dir, '../favicon.svg'), `${small}\n`);
    console.log('✓ favicon.svg  the same small copy of the swan');
  }
}
