/**
 * Organic post templates for Instagram, Facebook and TikTok. Organic posts
 * cannot carry a link, so they close on "Link in bio" instead of a button,
 * except where the frame is also used as a story with a link sticker.
 *
 * Like the ads, every default is read from the site data.
 */
import type { ReactNode } from 'react';
import { images, type SiteImage } from '../../data/images';
import { LOOK } from '../../data/look';
import { painted } from '../../data/painted';
import { sanitation } from '../../data/policies';
import { Accent } from '../../lib/Accent';
import { portraits, stills, teamPhotos } from '../../v2/data/images';
import type { Review } from '../../v2/data/reviews';
import { locationsV2, type LocationSlug } from '../../v2/data/site';
import { Artboard, type ArtboardProps } from '../components/Artboard';
import { BrandLogo, CtaChip, ctaKind, cx, Eyebrow, Photo, StarRow, toneClass, type Tone } from '../components/brand';
import c from '../components/creative.module.css';
import { formats } from '../data/formats';
import { addressLine, creativeReviews, firstName, hoursRows, optionRow, priceLine, salon, service, serviceRow, whereLine, type PriceRow } from '../data/picks';
import { quoteSize } from '../ads/AdCreatives';
import s from './social.module.css';

export interface PostFrameProps {
  scale?: ArtboardProps['scale'];
  fitHeight?: boolean;
  guides?: boolean;
  label?: boolean;
}

const LINK_IN_BIO = 'Link in our bio';

/* ── Service spotlight ─────────────────────────────────── */

export interface ServiceSpotlightProps extends PostFrameProps {
  /** Service slug from src/data/services.ts. */
  service?: string;
  /** Small line above the name. */
  kicker?: string;
  headline?: string;
  body?: string;
  image?: SiteImage;
  focus?: string;
  location?: LocationSlug;
  tone?: Tone;
}

export function ServiceSpotlight({ service: slug = 'seasonal-spa-pedicure', kicker = 'On the menu', headline, body, image, focus, location, tone = 'mint', ...frame }: ServiceSpotlightProps) {
  const sv = service(slug);
  const where = ['facials', 'hydrafacials'].includes(sv.family) ? 'Lynnfield only' : whereLine(location);
  return (
    <Artboard format={formats.feedPortrait} name="Service spotlight" {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.spotlight)}>
        <div className={s.row}>
          <Eyebrow>{kicker}</Eyebrow>
          <BrandLogo className={s.smallLogo} />
        </div>
        <Photo image={image ?? sv.image} shape="xl" focus={focus} className={s.fill} />
        <div className={s.stack}>
          <p className={c.headline}>
            <Accent text={headline ?? sv.name} />
          </p>
          <p className={c.sub}>{body ?? sv.description}</p>
        </div>
        <div className={s.row}>
          <p className={c.chips}>
            {priceLine(sv)
              .split(' · ')
              .map((part, i) => (
                <span key={part} className={cx(c.chip, i === 0 && c.chipStrong)}>
                  {part}
                </span>
              ))}
          </p>
          <p className={c.where}>{where}</p>
        </div>
      </div>
    </Artboard>
  );
}

/* ── Review quote ──────────────────────────────────────── */

export interface ReviewQuoteProps extends PostFrameProps {
  /** A real review from src/v2/data/reviews.ts, shown exactly as written. */
  review?: Review;
  tone?: Tone;
}

export function ReviewQuote({ review = creativeReviews[1], tone = 'deep', ...frame }: ReviewQuoteProps) {
  const place = locationsV2.find((l) => l.slug === review.location);
  const { width, height } = formats.feedSquare;
  return (
    <Artboard format={formats.feedSquare} name="Review quote" {...frame}>
      <figure className={cx(c.creative, toneClass(tone), s.reviewPost)}>
        <div className={s.row}>
          <StarRow rating={review.rating} />
          <Eyebrow>Google review</Eyebrow>
        </div>
        <blockquote className={s.bigQuote} style={{ fontSize: quoteSize(review.text, width, height) * 1.12 }}>
          {review.text}
        </blockquote>
        <figcaption className={s.row}>
          <span className={s.credit}>
            <strong>{firstName(review.author)}</strong>
            <span>Meraki Spa {place?.name}</span>
          </span>
          <BrandLogo className={s.smallLogo} />
        </figcaption>
      </figure>
    </Artboard>
  );
}

/* ── Open today ────────────────────────────────────────── */

