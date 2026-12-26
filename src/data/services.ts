import { images, type SiteImage } from './images';
import { familyImage, serviceImage } from './lookImages';
import { serviceDescriptions } from './serviceDescriptions';
import { serviceRecords } from './services.generated';

/**
 * Everything in these records can reach a page's source, so they hold only what guests may read.
 * Working notes (where a price came from, what still needs checking) are in serviceNotes.ts.
 */
export interface ServiceOption {
  name: string;
  /** Web menu price in USD; null when not published. */
  price: number | null;
  minutes?: number;
  /** Found on the printed menu only, so guests are asked to call and confirm it. */
  printedMenuOnly?: true;
  /** The price covers a whole package, not one visit. */
  packageTotal?: true;
}

export interface ServiceRecord {
  slug: string;
  name: string;
  family: string;
  type: string;
  options: ServiceOption[];
}

export interface ServiceFamily {
  slug: string;
  name: string;
  /** Headline with an optional *accent* word, rendered as italic serif. */
  headline: string;
  summary: string;
  image: SiteImage;
}

const familyList: ServiceFamily[] = [
  {
    slug: 'nails-and-pedicures',
    name: 'Nails & pedicures',
    headline: 'Hands and feet, *your way.*',
    // Acrylics added and nail art moved to Add-ons (the owner, Nov 30, 2026).
    summary: 'Manicures, pedicures, gel, structured gel, Gel X, dip and acrylics.',
    image: images.nailsGelDip,
  },
  {
    slug: 'lashes',
    name: 'Lashes',
    headline: 'Lashes with *lift.*',
    summary: 'Classic, light volume and Russian volume sets, refills, lifts and tinting.',
    image: images.lashEditorial,
  },
  {
    slug: 'brows',
    name: 'Brows',
    headline: 'Brows, *defined.*',
    summary: 'Brow tinting at both salons, and brow lamination in Lynnfield.',
    image: images.browEditorial,
  },
  {
    slug: 'facials',
    name: 'Facials',
    headline: 'Skin, *rejuvenated.*',
    summary: 'From a quick express facial to hydrating and anti-aging treatments.',
    image: images.skinEditorial,
  },
  {
    slug: 'hydrafacials',
    name: 'HydraFacials',
    headline: 'Three tiers of *glow.*',
    summary: 'Signature, Clarifying and Platinum HydraFacial treatments.',
    image: images.hydraStill,
  },
  {
    slug: 'waxing',
    name: 'Waxing',
    headline: 'Smooth, *start to finish.*',
    summary: 'Facial, body, bikini and Brazilian waxing.',
    image: images.waxStill,
  },
  {
    slug: 'add-ons',
    name: 'Add-ons',
    headline: 'A little *extra.*',
    summary: 'Nail finishes, nail art, masks and boosters to add to any visit.',
    image: images.facialRitual,
  },
  {
    slug: 'packages',
    name: 'Packages',
    headline: 'Treatments, *bundled.*',
    summary: 'Facial and HydraFacial packages for a series of visits.',
    image: images.giftMoment,
  },
  {
    slug: 'massage',
    name: 'Massage',
    headline: 'Massage returns *in January.*',
    summary: 'Massage resumes at our Lynnfield location in January 2027. It is not offered in Newburyport.',
    image: images.facialPreparation,
  },
];

export interface Service extends ServiceRecord {
  familyName: string;
  /**
   * Lowest published price across options, for "from $X" display. Refills and
   * fills are left out when the service has a full option, because a "from"
   * price is what a new guest pays: the classic lash set is from $175, its
   * refill $65 (Meraki, Nov 24, 2026).
   */
  fromPrice: number | null;
  /** Minutes of the first option that publishes a time. */
  minutes: number | null;
  /**
   * A time range for a service whose length depends on the technician, shown the way Meevo shows it
   * ("45 min to 1 hr"). Applies to the full set or overlay; refills are confirmed when you book.
   */
  timeRange?: { low: number; high: number; note: string };
  /** Time ranges for single options, by option name, where the rest of the service has no confirmed time. */
  optionTimes?: Record<string, { low: number; high: number }>;
  image: SiteImage;
  /** One-line guest-facing description (draft copy, see serviceDescriptions.ts). */
  description?: string;
}

/** Gel X and structured gel: about 45 minutes to an hour, depending on the technician (the owner, Nov 30, 2026). */
const timeRanges: Record<string, Service['timeRange']> = {
  'gel-x-full-set': { low: 45, high: 60, note: 'depending on your technician' },
  'structured-gel': { low: 45, high: 60, note: 'depending on your technician' },
};

/** Builder Gel refill: about 45 to 60 minutes (the owner, Dec 16, 2026). */
const optionTimes: Record<string, Service['optionTimes']> = {
  'additional-nail-enhancements': { 'Builder Gel refill': { low: 45, high: 60 } },
};

/** Each family uses its own photo when there is one. */
export const families: ServiceFamily[] = familyList.map((f) => ({ ...f, image: familyImage(f.slug) ?? f.image }));

const familyBySlug = new Map(families.map((f) => [f.slug, f]));

export const services: Service[] = serviceRecords.map((r) => {
  const family = familyBySlug.get(r.family);
  const priced = r.options.filter((o) => typeof o.price === 'number');
  const isRefill = (name: string) => /\b(re)?fills?\b/i.test(name);
  const full = priced.filter((o) => !isRefill(o.name));
  const prices = (full.length ? full : priced).map((o) => o.price as number);
  return {
    ...r,
    familyName: family?.name ?? r.family,
    fromPrice: prices.length ? Math.min(...prices) : null,
    minutes: r.options.find((o) => o.minutes)?.minutes ?? null,
    ...(timeRanges[r.slug] && { timeRange: timeRanges[r.slug] }),
    ...(optionTimes[r.slug] && { optionTimes: optionTimes[r.slug] }),
    image: serviceImage(r.slug) ?? family?.image ?? images.selfCare,
    description: serviceDescriptions[r.slug],
  };
});

/**
 * Families that are not built as pages, linked or listed while they are off the menu (Nov 23, 2026).
 * - packages: Meraki does not offer packages (owner, Nov 15, 2026).
 * - massage: published again on Nov 24, 2026 (returns to Lynnfield in January 2027, not bookable yet).
 * Remove a slug here to publish that family again; its pages, links and sitemap entries come back with it.
 */
export const unpublishedFamilies: readonly string[] = ['packages'];
export const isPublishedFamily = (slug: string) => !unpublishedFamilies.includes(slug);
/**
 * Single services with no page of their own. Massage is published again as a
 * family page (Meraki confirmed on Nov 24, 2026 that it returns to Lynnfield
 * in January 2027), but its one record is a placeholder, not a treatment.
 */
export const unpublishedServices: readonly string[] = ['massage-availability'];
export const isPublishedService = (service: Pick<ServiceRecord, 'family'> & { slug?: string }) =>
  isPublishedFamily(service.family) && !(service.slug && unpublishedServices.includes(service.slug));
/** Families and services that are on the menu today. Use these for pages, links and lists. */
export const publishedFamilies = families.filter((f) => isPublishedFamily(f.slug));
export const publishedServices = services.filter(isPublishedService);

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getFamily = (slug: string) => familyBySlug.get(slug);
export const servicesInFamily = (slug: string) => services.filter((s) => s.family === slug);

/** Short location restriction for cards, per the Oct 28, 2026 menu snapshot. */
export const availabilityLabel = (familySlug: string): string | undefined =>
  familySlug === 'massage' ? 'Lynnfield, from January' : ['facials', 'hydrafacials'].includes(familySlug) ? 'Lynnfield only' : undefined;
