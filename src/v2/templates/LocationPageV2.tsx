import { LOOK } from '../../data/look';
import { holidayLine } from '../../data/locations';
import { painted } from '../../data/painted';
import { servicesInFamily } from '../../data/services';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import { photoSlots } from '../../data/realPhotos';
import type { ArticleSummary } from '../../journal/types';
import { ChipGrid, DarkBand, FaqSection, JournalRow, LocationMap, RatingLine, RealPhotoBand, ReviewCarousel, familyFromPrice } from '../components/sections';
import { TILE_FROM_SERVICE } from '../data/homeSettings';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, CheckList, Chevron, ClientTodo, Crumbs, MaskedImage, PhoneIcon, Pill, PinIcon, Rich, SectionIntro, Stars, TextLink, responsive } from '../components/ui';
import { serviceTitle } from '../data/familyContent';
import { benefitsFor, familiesAt, featuredServices, hoursLine, hoursRows, locationContent, locationFaqs, nearbyCopy, notOfferedAt, offerLine } from '../data/locationContent';
import { reviewsFor } from '../data/reviews';
import { locationsV2, serviceAtSalon, type LocationSlug, type LocationV2 } from '../data/site';
import t from './locations.module.css';

export const ClockIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="10" cy="10" r="7.5" />
    <path d="M10 5.8V10l2.8 1.8" />
  </svg>
);

const TurnIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 17v-6a3 3 0 0 1 3-3h8M12.5 4.5 16 8l-3.5 3.5" />
  </svg>
);

/** Stars with the visible average and count, as on Google. */
export const RatingRow = ({ location }: { location: LocationV2 }) => (
  <p className={t.rating}>
    <Stars rating={location.rating} tone="deep" label={`${location.rating} out of 5 on Google`} />
    <span>
      {location.rating.toFixed(1)} ({location.reviewCount})
    </span>
  </p>
);