export interface HoursCardProps extends PostFrameProps {
  location?: LocationSlug;
  /** Which row of the salon's hours is "today". 0 weekdays, 1 Saturday, 2 Sunday and holidays. */
  today?: 0 | 1 | 2;
  kicker?: string;
  image?: SiteImage;
  focus?: string;
  tone?: Tone;
}

/** "Open today" card for one salon. Hours, address and phone come from the location data. */
export function HoursCard({ location = 'lynnfield', today = 0, kicker = 'Open today', image, focus, tone = 'white', ...frame }: HoursCardProps) {
  const place = salon(location);
  const rows = hoursRows(place);
  const now = rows[today] ?? rows[0];
  return (
    <Artboard format={formats.feedSquare} name={`Open today, ${place.name}`} {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.hours)}>
        <div className={s.row}>
          <BrandLogo />
          <Eyebrow>
            {kicker} in {place.name}
          </Eyebrow>
        </div>
        <Photo image={image ?? place.photos[0]} shape="xl" focus={focus} className={s.fill} />
        <p className={c.headline}>
          <Accent text={now.hours.replace(' to ', ' *to* ')} />
        </p>
        <div className={s.hoursFoot}>
          <dl className={s.hoursList}>
            {rows.map((r, i) => (
              <div key={r.days} className={cx(s.hoursRow, i === today && s.hoursNow)}>
                <dt>{r.days}</dt>
                <dd>{r.hours}</dd>
              </div>
            ))}
          </dl>
          <p className={c.where}>
            {place.street}
            <br />
            {place.city}, {place.region} {place.postalCode}
            <br />
            {place.phone}
          </p>
        </div>
      </div>
    </Artboard>
  );
}

/* ── Gift card reminder ────────────────────────────────── */

export interface GiftCardPostProps extends PostFrameProps {
  headline?: string;
  body?: string;
  cta?: string;
  /**
   * The gift card still life by default. Pass `images.giftCards` for Meraki's
   * real card photo, which is shown whole on a white card instead of cropped.
   */
  image?: SiteImage;
  focus?: string;
  tone?: Tone;
}

export function GiftCardPost({ headline = 'Give the gift of *time off*', body = 'Good for any service at either salon. Send one online in minutes.', cta = 'Buy a gift card', image = stills.giftCard, focus, tone = 'deep', ...frame }: GiftCardPostProps) {
  // The real card photo is a product shot on white: show all of it rather than crop the lettering.
  const whole = image === images.giftCards;
  return (
    <Artboard format={formats.feedSquare} name="Gift card reminder" {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.gift)}>
        <Photo image={image} shape="xl" focus={focus} className={cx(s.fill, whole && s.giftPhoto)} />
        <div className={s.stack}>
          <p className={c.headline}>
            <Accent text={headline} />
          </p>
          <p className={c.sub}>{body}</p>
        </div>
        <div className={s.row}>
          <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
          <BrandLogo className={s.smallLogo} />
        </div>
      </div>
    </Artboard>
  );
}

/* ── Seasonal gift card ────────────────────────────────── */

export interface SeasonalGiftPostProps extends PostFrameProps {
  kicker?: string;
  headline?: string;
  body?: string;
  cta?: string;
  /** A 4:5 still life with quiet space in its upper third, where the panel sits. */
  image?: SiteImage;
  tone?: Tone;
}

/**
 * A seasonal gift card post: the still life fills the frame and the copy sits
 * on a solid panel over the empty upper third. Swap the image each season.
 */
export function SeasonalGiftPost({
  kicker = 'Holiday gifting',
  headline = 'Give the gift of *time off*',
  body = 'A Meraki gift card works for any service at either salon. Send one online in minutes.',
  cta = 'Buy a gift card',
  image = stills.winter,
  tone = 'deep',
  ...frame
}: SeasonalGiftPostProps) {
  return (
    <Artboard format={formats.feedPortrait} name="Gift card, seasonal" {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.seasonal)}>
        <Photo image={image} shift={LOOK === 'painted' ? '15%' : undefined} className={c.bleed} />
        <div className={c.panel}>
          <div className={s.row}>
            <Eyebrow>{kicker}</Eyebrow>
            <BrandLogo className={s.smallLogo} />
          </div>
          <p className={c.headline}>
            <Accent text={headline} />
          </p>
          <p className={c.sub}>{body}</p>
          <div className={s.row}>
            <CtaChip kind={ctaKind(cta)}>{cta}</CtaChip>
            <span className={c.where}>{LINK_IN_BIO}</span>
          </div>
        </div>
      </div>
    </Artboard>
  );
}

