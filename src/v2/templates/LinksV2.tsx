import { useEffect, type CSSProperties } from 'react';
import '../v2.css';
import { Logo } from '../../components/Logo/Logo';
import { holidayLine } from '../../data/locations';
import { site } from '../../data/site';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import { responsive } from '../../lib/responsive';
import { HandoffDialog } from '../components/HandoffDialog';
import { LineIcon } from '../components/LineIcon';
import { BookButton, Chevron, PhoneIcon, PinIcon, Stars } from '../components/ui';
import { familyFromPrice } from '../data/fromPrice';
import { TILE_FROM_SERVICE } from '../data/homeSettings';
import { giftArt } from '../data/images';
import {
  featuredLink,
  giftRow,
  linkCards,
  linkHeadlines,
  linkReviews,
  linkSalons,
  LINKS_HEADLINE,
  menuRow,
  oneOffDays,
  todayText,
  type LinkRow,
  type LinksHeadline,
} from '../data/linksPage';
import { hoursRows } from '../data/locationContent';
import { enhance } from '../enhance';
import { showToday, type TodayData, type TodaySalon } from '../linksToday';
import s from './links.module.css';

export interface LinksV2Props {
  /** Which headline (src/v2/data/linksPage.ts). */
  headline?: LinksHeadline;
  /** The featured link; the site uses the one in src/v2/data/linksPage.ts. */
  featured?: LinkRow | null;
  /** Closed or short days outside the holidays; the site uses the ones in src/v2/data/linksPage.ts. */
  oneOff?: typeof oneOffDays;
}

export type Salon = (typeof linkSalons)[number];

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Both salons keep the same hours, so the list is shown once; if they ever differ, each salon shows its own. */
export const sharedHours = linkSalons.every((l) => l.hours?.join() === linkSalons[0].hours?.join());

const salonDays = (l: Salon, oneOff: typeof oneOffDays): TodaySalon => ({
  name: l.name,
  week: WEEK.map((day) => hoursRows(l).find((r) => r.dayOfWeek.includes(day))?.hours ?? null),
  holidays: l.holidays?.days ?? [],
  oneOff: oneOff[l.slug],
});

const todayData = (oneOff: typeof oneOffDays): TodayData => ({ salons: linkSalons.map((l) => salonDays(l, oneOff)), ...todayText });

/** The same for one salon, in the words given. */
export const salonTodayData = (l: Salon, oneOff: typeof oneOffDays, words: { open: string; closed: string }): TodayData => ({
  salons: [salonDays(l, oneOff)],
  ...todayText,
  ...words,
});

/** One link across the column. */
export const Row = ({ row, featured = false }: { row: LinkRow; featured?: boolean }) => (
  <p className={featured ? `${s.row} ${s.featured}` : s.row}>
    <span className={s.icon}>
      <LineIcon name={row.icon} />
    </span>
    <a href={url(row.href)} rel={/^https?:/.test(row.href) ? 'noopener' : undefined} data-gift-button={row.giftButton}>
      {row.title}
    </a>{' '}
    <Chevron />
  </p>
);

/** Swipe or scroll without JavaScript; the arrows (wide screens) appear once enhance() has wired them up. */
const Arrows = ({ what }: { what: string }) => (
  <div className={s.arrows} data-carousel-controls hidden>
    <button type="button" data-carousel-prev aria-label={`Previous ${what}`}>
      <Chevron />
    </button>
    <button type="button" data-carousel-next aria-label={`Next ${what}`}>
      <Chevron />
    </button>
  </div>
);

/** The service cards. Each has its own address (/links/#lashes), so a story can open the page on that card. */
const Services = () => (
  <section className={s.services} aria-labelledby="links-services" data-carousel>
    <div className={s.head}>
      <h2 id="links-services">Find your service</h2>
      <Arrows what="service" />
    </div>
    <ul className={s.cards} data-carousel-track>
      {linkCards.map(({ slug, line, about, wall, family }, i) => {
        const from = familyFromPrice(slug, TILE_FROM_SERVICE[slug]);
        const lazy = i > 1;
        return (
          <li key={slug} id={slug} className={s.service} style={{ '--wall': wall } as CSSProperties}>
            <h3>{family.name}</h3>
            <p>{line}</p>
            <img
              src={family.image.src}
              {...responsive(family.image, { sizes: '(min-width: 48rem) 18rem, 70vw', lazy })}
              alt=""
              width={family.image.width}
              height={family.image.height}
              loading={lazy ? 'lazy' : 'eager'}
              fetchPriority={i === 0 ? 'high' : undefined}
              decoding="async"
            />
            <div className={s.price}>
              {from !== null && <span>from {formatPrice(from)}</span>}{' '}
              <a href={url(`/services/${slug}/`)}>
                See prices<span className="visually-hidden"> for {about}</span> <Chevron />
              </a>
            </div>
          </li>
        );
      })}
    </ul>
    <div className={s.progress} aria-hidden="true" />
  </section>
);

