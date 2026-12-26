/**
 * Page sections shared across the Nov 15 templates. Each mirrors a module from
 * the Tend audit (see reference/tend-audit/), rebuilt for a two-location spa.
 */
import type { ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { familyCardImage } from '../../data/lookImages';
import { availabilityLabel, getFamily, getService, servicesInFamily, type ServiceFamily } from '../../data/services';
import { STAND_INS_IN_PRODUCTION, type PhotoSlot } from '../../data/realPhotos';
import type { ArticleSummary } from '../../journal/types';
import { Accent, stripAccent } from '../../lib/Accent';
import { asset, url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import type { MapPin } from '../enhance';
import { TILE_FROM_SERVICE } from '../data/homeSettings';
import { OFFER_ENABLED, firstTimeOffer, type Offer } from '../data/offer';
import { reviewMonth, reviewsFetched, type Review } from '../data/reviews';
import { bookLink, locationsV2, offersFamily, serviceAtSalon, totalReviewCount, type LocationV2 } from '../data/site';
import { BookButton, CheckChip, Chevron, ClientTodo, MaskedImage, Pill, Rich, SectionIntro, Stars, TextLink, responsive } from './ui';
import { useLaunchView } from '../../lib/launchView';
import s from './sections.module.css';

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/* ── Hero ─────────────────────────────────────────────── */

export interface HeroV2Props {
  /** Wrap words in *asterisks* for the italic accent. */
  title: string;
  lead: ReactNode;
  actions: ReactNode;
  left: SiteImage;
  right: SiteImage;
  /** Breadcrumbs or a label above the heading. */
  above?: ReactNode;
  /** Bullets, a rating line or a sub-heading under the buttons. */
  below?: ReactNode;
  /** Extra portraits for the strip that replaces the side images on small screens. */
  strip?: SiteImage[];
}

/**
 * How wide a hero portrait is drawn: a column of the three-column grid on a
 * wide screen, a picture of the strip on a narrow one. The side portraits and
 * the strip share it, so a phone fetches each file once. A page that preloads
 * its right portrait passes the same value (see `heroPreload`).
 */
export const HERO_SIZES = '(max-width: 62rem) min(46vw, 13rem), min(25.75rem, 24vw)';

/** The `preloadImage` for a page that opens with HeroV2: its right portrait, with the same `srcset` and `sizes` as the <img>. */
export const heroPreload = (right: SiteImage) => ({ src: right.src, srcSet: right.srcSet, sizes: HERO_SIZES });

/**
 * The phone strip's order. The strip is centred and clipped, so a phone sees its middle two pictures, and the
 * higher of those (odd places are pushed down) is the largest thing on the first screen. The right portrait
 * goes there, so it is the same picture that leads on a wide screen; the left one stays beside it.
 * Two pictures: right, left. Four: extra, left, right, extra.
 */
export const heroStripOrder = <T,>(left: T, right: T, strip: T[]): T[] => (strip.length ? [strip[0], left, right, ...strip.slice(1)] : [right, left]);

/**
 * Centered promise between two staggered capsule portraits. Holds the page's <h1>.
 *
 * The right portrait is the page's main picture (Dec 11, 2026): on a wide
 * screen the left one is pulled up under the header, so the right one is the
 * largest thing on screen, and the strip puts it in the same place on a phone.
 * It is preloaded (`heroPreload`) and loads first; the left one loads at once
 * too, at the usual priority. Until Dec 11 the left one was preloaded and the
 * right one loaded lazily, so the largest picture came last.
 */
export function HeroV2({ title, lead, actions, left, right, above, below, strip = [] }: HeroV2Props) {
  return (
    <section className={s.hero}>
      <MaskedImage image={left} shape="capsule" eager sizes={HERO_SIZES} className={cx(s.heroSide, s.heroLeft)} />
      <div className={s.heroCopy}>
        {above}
        <h1>
          <Accent text={title} />
        </h1>
        <p className={s.heroLead}>{lead}</p>
        <div className={s.heroActions}>{actions}</div>
        {below}
      </div>
      <MaskedImage image={right} shape="capsule" priority sizes={HERO_SIZES} className={cx(s.heroSide, s.heroRight)} />
      {/* Below 62rem the two side pictures are hidden and this strip shows instead, so it carries their
          alt text: a photo keeps its description on a phone. Painted pictures are alt="" in their data, and the
          strip's extra pictures are always decoration. Above 62rem the strip is hidden, so nothing is read twice.
          The two portraits load the way the side ones do, with the same `sizes`, so each screen fetches one file
          for both copies; the extra pictures load lazily. */}
      <div className={s.heroStrip}>
        {heroStripOrder(left, right, strip).map((img) =>
          img === right ? (
            <MaskedImage key={img.src} image={img} shape="capsule" priority sizes={HERO_SIZES} />
          ) : img === left ? (
            <MaskedImage key={img.src} image={img} shape="capsule" eager sizes={HERO_SIZES} />
          ) : (
            <MaskedImage key={img.src} image={{ ...img, alt: '' }} shape="capsule" sizes={HERO_SIZES} />
          ),
        )}
      </div>
    </section>
  );
}

/* ── Service family tiles ─────────────────────────────── */

/**
 * The "from" price for a family: the named service's price when one is given
 * (TILE_FROM_SERVICE in src/v2/data/homeSettings.ts), otherwise the lowest base
 * price in the family. Null when no service lists one. With `at`, only the
 * services that salon offers count, so a salon never quotes a price for
 * something it does not do (brow lamination is Lynnfield only, Dec 2, 2026).
 */
export const familyFromPrice = (slug: string, fromService?: string, at?: LocationV2['slug']) => {
  const inFamily = servicesInFamily(slug).filter((sv) => !at || serviceAtSalon(sv.slug, at));
  const quoted = fromService ? inFamily.find((sv) => sv.slug === fromService)?.fromPrice : undefined;
  if (quoted !== undefined && quoted !== null) return quoted;
  const prices = inFamily
    .map((sv) => sv.fromPrice)
    .filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
};

/**
 * Quick links to each family hub, straight under the hero. `withPrices` (the
 * home page since Nov 23, 2026) adds a small picture and "from $X" to each, so
 * lashes and HydraFacial read as real, bookable services and not just words.
 * The picture is decorative: the name beside it says the same thing.
 */
export function FamilyTiles({
  families,
  heading,
  withPrices,
  fromService = {},
  serviceLinks = [],
}: {
  families: ServiceFamily[];
  heading?: string;
  withPrices?: boolean;
  /** Family slug to the service its "from $X" quotes. Families left out quote their lowest price. */
  fromService?: Partial<Record<string, string>>;
  /** Service slugs linked under the tiles by their menu names, with no heading (Dec 15, link-only batch). */
  serviceLinks?: string[];
}) {
  const links = serviceLinks.map(getService).filter((x) => x !== undefined);
  return (
    <nav className={`container ${s.tilesWrap}`} aria-label="Services">
      {heading && (
        <p className={s.tilesHeading}>
          <Accent text={heading} />
        </p>
      )}
      <ul className={cx(s.tiles, withPrices && s.tilesRich)}>
        {families.map((f) => {
          const from = withPrices ? familyFromPrice(f.slug, fromService[f.slug]) : null;
          return (
            <li key={f.slug}>
              <a href={url(`/services/${f.slug}/`)} className={cx(s.tile, withPrices && s.tileRich)}>
                {withPrices && <img className={s.tileThumb} src={f.image.src} {...responsive(f.image, { sizes: '4rem', cover: f.image.width / f.image.height })} alt="" width={64} height={64} loading="lazy" decoding="async" />}
                <span className={s.tileText}>
                  {/* The space keeps "Nails from $25" from reading as "Nailsfrom $25" in snippets; the column layout ignores it. */}
                  <span className={s.tileName}>{f.name}</span>{' '}
                  {from !== null && <span className={s.tilePrice}>from {formatPrice(from)}</span>}
                  {/* A family with no price yet says when and where instead: massage, "Lynnfield, from January". */}
                  {withPrices && from === null && availabilityLabel(f.slug) && <span className={s.tilePrice}>{availabilityLabel(f.slug)}</span>}
                </span>
              </a>{' '}
            </li>
          );
        })}
      </ul>
      {links.length > 0 && (
        <ul className={s.tileLinks}>
          {links.map((x) => (
            <li key={x.slug}>
              <a href={url(`/services/${x.slug}/`)}>{x.name}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

/**
 * The line above a page's H1 that says what and where, e.g. "Nail salon & day
 * spa · Lynnfield & Newburyport, MA". A paragraph, not a heading.
 */
export function HeroEyebrow({ children }: { children: ReactNode }) {
  return <p className={s.heroEyebrow}>{children}</p>;
}

/**
 * Compact rating for a hero: "★ 4.7 · 196 Google reviews in Lynnfield". Always
 * names the salon, because the two Google profiles have different ratings.
 */
export function HeroRating({ location }: { location: LocationV2 }) {
  return (
    <p className={s.heroRating}>
      <Stars rating={location.rating} tone="deep" />
      <span>
        <strong>{location.rating.toFixed(1)}</strong> · {location.reviewCount} Google reviews in {location.name}
      </span>
    </p>
  );
}

/* ── Rating summary ───────────────────────────────────── */

/**
 * The Google review line. Numbers come from the two Google profiles. As the owner chose on Dec 16, 2026:
 * no salon: "327 Google reviews across both salons", with no stars and no rating;
 * `textOnly`: "4.7 from 196 Google reviews of our Lynnfield salon", for services one salon offers;
 * a salon on its own page: its stars, rating and count, as before.
 */
export function RatingLine({ location, onDark, textOnly }: { location?: LocationV2; onDark?: boolean; textOnly?: boolean }) {
  return (
    <p className={cx(s.ratingLine, onDark && s.ratingDark)}>
      {location && !textOnly && <Stars rating={location.rating} tone={onDark ? 'brand' : 'deep'} />}
      <span>
        {location ? (
          <>
            <strong>{location.rating.toFixed(1)}</strong> from {location.reviewCount} Google reviews{textOnly && ` of our ${location.name} salon`}
          </>
        ) : (
          <>
            <strong>{totalReviewCount} Google reviews</strong> across both salons
          </>
        )}
      </span>
    </p>
  );
}

/* ── Split feature (image + copy) ─────────────────────── */

export interface SplitProps {
  image: SiteImage;
  title: string;
  children: ReactNode;
  id?: string;
  /** Put the image on the right. */
  flip?: boolean;
  shape?: 'xl' | 'card' | 'capsule';
  ratio?: string;
}

export function Split({ image, title, children, id, flip, shape = 'xl', ratio = '1 / 1' }: SplitProps) {
  return (
    <section className={`container ${s.section}`} aria-labelledby={id}>
      <div className={cx(s.split, flip && s.flip)}>
        <MaskedImage image={image} shape={shape} ratio={ratio} className={s.splitMedia} />
        <div className={s.splitCopy}>
          <h2 id={id}>
            <Accent text={title} />
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}

/**
 * Two-column chip grid. Chips past `visible` sit behind a "View more" toggle.
 * On phones only `visibleSmall` show before the toggle (audit, Nov 24, 2026):
 * the chips between the two counts are drawn in both places and CSS shows one
 * copy per screen size, so nothing is announced twice.
 */
export function ChipGrid({ chips, visible = 8, visibleSmall = 4, onDark }: { chips: { label: string; href?: string }[]; visible?: number; visibleSmall?: number; onDark?: boolean }) {
  const small = Math.min(visibleSmall, visible);
  const rest = chips.slice(visible);
  const list = (items: typeof chips, only?: 'wide' | 'small') => (
    <ul className={cx(s.chipGrid, only === 'wide' && s.wideOnly, only === 'small' && s.smallOnly)}>
      {items.map((c) => (
        <li key={c.label}>
          <CheckChip href={c.href} onDark={onDark}>
            {c.label}
          </CheckChip>
        </li>
      ))}
    </ul>
  );
  const between = chips.slice(small, visible);
  return (
    <div className={s.chips}>
      {list(chips.slice(0, small))}
      {between.length > 0 && list(between, 'wide')}
      {(rest.length > 0 || between.length > 0) && (
        <details className={cx(s.more, onDark && s.moreDark, rest.length === 0 && s.smallOnly)}>
          <summary>
            <span className={s.moreClosed}>View more</span>{' '}
            <span className={s.moreOpen}>View less</span>
            <Chevron />
          </summary>
          {/* .more is a reversed column (the toggle sits below the chips), so these read bottom-up: phones see `between` first. */}
          {rest.length > 0 && list(rest)}
          {between.length > 0 && list(between, 'small')}
        </details>
      )}
    </div>
  );
}

/* ── Reviews ──────────────────────────────────────────── */

export interface ReviewCarouselProps {
  reviews: Review[];
  title?: string;
  id?: string;
  /** Show this salon's Google rating and link above the cards. */
  location?: LocationV2;
}

const LONG = 330;

/**
 * Large-type review cards in a scroll-snap row: swipe or scroll without
 * JavaScript; the buttons appear once enhance() has wired them up.
 */
export function ReviewCarousel({ reviews, title = 'Why people love *Meraki*', id = 'reviews', location }: ReviewCarouselProps) {
  const locationName = (slug: string) => locationsV2.find((l) => l.slug === slug)?.name ?? '';
  return (
    <section className={s.section} aria-labelledby={id} data-carousel>
      <div className="container">
        <SectionIntro
          id={id}
          title={title}
          align="left"
          lead={location ? <RatingLine location={location} /> : undefined}
          action={
            // No arrows when there is a single review to show.
            reviews.length > 1 && (
              <div className={s.controls} data-carousel-controls hidden>
                <button type="button" className={s.round} data-carousel-prev aria-label="Previous review">
                  <Chevron />
                </button>
                <button type="button" className={s.next} data-carousel-next>
                  Next <Chevron />
                </button>
              </div>
            )
          }
        />
      </div>
      <ul className={s.reviewTrack} data-carousel-track tabIndex={0} aria-label="Guest reviews">
        {reviews.map((r) => (
          <li key={r.id} className={s.reviewCard}>
            {/* The quote sits in the middle of the space above the footer, so a short review does not hang at the top of a tall card. */}
            <div className={s.reviewBody}>
              <blockquote className={cx(s.quote, r.text.length > LONG && s.clamp)}>{r.text}</blockquote>
              {r.text.length > LONG && (
                <details className={s.readMore}>
                  <summary>
                    <span className={s.moreClosed}>Read more</span>{' '}
                    <span className={s.moreOpen}>Read less</span>
                  </summary>
                </details>
              )}
            </div>
            <footer className={s.reviewFoot}>
              <Stars rating={r.rating} label={`${r.rating} out of 5 stars`} />
              <span className={s.reviewSource}>Google review · {reviewMonth(r.date)}</span>{' '}
              <cite className={s.reviewBy}>
                <strong>{r.author}</strong> {locationName(r.location)}
              </cite>
            </footer>
          </li>
        ))}
      </ul>
      <div className={`container ${s.reviewNote}`}>
        <p>
          Reviews are shown as written on Google, last updated {reviewMonth(reviewsFetched)}.{' '}
          {(location ? [location] : locationsV2).map((l, i) => (
            <span key={l.slug}>
              {i > 0 && ' · '}
              <a href={l.googleProfileUrl} rel="noopener">
                Read all {l.name} reviews
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ── Locations + map ──────────────────────────────────── */

const todayHours = (l: LocationV2) => l.hours?.[0] ?? '';

export const toPins = (list: LocationV2[]): MapPin[] =>
  list.map((l) => ({
    slug: l.slug,
    name: l.name,
    lat: l.lat,
    lng: l.lng,
    address: `${l.street}, ${l.city}, ${l.region} ${l.postalCode}`,
    phone: l.phone,
    rating: l.rating,
    reviewCount: l.reviewCount,
    hours: todayHours(l),
    href: url(`/locations/${l.slug}/`),
    bookHref: url(bookLink({ location: l.slug }).href),
    bookDirect: bookLink({ location: l.slug }).direct,
    directionsUrl: l.directionsUrl,
  }));

/** Interactive map, loaded only when scrolled near. Falls back to the address and directions links. */
export function LocationMap({ locations = locationsV2, className, label = 'Map of Meraki Spa locations' }: { locations?: LocationV2[]; className?: string; label?: string }) {
  return (
    <div className={cx(s.map, className)} role="region" aria-label={label}>
      <div className={s.mapCanvas} data-map data-pins={JSON.stringify(toPins(locations))} data-pin-icon={asset('/brand/meraki-swan-teal.svg')}>
        <ul className={s.mapFallback}>
          {locations.map((l) => (
            <li key={l.slug}>
              <strong>Meraki Spa {l.name}</strong>{' '}
              <span>
                {l.street}, {l.city}, {l.region} {l.postalCode}
              </span>{' '}
              <a href={l.directionsUrl} rel="noopener">
                Get directions
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** One salon as a soft rounded row: name, rating, address, hours, and three actions. */
export function LocationRow({ location, headingLevel = 'h3' }: { location: LocationV2; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <article className={s.locRow}>
      <div className={s.locHead}>
        <H className={s.locName}>
          <a href={url(`/locations/${location.slug}/`)}>{location.name}</a>
        </H>
        <p className={s.locRating}>
          <Stars rating={location.rating} tone="deep" label={`${location.rating} out of 5 on Google`} />
          <span>
            {location.rating.toFixed(1)} ({location.reviewCount})
          </span>
        </p>
      </div>
      <address className={s.locAddress}>
        {location.street}, {location.city}, {location.region} {location.postalCode}
        <br /> <a href={location.tel}>{location.phone}</a>{' '}
      </address>
      {location.hours && (
        <ul className={s.locHours} aria-label={`${location.name} hours`}>
          {location.hours.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <p className={s.locSummary}>{location.summary}</p>
      <div className={s.locActions}>
        <BookButton location={location.slug} label={`Book ${location.name}`} size="sm" button="salon-card" />
        <Pill href={`/locations/${location.slug}/`} variant="outline" size="sm" chevron>
          Salon details
        </Pill>
        <a className={s.locDirections} href={location.directionsUrl} rel="noopener">
          Directions
        </a>
      </div>
    </article>
  );
}

export function LocationsSection({ title = 'Two salons on the *North Shore*', lead, id = 'locations' }: { title?: string; lead?: ReactNode; id?: string }) {
  return (
    <section className={`container ${s.section}`} aria-labelledby={id}>
      <SectionIntro id={id} title={title} lead={lead} />
      <div className={s.locGrid}>
        <div className={s.locList}>
          {locationsV2.map((l) => (
            <LocationRow key={l.slug} location={l} />
          ))}
        </div>
        <LocationMap />
      </div>
    </section>
  );
}

/* ── Dark band ────────────────────────────────────────── */

export function DarkBand({ id, title, lead, children }: { id: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className={s.band} aria-labelledby={id}>
      <div className="container">
        <SectionIntro id={id} title={title} lead={lead} onDark />
        {children}
      </div>
    </section>
  );
}

/* ── First-time offer ─────────────────────────────────── */

/**
 * A band for a first-time offer on a higher-margin service (the owner, Nov 24,
 * 2026). Off by default (OFFER_ENABLED in src/v2/data/offer.ts), and Meraki
 * writes the offer: until then the band has no text, only a note on staging.
 * Always: a Book link, and one line asking for a Google review that names the
 * service, linked to each salon's review form.
 *
 * `family`: on a family page, books that family and shows only if the offer
 * covers it. `preview`: Storybook shows the band with the setting off.
 */
export function OfferBand({
  offer = firstTimeOffer,
  family,
  preview,
  id = 'offer',
}: {
  offer?: Offer;
  family?: ServiceFamily;
  preview?: boolean;
  id?: string;
}) {
  const production = useLaunchView();
  if (!preview && !OFFER_ENABLED) return null;
  if (family && !offer.families.includes(family.slug)) return null;
  // The live site never shows an offer Meraki has not written.
  if (production && !offer.title) return null;
  const salons = family ? locationsV2.filter((l) => offersFamily(l, family.slug)) : locationsV2;
  const names = offer.families.map((slug) => getFamily(slug)?.name.toLowerCase()).filter(Boolean);
  return (
    <section className={`container ${s.section}`} aria-labelledby={id}>
      <div className={s.offer}>
        <div className={s.offerCopy}>
          <p className={s.offerEyebrow}>Your first visit</p>
          {offer.title ? (
            <h2 id={id}>
              <Accent text={offer.title} />
            </h2>
          ) : (
            <h2 id={id} className={s.offerPlaceholder}>
              Offer title
            </h2>
          )}
          {offer.body && <p>{offer.body}</p>}
          {!offer.title && (
            <ClientTodo>
              First-time offer: the owner to set the service ({names.join(', ')} were named on Nov 24), the amount, the dates and the terms. Nothing here is an offer yet; the band stays
              off (OFFER_ENABLED in src/v2/data/offer.ts) until she does.
            </ClientTodo>
          )}
          {offer.terms && <p className={s.offerTerms}>{offer.terms}</p>}
        </div>
        <div className={s.offerSide}>
          <BookButton service={family?.slug} location={salons.length === 1 ? salons[0].slug : undefined} button="offer-band" />
          <p className={s.offerReview}>
            After your visit, a Google review that names your service helps the next guest find it.{' '}
            {salons.map((l, i) => (
              <span key={l.slug}>
                {i > 0 && ' · '}
                <a href={l.reviewUrl} rel="noopener">
                  Review {l.name}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Feature cards with flanking photos ───────────────── */

export interface Feature {
  title: string;
  body: string;
  icon: ReactNode;
}

export function FeatureBand({ id, title, lead, features, left, right, link }: { id: string; title: string; lead?: ReactNode; features: Feature[]; left?: SiteImage; right?: SiteImage; link?: { label: string; href: string } }) {
  return (
    // data-tinted-end: if this is the last section on the page, the closing landscape follows it without an extra gap (shell.module.css).
    <section className={s.featureBand} aria-labelledby={id} data-tinted-end="">
      {left && <MaskedImage image={left} shape="circle" className={cx(s.flank, s.flankLeft)} />}
      {right && <MaskedImage image={right} shape="circle" className={cx(s.flank, s.flankRight)} />}
      <div className={`container ${s.featureInner}`}>
        <SectionIntro id={id} title={title} lead={lead} />
        <ul className={s.features}>
          {features.map((f) => (
            <li key={f.title} className={s.feature}>
              <span className={s.featureIcon} aria-hidden="true">
                {f.icon}
              </span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
        {link && (
          <p className={s.featureLink}>
            <TextLink href={link.href}>{link.label}</TextLink>
          </p>
        )}
      </div>
    </section>
  );
}

/* ── Journal row ──────────────────────────────────────── */

export function JournalRow({ articles, title = 'Journal', id = 'journal', allHref = '/journal/', allLabel = 'View all guides' }: { articles: ArticleSummary[]; title?: string; id?: string; allHref?: string; allLabel?: string }) {
  if (!articles.length) return null;
  return (
    <section className={`container ${s.section}`} aria-labelledby={id}>
      <SectionIntro
        id={id}
        title={title}
        align="left"
        action={
          <Pill href={allHref} variant="solid">
            {allLabel}
          </Pill>
        }
      />
      <ul className={s.posts}>
        {articles.slice(0, 3).map((a) => (
          <li key={a.slug} className={s.post}>
            <div className={s.postMedia}>
              <MaskedImage image={a.image} shape="card" ratio="4 / 3" />
              <span className={s.postBy}>By Meraki</span>
            </div>
            <h3>
              <a href={url(`/journal/${a.slug}/`)}>{stripAccent(a.title)}</a>
            </h3>
            <p className={s.postTopic}>{a.category}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────── */

export interface Faq {
  question: string;
  /** Plain text, with [label](/path/) links where needed. The same copy feeds FAQPage structured data, which drops the links. */
  answer: string;
}

/** Pill-row accordion on native <details>. Answers stay in the HTML. `answer` renders an answer's text another way (the careers draft marks its placeholders). */
export function FaqSection({ id = 'faq', title, lead, items, children, answer }: { id?: string; title: string; lead?: ReactNode; items: Faq[]; children?: ReactNode; answer?: (text: string) => ReactNode }) {
  return (
    <section className={`container ${s.section}`} aria-labelledby={id}>
      <SectionIntro id={id} title={title} lead={lead} />
      <div className={s.faq}>
        {items.map((item) => (
          <details key={item.question} className={s.faqItem}>
            <summary>
              <span>{item.question}</span>
              <span className={s.faqIcon} aria-hidden="true" />
            </summary>
            <p>{answer ? answer(item.answer) : <Rich text={item.answer} />}</p>
          </details>
        ))}
      </div>
      {children}
    </section>
  );
}

/* ── Expandable pills (what's included / the process) ─── */

export function ExpandPills({ items, ordered }: { items: { label: string; detail: string }[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={s.expand}>
      {items.map((item, i) => (
        <li key={item.label}>
          <details className={s.expandItem}>
            <summary>
              <span className={s.expandMark} aria-hidden="true">
                {ordered ? i + 1 : '✓'}
              </span>{' '}
              <span>{item.label}</span>
              <Chevron />
            </summary>
            <p>{item.detail}</p>
          </details>
        </li>
      ))}
    </List>
  );
}

/* ── Illustrated steps ─────────────────────────────────── */

export interface StepItem {
  label: string;
  detail: string;
  image: SiteImage;
}

/**
 * Written steps, each beside its painted illustration. The pictures are objects
 * on a clear ground, so each sits on a pale disc. `compact` shows the picture
 * and the label only, for a short row on a service page.
 */
export function IllustratedSteps({ steps, ordered, onDark, compact }: { steps: StepItem[]; ordered?: boolean; onDark?: boolean; compact?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={cx(s.steps, onDark && s.stepsDark, compact && s.stepsCompact)}>
      {steps.map((step, i) => (
        <li key={step.label} className={s.step}>
          {/* The label says what the picture shows, so the picture is decorative. */}
          <span className={s.stepArt} aria-hidden="true">
            <img src={step.image.src} {...responsive(step.image, { sizes: '6rem' })} alt="" width={step.image.width} height={step.image.height} loading="lazy" decoding="async" />
          </span>
          <div className={s.stepCopy}>
            <h3>
              {ordered && <span className={s.stepNum}>{i + 1}</span>} {step.label}
            </h3>
            {!compact && <p>{step.detail}</p>}
          </div>
        </li>
      ))}
    </List>
  );
}

/** Numbered steps with their words and no pictures: a service page's own "what happens" list. */
export function NumberedSteps({ steps }: { steps: { label: string; detail: string }[] }) {
  return (
    <ol className={cx(s.steps, s.stepsNumbered, steps.length === 4 && s.stepsFour)}>
      {steps.map((step, i) => (
        <li key={step.label} className={s.step}>
          <span className={s.stepBadge} aria-hidden="true">
            {i + 1}
          </span>
          <div className={s.stepCopy}>
            <h3>{step.label}</h3>
            <p>{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── Scene strip ───────────────────────────────────────── */

export interface SceneLink {
  image: SiteImage;
  title: string;
  meta?: string;
  href: string;
}

/** A row of painted treatment scenes, each a link to the page it illustrates. */
export function SceneStrip({ id, title, lead, scenes }: { id: string; title: string; lead?: ReactNode; scenes: SceneLink[] }) {
  if (!scenes.length) return null;
  return (
    <section className={`container ${s.section}`} aria-labelledby={id}>
      <SectionIntro id={id} title={title} lead={lead} />
      <ul className={s.sceneStrip} style={{ ['--count' as string]: scenes.length }}>
        {scenes.map((scene) => (
          <li key={scene.href}>
            <a href={url(scene.href)} className={s.sceneCard}>
              <MaskedImage image={scene.image} shape="card" ratio="4 / 3" />
              <span className={s.sceneTitle}>{scene.title}</span>{' '}
              {scene.meta && <span className={s.sceneMeta}>{scene.meta}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Family cards (services index, related services) ──── */

export function FamilyCardV2({ family, headingLevel = 'h3' }: { family: ServiceFamily; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  const list = servicesInFamily(family.slug);
  // Same "from" as the home tiles (Nov 30, 2026): Nails quotes the express manicure, not a $5 removal.
  const from = familyFromPrice(family.slug, TILE_FROM_SERVICE[family.slug]);
  const paused = family.slug === 'massage';
  // Offered at one salon only: pre-select it in the booking link.
  const offeredAt = locationsV2.filter((l) => offersFamily(l, family.slug));
  const onlyAt = offeredAt.length === 1 ? offeredAt[0].slug : undefined;
  return (
    <article className={s.famCard}>
      {/* The family’s own landscape card art, unless a story or page passed different art. */}
      <MaskedImage image={family.image === getFamily(family.slug)?.image ? (familyCardImage(family.slug) ?? family.image) : family.image} shape="card" ratio="4 / 3" />
      <H className={s.famName}>
        <a href={url(`/services/${family.slug}/`)}>{family.name}</a>
      </H>
      <p className={s.famSummary}>{family.summary}</p>
      {/* Massage has no menu yet: one placeholder record and no booking. */}
      {!paused && (
        <p className={s.famMeta}>
          {from !== null && <>From {formatPrice(from)} · </>}
          {list.length} {list.length === 1 ? 'service' : 'services'}
        </p>
      )}
      <div className={s.famActions}>
        <TextLink href={`/services/${family.slug}/`}>{paused ? 'See when it returns' : 'View menu'}</TextLink>
        {!paused && <BookButton service={family.slug} location={onlyAt} size="sm" button="family-card" />}
      </div>
    </article>
  );
}

/* ── Real photo slot ──────────────────────────────────── */

/** How wide a picture in the band is drawn: two across on a phone, about five on a desktop (see `.realPhotos`). */
const LOOKS_SIZES = '(max-width: 40rem) 44vw, 16rem';

/**
 * A band of REAL photos (src/data/realPhotos.ts). With photos, a grid with real
 * alt text. Without, staging and Storybook show the slot's brief so it is clear
 * what to send; production shows nothing unless the slot has stand-ins.
 */
export function RealPhotoBand({
  slot,
  title,
  lead,
  id = slot.id,
  placeholders: showBrief,
  standIns: showStandIns,
}: {
  slot: PhotoSlot;
  title: string;
  lead?: string;
  id?: string;
  /** Show the brief while the slot is empty. Defaults to every build except production. */
  placeholders?: boolean;
  /** Show the slot's painted stand-ins while it has no real photos. Defaults to staging, or production if STAND_INS_IN_PRODUCTION. */
  standIns?: boolean;
}) {
  const live = useLaunchView();
  const placeholders = showBrief ?? !live;
  const standIns = showStandIns ?? (placeholders || STAND_INS_IN_PRODUCTION);
  const photos = slot.photos;
  const painted = !photos.length && standIns && slot.standIns?.length ? slot.standIns : [];
  if (!photos.length && !painted.length && !placeholders) return null;
  return (
    <section className={`container ${s.section}`} aria-labelledby={id} data-photo-slot={slot.id}>
      <SectionIntro
        id={id}
        title={painted.length ? (slot.standInTitle ?? title) : title}
        lead={photos.length ? lead : painted.length ? 'Popular looks. Bring a photo of what you like and your provider will talk it through with you.' : undefined}
      />
      {photos.length ? (
        <ul className={s.realPhotos}>
          {photos.map((p) => (
            <li key={p.src}>
              <img src={p.src} {...responsive(p, { sizes: LOOKS_SIZES })} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      ) : painted.length ? (
        <ul className={s.realPhotos}>
          {painted.map((p) => (
            <li key={p.src}>
              <img src={p.src} {...responsive(p, { sizes: LOOKS_SIZES })} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      ) : null}
      {!photos.length && placeholders && (
        <div className={s.realPhotoSlot}>
          <ClientTodo>
            real photos for this section ({slot.count}). {slot.brief} Add them in <code>src/data/realPhotos.ts</code> under “{slot.id}”.{' '}
            {painted.length
              ? `Until then the pictures above fill the section (${STAND_INS_IN_PRODUCTION ? 'on the live site too' : 'staging only; hidden in production'}).`
              : 'Hidden in production until then.'}
          </ClientTodo>
        </div>
      )}
    </section>
  );
}
