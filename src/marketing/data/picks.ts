/**
 * Facts the creatives print, read from the same data the website uses, so an
 * ad can never show a price, time, address or review the site does not.
 */
import type { SiteImage } from '../../data/images';
import { getService, type Service } from '../../data/services';
import { formatMinutes, formatPrice } from '../../lib/format';
import { verticals } from '../../v2/data/images';
import { allReviews, type Review } from '../../v2/data/reviews';
import { locationsV2, type LocationSlug, type LocationV2 } from '../../v2/data/site';

export const service = (slug: string): Service => {
  const found = getService(slug);
  if (!found) throw new Error(`Marketing kit: no service "${slug}" in src/data/services.ts`);
  return found;
};

// Nail services the soft pink manicure photo is true to. Extensions, art and junior services keep their own photo.
const manicureLike = ['gel-application-on-nails', 'structured-gel', 'dip-powder'];

/**
 * A 9:16 photo for a service, for Story, Reel and TikTok boards. Only where
 * the photo shows that service; everything else keeps its 4:3 photo.
 */
export const verticalImage = (sv: Service): SiteImage | undefined => {
  if (sv.family === 'hydrafacials') return verticals.hydrafacial;
  if (sv.family !== 'nails-and-pedicures') return undefined;
  if (sv.slug.includes('manicure') || manicureLike.includes(sv.slug)) return verticals.manicure;
  return sv.slug.includes('pedicure') ? verticals.pedicure : undefined;
};

export const salon = (slug: LocationSlug): LocationV2 => locationsV2.find((l) => l.slug === slug) as LocationV2;

/**
 * The price to lead with. Where the first option is the service itself (a lash
 * full set, say, with cheaper refills listed after it), that option's price is
 * the honest one; the lowest price on the menu would be the refill. Services
 * that are a list of choices, such as waxing, lead with their lowest price.
 */
export const leadPrice = (sv: Service) => {
  const [first] = sv.options;
  const isMain = first && typeof first.price === 'number' && first.name.toLowerCase().startsWith(sv.name.toLowerCase());
  return { price: isMain ? first.price : sv.fromPrice, isMain: Boolean(isMain) };
};

/** "From $30 · 25 min". Menu prices are base prices, so ads always say "From". */
export const priceLine = (sv: Service) => [`From ${formatPrice(leadPrice(sv).price)}`, sv.minutes ? formatMinutes(sv.minutes) : undefined].filter(Boolean).join(' · ');

export interface PriceRow {
  name: string;
  price: string;
  time?: string;
  detail?: string;
  /** Family or service slug for the booking deep link. */
  service?: string;
}

/** A menu row for a whole service. Says "From" only for a list of choices at different prices. */
export const serviceRow = (slug: string, detail?: string): PriceRow => {
  const sv = service(slug);
  const { price, isMain } = leadPrice(sv);
  const prices = new Set(sv.options.map((o) => o.price).filter((p) => p !== null));
  return {
    name: sv.name,
    price: `${!isMain && prices.size > 1 ? 'From ' : ''}${formatPrice(price)}`,
    time: sv.minutes ? formatMinutes(sv.minutes) : undefined,
    detail: detail ?? sv.description,
    service: sv.slug,
  };
};

/** A menu row for one named option of a service, e.g. "Gel Manicure". */
export const optionRow = (slug: string, optionName: string, detail?: string): PriceRow => {
  const sv = service(slug);
  const option = sv.options.find((o) => o.name === optionName);
  if (!option) throw new Error(`Marketing kit: no option "${optionName}" on "${slug}"`);
  return {
    name: option.name,
    price: formatPrice(option.price),
    time: option.minutes ? formatMinutes(option.minutes) : undefined,
    detail,
    service: sv.slug,
  };
};

/** Where a service family can be booked, for the small location line on a creative. */
export const whereLine = (location?: LocationSlug) => (location ? `Meraki Spa ${salon(location).name}` : locationsV2.map((l) => l.name).join(' and '));

/**
 * Reviews picked for creatives. Each is a real five-star Google review, shown
 * exactly as written, and none names a member of staff, so the creative stays
 * true if the team changes. Ask the reviewer before using one in a paid ad.
 */
export const creativeReviewIds = ['nbp-08', 'nbp-18', 'lyn-17', 'nbp-17', 'nbp-07', 'nbp-11'] as const;

export const review = (id: string): Review => {
  const found = allReviews.find((r) => r.id === id);
  if (!found) throw new Error(`Marketing kit: no review "${id}" in src/v2/data/reviews.json`);
  return found;
};

export const creativeReviews = creativeReviewIds.map(review);

/** "Laura" from "Laura D.": creatives credit the first name and the salon only. */
export const firstName = (author: string) => author.trim().split(/\s+/)[0];

export interface HoursRow {
  days: string;
  hours: string;
}

/** Splits "Saturday: 9 AM to 6 PM" into its two halves. */
export const hoursRows = (location: LocationV2): HoursRow[] =>
  (location.hours ?? []).map((line) => {
    const at = line.indexOf(':');
    return { days: line.slice(0, at).trim(), hours: line.slice(at + 1).trim() };
  });

export const addressLine = (l: LocationV2) => `${l.street}, ${l.city}, ${l.region} ${l.postalCode}`;

/** Same image with a different description, or none when it is decorative. */
export const withAlt = (image: SiteImage, alt: string): SiteImage => ({ ...image, alt });
