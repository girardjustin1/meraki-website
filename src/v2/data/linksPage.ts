/**
 * What the Instagram link page (/links/) lists. Change the page here; the
 * layouts are in src/v2/templates/LinksV2.tsx.
 *
 * New wording goes through the copywriter, the search check and the owner first.
 */
import { site } from '../../data/site';
import type { IconName } from '../components/LineIcon';
import type { OneOffDay } from '../linksToday';
import { allReviews } from './reviews';
import { locationsV2, mainFamilies, type LocationSlug } from './site';

/**
 * The headline and the line under it (round 3, Dec 29, 2026). Three to choose from; the rest of the
 * page is the same. *Asterisks* mark the italic words.
 */
export const linkHeadlines = {
  '1': { title: 'Saw something you *like*?', line: 'See what we do and what it costs, then book online in minutes.' },
  '2': { title: 'From your feed to *our chair*', line: 'Book online any time. Open seven days, with weekday evenings until 7.' },
  '3': { title: 'An hour that *belongs to you*', line: 'Choose a service, pick a time, and leave the rest to us.' },
} as const;

export type LinksHeadline = keyof typeof linkHeadlines;

/** The one /links/ shows. The others are built for review only (src/pages/links/[...version].astro). */
export const LINKS_HEADLINE: LinksHeadline = '1';

/** The salon buttons, in this order. Newburyport first: it takes about twice as many online bookings (Dec 19–28, 2026). */
const order: LocationSlug[] = ['newburyport', 'lynnfield'];
export const linkSalons = order.map((slug) => locationsV2.find((l) => l.slug === slug)!);

export interface LinkRow {
  title: string;
  /** A path on this site, or a full address. */
  href: string;
  icon: IconName;
  /** Set on links to Meevo's gift card shop, so gift_card_click says it came from here. */
  giftButton?: string;
}

/**
 * ONE FEATURED LINK, shown first under the service cards (a seasonal offer, for
 * example). `null` leaves it out and takes no room. To add one:
 *   { title: '…', href: '/services/…/', icon: 'gift' }
 */
export const featuredLink: LinkRow | null = null;

/** From the gift card page's "Help them choose" cards. */
export const menuRow: LinkRow = { title: 'The service menu', href: '/services/', icon: 'menu' };
/** The gift card page's button. Straight to the shop: one tap fewer, and it counts as gift_card_click. */
export const giftRow: LinkRow = { title: 'Buy a gift card', href: site.giftUrl, icon: 'gift', giftButton: 'links-page' };

export interface LinkCard {
  /** Family slug. Also the card's own address: /links/#lashes opens on that card, for a story or a post. */
  slug: string;
  line: string;
  /** For screen readers, after "See prices". */
  about: string;
  /** The color of the card behind the words. The picture's own, paler wall fades into it. */
  wall: string;
}

/**
 * The service cards, in this order. Massage is left out until it can be booked. The first thing a line
 * names is what the "from" price beside it buys, so keep the word order.
 */
const cards: LinkCard[] = [
  { slug: 'nails-and-pedicures', line: 'Manicures, gel, dip, Gel X and acrylics.', about: 'nails and pedicures', wall: '#9edcd9' },
  { slug: 'lashes', line: 'A tint, a lift or a full set of extensions.', about: 'lashes', wall: '#f4c2bd' },
  { slug: 'brows', line: 'Brow tints. Lamination in Lynnfield only.', about: 'brows', wall: '#bfe3f1' },
  { slug: 'facials', line: 'Tailored to your skin. Lynnfield only.', about: 'facials', wall: '#a3dedb' },
  { slug: 'hydrafacials', line: 'Cleanse, extract, hydrate. Lynnfield only.', about: 'HydraFacials', wall: '#c3dfd9' },
  { slug: 'waxing', line: 'A lip or brow tidy, up to full legs.', about: 'waxing', wall: '#eccfb6' },
];
export const linkCards = cards.map((card) => ({ ...card, family: mainFamilies.find((f) => f.slug === card.slug)! }));

/** Short guest reviews that are already on other pages, both salons in turn (ids in reviews.json). */
export const linkReviews = ['lyn-21', 'nbp-08', 'lyn-45', 'nbp-21'].map((id) => allReviews.find((r) => r.id === id)).filter((r) => r !== undefined);

/**
 * Today's hours, worked out in the browser (src/v2/linksToday.ts), which fills in the words in braces.
 * `oneClosed` is for a day when only one salon is closed. It has no approved wording yet, so the line is left out on such a day.
 */
export const todayText: { open: string; closed: string; oneClosed: string | null } = {
  open: 'Both salons today: {hours}',
  closed: 'Both salons are closed today. Book online any time.',
  oneClosed: null,
};

/**
 * Days one salon is closed, or keeps other hours, outside the holidays in src/data/locations.ts. Only
 * dates the owner has confirmed, and the site has to be released again for a change to show. For example:
 *   newburyport: [{ date: '2027-02-10' }]                                     closed all day
 *   newburyport: [{ date: '2027-02-10', opens: '12:00', closes: '17:00' }]    short day
 */
export const oneOffDays: Record<LocationSlug, OneOffDay[]> = { newburyport: [], lynnfield: [] };
