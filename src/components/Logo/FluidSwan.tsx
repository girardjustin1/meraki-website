/**
 * Ten explorations of a fluid, one-line swan in Meraki's own colors. These are
 * sketches to react to, made on Nov 16, 2026 with Higgsfield: they are not the
 * logo and they do not replace it. The real logo files are untouched.
 *
 * Where a sketch is shown as a lockup, the "meraki" beneath it is the real
 * wordmark file, colored to match the line. None of the swans is a clean
 * vector yet, and not every one is strictly a single stroke; a chosen
 * direction would be redrawn by hand as one path.
 */
import type { CSSProperties } from 'react';
import { painted } from '../../data/painted';
import { asset } from '../../lib/asset';
import s from './FluidSwan.module.css';

export interface FluidSwanIdea {
  /** Image key under swan-lines/ in the painted manifest. */
  key: string;
  name: string;
  /** What this one tries. */
  idea: string;
  /** The line color, reused for the wordmark. */
  ink: string;
}

export const fluidSwans: FluidSwanIdea[] = [
  { key: '01-one-loop', name: 'One loop', idea: 'The classic S-neck, with the body as a single generous loop. A fat, friendly line.', ink: 'var(--color-aqua-500)' },
  { key: '02-loop-neck', name: 'Loop-the-loop', idea: 'The neck turns a full loop on its way down. The most playful of the set.', ink: '#f4d6d0' },
  { key: '03-fine-line', name: 'Fine line', idea: 'A thin, elegant stroke, with the wing as two small waves. The quietest.', ink: 'var(--color-deep-700)' },
  { key: '04-wing-and-water', name: 'Wing and water', idea: 'A raised wing, and the line carries on as water off the edge.', ink: 'var(--color-white)' },
  { key: '05-spiral', name: 'Spiral', idea: 'The body winds out of a spiral before the neck rises from it.', ink: 'var(--color-deep-700)' },
  { key: '06-out-of-the-water', name: 'Out of the water', idea: 'One line from edge to edge: a wave that becomes a swan and a wave again.', ink: 'var(--color-aqua-500)' },
  { key: '07-with-a-ripple', name: 'With a ripple', idea: 'The swan in one line, and a second, thinner line for the water beneath.', ink: 'var(--color-deep-700)' },
  { key: '08-fewest-strokes', name: 'Fewest strokes', idea: 'As little as possible: head, neck and body in one sweep. It reads close to a numeral 2.', ink: 'var(--color-aqua-500)' },
  { key: '09-a-pair', name: 'A pair', idea: 'Two swans whose necks leave a heart between them. For gifting, more than as a mark.', ink: 'var(--color-deep-700)' },
  { key: '10-curly-wing', name: 'Curly wing', idea: 'A wing of three curls, like a spring. Lively, and the least like the current logo.', ink: 'var(--color-white)' },
];

/** One sketch on its ground, optionally with the real wordmark beneath it. */
export function FluidSwanTile({ idea, wordmark = true, number }: { idea: FluidSwanIdea; wordmark?: boolean; number: number }) {
  const art = painted(`swan-lines/${idea.key}`);
  const mask = `url("${asset('/brand/meraki-wordmark-teal.svg')}") center / contain no-repeat`;
  return (
    <figure className={s.tile}>
      <div className={s.art}>
        <img src={art.src} alt={art.alt} width={art.width} height={art.height} loading="lazy" />
        {wordmark && <span className={s.wordmark} role="img" aria-label="meraki" style={{ background: idea.ink, mask, WebkitMask: mask } as CSSProperties} />}
      </div>
      <figcaption>
        <b>
          {number}. {idea.name}
        </b>
        <span>{idea.idea}</span>
      </figcaption>
    </figure>
  );
}

export function FluidSwanSheet({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <div className={s.sheet}>
      {fluidSwans.map((idea, i) => (
        <FluidSwanTile key={idea.key} idea={idea} wordmark={wordmark} number={i + 1} />
      ))}
    </div>
  );
}
