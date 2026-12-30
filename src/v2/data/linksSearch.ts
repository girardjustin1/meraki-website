/**
 * A search-led version of the Instagram link page, for comparison only (Dec 29, 2026): /links/seo/ on
 * the review build. It puts first what people who find the salons on Google look for. The page /links/
 * shows is in src/v2/data/linksPage.ts.
 *
 * The wording has passed the search check. The owner has not approved it yet. Names and prices come from the menu.
 */
import { availabilityLabel, getService } from '../../data/services';

export const searchText = {
  title: 'Nail salons in *Newburyport & Lynnfield*',
  booked: 'Popular nail services',
  bookedNote: 'Removing old gel or dip costs extra.',
  nailPrices: 'All nail & pedicure prices',
  more: 'Other services',
  /** Inside a salon's own card, so without its name. */
  today: { open: 'Today: {hours}', closed: 'Closed today' },
};

/** Two short lines at most, so both salons' Book buttons stay on the first screen. */
export interface DatedOffer {
  title: string;
  /** What it takes, which salon and the last day. */
  line: string;
  /** The last day it shows, in Massachusetts (YYYY-MM-DD). It leaves the page by itself after that. */
  until: string;
}

/** Lynnfield only: online buyers choose Lynnfield and the bonus is added for them (Dec 11, 2026). */
export const searchOffer: DatedOffer = {
  title: 'Buy a gift card, get a bonus card',
  line: 'From $50, Lynnfield only. Ends Dec 31.',
  until: '2026-12-31',
};

interface MenuItem {
  /** The service page it opens. */
  slug: string;
  /** The option whose name and price it shows. */
  option: string;
  line: string;
  /** Other options cost more, so the price reads "from". */
  from?: true;
}

/** Dazzle Dry Manicure is left out until its price is confirmed. */
const menuItems: MenuItem[] = [
  { slug: 'signature-pedicure', option: 'Signature Pedicure', line: 'Soak, orange scrub, callus buff and massage.' },
  { slug: 'dip-powder', option: 'Dip Powder', line: 'Strong, glossy, chip-resistant color.', from: true },
  { slug: 'gel-manicure-pedicure', option: 'Gel Manicure', line: 'A soak, gel polish, hot towel and massage.' },
  { slug: 'express-pedicure', option: 'Express Pedicure', line: 'A quick soak, nail shaping and polish.' },
];

export const popularServices = menuItems.map(({ slug, option, line, from }) => {
  const service = getService(slug)!;
  return { service, name: option, line, from, price: service.options.find((o) => o.name === option)!.price };
});

/** The rest of the menu, as small links. Massage first: its page gets more visits from search than the others (Dec 29, 2026). */
export const otherServices: { slug: string; note?: string }[] = [
  { slug: 'massage', note: availabilityLabel('massage') },
  { slug: 'lashes' },
  { slug: 'brows', note: 'Lamination in Lynnfield only' },
  { slug: 'waxing' },
  { slug: 'facials', note: availabilityLabel('facials') },
  { slug: 'hydrafacials', note: availabilityLabel('hydrafacials') },
];