export const Reviews = ({ reviews = linkReviews, id = 'links-reviews' }: { reviews?: typeof linkReviews; id?: string }) => (
  <section className={s.reviews} aria-labelledby={id} data-carousel>
    <div className={s.head}>
      <h2 id={id}>
        <Accent text="Why people love *Meraki*" />
      </h2>
      <Arrows what="review" />
    </div>
    {/* Nothing inside a review takes the focus, so the row does: arrow keys then scroll it. */}
    <ul className={s.quotes} data-carousel-track tabIndex={0} aria-labelledby={id}>
      {reviews.map((r) => (
        <li key={r.id} className={s.quote}>
          <Stars rating={r.rating} label={`${r.rating} out of 5 stars`} />
          <blockquote>{r.text}</blockquote>
          <p>
            <cite>{r.author}</cite> {linkSalons.find((l) => l.slug === r.location)?.name}
          </p>
        </li>
      ))}
    </ul>
  </section>
);

export const GiftCard = () => (
  <section className={s.gift}>
    <img
      src={giftArt.friends.src}
      {...responsive(giftArt.friends, { sizes: '(min-width: 48rem) 30rem, 94vw' })}
      alt=""
      width={giftArt.friends.width}
      height={giftArt.friends.height}
      loading="lazy"
      decoding="async"
    />
    <Row row={giftRow} />
  </section>
);

export const Hours = ({ salon }: { salon: Salon }) => (
  <div className={s.hours}>
    <ul>
      {hoursRows(salon).map((r) => (
        <li key={r.days} data-days={r.dayOfWeek.map((d) => WEEK.indexOf(d)).join(' ')}>
          <span>{r.days}</span> <span>{r.hours}</span>
        </li>
      ))}
    </ul>
    {salon.holidays && <p>{holidayLine(salon.holidays)}</p>}
  </div>
);

const FindUs = () => (
  <section className={s.find} aria-labelledby="links-find">
    <h2 id="links-find">Locations and hours</h2>
    <ul className={s.places}>
      {linkSalons.map((l) => (
        <li key={l.slug} data-salon={l.slug}>
          <img src={l.image.src} {...responsive(l.image, { sizes: '11rem' })} alt="" width={l.image.width} height={l.image.height} loading="lazy" decoding="async" />
          <div>
            <h3>
              <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
            </h3>
            <p>
              {l.street}, {l.city}, {l.region} {l.postalCode}
            </p>
          </div>
          <div className={s.actions}>
            <a href={l.tel}>
              <PhoneIcon /> Call<span className="visually-hidden"> {l.name}</span>
            </a>{' '}
            <a href={l.directionsUrl} rel="noopener">
              <PinIcon /> Directions<span className="visually-hidden"> to {l.name}</span>
            </a>
          </div>
          {!sharedHours && <Hours salon={l} />}
        </li>
      ))}
    </ul>
    {sharedHours && <Hours salon={linkSalons[0]} />}
  </section>
);

/**
 * The page behind the link in the Instagram profile (/links/). It opens inside Instagram's own browser,
 * so booking either salon is on the first screen and stays there. Book goes straight to the salon's own
 * Meevo booking, through the usual "You're heading to our booking page" screen.
 */
export function LinksV2({ headline = LINKS_HEADLINE, featured = featuredLink, oneOff = oneOffDays }: LinksV2Props) {
  // Storybook only: Astro pages are static HTML and run both from the page.
  useEffect(() => {
    enhance();
    showToday();
  }, []);
  const { title, line } = linkHeadlines[headline];
  return (
    <div className={`v2 ${s.page}`} id="top">
      <main className={s.column}>
        <header className={s.header}>
          <div className={s.logo}>
            <Logo href="/" size={26} />
          </div>
          <h1>
            <Accent text={title} />
          </h1>
          <p>{line}</p>
        </header>
        <Services />
        <div className={s.rows}>
          {featured && <Row row={featured} featured />}
          <Row row={menuRow} />
        </div>
        <Reviews />
        <GiftCard />
        <FindUs />
        <footer className={s.foot}>
          <a href={url('/privacy/')}>Privacy</a>{' '}
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
        </footer>
      </main>
      <nav className={s.bar} aria-label="Book">
        <p data-today={JSON.stringify(todayData(oneOff))} hidden />
        <div>
          {linkSalons.map((l) => (
            <BookButton key={l.slug} location={l.slug} label={`Book ${l.name}`} button="links-page" />
          ))}
        </div>
      </nav>
      {/* Explains Meevo before a guest leaves for it, as on every page (BOOK_INTERSTITIAL in src/data/site.ts). */}
      <HandoffDialog />
    </div>
  );
}
