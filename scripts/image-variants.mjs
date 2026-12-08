#!/usr/bin/env node
/**
 * Makes the smaller copies of the site's pictures (see src/data/imageVariants.mjs
 * for the rule and the reason).
 *
 *   npm run images          write any copy that is missing or older than its original
 *   npm run images -- --force   write every copy again
 *   npm run check:images    write nothing; fail if a copy is missing
 *
 * Originals: every WebP under public/images/system/ (the painted set and the
 * looks pictures), every JPEG under public/images/locations/ (salon photos) and
 * every picture under public/images/real/ (Meraki's own photos, as they arrive).
 * A painted WebP that has a JPEG of the same size beside it is resized from the
 * JPEG, which has been compressed once less.
 */
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';
import { fullPath, isVariant, variantPath, variantWidths } from '../src/data/imageVariants.mjs';

const root = new URL('..', import.meta.url).pathname;
const pub = join(root, 'public');
const check = process.argv.includes('--check');
const force = process.argv.includes('--force');

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const originals = [
  ...walk(join(pub, 'images/system')).filter((f) => f.endsWith('.webp') && !isVariant(f)),
  ...walk(join(pub, 'images/locations')).filter((f) => /\.jpe?g$/i.test(f)),
  ...(existsSync(join(pub, 'images/real')) ? walk(join(pub, 'images/real')).filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !isVariant(f)) : []),
].sort();

let made = 0;
let kept = 0;
let bytes = 0;
const missing = [];

for (const file of originals) {
  const { width } = await sharp(file).metadata();
  // The copies at each smaller width, plus a full-width WebP for a JPEG original.
  const targets = variantWidths(width).map((w) => [variantPath(file, w), w]);
  if (targets.length && fullPath(file, width) !== file) targets.push([fullPath(file, width), width]);
  if (!targets.length) continue;

  const jpeg = file.replace(/\.webp$/, '.jpg');
  const source = file.endsWith('.webp') && existsSync(jpeg) && (await sharp(jpeg).metadata()).width === width ? jpeg : file;
  const sourceTime = statSync(file).mtimeMs;

  for (const [out, w] of targets) {
    const fresh = existsSync(out) && statSync(out).mtimeMs >= sourceTime;
    if (check) {
      if (!existsSync(out)) missing.push(relative(root, out));
      continue;
    }
    if (fresh && !force) {
      kept += 1;
      continue;
    }
    const info = await sharp(source).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(out);
    made += 1;
    bytes += info.size;
  }
}

if (check) {
  if (missing.length) {
    console.error(`✗ ${missing.length} picture ${missing.length === 1 ? 'copy is' : 'copies are'} missing. Run "npm run images" and commit the result.`);
    missing.slice(0, 20).forEach((m) => console.error(`  ${m}`));
    process.exit(1);
  }
  console.log(`✓ Every smaller copy exists (${originals.length} originals checked).`);
} else {
  console.log(`✓ ${made} written (${(bytes / 1024 / 1024).toFixed(1)} MB), ${kept} already up to date, from ${originals.length} originals.`);
}
