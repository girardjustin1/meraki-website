/**
 * Static ad creatives. Three layouts, each drawn once and laid out for every
 * placement size in data/formats.ts:
 *
 *   PortraitCapsuleAd  a person on a pastel backdrop in a capsule, serif headline
 *   ReviewCardAd       a real Google review in the site's deep-teal card
 *   MenuPriceAd        a service, its real from-price and time, and a photo
 *
 * Defaults come from the site data, so an untouched story is already true.
 * Copy rules for ads are in Marketing/Overview.
 */
import type { SiteImage } from '../../data/images';
import { LOOK } from '../../data/look';
import { Accent } from '../../lib/Accent';
import type { Review } from '../../v2/data/reviews';
import { portraits } from '../../v2/data/images';
import { locationsV2, type LocationSlug } from '../../v2/data/site';
import { Artboard, unitOf, type ArtboardProps } from '../components/Artboard';
import { BrandLogo, CtaChip, ctaKind, cx, Eyebrow, Photo, StarRow, toneClass, type Tone } from '../components/brand';
import c from '../components/creative.module.css';
import { formats, shapeOf, type AdFormatKey, type Shape } from '../data/formats';
import { creativeReviews, firstName, priceLine, service, verticalImage, whereLine } from '../data/picks';
import s from './ads.module.css';

/** What every ad shares: the placement and how the board is shown. */
export interface AdFrameProps {
  format?: AdFormatKey;
  /** Passed to Artboard: `fit`, a fixed scale, or 1 for actual pixels. */
  scale?: ArtboardProps['scale'];
  /** With `fit`, also keep the board inside the window. Off in side-by-side sheets. */
  fitHeight?: boolean;
  guides?: boolean;
  label?: boolean;
}

const frame = ({ format = 'feedSquare', scale, fitHeight, guides, label }: AdFrameProps) => ({ format: formats[format], scale, fitHeight, guides, label });

/* ── Portrait capsule ──────────────────────────────────── */

export interface PortraitCapsuleAdProps extends AdFrameProps {
  /** Wrap the closing words in *asterisks* for the italic accent. */
  headline?: string;
  subline?: string;
  image?: SiteImage;
  /** CSS object-position for the portrait, to keep the face in the capsule. */
  focus?: string;
  cta?: string;
  /** Names one salon; leave empty to name both. */
  location?: LocationSlug;
  /** Optional price line, e.g. "From $30 · 25 min". */
  priceLine?: string;
  tone?: Tone;
}

export function PortraitCapsuleAd({
  headline = 'Self-care you’ll *look forward to*',
  subline = 'Prices up front and time reserved just for you.',
  image = portraits.nails,
  focus = '50% 30%',
  cta = 'Book now',
  location,
  priceLine: price,
  tone = 'white',
  ...rest
}: PortraitCapsuleAdProps) {
  return (
    <Artboard {...frame(rest)}>
      <div className={cx(c.creative, toneClass(tone), s.capsule)}>
        <BrandLogo className={s.brand} />
        <div className={s.text}>
          <p className={c.headline}>
            <Accent text={headline} />
          </p>
          {subline && <p className={c.sub}>{subline}</p>}
          {price && <PriceChips line={price} />}
        </div>
        <div className={s.foot}>
          <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
          <p className={c.where}>{whereLine(location)}</p>
        </div>
        <Photo image={image} shape="capsule" focus={focus} className={s.figure} />
      </div>
    </Artboard>
  );
}

/* ── Review card ───────────────────────────────────────── */

export interface ReviewCardAdProps extends AdFrameProps {
  /** A real review from src/v2/data/reviews.ts. The text is never edited. */
  review?: Review;
  cta?: string;
  /** Optional small line between the logo and the button, e.g. "Open seven days". */
  subline?: string;
  tone?: Tone;
}

// Share of the board the quote may fill, by shape. Tuned by eye against the longest pick.
const quoteBox: Record<Shape, { w: number; h: number }> = {
  square: { w: 0.74, h: 0.42 },
  portrait: { w: 0.74, h: 0.46 },
  tall: { w: 0.72, h: 0.4 },
  landscape: { w: 0.76, h: 0.42 },
  wide: { w: 0.78, h: 0.34 },
};