/** The data's own rows ("Monday to Friday"), so the table cannot disagree with it. The holiday line sits under it (Dec 9, 2026). */
export function HoursTable({ location }: { location: LocationV2 }) {
  return (
    <>
      <table className={t.hours}>
        <caption className="visually-hidden">Meraki Spa {location.name} opening hours</caption>
        <tbody>
          {hoursRows(location).map((row) => (
            <tr key={row.days}>
              <th scope="row">{row.days}</th>
              <td>{row.hours}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {location.holidays && <p className={t.holidays}>{holidayLine(location.holidays)}</p>}
    </>
  );
}

/* ── Painted look: scenes, a town postcard and a few spa elements ── */

const illustrated = LOOK === 'painted';

/** One scene of the treatment itself per family. HydraFacial is a consultation: its machine is never drawn. */
const sceneFor: Record<string, string> = {
  'nails-and-pedicures': 'service-scenes/nails-polish',
  lashes: 'service-scenes/lash-extensions',
  brows: 'service-scenes/brow-lamination',
  facials: 'service-scenes/facial-mask',
  hydrafacials: 'service-scenes/skin-consultation',
  waxing: 'service-scenes/wax-leg',
};

/** Where one salon shows a different scene, so the two pages do not look the same. */
const sceneAt: Partial<Record<LocationSlug, Record<string, string>>> = {
  // `brows` is unused while both brow services are Lynnfield only (`onlyAtSalons`); it comes back if the owner confirms Newburyport.
  newburyport: { 'nails-and-pedicures': 'service-scenes/pedicure-polish', lashes: 'service-scenes/lash-lift-tint', brows: 'service-scenes/brow-tint', waxing: 'service-scenes/wax-face' },
};

const sceneOf = (location: LocationSlug, family: string) => {
  const key = sceneAt[location]?.[family] ?? sceneFor[family];
  return illustrated && key ? painted(key) : undefined;
};

/** A painted picture of each town, titled “as we picture it”. The caption no longer explains how it was made (Justin, Dec 8). */
const postcards: Record<LocationSlug, { key: string; title: string; line: string }> = {
  lynnfield: { key: 'locations/lynnfield-pond', title: 'Lynnfield, *as we picture it*', line: 'Still water, a bench under the trees and nowhere to be for an hour.' },
  newburyport: { key: 'locations/newburyport-harbour', title: 'Newburyport, *as we picture it*', line: 'Calm water, a few sails out and nowhere to be for an hour.' },
};

/** A spa element as a small accent. Decorative, so it is hidden from assistive technology. */
const Element = ({ name, className }: { name: string; className?: string }) => {
  const image = painted(`elements/${name}`);
  return <img src={image.src} {...responsive(image, { sizes: '12rem' })} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" aria-hidden="true" className={className} />;
};

const fullAddress = (l: LocationV2) => `${l.street}, ${l.city}, ${l.region} ${l.postalCode}`;

/**
 * How wide the first photo of a location page is drawn, by how many photos the
 * salon has (see `.gallery` in locations.module.css). The page preloads that
 * photo with the same value (src/pages/locations/[slug].astro).
 */
export const locationHeroSizes = (count: number) =>
  count === 1 ? '(max-width: 56rem) min(24rem, 92vw), min(32rem, 44vw)' : count === 2 ? '(max-width: 56rem) 46vw, min(19.5rem, 22vw)' : '(max-width: 56rem) 92vw, min(39rem, 46vw)';

/** `articles`: journal guides for this salon's services (picked in src/pages/locations/[slug].astro). */
export function LocationPageV2({ location, articles = [] }: { location: LocationV2; articles?: ArticleSummary[] }) {
  const { slug, name } = location;
  const content = locationContent[slug];
  const other = locationsV2.find((l) => l.slug !== slug)!;
  const offered = familiesAt(location);
  const elsewhere = notOfferedAt(location);
  const photos = location.photos.slice(0, 3);
  const postcard = postcards[slug];
  const nearby = nearbyCopy[slug];
  const featured = featuredServices(location);

  return (
    <ShellV2 currentPath={`/locations/${slug}/`} location={slug} closing={content.closing}>
      {/* data-salon tags every booking and phone link on the page for GA4 (src/lib/analytics.ts). */}
      <div data-salon={slug}>
      {/* 1. Hero. The H1 names the service and town; the salon’s name sits above it. */}
      <section className={`container ${t.hero}`}>
        <div className={t.heroCopy}>
          <Crumbs
            items={[
              { label: 'Locations', href: '/locations/' },
              { label: name, href: `/locations/${slug}/` },
            ]}
          />
          <p className={t.eyebrow}>Meraki Spa {name}</p>
          <h1 className={t.title}>
            <span>Nail Salon</span> <em>in {location.city}, {location.region}</em>
          </h1>
          <p className={t.intro}>
            <Rich text={content.intro} />
          </p>
          <CheckList items={content.bullets} />
          <RatingLine location={location} />
          {/* The phone bar waits until these have scrolled away (HERO_ACTIONS in mobileBar.ts). */}
          <div className={t.actions} data-hero-actions="">
            <BookButton location={slug} button="location-hero" />
            <Pill href={location.tel} variant="outline" className={t.phone} aria-label={`Call Meraki Spa ${name} on ${location.phone}`}>
              <PhoneIcon />
              {location.phone}
            </Pill>
          </div>
          <p className={t.bookNote}>Book online any time.</p>
        </div>
        <div className={t.gallery} data-count={photos.length}>
          {photos.map((photo, i) =>
            photos.length === 1 ? (
              <MaskedImage key={photo.src} image={photo} shape="card" ratio="4 / 5" priority sizes={locationHeroSizes(1)} className={t.arch} />
            ) : (
              <MaskedImage key={photo.src} image={photo} shape={i === 0 ? 'xl' : 'card'} ratio={photos.length === 2 ? '3 / 4' : i === 0 ? '3 / 2' : '4 / 3'} priority={i === 0} sizes={i === 0 ? locationHeroSizes(photos.length) : undefined} />
            ),
          )}
        </div>
      </section>

      {/* 2. Quick info */}
      <div className="container">
        <ul className={t.quick}>
          <li>
            <details className={t.quickHours}>
              <summary>
                <span className={t.quickIcon}>
                  <ClockIcon />
                </span>
                <span className={t.quickText}>
                  <span className={t.quickLabel}>Hours</span>{' '}
                  <span>{hoursLine(location)}</span>
                </span>
                <span className={t.quickEnd}>
                  <Chevron />
                </span>
              </summary>
              <HoursTable location={location} />
            </details>
          </li>
          <li>
            <a className={t.quickPill} href="#visit">
              <span className={t.quickIcon}>
                <PinIcon />
              </span>
              <span className={t.quickText}>
                <span className={t.quickLabel}>Address</span>{' '}
                <span>{fullAddress(location)}</span>
              </span>
            </a>
          </li>
          <li>
            <a className={t.quickPill} href={location.directionsUrl} rel="noopener">
              <span className={t.quickIcon}>
                <TurnIcon />
              </span>
              <span className={t.quickText}>
                <span className={t.quickLabel}>Directions</span>{' '}
                <span>Open in Google Maps</span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      {/* Newburyport's own photos lead the page from Dec 8, 2026. This band holds what is still wanted (the storefront, a nail station): the brief on staging, nothing in production. */}
      {slug === 'newburyport' && <RealPhotoBand slot={photoSlots['newburyport-salon']} title="Inside the *salon*" lead={`Meraki Spa Newburyport at ${location.street}.`} />}

      {/* 3. Reviews for this salon only */}
      {/* Reviews that name staff are hidden site-wide (Justin, Nov 30, 2026): HIDE_STAFF_NAMED_REVIEWS in src/v2/data/reviews.ts. */}
      <ReviewCarousel reviews={reviewsFor(slug).slice(0, 12)} location={location} title={content.reviewsTitle ?? `Why people love Meraki *${name}*`} />
      {/* Reviews are the priority for the next 30 days (the owner, Nov 24, 2026). The short link is for Meevo texts and QR cards. */}
      <div className="container">
        <ClientTodo>
          Review shortcut for {name}: www.merakispainc.com{location.reviewShortcut} opens Google’s review form for this salon. It works once the site is on Vercel (not on staging or
          GitHub Pages). Test it on a phone before printing QR cards or adding it to Meevo texts.
        </ClientTodo>
      </div>

      {/* 4. Services offered here */}
      <section className={`container ${t.section} ${t.dressed}`} aria-labelledby="services">
        {illustrated && (
          <>
            <Element name="polish-trio" className={`${t.accent} ${t.accentLeft}`} />
            <Element name="towel-stack" className={`${t.accent} ${t.accentRight}`} />
          </>
        )}
        <SectionIntro id="services" title={`Services at Meraki Spa *${name}*`} lead={`Choose a family to see its services and base prices. Booking from here keeps ${name} selected.`} />
        <ul className={t.services} data-count={offered.length}>
          {offered.map((f) => {
            // Only what this salon offers: its count and its lowest price (Dec 8, 2026).
            const list = servicesInFamily(f.slug).filter((sv) => serviceAtSalon(sv.slug, slug));
            const from = familyFromPrice(f.slug, TILE_FROM_SERVICE[f.slug], slug);
            const scene = sceneOf(slug, f.slug);
            return (
              <li key={f.slug}>
                <article className={t.service}>
                  {scene && <MaskedImage image={scene} shape="card" ratio="4 / 3" className={t.serviceScene} />}
                  <h3>
                    <a href={url(`/services/${f.slug}/`)}>{f.name}</a>
                  </h3>
                  <p>{f.summary}</p>
                  <p className={t.serviceMeta}>
                    {from !== null && <>From {formatPrice(from)} · </>}
                    {list.length} {list.length === 1 ? 'service' : 'services'}
                  </p>
                  <div className={t.serviceActions}>
                    <TextLink href={`/services/${f.slug}/`} aria-label={`View menu: ${f.name}`}>
                      View menu
                    </TextLink>
                    <BookButton location={slug} service={f.slug} size="sm" button="location-service" />
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        {elsewhere.length > 0 && (
          <div className={t.elsewhere}>
            <h3>Not at this salon</h3>
            <ul>
              {elsewhere.map(({ family, note, at }) => (
                <li key={family.slug}>
                  <a href={url(`/services/${family.slug}/`)}>{family.name}</a>: {note}{' '}
                  {at && <a href={url(`/locations/${at.slug}/`)}>Visit Meraki Spa {at.name}</a>}
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className={t.allServices}>
          <TextLink href="/services/">See the full menu</TextLink>
        </p>
      </section>

      {/* 5. Why Meraki, then staff at work */}
      <DarkBand id="why" title={`The Meraki difference *in ${name}*`} lead="The same care at both salons: sterilized tools, clear prices and time reserved for you.">
        <ChipGrid chips={benefitsFor(location)} visible={8} onDark />
      </DarkBand>

      {/* 6. Nearby towns, in sentences, and straight links to core services. No team section: the team prefer not to be shown (owner, Nov 15, 2026). */}
      <section className={`container ${t.section}`} aria-labelledby="nearby">
        <div className={t.nearby}>
          <div className={t.nearbyCopy}>
            <h2 id="nearby">
              <Accent text={nearby.title} />
            </h2>
            {nearby.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className={t.featured}>
            <h3 id="featured">Book a service in {name}</h3>
            <ul aria-labelledby="featured">
              {featured.map((sv) => (
                <li key={sv.slug} data-service={sv.slug}>
                  <a href={url(`/services/${sv.slug}/`)}>{serviceTitle(sv)}</a>{' '}
                  {sv.fromPrice !== null && <span>From {formatPrice(sv.fromPrice)}</span>}
                </li>
              ))}
            </ul>
            <ClientTodo>these are core services from each family. Swap in this salon’s most-booked services from Meevo reports.</ClientTodo>
          </div>
        </div>
      </section>

      {/* 6b. A painted postcard of the town. Painted look only. */}
      {illustrated && (
        <section className={`container ${t.section}`} aria-labelledby="postcard">
          <figure className={t.postcard}>
            <MaskedImage image={painted(postcard.key)} shape="xl" ratio="21 / 9" className={t.postcardArt} />
            <figcaption className={t.postcardNote}>
              <Element name="pin" className={t.postcardPin} />
              <div>
                <h2 id="postcard">
                  <Accent text={postcard.title} />
                </h2>
                <p>{postcard.line}</p>
                <p className={t.postcardSmall}>
                  <a href="#visit">Find the salon</a>
                </p>
              </div>
            </figcaption>
          </figure>
        </section>
      )}

      {/* 7. Visit us */}
      <section id="visit" className={`container ${t.section} ${t.visitSection}`} aria-labelledby="visit-title">
        <SectionIntro id="visit-title" title={content.visitTitle ?? `Find Meraki Spa in *${name}*`} lead="Everything you need to plan the trip: where we are, when we are open and how to get here." />
        <div className={t.visit}>
          <div className={t.visitInfo}>
            <div className={t.visitBlock}>
              <h3>Address</h3>
              {/* Name, address and phone exactly as on the Google Business Profile. */}
              <address className={t.address}>
                {location.gbpName}
                <br /> {location.street}
                <br /> {location.city}, {location.region} {location.postalCode}
                <br /> <a href={location.tel}>{location.phone}</a>{' '}
              </address>
              {location.addressToConfirm && <ClientTodo>{location.addressToConfirm}</ClientTodo>}
              <p className={t.textLinks}>
                <a href={location.googleProfileUrl} rel="noopener">
                  See us on Google
                </a>
              </p>
            </div>
            <div className={t.visitBlock}>
              <h3>How to find us</h3>
              <p>{content.wayfinding}</p>
            </div>
            <div className={t.visitBlock}>
              <h3>Parking</h3>
              {location.parking ? (
                <>
                  <p>{location.parking}</p>
                  <ClientTodo>any accessible parking spaces or a step-free entrance in {name}.</ClientTodo>
                </>
              ) : (
                <ClientTodo>where guests park in {name}, whether it is free, and any accessible spaces or step-free entrance.</ClientTodo>
              )}
            </div>
            <div className={t.visitBlock}>
              <h3>Book online</h3>
              <p>Book straight into the {name} salon’s calendar, any time of day.</p>
              <Pill href={location.bookingUrl} variant="book" rel="noopener" target="_blank" data-book-button="location-book-online">
                Book now
              </Pill>
              {location.bookingUrlIsPlaceholder && <ClientTodo>this goes to Meraki’s central Meevo booking until the {name} salon’s own Meevo link arrives (site.salonBookingUrls).</ClientTodo>}
            </div>
            <div className={t.visitBlock}>
              <h3>Hours</h3>
              <HoursTable location={location} />
            </div>
            <div className={t.actions}>
              <Pill href={location.directionsUrl} variant="solid" rel="noopener">
                Directions in Google Maps
              </Pill>
              <Pill href={location.appleMapsUrl} variant="outline" rel="noopener">
                Apple Maps
              </Pill>
            </div>
          </div>
          <LocationMap locations={[location]} label={`Map showing Meraki Spa ${name}`} />
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqSection id="faq" title={`Questions about *${name}*`} lead={`Short answers for our ${name} salon. Our policies page has the full detail.`} items={locationFaqs(location)}>
        <p className={t.faqMore}>
          <TextLink href="/policies/">Read our spa policies</TextLink>
        </p>
      </FaqSection>

      {/* 8b. Guides from the journal (Dec 19, 2026) */}
      <JournalRow articles={articles} title="From the *journal*" id="journal" />

      {/* 9. The other salon */}
      <section className={`container ${t.section}`} aria-labelledby="other" data-salon={other.slug}>
        <div className={t.other}>
          <MaskedImage image={other.image} shape="card" ratio="4 / 3" />
          <div className={t.otherCopy}>
            <h2 id="other">
              Also in <em>{other.name}</em>
            </h2>
            <RatingRow location={other} />
            <address className={t.address}>
              {fullAddress(other)}
              <br /> <a href={other.tel}>{other.phone}</a>{' '}
            </address>
            <p>{offerLine(other)}</p>
            <div className={t.actions}>
              <BookButton location={other.slug} label={`Book ${other.name}`} button="other-salon" />
              <Pill href={`/locations/${other.slug}/`} variant="outline" chevron>
                Salon details
              </Pill>
            </div>
            <p className={t.textLinks}>
              <a href={other.directionsUrl} rel="noopener">
                Directions
              </a>
            </p>
          </div>
        </div>
      </section>
      </div>
    </ShellV2>
  );
}