/* ── Carousel ──────────────────────────────────────────── */

export interface CarouselSlide {
  title: string;
  body: string;
  image?: SiteImage;
  focus?: string;
  /** Real menu rows, shown as a short price list. */
  rows?: PriceRow[];
}

export interface CarouselContent {
  cover: { kicker?: string; headline: string; subline?: string; image: SiteImage; focus?: string };
  /** Two content frames. */
  slides: [CarouselSlide, CarouselSlide];
  closing: { headline: string; subline?: string; cta: string; location?: LocationSlug };
  tone?: Tone;
}

/** The default carousel: what a new guest should know, each line backed by the site data. */
export const newGuestCarousel: CarouselContent = {
  cover: {
    kicker: 'New to Meraki',
    headline: 'Three things to know *before you book*',
    subline: 'Swipe for prices, clean tools and how to book.',
    image: portraits.nails,
    focus: '50% 28%',
  },
  slides: [
    {
      title: 'Prices *before you book*',
      body: 'Every service lists its base price and time, so there are no surprises at the desk.',
      rows: [serviceRow('signature-manicure'), optionRow('gel-manicure-pedicure', 'Gel Manicure'), serviceRow('signature-pedicure')],
      image: service('signature-manicure').image,
      focus: '50% 60%',
    },
    {
      title: 'Clean tools, *every guest*',
      // Kept to what src/data/policies.ts says about sanitation.
      body: `${sanitation[0]} Files, buffers and pedicure liners are single-use.`,
      image: teamPhotos.hands,
    },
  ],
  closing: {
    headline: 'Book online *in minutes*',
    subline: 'Choose a salon, a service and a time. Your appointment is reserved just for you.',
    cta: 'Book now',
  },
};

export const hydrafacialCarousel: CarouselContent = {
  tone: 'blush',
  cover: {
    kicker: 'Lynnfield only',
    headline: 'Three HydraFacials, *one glow*',
    subline: 'Swipe to compare the tiers, with prices and times.',
    image: portraits.hydraGlow,
    focus: '50% 30%',
  },
  slides: [
    {
      title: 'Signature and *Clarifying*',
      body: `Both take ${service('signature-hydrafacial').minutes} minutes. Signature cleanses, exfoliates, extracts and hydrates. Clarifying focuses on congested, blemish-prone skin.`,
      rows: [serviceRow('signature-hydrafacial', ''), serviceRow('clarifying-hydrafacial', '')],
      image: service('signature-hydrafacial').image,
    },
    {
      title: 'Platinum, *the full treatment*',
      body: `Our most complete HydraFacial, with added steps. It takes ${service('platinum-hydrafacial').minutes} minutes.`,
      rows: [serviceRow('platinum-hydrafacial', '')],
      image: service('platinum-hydrafacial').image,
    },
  ],
  closing: {
    headline: 'Find your tier *in Lynnfield*',
    subline: 'Book online and tell us about your skin when you arrive.',
    cta: 'Book now',
    location: 'lynnfield',
  },
};

const total = 4;

