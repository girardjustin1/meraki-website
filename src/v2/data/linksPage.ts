/**
 * What the Instagram link page (/links/) lists. Change the page here; the
 * layouts are in src/v2/templates/LinksV2.tsx.
 *
 * Every word below is already on the live site (named beside it). New wording
 * goes through the copywriter, the search check and the owner first.
 */
import { site } from '../../data/site';
import type { IconName } from '../components/LineIcon';
import { locationsV2, mainFamilies, type LocationSlug } from './site';

/**
 * Six versions to choose from (round 2, Dec 29, 2026). They carry the same main links and differ in how they look and work.
 *   a  Lakeside          The lake from the foot of every page; one stack of buttons, the two Book buttons first.
 *   b  Two towns         The harbor and the pond as one view; choose a salon, then see only that salon's links.
 *   c  Services first    A deep teal header with a portrait; service pictures, and both Book buttons fixed at the bottom.
 *   d  Poster            One picture fills the first screen, with both Book buttons across the bottom.
 *   e  Two postcards     A dark page with one postcard per salon: book, call and directions together.
 *   f  Profile           Laid out like an Instagram profile: cover, round logo, name, then a grid.
 */
export type LinksVersion = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';

/** The version /links/ shows. The others are built for review only (src/pages/links/[...version].astro). */
export const LINKS_VERSION: LinksVersion = 'a';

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
 * ONE FEATURED LINK, shown first after the Book buttons (a seasonal offer, for
 * example). `null` leaves it out and takes no room. To add one:
 *   { title: '…', href: '/services/…/', icon: 'gift' }
 */
export const featuredLink: LinkRow | null = null;

export const linkRows: LinkRow[] = [
  // From the gift card page's "Help them choose" cards.
  { title: 'The service menu', href: '/services/', icon: 'menu' },
  // The gift card page's button. Straight to the shop: one tap fewer, and it counts as gift_card_click.
  { title: 'Buy a gift card', href: site.giftUrl, icon: 'gift', giftButton: 'links-page' },
];

/** Version C's pictures: the menu's service families. Massage is left out until it can be booked. */
export const linkFamilies = mainFamilies.filter((f) => f.slug !== 'massage');
