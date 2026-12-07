/**
 * Pieces every creative shares: the logo in any color, the button-shaped
 * call to action, stars and a cropped photo. Sizes are multiples of the
 * artboard unit (--u), so one design holds at every export size.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { asset } from '../../lib/asset';
import s from './creative.module.css';

export const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** Background and text colors that pass AA together. `deep` is the dark band. */
export type Tone = 'white' | 'mint' | 'aqua' | 'blush' | 'deep';

export const toneClass = (tone: Tone) => s[`tone-${tone}`];

const maskStyle = (file: string): CSSProperties => {
  const mask = `url("${asset(file)}") center / contain no-repeat`;
  return { mask, WebkitMask: mask };
};

/**
 * The swan and wordmark drawn as masks, so they take the tone's logo color:
 * aqua on light grounds, white on the dark band.
 */
export function BrandLogo({ variant = 'lockup', className }: { variant?: 'lockup' | 'swan' | 'wordmark'; className?: string }) {
  return (
    <span className={cx(s.logo, className)} role="img" aria-label="Meraki Spa">
      {variant !== 'wordmark' && <span className={s.swan} style={maskStyle('/brand/meraki-swan-teal.svg')} />}
      {variant !== 'swan' && <span className={s.wordmark} style={maskStyle('/brand/meraki-wordmark-teal.svg')} />}
    </span>
  );
}

/** A button-shaped label. On a static image it is not a link; the ad platform adds the click. */
export function CtaChip({ children, kind = 'book' }: { children: ReactNode; kind?: 'book' | 'solid' | 'light' }) {
  return <span className={cx(s.cta, s[`cta-${kind}`])}>{children}</span>;
}

/** The label is "Book now" for booking, and cobalt is used for nothing else. */
export const ctaKind = (label: string): 'book' | 'solid' => (/^book\b/i.test(label) ? 'book' : 'solid');

export function StarRow({ rating = 5 }: { rating?: number }) {
  return (
    <span className={s.stars} role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={n <= Math.round(rating) ? undefined : s.starOff} aria-hidden="true">
          <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

export interface PhotoProps {
  image: SiteImage;
  /** capsule for people, card or xl for spaces and products, circle for small marks. */
  shape?: 'capsule' | 'card' | 'xl' | 'circle';
  /** CSS object-position, to keep a face or a hand in the crop. */
  focus?: string;
  /**
   * Moves the picture down by this much (e.g. `8%`) and fills the gap with its
   * own top edge. For painted pictures on a flat ground, to clear a copy panel
   * laid over the top of a full-bleed board.
   */
  shift?: string;
  className?: string;
}

export function Photo({ image, shape = 'card', focus, shift, className }: PhotoProps) {
  // The top sliver of the picture, stretched over the frame: on a flat painted ground that is simply the ground color.
  const ground: CSSProperties | undefined = shift ? { backgroundImage: `url("${image.src}")`, backgroundSize: '100% 6000%', backgroundPosition: '50% 0' } : undefined;
  return (
    <figure className={cx(s.photo, s[`photo-${shape}`], className)} style={ground}>
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} style={{ objectPosition: focus, transform: shift ? `translateY(${shift})` : undefined }} />
    </figure>
  );
}

/** Small uppercase line: a salon, a family, a label. */
export const Eyebrow = ({ children }: { children: ReactNode }) => <p className={s.eyebrow}>{children}</p>;