/** Largest type that fits the quote in its box: the text is fixed, so the size gives. */
export const quoteSize = (text: string, width: number, height: number) => {
  const box = quoteBox[shapeOf({ width, height })];
  const u = unitOf(width, height);
  // A character takes about 0.5em by a 1.36em line.
  const fit = Math.sqrt((box.w * width * box.h * height * 0.86) / (text.length * 0.5 * 1.36));
  return Math.round(Math.max(u * 2.7, Math.min(u * 7.2, fit)));
};

export function ReviewCardAd({ review = creativeReviews[0], cta = 'Book now', subline, tone = 'mint', ...rest }: ReviewCardAdProps) {
  const f = frame(rest);
  const place = locationsV2.find((l) => l.slug === review.location);
  return (
    <Artboard {...f}>
      <div className={cx(c.creative, toneClass(tone), s.review)}>
        <figure className={s.card}>
          <StarRow rating={review.rating} />
          <blockquote className={s.quote} style={{ fontSize: quoteSize(review.text, f.format.width, f.format.height) }}>
            {review.text}
          </blockquote>
          <figcaption className={s.by}>
            <span className={s.author}>
              <strong>{firstName(review.author)}</strong>
              <span>Meraki Spa {place?.name}</span>
            </span>
            <span className={s.source}>Google review</span>
          </figcaption>
        </figure>
        <div className={s.bar}>
          <BrandLogo />
          {subline && <p className={cx(c.where, s.proof)}>{subline}</p>}
          <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
        </div>
      </div>
    </Artboard>
  );
}

/* ── Menu price ────────────────────────────────────────── */

export interface MenuPriceAdProps extends AdFrameProps {
  /** Service slug from src/data/services.ts. Fills the name, price, time, line and photo. */
  service?: string;
  /** Override the service name. */
  headline?: string;
  /** Override the one-line description. */
  subline?: string;
  image?: SiteImage;
  focus?: string;
  cta?: string;
  location?: LocationSlug;
  /** Override the price line. The default is the real from-price and time. */
  priceLine?: string;
  tone?: Tone;
}

/** "From $30 · 25 min" as two chips. */
export function PriceChips({ line }: { line: string }) {
  return (
    <p className={c.chips}>
      {line.split(' · ').map((part, i) => (
        <span key={part} className={cx(c.chip, i === 0 && c.chipStrong)}>
          {part}
        </span>
      ))}
    </p>
  );
}

export function MenuPriceAd({ service: slug = 'signature-manicure', headline, subline, image, focus, cta = 'Book now', location, priceLine: price, tone = 'white', ...rest }: MenuPriceAdProps) {
  const sv = service(slug);
  // Facials and HydraFacials are Lynnfield only; never let an ad imply otherwise.
  const lynnfieldOnly = ['facials', 'hydrafacials'].includes(sv.family);
  const where = lynnfieldOnly ? 'Lynnfield only' : whereLine(location);
  const f = frame(rest);
  // On 9:16 boards a 9:16 photo fills the frame and the copy moves to a panel at the top,
  // clear of the subject in the middle. Other photos keep the inset layout.
  const photo = image ?? (shapeOf(f.format) === 'tall' ? verticalImage(sv) : undefined) ?? sv.image;
  const bleed = shapeOf(f.format) === 'tall' && photo.height / photo.width > 1.5;
  return (
    <Artboard {...f}>
      <div className={cx(c.creative, toneClass(tone), s.menu, bleed && s.menuBleed)}>
        {/* Painted pictures sit mid-frame, so on a full-bleed board they move down to clear the panel. */}
        <Photo image={photo} shape="xl" focus={focus} shift={bleed && LOOK === 'painted' ? '9%' : undefined} className={cx(s.photo, bleed && c.bleed)} />
        <div className={cx(s.menuCopy, bleed && c.panel)}>
          <div className={s.menuHead}>
            <Eyebrow>{where}</Eyebrow>
            <BrandLogo className={s.menuLogo} />
          </div>
          <div className={s.text}>
            <p className={c.headline}>
              <Accent text={headline ?? sv.name} />
            </p>
            {/* The panel stays short so it does not cover the subject: no description on a full-bleed board. */}
            {(!bleed || subline) && <p className={c.sub}>{subline ?? sv.description}</p>}
          </div>
          <div className={s.menuFoot}>
            <PriceChips line={price ?? priceLine(sv)} />
            <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
          </div>
        </div>
      </div>
    </Artboard>
  );
}

export const adVariants = {
  'Portrait capsule': PortraitCapsuleAd,
  'Review card': ReviewCardAd,
  'Menu price': MenuPriceAd,
} as const;

export type AdVariant = keyof typeof adVariants;
