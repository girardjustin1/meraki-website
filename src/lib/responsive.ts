import type { SiteImage } from '../data/images';

/**
 * The `sizes` used when a picture's box is not given.
 * `MEASURED` backs up `sizes="auto"` in browsers that cannot measure the box yet: full width on a phone, half on a tablet, one column on a desktop.
 * `UNMEASURED` is for a picture the browser cannot measure at all (one that loads at once, or is cropped), so it errs large: never a blurred picture.
 */
const MEASURED = '(max-width: 40rem) 92vw, (max-width: 62rem) 46vw, 30rem';
const UNMEASURED = '(max-width: 62rem) 100vw, 50vw';

export interface ResponsiveOptions {
  /** How wide the picture's box is, as a `sizes` value. Needed for a picture that loads at once; a guess is used without it. */
  sizes?: string;
  /** False for a picture that loads at once (`loading="eager"`). */
  lazy?: boolean;
  /**
   * How much wider than its box the picture is drawn, when it is cropped to
   * fill a narrower box (`object-fit: cover`). 1 when the shapes match.
   */
  cover?: number;
}

/** Splits text on a separator, ignoring any inside brackets: "min(46vw, 13rem), 20rem" has two parts. */
function splitOutsideBrackets(text: string, separator: string) {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') depth++;
    else if (text[i] === ')') depth--;
    else if (text[i] === separator && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

/** Multiplies every width in a `sizes` value, leaving its media conditions alone. */
const scaleSizes = (sizes: string, factor: number) =>
  splitOutsideBrackets(sizes, ',')
    .map((entry) => {
      const words = splitOutsideBrackets(entry.trim(), ' ');
      const width = words.pop();
      return [...words, `calc(${width} * ${factor.toFixed(2)})`].join(' ');
    })
    .join(', ');

/**
 * `srcset` and `sizes` for a picture that has smaller copies (Dec 8, 2026; see
 * src/data/imageVariants.mjs). Spread it onto the <img>. A picture without
 * copies gets nothing, and loads its one file as before.
 *
 * A lazy picture lets the browser measure its own box (`sizes="auto"`), and
 * `sizes` is the answer for browsers that cannot do that yet. A picture that
 * is cropped to fill a narrower box needs more pixels than the box is wide, so
 * its `sizes` is multiplied by `cover` and "auto" is left out.
 */
export function responsive(image: Pick<SiteImage, 'srcSet'>, { sizes, lazy = true, cover = 1 }: ResponsiveOptions = {}) {
  if (!image.srcSet) return {};
  const cropped = cover > 1.15;
  const auto = lazy && !cropped;
  const given = sizes ?? (auto ? MEASURED : UNMEASURED);
  const widths = cropped ? scaleSizes(given, cover) : given;
  return { srcSet: image.srcSet, sizes: auto ? `auto, ${widths}` : widths };
}