function Counter({ n }: { n: number }) {
  return (
    <span className={s.counter} aria-label={`Frame ${n} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i === n - 1 ? s.dotOn : undefined} />
      ))}
    </span>
  );
}

const Swipe = () => (
  <span className={s.swipe}>
    Swipe
    <svg viewBox="0 0 24 12" aria-hidden="true">
      <path d="M1 6h21M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

function Frame({ n, tone, className, children, ...frame }: { n: number; tone: Tone; className?: string; children: ReactNode } & PostFrameProps) {
  return (
    <Artboard format={formats.feedPortrait} name={`Carousel ${n} of ${total}`} {...frame}>
      <div className={cx(c.creative, toneClass(tone), s.slide, className)}>{children}</div>
    </Artboard>
  );
}

function PriceList({ rows }: { rows: PriceRow[] }) {
  return (
    <ul className={s.prices}>
      {rows.map((r) => (
        <li key={r.name}>
          <span className={s.priceName}>{r.name}</span>
          <span className={s.priceMeta}>{[r.time, r.price].filter(Boolean).join(' · ')}</span>
        </li>
      ))}
    </ul>
  );
}

/** The four frames of a carousel post, in order: cover, two content frames, call to action. */
export function CarouselFrames({ content = newGuestCarousel, ...frame }: { content?: CarouselContent } & PostFrameProps) {
  const tone = content.tone ?? 'mint';
  const { cover, slides, closing } = content;
  const places = closing.location ? [salon(closing.location)] : locationsV2;
  return (
    <>
      <Frame n={1} tone={tone} className={s.cover} {...frame}>
        <div className={s.row}>
          <BrandLogo />
          {cover.kicker && <Eyebrow>{cover.kicker}</Eyebrow>}
        </div>
        <div className={s.stack}>
          <p className={c.headline}>
            <Accent text={cover.headline} />
          </p>
          {cover.subline && <p className={c.sub}>{cover.subline}</p>}
        </div>
        <Photo image={cover.image} shape="capsule" focus={cover.focus} className={s.coverPhoto} />
        <div className={s.row}>
          <Swipe />
          <Counter n={1} />
        </div>
      </Frame>

      {slides.map((slide, i) => (
        <Frame key={slide.title} n={i + 2} tone="white" {...frame}>
          <span className={s.number}>{i + 1}</span>
          <div className={s.stack}>
            <p className={c.headline}>
              <Accent text={slide.title} />
            </p>
            <p className={c.sub}>{slide.body}</p>
          </div>
          {slide.rows && <PriceList rows={slide.rows} />}
          {slide.image ? <Photo image={slide.image} shape="xl" focus={slide.focus} className={s.fill} /> : <span className={s.fill} />}
          <div className={s.row}>
            <BrandLogo className={s.smallLogo} />
            <Counter n={i + 2} />
          </div>
        </Frame>
      ))}

      <Frame n={4} tone="deep" className={s.closing} {...frame}>
        <BrandLogo />
        <div className={s.stack}>
          <p className={c.headline}>
            <Accent text={closing.headline} />
          </p>
          {closing.subline && <p className={c.sub}>{closing.subline}</p>}
        </div>
        <ul className={s.places}>
          {places.map((l) => (
            <li key={l.slug}>
              <strong>{l.name}</strong>
              <span>{addressLine(l)}</span>
              <span>{l.phone}</span>
            </li>
          ))}
        </ul>
        <div className={s.row}>
          <span className={s.ctaGroup}>
            <CtaChip kind={ctaKind(closing.cta)}>{closing.cta}</CtaChip>
            <span className={c.where}>{LINK_IN_BIO}</span>
          </span>
          <Counter n={4} />
        </div>
      </Frame>
    </>
  );
}

/* ── Highlight covers ──────────────────────────────────── */

/** One painted object, with an optional letter set in real type on top (the pin's white circle is left blank for it). */
const Mark = ({ art, letter }: { art: string; letter?: string }) => (
  <span className={s.mark}>
    <img src={painted(art).src} alt="" />
    {letter && <b>{letter}</b>}
  </span>
);

export const highlightCovers: { label: string; icon: ReactNode }[] = [
  { label: 'Services', icon: <Mark art="elements/polish-trio" /> },
  { label: 'Lynnfield', icon: <Mark art="elements/pin" letter="L" /> },
  { label: 'Newburyport', icon: <Mark art="elements/pin" letter="N" /> },
  { label: 'Gift cards', icon: <Mark art="elements/gift-card" /> },
  { label: 'Reviews', icon: <Mark art="elements/star" /> },
  { label: 'Journal', icon: <Mark art="elements/book" /> },
];

/**
 * One story-highlight cover. Instagram shows only the center as a circle, so
 * one painted object sits dead center on a full-bleed pale aqua field and nothing else is drawn.
 */
export function HighlightCover({ name, icon, ...frame }: { name: string; icon: ReactNode } & PostFrameProps) {
  return (
    <Artboard format={formats.highlightCover} name={name} overlay={<span className={s.cropGuide} />} {...frame}>
      <div className={s.highlight} role="img" aria-label={`${name} highlight cover`}>
        <span className={s.highlightIcon}>{icon}</span>
      </div>
    </Artboard>
  );
}

/** The covers as they appear on the profile: round, with the highlight name beneath. */
export function HighlightRow() {
  return (
    <ul className={s.highlightRow}>
      {highlightCovers.map((h) => (
        <li key={h.label}>
          <span className={s.highlightRound}>{h.icon}</span>
          <span>{h.label}</span>
        </li>
      ))}
    </ul>
  );
}
