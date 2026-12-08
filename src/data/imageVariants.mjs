/**
 * SMALLER COPIES OF THE SITE'S PICTURES (Dec 8, 2026), so a phone is not sent
 * a desktop-size file.
 *
 * `npm run images` (scripts/image-variants.mjs) writes them beside each
 * original as name-400w.webp, name-800w.webp and name-1200w.webp. A width is
 * only made when it is clearly smaller than the original, so a 797 px portrait
 * gets a 400 px copy and nothing else.
 *
 * This file is the one rule for which copies exist. The script and the site
 * both read it, so a `srcset` never names a file the script did not make.
 * `npm run check:images` fails if any copy is missing.
 *
 * Add a picture: put the original in public/images/, run `npm run images`,
 * and commit the copies with it.
 */
export const VARIANT_WIDTHS = [400, 800, 1200];

/**
 * The widths made for a picture this wide.
 * @param {number} width
 */
export const variantWidths = (width) => VARIANT_WIDTHS.filter((w) => w <= width * 0.9);

/** @param {string} src */
const stem = (src) => src.replace(/\.(webp|jpe?g|png)$/i, '');

/**
 * Path of the copy of `src` at `w` pixels wide.
 * @param {string} src
 * @param {number} w
 */
export const variantPath = (src, w) => `${stem(src)}-${w}w.webp`;

/**
 * True for a copy the script made, so it is never treated as an original.
 * @param {string} src
 */
export const isVariant = (src) => /-\d+w\.webp$/i.test(src);

/**
 * A JPEG or PNG original also gets a WebP at its own width, so the `srcset`
 * is WebP all the way up. A WebP original is its own largest entry.
 * @param {string} src
 * @param {number} width
 */
export const fullPath = (src, width) => (/\.webp$/i.test(src) ? src : variantPath(src, width));

/**
 * The `srcset` for a picture, or undefined when it has no smaller copies.
 * @param {string} src
 * @param {number} width
 * @returns {string | undefined}
 */
export function srcSetFor(src, width) {
  const widths = variantWidths(width);
  if (!widths.length) return undefined;
  return [...widths.map((w) => `${variantPath(src, w)} ${w}w`), `${fullPath(src, width)} ${width}w`].join(', ');
}
