/**
 * Navigation, booking links and location facts for the Nov 15, 2026 version.
 * Structure follows the Tend audit: every "Book now" goes to a first-party
 * chooser (/book/) that can be deep-linked with a location and a service.
 */
import { journalVisible } from '../../config/launch.mjs';
import { locations, type Location } from '../../data/locations';
import { BOOK_FLOW, bookingUrlFor, site } from '../../data/site';
import { families, isPublishedFamily, isPublishedService, servicesInFamily } from '../../data/services';
// Named import, so only the ratings reach the browser bundles, not the review text (Nov 30, 2026).
import { locations as reviewLocations } from './reviews.json';

export type LocationSlug = Location['slug'];

/**
 * Single services offered at one salon only, although their family is offered at both.
 * Brow lamination: Lynnfield only (the owner, Dec 2, 2026). Read by the service pages, the menus
 * and the booking flow, so a Newburyport guest is never offered it.
 *
 * Brow tinting and lash tinting are offered at both salons (the owner, Dec 10, 2026).
 */
export const onlyAtSalons: Record<string, LocationSlug[]> = {
  'brow-lamination': ['lynnfield'],
};

/** Families shown as primary navigation and tiles, in menu order. Unpublished ones (src/data/services.ts) are left out. */
export const mainFamilySlugs = ['nails-and-pedicures', 'lashes', 'brows', 'facials', 'hydrafacials', 'waxing', 'massage'] as const;
export const mainFamilies = mainFamilySlugs.filter(isPublishedFamily).map((slug) => families.find((f) => f.slug === slug)!);
/** Add-ons (and packages, while unpublished): listed on the services index, not in the nav. */
export const extraFamilies = families.filter((f) => !(mainFamilySlugs as readonly string[]).includes(f.slug) && isPublishedFamily(f.slug));

export interface BookTarget {
  location?: LocationSlug;
  /** A family slug or a service slug. */
  service?: string;
}

/** Link into the booking chooser with whatever is already known pre-selected. */
export const bookHref = ({ location, service }: BookTarget = {}) => {
  const params = new URLSearchParams();
  if (location) params.set('location', location);
  if (service) params.set('service', service);
  const query = params.toString();
  return `/book/${query ? `?${query}` : ''}`;
};

/**
 * Book buttons tied to one salon go straight to that salon's Meevo booking (Dec 14, 2026).
 * The /book/ step cost taps: about 9 in 10 guests who reach /book/ go on to Meevo, but the share
 * of visits that tap Book fell from about 52% to 45% once every Book button went there first.
 * Generic buttons (header, home, services at both salons) still go to /book/, and marketing links
 * (src/marketing/data/utm.ts) keep using bookHref, so campaign tags still land on our own page.
 * Off, or with the long chooser (BOOK_FLOW), every button goes to /book/ as before.
 */
export const BOOK_DEEP_LINKS = true as boolean;

/**
 * Which button a booking click came from, sent with book_click as source_button
 * (src/lib/analytics.ts), so the report can tell the deep links apart.
 */
export type BookButtonSource =
  | 'location-hero'
  | 'location-service'
  | 'location-book-online'
  | 'other-salon'
  | 'salon-card'
  | 'locations-index'
  | 'map-popup'
  | 'menu-drawer'
  | 'mobile-bar'
  | 'closing-band'
  | 'offer-band'
  | 'family-card'
  | 'menu-row'
  | 'service-page'
  | 'article'
  | 'not-found'
  | 'links-page'
  | 'book-chooser'
  | 'book-chooser-review'
  | 'book-chooser-mobile-bar';

export interface BookLink {
  href: string;
  /** True when the link goes straight to Meevo, not to /book/. */
  direct: boolean;
  /** Attributes for the link: book_click reads salon, service and source_button from them. */
  attrs: Record<string, string | undefined>;
}

/** Where a Book button goes: the salon's own Meevo link when the button is tied to one salon, otherwise /book/. */
export const bookLink = ({ location, service }: BookTarget = {}, button?: BookButtonSource): BookLink => {
  const own = BOOK_DEEP_LINKS && BOOK_FLOW === 'short' && location ? site.salonBookingUrls[location] : null;
  if (!own) return { href: bookHref({ location, service }), direct: false, attrs: {} };
  return { href: own, direct: true, attrs: { rel: 'noopener', 'data-salon': location, 'data-service': service, 'data-book-button': button } };
};

/**
 * From each salon's Google Business Profile (checked Nov 23, 2026). `cid` is the
 * profile's customer ID, which makes the stable public link to the profile.
 */
const geo: Record<LocationSlug, { lat: number; lng: number; placeId: string; cid: string }> = {
  lynnfield: { lat: 42.5037158, lng: -71.0151425, placeId: reviewLocations.lynnfield.placeId, cid: '184045208832501259' },
  newburyport: { lat: 42.8209214, lng: -70.9020147, placeId: reviewLocations.newburyport.placeId, cid: '18257229571969057172' },
};

