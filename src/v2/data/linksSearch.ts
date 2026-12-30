/**
 * A search-led version of the Instagram link page, for comparison only (Dec 29, 2026): /links/seo/ on
 * the review build. It puts first what people who find the salons on Google look for. The page /links/
 * shows is in src/v2/data/linksPage.ts.
 *
 * Wording marked PENDING is waiting for the copywriter and the search check. Prices and names come from the menu.
 */
import { availabilityLabel, getService } from '../../data/services';

/** Shown in brackets on the review page, so a gap is never mistaken for wording. */
const PENDING = (what: string) => `[${what}]`;

export const searchText = {
  title: PENDING('headline: nail salon, Newburyport and Lynnfield'),
  /** Empty leaves the line out. */
  line: '',
  booked: 'Popular nail services',
  bookedNote: PENDING('note: removing old gel or dip'),
  nailPrices: PENDING('link: nail and pedicure prices'),
  more: PENDING('heading: other services'),
};

/** Two short lines at most, so both salons' Book buttons stay on the first screen. */
export interface DatedOffer {
  title: string;
  /** What it takes, which salon and the last day. */
  line: string;
  /** The last day it shows, in Massachusetts (YYYY-MM-DD). It leaves the page by itself after that. */
  until: string;
}

export const searchOffers = {
  lynnfield: { title: PENDING('gift card bonus'), line: PENDING('amount, Lynnfield only, ends Dec 31'), until: '2026-12-31' },
  both: { title: PENDING('gift card bonus'), line: PENDING('amount, both salons, ends Dec 31'), until: '2026-12-31' },
} satisfies Record<string, DatedOffer>;

/** One line of the menu: the service page it opens, and the option whose name and price it shows. Dazzle Dry Manicure is left out until its price is confirmed. */
const menuItems: { slug: string; option: string }[] = [
  { slug: 'signature-pedicure', option: 'Signature Pedicure' },
  { slug: 'dip-powder', option: 'Dip Powder' },
  { slug: 'gel-manicure-pedicure', option: 'Gel Manicure' },
  { slug: 'express-pedicure', option: 'Express Pedicure' },
];

export const bookedServices = menuItems.map(({ slug, option }) => {
  const service = getService(slug)!;
  return { service, name: option, price: service.options.find((o) => o.name === option)!.price };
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