export interface LocationV2 extends Location {
  lat: number;
  lng: number;
  placeId: string;
  /** Google rating and review count on the day the reviews were fetched. */
  rating: number;
  reviewCount: number;
  directionsUrl: string;
  appleMapsUrl: string;
  /** The Google Business Profile, for sameAs and "see us on Google" links. */
  googleProfileUrl: string;
  /** Google's "write a review" form for this salon. */
  reviewUrl: string;
  /** Short link to reviewUrl for Meevo texts and QR cards (a 302 in vercel.json, live on Vercel only), e.g. /review/lynnfield/. */
  reviewShortcut: string;
  tel: string;
  /** This salon's Meevo booking link; the central link until Meraki sends the salon's own. */
  bookingUrl: string;
  /** True while bookingUrl is the central fallback, so pages can flag the placeholder. */
  bookingUrlIsPlaceholder: boolean;
}

export const locationsV2: LocationV2[] = locations.map((l) => {
  const g = geo[l.slug];
  const address = `Meraki Spa, ${l.street}, ${l.city}, ${l.region} ${l.postalCode}`;
  return {
    ...l,
    ...g,
    rating: reviewLocations[l.slug].rating,
    reviewCount: reviewLocations[l.slug].count,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}&destination_place_id=${g.placeId}`,
    appleMapsUrl: `https://maps.apple.com/?daddr=${encodeURIComponent(`${l.street}, ${l.city}, ${l.region} ${l.postalCode}`)}`,
    googleProfileUrl: `https://maps.google.com/?cid=${g.cid}`,
    reviewUrl: `https://search.google.com/local/writereview?placeid=${g.placeId}`,
    reviewShortcut: `/review/${l.slug}/`,
    tel: `tel:+1${l.phone.replace(/\D/g, '')}`,
    bookingUrl: bookingUrlFor(l.slug),
    bookingUrlIsPlaceholder: !site.salonBookingUrls[l.slug],
  };
});

export const getLocationV2 = (slug: string) => locationsV2.find((l) => l.slug === slug);
export const totalReviewCount = locationsV2.reduce((sum, l) => sum + l.reviewCount, 0);

export interface NavGroup {
  label: string;
  href: string;
  items: { label: string; href: string }[];
}

export const navV2: NavGroup[] = [
  {
    label: 'Services',
    href: '/services/',
    items: [...mainFamilies.map((f) => ({ label: f.name, href: `/services/${f.slug}/` })), { label: 'All services', href: '/services/' }],
  },
  {
    label: 'Locations',
    href: '/locations/',
    items: [...locations.map((l) => ({ label: `${l.name}, ${l.region}`, href: `/locations/${l.slug}/` })), { label: 'Both locations', href: '/locations/' }],
  },
  {
    label: 'Plan your visit',
    href: '/plan-your-visit/',
    items: [
      { label: 'Before you book', href: '/before-you-book/' },
      { label: 'Spa policies', href: '/policies/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Gift cards', href: '/gift-cards/' },
    ],
  },
  {
    label: 'About',
    href: '/about/',
    items: [
      { label: 'About Meraki', href: '/about/' },
      // Linked only once the Journal is published (JOURNAL_LAUNCH in src/config/launch.mjs).
      ...(journalVisible ? [{ label: 'Journal', href: '/journal/' }] : []),
    ],
  },
];

/** Value props for the scrolling utility bar. Keep each to two to four words. */
export const valueProps = [
  'Two North Shore salons',
  'Prices up front',
  'Book online in minutes',
  'Open seven days',
  'Sterilized tools, every guest',
  'Gift cards for any service',
  'Nails, lashes, brows and skin',
  'Time reserved for you',
];

/** Benefit chips. Each must be true today and link somewhere useful. `only` marks one that holds at a single salon. */
export const benefits: { label: string; href: string; only?: LocationSlug }[] = [
  { label: 'Two North Shore locations', href: '/locations/' },
  { label: 'Online booking', href: '/book/' },
  { label: 'Open seven days a week', href: '/locations/' },
  { label: 'Menu prices listed online', href: '/services/' },
  { label: 'Weekday evenings until 7', href: '/locations/' },
  { label: 'Medical-grade sterilization', href: '/policies/' },
  { label: 'Gift cards online', href: '/gift-cards/' },
  { label: 'Nails, lashes, brows and skin', href: '/services/', only: 'lynnfield' },
  { label: 'HydraFacial in Lynnfield', href: '/services/hydrafacials/', only: 'lynnfield' },
  { label: 'Single-use files and liners', href: '/policies/' },
  { label: 'Gel, dip, Gel X and structured gel', href: '/services/nails-and-pedicures/' },
  { label: 'Apple Pay and cards accepted', href: '/policies/' },
];

/** Whether a salon offers a single service: not limited to another salon in `onlyAtSalons`. */
export const serviceAtSalon = (slug: string, location: LocationSlug) => !onlyAtSalons[slug] || onlyAtSalons[slug].includes(location);

/**
 * Whether a salon offers a service family today: the family is not switched off for the salon, and at
 * least one of its published services can be booked there. Brows lists at both salons, since brow tinting
 * is offered at both (the owner, Dec 10, 2026); brow lamination stays Lynnfield only.
 */
export const offersFamily = (location: { slug: LocationSlug; unavailableFamilies: string[] }, familySlug: string) =>
  !location.unavailableFamilies.includes(familySlug) && servicesInFamily(familySlug).some((s) => isPublishedService(s) && serviceAtSalon(s.slug, location.slug));
