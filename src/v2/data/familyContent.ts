/**
 * Copy for the nine service-family pages of the Nov 15 version.
 *
 * DRAFT COPY, written Nov 15, 2026 from the service menu and spa policies.
 * Meraki to review before launch, especially the preparation, aftercare and
 * FAQ guidance: it is general and conservative, not specific to Meraki's
 * products or protocols. Prices and times are never typed here; they are read
 * from src/data/services.ts so the copy follows the menu.
 *
 * Inline links use [label](/path/) and are rendered by <Rich>. FAQ answers
 * are plain text because the same strings feed FAQPage structured data.
 *
 * TODO(client): confirm how long each result usually lasts at Meraki (gel,
 *   lash sets, brow tint and lamination, waxing, HydraFacial) and the rebooking
 *   rhythm you recommend. The copy uses general ranges.
 * TODO(client): confirm whether a patch test is offered or required for lash
 *   adhesive, lash tint and brow tint. It is not mentioned yet.
 * TODO(client): Brow Lamination, the Meraki Works treatments and the options
 *   marked "PDF only" in the inventory come from the PDF menu alone. Confirm
 *   they are still offered, and the appointment time for Brow Lamination.
 * TODO(client): confirm appointment times for waxing, refills and nail
 *   enhancements, which the menu does not publish.
 * TODO(client): confirm age ranges for Junior and Mini nail services.
 * TODO(client): confirm what basic bikini, deep bikini and Brazilian cover.
 * TODO(client): confirm that facial and HydraFacial add-ons and packages are
 *   Lynnfield only (assumed here because facials are), and the package terms:
 *   how long a package is valid, whether it can be shared, how it is bought.
 * TODO(client): massage. Confirm the January 2027 return date, the menu,
 *   prices and whether guests can join a waiting list.
 * TODO(client): confirm how group bookings are arranged (online or by phone).
 * TODO(client): confirm that prices are the same in Lynnfield and Newburyport.
 *   The menu data has one price list, so the pages show one.
 */
import { type SiteImage } from '../../data/images';
import { getService, isPublishedFamily, publishedServices, servicesInFamily, type Service } from '../../data/services';
import { formatPrice } from '../../lib/format';
import type { JournalCategory } from '../../journal/types';
import { portraits } from './images';
import { locationsV2, onlyAtSalons, type LocationV2 } from './site';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FamilyContent {
  slug: string;
  /**
   * The search description, when the generated one is too thin. About 140 to
   * 155 characters, naming only services that are on the menu (services.ts).
   */
  metaDescription?: string;
  /** Lower-case name for sentences and buttons: "Book lashes in Lynnfield". */
  noun: string;
  /** Page heading, with an *accent*. */
  h1: string;
  /** A whole search title the owner approved, used in place of "[Family] in [Town], MA" (see fixedTitle). */
  searchTitle?: string;
  /** A comparison table placed above the menu (lashes, the owner, Dec 15, 2026). Prices and times come from the menu. */
  compare?: {
    title: string;
    lead: string;
    columns: { label: string; href?: string }[];
    rows: { label: string; values: string[] }[];
    /** A line under the table. May contain [links](/path/). */
    after?: string;
  };
  intro: string;
  /** Hero check bullets. May contain [links](/path/). */
  bullets: string[];
  hero: [SiteImage, SiteImage];
  why?: { title: string; paragraphs: string[] };
  menu: {
    title: string;
    lead: string;
    /** Service slugs grouped under quiet labels. Ungrouped families list in menu order. */
    groups?: { label: string; services: string[] }[];
    /** Fold option tables longer than this behind a toggle. */
    collapseOver?: number;
  };
  /** Six items: a checklist for routine services, ordered steps for a process. */
  expect?: { title: string; lead: string; ordered: boolean; items: { label: string; detail: string }[] };
  touch?: { lead: string; bullets: { label: string; text: string }[] };
  prep?: string[];
  aftercare?: string[];
  faqs: FaqItem[];
  /** Words that mark a Google review as being about this family. */
  reviewKeywords: string[];
  journalCategory?: JournalCategory;
  /** Families to lead with under "Other services": natural pairings first. */
  pairs: string[];
}

/* ── Facts read from the menu ─────────────────────────── */

const need = (slug: string): Service => {
  const service = getService(slug);
  if (!service) throw new Error(`familyContent: no service "${slug}" in the menu`);
  return service;
};

/** "$175", from the lowest published option. */
const price = (slug: string) => formatPrice(need(slug).fromPrice);

/** Price of one named option, e.g. the two-week refill. */
const optionPrice = (slug: string, option: string) => {
  const found = need(slug).options.find((o) => o.name === option);
  if (!found) throw new Error(`familyContent: no option "${option}" on "${slug}"`);
  return formatPrice(found.price);
};

const optionMinutes = (slug: string, option: string) => need(slug).options.find((o) => o.name === option)?.minutes ?? null;

/** Minutes as they read in a sentence: "2 hours 30 minutes". */
export const spokenMinutes = (minutes: number | null | undefined) => {
  if (!minutes) return 'a time we confirm when you book';
  if (minutes < 60) return `${minutes} minutes`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} ${h === 1 ? 'hour' : 'hours'}${m ? ` ${m} minutes` : ''}`;
};

const time = (slug: string) => spokenMinutes(need(slug).minutes);
const mins = (slug: string) => need(slug).minutes;

const numbers = (list: (number | null | undefined)[]) => list.filter((n): n is number => typeof n === 'number');

/** Lowest and highest "from" price and shortest and longest time in a family. */
export const familyFacts = (slug: string) => {
  const list = servicesInFamily(slug);
  const prices = numbers(list.map((s) => s.fromPrice));
  const times = numbers(list.map((s) => s.minutes));
  return {
    count: list.length,
    low: prices.length ? Math.min(...prices) : null,
    high: prices.length ? Math.max(...prices) : null,
    shortest: times.length ? Math.min(...times) : null,
    longest: times.length ? Math.max(...times) : null,
  };
};

/** Lowest and highest price of any option in a family, for structured data. */
export const familyPriceRange = (slug: string) => {
  const prices = numbers(servicesInFamily(slug).flatMap((s) => s.options.map((o) => o.price)));
  return prices.length ? { low: Math.min(...prices), high: Math.max(...prices), count: prices.length } : null;
};

/** Lowest and highest option price on one service. */
const optionRange = (slug: string, match: (name: string) => boolean = () => true) => {
  const prices = numbers(
    need(slug)
      .options.filter((o) => match(o.name))
      .map((o) => o.price),
  );
  return { low: formatPrice(Math.min(...prices)), high: formatPrice(Math.max(...prices)) };
};

/** Price per visit of an n-treatment package, rounded to the dollar. */
const perVisit = (slug: string, option: string, visits: number) => {
  const total = need(slug).options.find((o) => o.name === option)?.price;
  return typeof total === 'number' ? formatPrice(Math.round(total / visits)) : 'Ask';
};

/* ── Where each family and service is offered ─────────── */

/** Add-ons and packages that only exist alongside a Lynnfield-only family. */
const dependsOn: Record<string, string> = {
  'skin-care-add-ons': 'facials',
  'hydrafacial-add-ons': 'hydrafacials',
  'signature-facial-packages': 'facials',
  'signature-hydrafacial-packages': 'hydrafacials',
};

const offering = (familySlug: string) => locationsV2.filter((l) => !l.unavailableFamilies.includes(familySlug));

/** Salons where a service can be booked today. Empty for massage. */
export const serviceLocations = (service: Service): LocationV2[] => {
  const salons = offering(dependsOn[service.slug] ?? service.family);
  const only = onlyAtSalons[service.slug];
  return only ? salons.filter((l) => only.includes(l.slug)) : salons;
};

/** Salons that offer at least one service in the family. */
export const familyLocations = (familySlug: string): LocationV2[] => {
  const list = servicesInFamily(familySlug);
  return locationsV2.filter((l) => list.some((s) => serviceLocations(s).includes(l)));
};

/** "Lynnfield and Newburyport", or "Lynnfield". */
export const townList = (list: LocationV2[], joiner = 'and') => list.map((l) => l.name).join(` ${joiner} `);

const lynnfield = locationsV2.find((l) => l.slug === 'lynnfield')!;

/* ── Policy lines reused across pages ─────────────────── */

/** These mirror src/data/policies.ts. Change both together. */
const policy = {
  // The policy's own words (src/data/policies.ts), so every page gives the same time (SEO check, Dec 8, 2026).
  arriveEarly: 'at least 15 minutes early',
  notice: 'less than 12 hours notice',
  fee: '50% of the service',
  sterilized: 'Tools are individually packaged, sealed and sterilized in a medical-grade autoclave.',
};

/** The last question on every page, reworded per family so the text is not identical sitewide. */
const cancellation = (question: string, opener: string): FaqItem => ({
  question,
  answer: `${opener} Cancellations with ${policy.notice} and no-shows may be charged ${policy.fee}. The full details are on our spa policies page.`,
});

const bothSalons = (subject: string): string =>
  `Yes. ${subject} on the menu in both Lynnfield and Newburyport. Availability depends on provider schedules at each salon, so booking ahead is the best way to get the time you want.`;

const lynnfieldOnly = (subject: string): string =>
  `${subject} offered at our Lynnfield salon at ${lynnfield.street}. They are not offered in Newburyport at this time. Newburyport guests are welcome in Lynnfield, and the booking buttons on this page take you to booking for our Lynnfield salon.`;

/* ── The nine families ────────────────────────────────── */

const nails: FamilyContent = {
  slug: 'nails-and-pedicures',
  noun: 'nails',
  h1: 'Nails & pedicures at *Meraki Spa*',
  intro: `From a ${mins('express-manicure')}-minute express manicure to a ${mins('seasonal-spa-pedicure')}-minute seasonal spa pedicure, our nail menu covers natural nails, gel, dip powder, structured gel and Gel X extensions. Every service lists its price, and every tool is sterilized or single-use.`,
  bullets: [
    'Manicures, pedicures, gel, dip, structured gel and Gel X',
    'Sterilized tools, single-use files and [pedicure liners](/policies/)',
    'Both salons, [open seven days a week](/locations/)',
    'Chips or lifts fixed at no charge in our nail-care window',
    'Junior and mini services for younger guests',
  ],
  hero: [portraits.nails, portraits.silver],
  why: {
    title: 'Nails that fit *your week*',
    paragraphs: [
      'Some weeks call for a quick tidy and a fresh coat. Others call for an hour in the pedicure chair with a soak, a scrub and a massage. Our menu is built for both, so you can choose by the time you have and the finish you want.',
      'If you want color that lasts, gel polish, dip powder and structured gel each wear differently, and your technician can help you choose. If you want length, Gel X, acrylic and builder gel sets are on the menu too. Bring a photo if you have a look in mind.',
      'Booking a few things at once? A manicure pairs well with [brow tinting](/services/brows/) or a [waxing](/services/waxing/) appointment, and manicure and pedicure combinations are priced together on the menu below.',
    ],
  },
  menu: {
    title: 'Nail menu and *prices*',
    lead: 'Base prices and times for every nail service. Removals are priced separately, and finishes, nail art and upgrades are on our add-on menu.',
    groups: [
      { label: 'Manicures', services: ['express-manicure', 'signature-manicure', 'seasonal-spa-manicure'] },
      { label: 'Pedicures', services: ['express-pedicure', 'signature-pedicure', 'seasonal-spa-pedicure'] },
      { label: 'Gel polish', services: ['gel-manicure-pedicure', 'gel-application-on-nails'] },
      { label: 'Dip, structured gel and extensions', services: ['dip-powder', 'structured-gel', 'gel-x-full-set', 'acrylic-nails', 'additional-nail-enhancements'] },
      { label: 'Combinations, treats and juniors', services: ['manicure-pedicure-combinations', 'meraki-works-treatments', 'junior-mini-nail-care'] },
      // French finishes and nail art moved to the Add-ons page (the owner, Nov 30, 2026).
      { label: 'Polish changes, trims and removal', services: ['polish-trims-removals'] },
    ],
    collapseOver: 6,
  },
  expect: {
    title: 'What’s included in your *manicure or pedicure?*',
    lead: 'Details vary by service, but a signature manicure or pedicure covers the following.',
    ordered: false,
    items: [
      {
        label: 'Time to choose your color',
        detail: 'Arrive a little early and pick from our polish and dip powder colors before you sit down. If you have a photo of a look you like, show your technician.',
      },
      {
        label: 'Nail shaping',
        detail: 'Your technician trims and files each nail to the shape you ask for, and checks the length with you as they go.',
      },
      {
        label: 'Cuticle care',
        detail: 'Cuticles are softened and tidied so polish sits cleanly at the base of the nail. Tell us if you prefer them left alone.',
      },
      {
        label: 'A warm soak for pedicures',
        detail: 'A signature pedicure starts with a warm soak in a pipeless basin with a fresh, single-use liner, followed by nail and cuticle care and a callus buff.',
      },
      {
        label: 'A relaxing massage',
        detail: 'Signature services include a hand or foot massage. Seasonal spa services add a seasonal soak, scrub and mask.',
      },
      {
        label: 'Polish or gel finish',
        detail: 'Finish with regular polish, or choose gel for longer wear. A French finish, nail art or a Dazzle Dry finish can be added, each priced on the menu.',
      },
    ],
  },
  touch: {
    lead: 'A good nail appointment comes down to small things done properly. These are the ones we hold ourselves to.',
    bullets: [
      { label: 'Sterilized tools', text: 'Metal tools are individually packaged, sealed and sterilized in a medical-grade autoclave before your service.' },
      { label: 'Single-use supplies', text: 'Files, buffers, pumice bars and wooden sticks are thrown away after one use, and every pedicure gets a fresh disposable liner.' },
      { label: 'A touch-up promise', text: 'If a nail chips or lifts, send us a photo. We touch it up at no charge within the window for your service.' },
    ],
  },
  prep: [
    `Arrive ${policy.arriveEarly} to check in and choose your color.`,
    'Tell us when you book if you have gel, dip or enhancements to remove, so we can allow the time.',
    'Bring a photo of any shape or nail art you have in mind.',
    'Let us know about allergies, health conditions or pregnancy before we start.',
    'If the skin or a nail in the area is broken, inflamed or infected, please wait until it heals. By state law we cannot treat it.',
  ],
  aftercare: [
    'Give regular polish time to set before reaching into bags or pockets.',
    'Wear gloves for dishes and cleaning to help your color last.',
    'Use cuticle oil and hand cream daily to keep nails and skin from drying out.',
    'Do not pick or peel gel, dip or enhancements. Book a removal so the natural nail stays healthy.',
    'If a nail chips or lifts, contact us with a photo: the same day for regular polish, within 3 days for gel and Dazzle Dry, within 5 days for enhancements.',
  ],
  faqs: [
    {
      question: 'How much does a manicure or pedicure cost at Meraki Spa?',
      answer: `Manicures start at ${price('express-manicure')} for an Express Manicure, and a Signature Manicure is ${price('signature-manicure')}. Pedicures start at ${price('express-pedicure')}, and a Signature Pedicure is ${price('signature-pedicure')}. Gel, dip powder and enhancements are priced separately on the menu above. Gratuity is not included in service prices.`,
    },
    {
      question: 'How long does a nail appointment take?',
      answer: `It depends on the service. An Express Manicure is booked for ${time('express-manicure')} and a Signature Manicure for ${time('signature-manicure')}. A Signature Pedicure takes ${time('signature-pedicure')} and a Seasonal Spa Pedicure ${time('seasonal-spa-pedicure')}. Removals, nail art and enhancements add time, so mention them when you book.`,
    },
    {
      question: 'How long does a gel manicure last?',
      answer: 'Gel polish typically stays glossy for around two weeks, depending on your nails and how you use your hands. Gloves for cleaning and daily cuticle oil help. If a gel nail chips or lifts within 3 days of your visit, send us a photo and we will touch it up at no charge.',
    },
    // The owner's Dec 14 answers, wording approved Dec 15, 2026. Prices are read from the menu.
    {
      question: 'How long do dip powder, Gel X, structured gel and acrylic last?',
      answer: 'We do not promise a set wear time, because it varies from guest to guest. We recommend a refill or a fresh set every two to three weeks. Your technician can tell you which your nails need.',
    },
    {
      question: 'What’s the difference between gel, dip powder and structured gel?',
      answer: `Gel polish is a color coat cured under a lamp. Dip powder builds color with layers of fine powder for a harder finish. Structured gel is a thicker gel overlay that adds strength to natural nails. At Meraki Spa a Gel Manicure is ${optionPrice('gel-manicure-pedicure', 'Gel Manicure')}, Dip Powder starts at ${price('dip-powder')} and Structured Gel starts at ${price('structured-gel')}.`,
    },
    {
      question: 'Is structured gel the same as builder gel?',
      answer: `No. At Meraki Spa they are separate services made with different gels. Structured Gel starts at ${price('structured-gel')} and a Builder Gel overlay is ${optionPrice('additional-nail-enhancements', 'Builder Gel overlay')}, and both are offered at our Lynnfield and Newburyport salons. Your technician can help you choose at your visit.`,
    },
    {
      question: 'Can you remove gel, dip or acrylic that was applied somewhere else?',
      answer: `Yes. Removal is on the menu, priced from ${optionRange('polish-trims-removals', (n) => /removal/i.test(n)).low} to ${optionRange('polish-trims-removals', (n) => /removal/i.test(n)).high} depending on what is being removed and whether you are having a new service afterwards. Please mention it when you book so we allow enough time.`,
    },
    {
      question: 'Are your nail tools sterilized?',
      answer: 'Yes. Tools are individually packaged, sealed and sterilized in a medical-grade autoclave. Nail files, buffers, pumice bars and wooden sticks are single-use and thrown away after your service, and every pedicure uses a disposable liner in a pipeless basin.',
    },
    {
      question: 'Do you offer manicures and pedicures for children?',
      answer: `Yes. Our junior and mini menu includes a Junior Manicure at ${optionPrice('junior-mini-nail-care', 'Junior Manicure')} and a Sweet Mini Manicure at ${optionPrice('junior-mini-nail-care', 'Sweet Mini Manicure')}, with pedicure and polish options listed above. There is no minimum age, and we recommend that a parent or guardian stays during the service.`,
    },
    {
      question: 'Do you offer men’s manicures and pedicures?',
      answer: `Yes. Our manicures and pedicures are for everyone. For men, we suggest the Signature Manicure (${price('signature-manicure')}): shaping, cuticle care, a relaxing hand massage and polish. Or try the Signature Pedicure (${price('signature-pedicure')}): a warm soak, nail and cuticle care, a callus buff, massage and polish.`,
    },
    {
      question: 'Can I get a manicure or pedicure while pregnant?',
      answer: 'Check with your doctor first. We do not have a separate nail service for pregnancy, so you book the same manicures and pedicures as any other guest. Please tell us you are pregnant when you book.',
    },
    {
      question: 'Do you offer medical, waterless or diabetic pedicures?',
      answer: 'No. We do not offer medical or waterless pedicures, or specialized pedicures for diabetes or problem nails. If you have diabetes or another health condition, please tell us when you book.',
    },
    {
      question: 'Can I book nail appointments for two people or a group?',
      answer: 'Yes, when providers are free at the same time. Booking ahead gives you the best chance of side-by-side appointments. For a larger group, call the salon you want to visit and we will look for times that work together.',
    },
    {
      question: 'Are nail services available at both Lynnfield and Newburyport?',
      answer: bothSalons('Manicures, pedicures, gel, dip and nail enhancements are'),
    },
    cancellation('What is your cancellation policy for nail appointments?', 'If you need to cancel or move a nail appointment, please call, text or email us as early as you can so another guest can take the time.'),
  ],
  reviewKeywords: ['nail', 'manicure', 'pedicure', 'mani', 'pedi', 'gel', 'dip'],
  journalCategory: 'Nails',
  pairs: ['waxing', 'brows', 'lashes'],
};

const lashes: FamilyContent = {
  slug: 'lashes',
  // Audit, Nov 24, 2026: the generated one was 85 characters. Every service named is on the menu:
  // classic, light volume and Russian volume sets (with 2 to 4 week refills), the Elleebana lash lift and lash tinting.
  metaDescription: 'Classic, light volume and Russian volume lash extensions, refills, lash lifts and tinting at Meraki Spa in Lynnfield and Newburyport, MA. From $30.',
  noun: 'lashes',
  // Approved Dec 15, 2026: title, heading and the comparison table below.
  h1: 'Lash extensions in *Lynnfield & Newburyport*',
  searchTitle: 'Lash Extensions in Lynnfield & Newburyport, MA',
  intro: 'Extensions that are done when you wake up, or a lift and tint for the lashes you have. Choose a classic, light volume or Russian volume set and keep it full with refills. Every option shows its price before you book.',
  bullets: [
    'Classic, light volume and Russian volume sets',
    'Refills priced at two, three and four weeks',
    'Lash lifts and tinting for natural lashes',
    'Offered in [Lynnfield and Newburyport](/locations/)',
    '[Gift cards](/gift-cards/) welcome',
  ],
  hero: [portraits.lashes, portraits.glow],
  why: {
    title: 'Lashes that suit *your eyes*',
    paragraphs: [
      'Each extension goes on one of your natural lashes, one at a time, so the result depends on the look you want and the lashes you start with. A classic set adds length and definition. Light volume adds soft fullness. Russian volume is the fullest set on our menu.',
      'Not ready for extensions? A lash lift curls your own lashes from the root, and a lash tint darkens them so they show without mascara. Both are short appointments, and an easy way to try lashes before booking a full set.',
      'Before anything goes on, your lash artist talks through length, curl and shape with you. Bring photos if you have them. You can add a [brow wax](/services/waxing/) in the same visit, or a [brow service](/services/brows/) in Lynnfield.',
    ],
  },
  compare: {
    title: 'Which lash set is *right for you?*',
    lead: 'All three sets are offered at both our salons, and any of them is a good place to start if you’re new to extensions.',
    columns: [
      { label: 'Classic', href: '/services/classic-lash-extensions/' },
      // "(hybrid)": the owner said yes to hybrid lashes on Dec 15, 2026.
      { label: 'Light volume (hybrid)', href: '/services/light-volume-lash-extensions/' },
      { label: 'Russian volume', href: '/services/russian-volume-lash-extensions/' },
    ],
    rows: [
      { label: 'On each natural lash', values: ['One extension', 'A fan of two to three fine extensions', 'A fan of four or more ultra-fine extensions'] },
      { label: 'The look', values: ['Longer lashes, natural-looking', 'Softer and fuller than a classic set', 'The fullest of our three sets'] },
      {
        label: 'Full set',
        values: [
          optionPrice('classic-lash-extensions', 'Classic Lash Set — full set'),
          optionPrice('light-volume-lash-extensions', 'Light Volume Set (2D–3D) — full set'),
          optionPrice('russian-volume-lash-extensions', 'Russian Volume Set (4D+) — full set'),
        ],
      },
      { label: 'Time booked', values: [time('classic-lash-extensions'), time('light-volume-lash-extensions'), time('russian-volume-lash-extensions')] },
      {
        label: 'Refills',
        values: [
          `At two, three or four weeks, from ${optionPrice('classic-lash-extensions', '2-week refill')}`,
          `At two, three or four weeks, from ${optionPrice('light-volume-lash-extensions', '2-week refill')}`,
          `At two, three or four weeks, from ${optionPrice('russian-volume-lash-extensions', '2-week refill')}`,
        ],
      },
    ],
    after: 'Not ready for extensions? A [lash lift](/services/elleebana-lash-lift/) curls your own lashes from the root, with nothing added.',
  },
  menu: {
    title: 'Lash menu and *prices*',
    lead: 'Full sets, refills, lifts and tinting. Each has its price, and its time where we publish one.',
  },
  expect: {
    title: 'What is the lash extension *process like?*',
    lead: 'A full set is a long, quiet appointment, and your eyes stay closed for nearly all of it.',
    ordered: true,
    items: [
      {
        label: 'Consultation',
        detail: 'You and your lash artist settle on the set, the length and the shape. Bring photos if you have them, and mention any sensitivity or past reaction to lash adhesive.',
      },
      {
        label: 'Cleanse and prep',
        detail: 'Your lashes are cleansed so the adhesive bonds well. Coming in with clean lashes and no eye makeup keeps this step short.',
      },
      {
        label: 'Lower lashes protected',
        detail: 'Your lower lashes are covered to keep them out of the way. From here on, your eyes stay closed.',
      },
      {
        label: 'Application',
        detail: `Extensions go on one natural lash at a time. We book ${time('classic-lash-extensions')} for a classic full set, ${time('light-volume-lash-extensions')} for light volume and ${time('russian-volume-lash-extensions')} for Russian volume.`,
      },
      {
        label: 'Check and brush through',
        detail: 'Your artist checks both eyes for balance, brushes the lashes through and hands you a mirror.',
      },
      {
        label: 'Aftercare and refills',
        detail: 'You go home with a short aftercare routine. Natural lashes shed, so a refill at two, three or four weeks keeps the set full.',
      },
    ],
  },
  touch: {
    lead: 'Close, careful work, and four things you can expect at every lash appointment.',
    bullets: [
      {
        label: 'Time reserved for you',
        text: `A full set is booked for ${time('classic-lash-extensions')} or more, and that time is yours alone.`,
      },
      { label: 'A look you choose', text: 'You and your artist agree the set, length and shape before the first lash goes on.' },
      { label: 'Clean tools', text: policy.sterilized },
      { label: 'Clear prices', text: 'Every full set, refill, lift and tint has a listed price, so you know the cost before you book.' },
    ],
  },
  prep: [
    'Come with clean lashes: no mascara, eye makeup or strip lashes.',
    'Keep oil-based products away from your eyes on the day.',
    'If you wear contact lenses, you may be more comfortable taking them out first.',
    'Tell us about any eye condition, or a past reaction to lash adhesive or tint.',
    `Allow the full appointment time: ${time('classic-lash-extensions')} for a classic full set.`,
  ],
  aftercare: [
    'Keep lashes dry for the first 24 to 48 hours, and stay out of steam and saunas.',
    'Keep oil-based makeup removers and cleansers away from your eyes.',
    'Don’t rub, pick or pull. Let extensions shed with your natural lashes.',
    'Brush through gently each day with a clean lash wand.',
    'Book a refill at two, three or four weeks.',
  ],
  faqs: [
    {
      question: 'How much do lash extensions cost at Meraki Spa?',
      answer: `A Classic Lash Set is ${optionPrice('classic-lash-extensions', 'Classic Lash Set — full set')} for a full set. A Light Volume Set is ${optionPrice('light-volume-lash-extensions', 'Light Volume Set (2D–3D) — full set')} and a Russian Volume Set is ${optionPrice('russian-volume-lash-extensions', 'Russian Volume Set (4D+) — full set')}. Refills are priced by the time since your last visit, starting at ${optionPrice('classic-lash-extensions', '2-week refill')} for a two-week classic refill. A lash lift is ${price('elleebana-lash-lift')} and lash tinting is ${price('lash-tinting')}.`,
    },
    {
      question: 'How long does a lash extension appointment take?',
      answer: `A classic full set is booked for ${time('classic-lash-extensions')}, light volume for ${time('light-volume-lash-extensions')} and Russian volume for ${time('russian-volume-lash-extensions')}. Refill times are confirmed when you book. A lash lift is booked for ${time('elleebana-lash-lift')} and lash tinting for ${time('lash-tinting')}.`,
    },
    {
      question: 'How long do lash extensions last?',
      answer: 'Extensions fall out with your natural lashes as they shed, so a set thins gradually over a few weeks. A refill at two, three or four weeks keeps it full. How long yours last depends on your own lash cycle and your care at home.',
    },
    {
      question: 'What’s the difference between classic, light volume and Russian volume lashes?',
      answer: 'A classic set places one extension on each natural lash for a clean, natural look. Light volume (2D to 3D), also called hybrid lashes, places two to three fine lashes on each natural lash for soft fullness. Russian volume (4D and up) uses fans of four or more ultra-fine lashes for the fullest look.',
    },
    // The owner's Dec 14 answer, approved Dec 15, 2026.
    {
      question: 'Are hybrid lashes the same as light volume?',
      answer: `Yes. At Meraki Spa, hybrid lashes and our Light Volume Set (2D–3D) are the same service. A full set is ${optionPrice('light-volume-lash-extensions', 'Light Volume Set (2D–3D) — full set')}.`,
    },
    {
      question: 'What’s the difference between a lash lift and lash extensions?',
      answer: `A lash lift curls and lifts your own lashes from the root, with nothing added. Extensions add length and fullness with individual lashes attached to yours. A lift is a ${mins('elleebana-lash-lift')}-minute appointment at ${price('elleebana-lash-lift')}. A full set of extensions is booked for ${time('classic-lash-extensions')} or more and starts at ${optionPrice('classic-lash-extensions', 'Classic Lash Set — full set')}.`,
    },
    {
      question: 'Do lash extensions hurt?',
      answer: 'They shouldn’t. Your eyes stay closed throughout. If you feel any stinging or discomfort, tell your lash artist straight away so they can stop and adjust.',
    },
    {
      question: 'What should I do before my lash appointment?',
      answer: 'Come with clean lashes and no eye makeup, and keep oil-based products away from your eyes that day. If you wear contact lenses, you may prefer to take them out. Tell us about any sensitivities or past reactions when you book.',
    },
    {
      question: 'Can I get lash extensions if I have sensitive eyes?',
      answer: 'Reactions to lash adhesive are possible. Tell us about any allergies, eye conditions or past reactions before your appointment so your lash artist can advise you, and check with your doctor first if you’re unsure.',
    },
    {
      question: 'Are lash services available at both Lynnfield and Newburyport?',
      answer: 'Yes. Lash extensions, lash lifts and lash tinting are on the menu in both Lynnfield and Newburyport. Availability depends on provider schedules at each salon, so booking ahead is the best way to get the time you want.',
    },
    cancellation('What is your cancellation policy for lash appointments?', 'A full set holds a long stretch of a lash artist’s day, so please give us as much notice as you can if your plans change.'),
  ],
  reviewKeywords: ['lash'],
  journalCategory: 'Lashes & brows',
  pairs: ['brows', 'waxing', 'facials'],
};

const brows: FamilyContent = {
  slug: 'brows',
  noun: 'brows',
  h1: 'Brows at *Meraki Spa*',
  intro: 'Brows frame your face. A tint adds color and depth, lamination sets the hairs in a fuller, brushed-up shape, and a brow wax cleans up the outline. Every price is listed before you book.',
  bullets: [
    'Brow tinting for color and depth',
    'Brow lamination for a fuller, brushed-up shape',
    'Pair with a [brow wax](/services/waxing/) for a clean outline',
    // Not "offered in Lynnfield and Newburyport": brow lamination is Lynnfield only (SEO check, Dec 8, 2026; wording from the copywriter).
    'Brow lamination at our [Lynnfield salon](/locations/lynnfield/)',
  ],
  hero: [portraits.brows, portraits.relaxed],
  why: {
    title: 'A small change, *a big difference*',
    paragraphs: [
      'A brow appointment is short, and the result lasts for weeks. Tinting deepens the color of the hairs you already have, so fair or sparse brows look fuller. Lamination relaxes the hairs and sets them where you brush them, and the shape lasts about six to eight weeks.',
      'You decide the shape. Tell your provider whether you want a soft, natural brow or a bolder one, and bring a photo if it helps. New to tinting? Start close to your natural color. You can go deeper next time.',
      'Brows fit easily around other short services. Add a [brow wax](/services/waxing/) for shape, or book a [lash lift](/services/lashes/) in the same visit so everything around your eyes is done at once.',
    ],
  },
  menu: {
    title: 'Brow menu and *prices*',
    // Brow lamination is Lynnfield only (the owner, Dec 2, 2026). Wording: the copywriter, Dec 8.
    lead: 'Brow tinting and brow lamination. Lamination is offered at our Lynnfield salon. Brow waxing is on the waxing menu.',
  },
  expect: {
    title: 'What’s included in your *brow appointment?*',
    lead: 'Both brow services are short, with the same few steps.',
    ordered: false,
    items: [
      { label: 'A quick consultation', detail: 'You and your provider look at your natural brows together and decide how soft or bold you want them.' },
      {
        label: 'A shade matched to you',
        detail: 'For a tint, we choose a shade that suits your hair and skin tone. Want a subtle change? Say so, and we’ll stay close to your natural color.',
      },
      { label: 'Clean, prepped brows', detail: 'Your brows are cleansed so the tint or lamination solution works evenly. Coming in without brow makeup helps.' },
      {
        label: 'Tint or lamination',
        detail: 'Tint is applied and left to develop for a few minutes. For lamination, a setting solution holds the hairs in a brushed-up shape.',
      },
      {
        label: 'Shape and finish',
        detail: 'Your brows are brushed into place and checked for balance. You can add a brow wax to tidy the outline; it’s priced on the waxing menu.',
      },
      { label: 'Simple aftercare', detail: 'You leave with a few steps for the first day, so the result lasts.' },
    ],
  },
  touch: {
    lead: 'Brows are personal, so the choices stay with you.',
    bullets: [
      { label: 'Your shape, your call', text: 'We agree the look with you first, and work with your natural brow.' },
      { label: 'Clean tools', text: policy.sterilized },
      { label: 'Easy to add on', text: 'Book a brow service alongside nails, lashes or waxing in the same visit.' },
      { label: 'Clear prices', text: `Brow tinting is ${price('brow-tinting')} and brow lamination is ${price('brow-lamination')}, listed before you book.` },
    ],
  },
  prep: [
    'Come without brow makeup if you can.',
    'Want your brows shaped too? Let them grow for a couple of weeks first.',
    'Pause retinol and exfoliating products around the brows for a few days beforehand.',
    'Tell us about sensitive skin, allergies or any past reaction to hair dye or tint.',
  ],
  aftercare: [
    'Keep your brows dry for the first 24 hours, and skip steam and heavy workouts.',
    'Leave brow makeup off for the rest of the day.',
    'Keep oil-based cleansers and exfoliants off the brow area for a day or two.',
    'After lamination, brush your brows into place each morning.',
  ],
  faqs: [
    {
      question: 'How much do brow services cost at Meraki Spa?',
      answer: `Brow tinting is ${price('brow-tinting')} and brow lamination is ${price('brow-lamination')}. Brow waxing is listed on our waxing menu at ${optionPrice('facial-waxing', 'Brow waxing')}. You can book tinting and lamination together, or add either one to another service. Gratuity is not included in service prices.`,
    },
    {
      question: 'How long does a brow appointment take?',
      answer: `Brow tinting is booked for ${time('brow-tinting')}. The time for brow lamination is confirmed when you book. If you add a brow wax or pair brows with a lash service, your provider allows extra time, so mention it when you make the appointment.`,
    },
    {
      question: 'How long does brow tinting last?',
      answer: 'A brow tint lasts a few weeks and fades gradually. How quickly depends on your hair, your skincare and how often you cleanse the area. Your provider can suggest when to come back.',
    },
    {
      question: 'How long does brow lamination last?',
      answer: 'About six to eight weeks, as your brow hairs grow through their natural cycle. Keep the area dry for the first day, then brush your brows into place each morning to help the shape hold.',
    },
    {
      question: 'What’s the difference between brow tinting, lamination and waxing?',
      answer: 'Tinting changes the color of your brow hairs, so they look fuller and more defined. Lamination changes their direction and sets them in a brushed-up shape. Waxing removes stray hairs to clean up the outline. You can book more than one in a visit.',
    },
    {
      question: 'Is brow tinting safe for sensitive skin?',
      answer: 'Reactions to brow tint are possible. Tell us before your appointment if you have sensitive skin or allergies, or have reacted to hair dye or tint before, so your provider can advise you. If you’re unsure, check with your doctor first.',
    },
    {
      question: 'Can I pay for brow services with a gift card?',
      answer: 'Yes. Meraki gift cards can be used for brow services, and we also accept cash, credit and debit cards and Apple Pay. Gift cards can’t be used for gratuity, which is not included in service prices.',
    },
    {
      question: 'Are brow services available at both Lynnfield and Newburyport?',
      // Brow lamination is Lynnfield only (the owner, Dec 2, 2026). Brow tinting is at both salons (the owner, Dec 10, 2026).
      answer: 'Not all of them. Brow tinting is on the menu at both our [Lynnfield](/locations/lynnfield/) and [Newburyport](/locations/newburyport/) salons, and brow lamination is offered at our Lynnfield salon. Booking ahead is the best way to get the time you want.',
    },
    cancellation('What is your cancellation policy for brow appointments?', 'Brow appointments are short, but each one is still reserved for you. If you cannot make it, call, text or email us as early as you can.'),
  ],
  reviewKeywords: ['brow'],
  journalCategory: 'Lashes & brows',
  pairs: ['lashes', 'waxing', 'facials'],
};

const facials: FamilyContent = {
  slug: 'facials',
  noun: 'facials',
  h1: 'Facials at *Meraki Spa*',
  // Approved Dec 15, 2026: the title, intro, two added points and two questions. "Facial spa" approved.
  searchTitle: 'Facials in Lynnfield, MA | Facial Spa on Route 1',
  intro: `Six facials at our Lynnfield salon on Route 1 South, from a ${mins('express-facial')}-minute express refresh to ${familyFacts('facials').longest}-minute treatments for hydration, glow, firmness or congested skin. Your esthetician tailors each one to your skin on the day, using Real Image and Dermalogica skincare.`,
  bullets: [
    `Six facials, from ${mins('express-facial')} to ${familyFacts('facials').longest} minutes`,
    'Tailored to your skin on the day',
    'Masks, ampoules and eye treatments to [add on](/services/add-ons/)',
    'Offered at our [Lynnfield salon](/locations/lynnfield/)',
    'Real Image and Dermalogica skincare',
    'Limited appointments each week, so book ahead',
  ],
  hero: [portraits.glow, portraits.silver],
  why: {
    title: 'Skin care that starts *with listening*',
    paragraphs: [
      'Skin changes with the season, your routine and the week you have had. A facial is a chance to reset: a proper cleanse, exfoliation, a mask chosen for your skin, and time to lie still while someone else does the work. It is also a good moment to ask questions about your routine.',
      'Not sure which to choose? The Signature Facial is our classic and suits most skin. The Ultimate Hydrating Facial is for dry or dull skin, the Meraki Purifying Facial for congestion and breakouts, and the Ageless Glow and Meraki Luminous facials focus on firmness and brightness. Short on time, the Express Facial fits into a lunch break.',
      'For a device-based treatment, look at our [HydraFacials](/services/hydrafacials/). Facials also pair well with [brow tinting or lamination](/services/brows/) in the same visit.',
    ],
  },
  menu: {
    title: 'Facial menu and *prices*',
    lead: 'Six facials at our Lynnfield salon, each with its price and time. Add-ons are priced separately.',
  },
  expect: {
    title: 'What’s included in your *facial?*',
    lead: 'Every facial is adjusted to your skin, but these steps are at the heart of a Signature Facial.',
    ordered: false,
    items: [
      {
        label: 'Skin consultation',
        detail: 'Your esthetician asks about your skin, your routine and anything you are using, such as retinol or prescription products, then looks at your skin up close.',
      },
      { label: 'Cleanse', detail: 'Makeup, sunscreen and the day are removed, so your esthetician can see your skin and treat it properly.' },
      { label: 'Exfoliation', detail: 'Dead surface cells are gently lifted so skin looks brighter and the products that follow can do their job.' },
      {
        label: 'A mask chosen for your skin',
        detail: 'A mask is selected for what your skin needs on the day, whether that is moisture, calming or a deep clean. Jelly masks can be added from the add-on menu.',
      },
      { label: 'Moisturizer to finish', detail: 'Your facial finishes with a moisturizer suited to your skin, so you can go straight back to your day.' },
      { label: 'Advice to take home', detail: 'Your esthetician shares what they noticed and a few simple steps to keep your skin feeling good between visits.' },
    ],
  },
  touch: {
    lead: 'A facial should feel unhurried and personal. This is how we keep it that way.',
    bullets: [
      { label: 'One-to-one time', text: 'Your appointment is reserved just for you, in one of the treatment rooms at our Lynnfield salon.' },
      { label: 'Tailored on the day', text: 'Your esthetician adjusts each step to how your skin looks and feels at that appointment.' },
      { label: 'Clean tools', text: policy.sterilized },
      { label: 'Honest advice', text: 'Tell us about health conditions, allergies or pregnancy and we will tailor the service, or suggest a different one.' },
    ],
  },
  prep: [
    `Arrive ${policy.arriveEarly} so there is time to check in and settle.`,
    'Come with clean skin if you can, or let us remove your makeup.',
    'Pause retinol, acids and scrubs for a few days before your facial.',
    'Avoid facial waxing for a couple of days before and after.',
    'Tell us about prescription skincare, recent treatments, allergies or pregnancy.',
  ],
  aftercare: [
    'Keep your skincare gentle for the rest of the day.',
    'Skip heavy makeup, saunas and hot workouts until the next day.',
    'Hold off on retinol, acids and scrubs for a few days.',
    'Wear sunscreen every day, especially after exfoliation.',
    'If anything feels irritated, call the salon.',
  ],
  faqs: [
    {
      question: 'How much does a facial cost at Meraki Spa?',
      answer: `Facials range from ${formatPrice(familyFacts('facials').low)} for an Express Facial to ${formatPrice(familyFacts('facials').high)} for the Ultimate Hydrating, Ageless Glow and Meraki Luminous facials. The Signature Facial is ${price('signature-facial')}. Add-ons such as jelly masks and ampoules are priced separately, from ${price('skin-care-add-ons')}. Gratuity is not included.`,
    },
    {
      question: 'How long does a facial take?',
      answer: `An Express Facial is booked for ${time('express-facial')} and a Signature Facial for ${time('signature-facial')}. Our longer facials take ${mins('meraki-purifying-facial')} to ${familyFacts('facials').longest} minutes. Please arrive ${policy.arriveEarly} so your treatment can start on time.`,
    },
    {
      question: 'Which facial is right for my skin?',
      answer: 'The Signature Facial suits most skin and is a good place to start. Choose the Ultimate Hydrating Facial for dry or dull skin, the Meraki Purifying Facial for congestion and breakouts, and the Ageless Glow or Meraki Luminous facial for firmness and brightness. Your esthetician can also help you decide at your appointment.',
    },
    {
      question: 'What skincare products do you use?',
      answer: 'Our facials use Real Image and Dermalogica skincare. Your esthetician chooses the products for your skin on the day, and you can ask about anything they use.',
    },
    {
      question: 'How often should I get a facial?',
      answer: `There is no fixed rule. Your esthetician can suggest a schedule that suits your skin and budget. Booking your next visit before you leave is the easiest way to keep the time you want.`,
    },
    {
      question: 'What’s the difference between a facial and a HydraFacial?',
      answer: 'A classic facial is done by hand: cleansing, exfoliation, a mask and moisturizer chosen for your skin. A HydraFacial uses a device with a handheld wand to cleanse, exfoliate, extract and hydrate in one treatment. Both are offered at our Lynnfield salon, and your esthetician can help you choose.',
    },
    {
      question: 'Is a facial safe during pregnancy?',
      answer: 'Check with your doctor first. If you go ahead, tell us you are pregnant when you book, and your esthetician can tailor the treatment or suggest a different one.',
    },
    {
      question: 'What should I avoid after a facial?',
      answer: 'For the rest of the day, keep your skincare gentle and skip heavy makeup, saunas and hot workouts. Hold off on retinol, acids and scrubs for a few days, and wear sunscreen daily. If anything feels irritated, call the salon.',
    },
    {
      question: 'Are facials available at both Lynnfield and Newburyport?',
      answer: lynnfieldOnly('Facials are'),
    },
    {
      question: 'Where is your facial spa in Lynnfield?',
      answer: 'Our Lynnfield salon is on Route 1 South, next to Starbucks, with free parking for guests. Facials and HydraFacials are offered there, not in Newburyport. Our esthetician’s appointments are limited each week, so book ahead for the day you want.',
    },
    cancellation('What is your cancellation policy for facials?', 'Your treatment room and esthetician are reserved for you, so please call, text or email as early as you can if you need to cancel or reschedule.'),
  ],
  reviewKeywords: ['facial', 'skin', 'esthetician'],
  journalCategory: 'Skin',
  pairs: ['hydrafacials', 'brows', 'lashes'],
};

const hydrafacials: FamilyContent = {
  slug: 'hydrafacials',
  noun: 'HydraFacials',
  h1: 'HydraFacials at *Meraki Spa*',
  intro: 'A HydraFacial cleanses, exfoliates, extracts and hydrates in one treatment, using a handheld wand in place of manual steps. Choose from three tiers, Signature, Clarifying and Platinum, at our Lynnfield salon, with boosters for what your skin needs.',
  bullets: [
    'Three tiers: Signature, Clarifying and Platinum',
    `${familyFacts('hydrafacials').shortest} to ${familyFacts('hydrafacials').longest} minutes, priced from ${formatPrice(familyFacts('hydrafacials').low)}`,
    'Boosters and LED light therapy to [add on](/services/add-ons/)',
    'Offered at our [Lynnfield salon](/locations/lynnfield/)',
  ],
  hero: [portraits.glow, portraits.relaxed],
  why: {
    title: 'One treatment, *several steps*',
    paragraphs: [
      'A HydraFacial is a facial done with a device. A handheld wand moves across the skin, lifting away dead cells and debris while it delivers serums. Because the steps happen together, a lot fits into one appointment. Your esthetician stays with you throughout and adjusts the treatment to how your skin responds.',
      'We offer three tiers. The Meraki Signature HydraFacial covers the core steps. The Clarifying HydraFacial is focused on congested, blemish-prone skin. The Platinum HydraFacial is the most complete, with added steps and a longer appointment.',
      'Boosters, LED light therapy and a neck and décolletage treatment can be added. If you would rather have a treatment done by hand, see our [classic facials](/services/facials/).',
    ],
  },
  menu: {
    title: 'HydraFacial menu and *prices*',
    lead: 'Three tiers at our Lynnfield salon, each with its price and time. Boosters and other add-ons are priced separately.',
  },
  expect: {
    title: 'What is the HydraFacial *process like?*',
    lead: `Your esthetician guides you through each step. A Signature HydraFacial is booked for ${time('signature-hydrafacial')}.`,
    ordered: true,
    items: [
      {
        label: 'Consultation',
        detail: 'Your esthetician asks about your skin, your routine and any recent treatments, then helps you choose a tier and any boosters.',
      },
      {
        label: 'Cleanse and exfoliate',
        detail: 'The wand uses suction as it sweeps across your skin, to cleanse it and lift away dead surface cells.',
      },
      { label: 'Extraction', detail: 'Gentle suction clears congestion from pores, without manual squeezing.' },
      { label: 'Hydration', detail: 'Serums are delivered into the skin as the wand passes, leaving it feeling hydrated.' },
      {
        label: 'Boosters and extras',
        detail: 'If you have added a booster, LED light therapy or the neck and décolletage treatment, it is included at this stage.',
      },
      {
        label: 'Finish and aftercare',
        detail: 'Your esthetician finishes the treatment, talks through what they saw and gives you simple steps for the next few days.',
      },
    ],
  },
  touch: {
    lead: 'A HydraFacial is a considered purchase. We make the choice clear and the appointment calm.',
    bullets: [
      { label: 'Three clear tiers', text: 'Signature, Clarifying and Platinum each list a price and a time, so you can choose without pressure.' },
      { label: 'Guided choices', text: 'Your esthetician explains which boosters suit your skin, and you can always say no.' },
      { label: 'One-to-one time', text: 'Your appointment is reserved just for you, in one of the treatment rooms at our Lynnfield salon.' },
      { label: 'Honest advice', text: 'Tell us about health conditions, allergies or pregnancy and we will tailor the treatment, or suggest a different one.' },
    ],
  },
  prep: [
    `Arrive ${policy.arriveEarly}, with clean skin if you can.`,
    'Pause retinol, acids and scrubs for a few days before.',
    'Avoid facial waxing and long sun exposure for a couple of days before.',
    'Tell us about prescription skincare, recent peels or injectables, allergies or pregnancy.',
  ],
  aftercare: [
    'Keep your skincare gentle, and skip makeup for the rest of the day if you can.',
    'Wear sunscreen every day.',
    'Hold off on retinol, acids and scrubs for a few days.',
    'Avoid saunas, hot workouts and facial waxing for a day or two.',
  ],
  faqs: [
    {
      question: 'How much does a HydraFacial cost at Meraki Spa?',
      answer: `A Meraki Signature HydraFacial is ${price('signature-hydrafacial')}. The Clarifying HydraFacial is ${price('clarifying-hydrafacial')} and the Platinum HydraFacial is ${price('platinum-hydrafacial')}. Boosters and other add-ons are priced separately, from ${price('hydrafacial-add-ons')}.`,
    },
    {
      question: 'How long does a HydraFacial take?',
      answer: `The Signature and Clarifying HydraFacials are each booked for ${time('signature-hydrafacial')}. The Platinum HydraFacial is booked for ${time('platinum-hydrafacial')}. Add-ons with a listed time, such as LED light therapy at ${optionMinutes('hydrafacial-add-ons', 'HydraFacial LED Light Therapy')} minutes, extend your appointment.`,
    },
    {
      question: 'Does a HydraFacial hurt?',
      answer: 'It is not meant to hurt. The wand uses suction as it moves over your skin, and if any step feels uncomfortable, tell your esthetician and they will adjust the treatment.',
    },
    {
      question: 'How long do HydraFacial results last?',
      answer: 'Skin often looks brighter and feels smoother straight after a HydraFacial. How long that lasts varies with your skin and your routine. Regular treatments, gentle daily skincare and sunscreen help the effect last.',
    },
    {
      question: 'How often should I get a HydraFacial?',
      answer: `There is no fixed rule. Your esthetician can suggest a schedule for your skin and goals. Booking your next visit before you leave is the easiest way to keep the time you want.`,
    },
    {
      question: 'What’s the difference between the Signature, Clarifying and Platinum HydraFacial?',
      answer: `The Signature HydraFacial covers the core steps: cleanse, exfoliate, extract and hydrate. The Clarifying HydraFacial is focused on congested, blemish-prone skin. The Platinum HydraFacial is the most complete, with added steps and a longer appointment of ${time('platinum-hydrafacial')}.`,
    },
    {
      question: 'What’s the difference between a HydraFacial and a classic facial?',
      answer: 'A HydraFacial uses a device with a handheld wand to cleanse, exfoliate, extract and hydrate in one treatment. A classic facial is done by hand, with a mask and products chosen for your skin. Both are offered at our Lynnfield salon, and your esthetician can help you choose.',
    },
    {
      question: 'Is a HydraFacial safe for sensitive skin or during pregnancy?',
      answer: 'If you are pregnant, check with your doctor first. If you have sensitive skin or active irritation, or use prescription skincare, tell us before you book. Your esthetician will tailor the treatment or suggest an alternative.',
    },
    {
      question: 'Are HydraFacials available at both Lynnfield and Newburyport?',
      answer: lynnfieldOnly('HydraFacials are'),
    },
    cancellation('What is your cancellation policy for HydraFacials?', 'A HydraFacial reserves a treatment room and an esthetician just for you, so please let us know as early as you can if you need to change your appointment.'),
  ],
  reviewKeywords: ['hydrafacial', 'hydra', 'facial', 'skin'],
  journalCategory: 'Skin',
  pairs: ['facials', 'brows', 'lashes'],
};

const waxing: FamilyContent = {
  slug: 'waxing',
  noun: 'waxing',
  h1: 'Waxing at *Meraki Spa*',
  intro: 'Smooth skin, done carefully and discreetly. Our waxing menu runs from a brow or lip tidy to full legs, backs and Brazilians, each priced by area so you know the cost before you arrive. Waxing is offered at both salons.',
  bullets: [
    'Face, body, bikini and Brazilian waxing',
    `Priced by area, from ${formatPrice(familyFacts('waxing').low)}`,
    'Done privately and comfortably',
    'Offered in [Lynnfield and Newburyport](/locations/)',
    'Pairs with [brow tinting](/services/brows/)',
  ],
  hero: [portraits.silver, portraits.brows],
  why: {
    title: 'Smooth skin, *no fuss*',
    paragraphs: [
      'Waxing removes hair from the root, so skin stays smooth for longer than it does after shaving, and regrowth tends to feel softer. It is also one of the easiest services to fit around something else. Because each area is priced on its own, you can start small with a brow or lip and add areas as you get comfortable.',
      'If it is your first time, tell us. Your provider explains each step, checks that the wax is a comfortable temperature and works at a pace that suits you. Bikini and Brazilian waxing is done privately, and you are always in charge of how much is removed.',
      'At either salon, you can add a brow wax to [brow tinting](/services/brow-tinting/), or book waxing before a [pedicure](/services/nails-and-pedicures/) so legs and feet are finished together. At our Lynnfield salon, you can also add a brow wax to [brow lamination](/services/brow-lamination/).',
    ],
  },
  menu: {
    title: 'Waxing menu and *prices*',
    lead: 'Every area has its own price. Appointment length depends on the areas you choose.',
  },
  expect: {
    title: 'What is the waxing *process like?*',
    lead: 'Most waxing appointments are short. Here is what happens from start to finish.',
    ordered: true,
    items: [
      {
        label: 'A quick check-in',
        detail: 'Your provider confirms the areas you want waxed and asks about skincare, medication and any sensitivities that could affect your skin.',
      },
      { label: 'Skin prep', detail: 'The area is cleansed so the wax grips the hair, not the skin.' },
      { label: 'Warm wax applied', detail: 'Wax is applied in small sections, in the direction your hair grows, at a comfortable temperature.' },
      { label: 'Quick removal', detail: 'Each section is removed in one swift motion while the skin is held taut, which keeps any discomfort brief.' },
      { label: 'Tidy and soothe', detail: 'Stray hairs are tidied and the skin is soothed, so you leave comfortable.' },
      { label: 'Aftercare advice', detail: 'You get simple steps for the next day or two, and a suggestion for when to come back.' },
    ],
  },
  touch: {
    lead: 'Waxing is quick, but it should never feel rushed. Here is how we look after you.',
    bullets: [
      { label: 'Privacy', text: 'Bikini and Brazilian waxing is done privately, and you decide how much is removed.' },
      { label: 'First-timers welcome', text: 'Tell us it is your first wax and your provider will explain each step before it happens.' },
      { label: 'Clean practice', text: 'Tools are sterilized in a medical-grade autoclave, and single-use supplies such as wooden sticks are thrown away after each use.' },
      { label: 'Priced by area', text: `Every area has its own price on the menu, from ${formatPrice(familyFacts('waxing').low)}, so you can add or skip areas as you like.` },
    ],
  },
  prep: [
    'Let hair grow to about a quarter of an inch, roughly two to three weeks after shaving.',
    'Gently exfoliate the area a day or two before, not on the day.',
    'Skip retinol and acids on the area for several days, and tell us if you use prescription retinoids or acne medication.',
    'Avoid sunburn and tanning beforehand. We cannot wax sunburned, broken or irritated skin.',
    'Wear loose, comfortable clothing to your appointment.',
  ],
  aftercare: [
    'Avoid hot baths, saunas, pools and heavy workouts for 24 hours.',
    'Keep the area out of the sun, and skip tanning for a day or two.',
    'Wear loose clothing and avoid fragranced products on the area for the first day.',
    'Start gentle exfoliation after two or three days to help prevent ingrown hairs.',
    'Rebook in about four to six weeks to keep regrowth even.',
  ],
  faqs: [
    {
      question: 'How much does waxing cost at Meraki Spa?',
      answer: `Waxing is priced by area. Facial waxing starts at ${price('facial-waxing')} for lip or chin, and brow waxing is ${optionPrice('facial-waxing', 'Brow waxing')}. Body waxing runs from ${optionRange('body-waxing').low} for underarms to ${optionRange('body-waxing').high} for a full leg. A basic bikini is ${optionPrice('bikini-brazilian-waxing', 'Basic bikini')} and a Brazilian is ${optionPrice('bikini-brazilian-waxing', 'Brazilian')}.`,
    },
    {
      question: 'How long does a waxing appointment take?',
      answer: 'It depends on the area. Small areas such as brows, lip or underarms are quick, and larger areas such as full legs or a Brazilian take longer. We do not publish fixed times for waxing. Your appointment length is confirmed when you book.',
    },
    {
      question: 'Does waxing hurt?',
      answer: 'There is a brief sting as the wax is removed, and it eases within seconds. If you are nervous, tell your provider and they will go at your pace.',
    },
    {
      question: 'How long does waxing last?',
      answer: 'Results typically last three to six weeks, depending on the area and your hair growth cycle. Your provider can suggest when to book your next wax.',
    },
    {
      question: 'How long does my hair need to be for waxing?',
      answer: 'About a quarter of an inch, which is usually two to three weeks of growth after shaving. If hair is shorter than that, the wax may not grip it. If it is much longer, your provider can trim it first.',
    },
    {
      question: 'What’s the difference between a basic bikini, a deep bikini and a Brazilian wax?',
      answer: `A basic bikini wax tidies hair outside the bikini line. A deep bikini goes further in for a narrower shape. A Brazilian removes most or all of the hair, and you choose what to leave. They are ${optionPrice('bikini-brazilian-waxing', 'Basic bikini')}, ${optionPrice('bikini-brazilian-waxing', 'Deep bikini')} and ${optionPrice('bikini-brazilian-waxing', 'Brazilian')}.`,
    },
    {
      question: 'Can I get waxed if I use retinol or acne medication?',
      answer: 'Some skincare and medications make skin more fragile, including retinoids, some acne treatments and recent peels. Please tell us what you use before your appointment. Your provider may advise pausing a product first, avoiding certain areas or checking with your doctor.',
    },
    {
      question: 'Is waxing safe during pregnancy?',
      answer: 'Check with your doctor first. If you go ahead, tell us you are pregnant when you book so we can make you comfortable.',
    },
    {
      question: 'Is waxing available at both Lynnfield and Newburyport?',
      answer: bothSalons('Facial, body, bikini and Brazilian waxing are'),
    },
    // The owner's Dec 14 answer, approved Dec 15, 2026: also on /faqs/.
    {
      question: 'Do you double-dip wax?',
      answer: 'No. Our waxing is no-double-dip: an applicator that has touched your skin never goes back into the wax.',
    },
    cancellation('What is your cancellation policy for waxing?', 'Plans change, and so does hair growth. If you need to move a waxing appointment, call, text or email us as early as you can.'),
  ],
  reviewKeywords: ['wax'],
  journalCategory: 'Waxing',
  pairs: ['brows', 'nails-and-pedicures', 'lashes'],
};

/**
 * Massage is a status page: no menu, no booking, until it resumes in Lynnfield. The owner, Nov 30, 2026: the
 * therapist is redoing the services and their names, so no massage service names or prices appear here (not
 * even the nail add-on massages' prices) until she returns in January, only the note that massage returns then.
 */
const massage: FamilyContent = {
  slug: 'massage',
  noun: 'massage',
  h1: 'Massage at *Meraki Spa*',
  intro: 'Massage is not on our menu right now. It resumes at our Lynnfield salon in January 2027, and it is not offered in Newburyport. We will share the menu and prices on this page before booking opens.',
  bullets: ['Lynnfield: resumes in January 2027', 'Newburyport: not offered', 'Booking: not open yet'],
  hero: [portraits.relaxed, portraits.silver],
  why: {
    title: 'In the *meantime*',
    paragraphs: [
      'If you are looking for a little hands-on relaxation today, our Signature Manicure and Signature Pedicure include a relaxing massage, and extra massage time or hot stones can be [added](/services/add-ons/) to a manicure or pedicure.',
      'For an hour to yourself, a [facial](/services/facials/) at our Lynnfield salon is the closest thing on the menu. And if you were planning a massage as a present, a [gift card](/gift-cards/) can be used for any service once it is on the menu.',
    ],
  },
  menu: { title: '', lead: '' },
  faqs: [
    {
      question: 'When will massage be available at Meraki Spa?',
      answer: 'Massage resumes at our Lynnfield salon in January 2027. We do not have an exact date or a massage menu to share yet. This page will be updated with services and prices before booking opens.',
    },
    {
      question: 'Is massage offered in Newburyport?',
      answer: `No. Massage is not offered at our Newburyport salon. When massage returns in January 2027, it will be at our Lynnfield salon at ${lynnfield.street}. Until then, neither salon is taking massage bookings.`,
    },
    {
      question: 'Can I book a massage now?',
      answer: `Not yet. Massage is not open for booking, online or at the salon. For the latest, check this page closer to January 2027 or call our Lynnfield salon at ${lynnfield.phone}.`,
    },
    {
      question: 'Is there anything similar I can book today?',
      answer: 'Yes. Our Signature Manicure and Signature Pedicure include a relaxing massage as part of the service, and extra massage time or hot stones can be added to a nail service. Add-ons are listed with their prices on our add-on menu.',
    },
  ],
  reviewKeywords: ['massage'],
  pairs: ['facials', 'nails-and-pedicures', 'hydrafacials'],
};

const addOns: FamilyContent = {
  slug: 'add-ons',
  noun: 'add-ons',
  h1: 'Add-ons at *Meraki Spa*',
  intro: 'A little extra for the service you are already having. Add a mask or ampoule to a facial, a booster to a HydraFacial, or a French finish, nail art, a gel polish finish, hot stones, paraffin wax or Dazzle Dry to a manicure or pedicure.',
  bullets: [
    'Masks, ampoules and eye treatments for [facials](/services/facials/)',
    'Boosters and LED light therapy for [HydraFacials](/services/hydrafacials/)',
    `Finishes, nail art and upgrades for [manicures and pedicures](/services/nails-and-pedicures/), from ${formatPrice(familyFacts('add-ons').low)}`,
    'Choose add-ons when you book, so we can allow the time',
  ],
  hero: [portraits.glow, portraits.nails],
  menu: {
    title: 'Add-on menu and *prices*',
    lead: 'Add-ons are booked with a main service. Facial and HydraFacial add-ons follow those menus, which are offered at our Lynnfield salon.',
    groups: [
      { label: 'For manicures and pedicures', services: ['french-polish-finish', 'nail-design-or-repair', 'nail-spa-upgrades'] },
      { label: 'For facials, in Lynnfield', services: ['skin-care-add-ons'] },
      { label: 'For HydraFacials, in Lynnfield', services: ['hydrafacial-add-ons'] },
    ],
  },
  faqs: [
    {
      question: 'How much do add-ons cost at Meraki Spa?',
      answer: `Nail add-ons, such as a French finish, nail art or paraffin, start at ${formatPrice(Math.min(...['french-polish-finish', 'nail-design-or-repair', 'nail-spa-upgrades'].map((slug) => need(slug).fromPrice ?? Infinity)))}, skin-care add-ons for facials start at ${price('skin-care-add-ons')}, and HydraFacial add-ons start at ${price('hydrafacial-add-ons')}. Every add-on is listed with its own price on the menu above.`,
    },
    {
      question: 'How do I add an add-on to my appointment?',
      answer: 'Mention the add-on when you book, so we can allow enough time. If you decide on the day, ask your provider before your service starts. They will add it if the schedule allows, and confirm the price first.',
    },
    {
      question: 'Do add-ons make my appointment longer?',
      answer: `Some do. Where an add-on has a published time, such as ${optionMinutes('hydrafacial-add-ons', 'HydraFacial LED Light Therapy')} minutes for HydraFacial LED Light Therapy, it is listed on the menu. For the others, your provider confirms the time when you book.`,
    },
    {
      question: 'Are add-ons available at both Lynnfield and Newburyport?',
      answer: 'Nail add-ons are available at both salons. Skin-care and HydraFacial add-ons go with facials and HydraFacials, which are offered at our Lynnfield salon and not in Newburyport at this time.',
    },
  ],
  reviewKeywords: [],
  pairs: ['nails-and-pedicures', 'facials', 'hydrafacials'],
};

const packages: FamilyContent = {
  slug: 'packages',
  noun: 'packages',
  h1: 'Treatment packages at *Meraki Spa*',
  intro: 'If you plan to come regularly, a package sets the price for a series of visits. We offer packages of four, six or twelve Signature Facials or Signature HydraFacials, both at our Lynnfield salon.',
  bullets: [
    'Packages of four, six or twelve treatments',
    '[Signature Facial](/services/signature-facial/) and [Signature HydraFacial](/services/signature-hydrafacial/)',
    'A lower price per visit than booking one at a time',
    'Used at our [Lynnfield salon](/locations/lynnfield/)',
  ],
  hero: [portraits.glow, portraits.silver],
  menu: {
    title: 'Package menu and *prices*',
    lead: 'Prices are for the whole package. Each visit is booked as its own appointment at our Lynnfield salon.',
  },
  faqs: [
    {
      question: 'How much do treatment packages cost at Meraki Spa?',
      answer: `A package of 4 Signature Facials is ${optionPrice('signature-facial-packages', '4 treatments')}, which works out to ${perVisit('signature-facial-packages', '4 treatments', 4)} a visit. A package of 4 Signature HydraFacials is ${optionPrice('signature-hydrafacial-packages', '4 treatments')}, or ${perVisit('signature-hydrafacial-packages', '4 treatments', 4)} a visit. Packages of six and twelve are listed on the menu above.`,
    },
    {
      question: 'How do treatment packages work?',
      answer: 'You pay for a set number of treatments up front, then book each visit as its own appointment. Package purchases are final, like all sales. Ask our Lynnfield salon how long a package is valid before you buy.',
    },
    {
      question: 'Where can I use a package?',
      answer: `Packages are for Signature Facials and Signature HydraFacials, which are offered at our Lynnfield salon at ${lynnfield.street}. Facials and HydraFacials are not offered in Newburyport at this time, so each visit in a package is booked in Lynnfield.`,
    },
    cancellation('What is your cancellation policy for package appointments?', 'Each visit in a package is a reserved appointment, so the usual policy applies. Please call, text or email as early as you can if you need to move one.'),
  ],
  reviewKeywords: [],
  pairs: ['facials', 'hydrafacials', 'brows'],
};

export const familyContent: Record<string, FamilyContent> = Object.fromEntries(
  [nails, lashes, brows, facials, hydrafacials, waxing, massage, addOns, packages].map((c) => [c.slug, c]),
);

export const getFamilyContent = (slug: string): FamilyContent => {
  const content = familyContent[slug];
  if (!content) throw new Error(`familyContent: no copy for family "${slug}"`);
  return content;
};

/* ── Service pages ────────────────────────────────────── */

/** Names that read badly as a page heading. */
const titleOverrides: Record<string, string> = {
  'massage-availability': 'Massage availability',
};

/** Guest-facing service name. */
export const serviceTitle = (service: Service) => titleOverrides[service.slug] ?? service.name;

/**
 * A service page's H1 in the words people search with, where the owner approved one (Dec 15,
 * 2026). The menu name stays everywhere else on the page: the crumbs, "About …", the price table and booking.
 */
const serviceHeadings: Record<string, string> = {
  'gel-manicure-pedicure': 'Gel manicures and gel pedicures',
  'bikini-brazilian-waxing': 'Brazilian and bikini waxing',
  'russian-volume-lash-extensions': 'Russian volume lash extensions',
};

export const serviceHeading = (service: Service) => serviceHeadings[service.slug] ?? serviceTitle(service);

/**
 * Whole search titles the owner approved (Dec 15, 2026), used as written. Both are 61 characters:
 * SEO chose the full forms over trimmed ones, so they are shown without the brand suffix.
 */
const serviceSearchTitles: Record<string, string> = {
  'signature-pedicure': 'Pedicures in Lynnfield & Newburyport, MA | Signature Pedicure',
  'signature-manicure': 'Manicures in Lynnfield & Newburyport, MA | Signature Manicure',
};

/** An approved title as written: with the brand when it fits in TITLE_MAX, otherwise on its own. */
export const fixedTitle = (title: string): { title: string; fullTitle?: string } => ((title + BRAND).length <= TITLE_MAX ? { title } : { title, fullTitle: title });

export const serviceSearchTitle = (service: Service) => (serviceSearchTitles[service.slug] ? fixedTitle(serviceSearchTitles[service.slug]) : undefined);

/**
 * Shorter names for the <title> only, in the words people search with, so
 * "[Service] in [Town], MA | Meraki Spa" fits in about 60 characters. The page
 * heading keeps the menu name. Draft: revisit with keyword research.
 */
const searchNames: Record<string, string> = {
  'light-volume-lash-extensions': 'Light Volume Lashes',
  'russian-volume-lash-extensions': 'Russian Volume Lashes',
  'elleebana-lash-lift': 'Lash Lift',
  'bikini-brazilian-waxing': 'Brazilian & Bikini Wax',
  'gel-application-on-nails': 'Gel Polish on Nails',
  'gel-x-full-set': 'Gel X Nails',
  'french-polish-finish': 'French Tip Nails',
  'nail-design-or-repair': 'Nail Art & Repair',
  'junior-mini-nail-care': 'Kids Manicures & Pedicures',
  'manicure-pedicure-combinations': 'Mani-Pedi Combos',
  'meraki-works-treatments': 'Meraki Works Mani-Pedi',
  'acrylic-nails': 'Acrylic Nails',
  'additional-nail-enhancements': 'Builder Gel Nails',
  'polish-trims-removals': 'Polish Change & Gel Removal',
  'gel-manicure-pedicure': 'Gel Manicure & Pedicure',
  'skin-care-add-ons': 'Facial Add-ons',
};

export const searchName = (service: Service) => searchNames[service.slug] ?? serviceTitle(service);

/** The brand suffix BaseLayout adds to `title`. Keep in step with src/layouts/BaseLayout.astro. */
const BRAND = ' | Meraki Spa';
export const TITLE_MAX = 60;

/**
 * "[Subject] in [Town], MA | Meraki Spa", within TITLE_MAX characters.
 * Returns `title` (the layout adds the brand) when the branded form fits;
 * otherwise `fullTitle` without the brand, since Google shows the site name
 * beside the result anyway, and the towns matter more than the suffix.
 */
export const localTitle = (subject: string, where: LocationV2[]): { title: string; fullTitle?: string } => {
  const towns = where.length ? townList(where, '&') : 'Lynnfield';
  const forms = [`${subject} in ${towns}, MA`, `${subject} in ${towns}`];
  for (const form of forms) if ((form + BRAND).length <= TITLE_MAX) return { title: form };
  const bare = forms.find((form) => form.length <= TITLE_MAX) ?? forms[1];
  return { title: bare, fullTitle: bare };
};

export const DESCRIPTION_MAX = 150;

/** Join sentences, dropping optional ones (marked null-able by the caller's order) until it fits. */
export const fitDescription = (required: string[], optional: string[] = []) => {
  const join = (parts: string[]) => parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  let parts = [...required.slice(0, -1), ...optional, ...required.slice(-1)];
  while (join(parts).length > DESCRIPTION_MAX && optional.length) {
    const drop = optional.pop()!;
    parts = parts.filter((p) => p !== drop);
  }
  return join(parts);
};

/**
 * Option names carry inventory notes ("— PDF only") and repeat the service
 * name ("Classic Lash Set — full set"). This is the label a guest should read.
 */
export const optionLabel = (service: Service, name: string) => {
  let label = name.replace(/\s+—\s+(PDF only|nail-service add-on)$/i, '');
  const prefix = `${service.name} — `;
  if (label.startsWith(prefix)) label = label.slice(prefix.length);
  label = label.replace(/\s+—\s+/g, ', ');
  return label.charAt(0).toUpperCase() + label.slice(1);
};

/** Short FAQ for one service page, built from the menu and the family's prep notes. */
export const serviceFaqs = (service: Service): FaqItem[] => {
  const content = getFamilyContent(service.family);
  if (service.family === 'massage') return content.faqs.slice(0, 3);

  const name = serviceTitle(service);
  const where = serviceLocations(service);
  const many = service.options.length > 1;
  // "Skin-care add-ons are", "Signature Facial is".
  const plural = /[^s]s$/.test(name);
  const [is, does, it] = plural ? ['are', 'do', 'They'] : ['is', 'does', 'It'];

  const cost =
    service.fromPrice === null
      ? `We have not published a price for ${name} yet. Call the salon and we will confirm it.`
      : many
        ? `${name} ${plural ? 'start' : 'starts'} at ${formatPrice(service.fromPrice)}, and each option is listed above with its own price.`
        : `${name} ${is} ${formatPrice(service.fromPrice)}, the base price on our menu.`;
  const timed = service.options.filter((o) => o.minutes);
  const length = !timed.length
    ? service.timeRange
      ? `${it} usually ${plural ? 'take' : 'takes'} ${spokenMinutes(service.timeRange.low)} to ${spokenMinutes(service.timeRange.high)}, ${service.timeRange.note}. Refill times are confirmed when you book.`
      : 'The appointment time is confirmed when you book.'
    : !many
      ? `${it} ${is} booked for ${spokenMinutes(service.minutes)}.`
      : timed.length === service.options.length
        ? 'Each option lists its own time.'
        : 'Times are listed above for the options that publish one, and the rest are confirmed when you book.';

  const extras =
    service.type === 'add-on'
      ? 'An add-on is booked with a main service, which has its own price.'
      : 'Add-ons and extras are priced separately and confirmed with your provider before they are added.';

  return [
    {
      question: `How much ${does} ${name} cost, and how long ${does} ${it.toLowerCase()} take?`,
      answer: `${cost} ${length} ${extras} Gratuity is not included.`,
    },
    {
      question: `Where can I book ${name}?`,
      answer:
        where.length > 1
          ? `${name} ${is} on the menu at both ${townList(where)}. Availability depends on provider schedules at each salon, so booking ahead is the best way to get the time you want.`
          : `${name} ${is} offered at our ${where[0].name} salon at ${where[0].street}, and not in Newburyport at this time. Newburyport guests are welcome there, and the booking button on this page takes you to booking for our ${where[0].name} salon.`,
    },
    {
      question: `How should I prepare for ${name}?`,
      answer: `${(content.prep ?? [`Arrive ${policy.arriveEarly} to check in.`, 'Tell us about allergies, health conditions or pregnancy before we start.']).slice(0, 2).join(' ')} Our before-you-book guide has more on timing and what to expect.`,
    },
    {
      question: 'What if I need to cancel or reschedule?',
      answer: `Call, text or email us as early as you can. Cancellations with ${policy.notice} and no-shows may be charged ${policy.fee}. The full details are on our spa policies page.`,
    },
  ];
};

/** Up to three services to show beside this one: its own family first, then natural pairings. */
/**
 * Services a page links to first under "You might also like", before the menu-order ones. The lash sets
 * point at each other, as their copy does (copywriter and SEO, Nov 30, 2026).
 */
const relatedFirst: Record<string, string[]> = {
  'light-volume-lash-extensions': ['classic-lash-extensions', 'russian-volume-lash-extensions'],
  'russian-volume-lash-extensions': ['classic-lash-extensions'],
  // Dec 15, link-only batch: brow lamination points at the lash lift by its menu name (brow tinting keeps its waxing pairing).
  'brow-lamination': ['elleebana-lash-lift'],
};

export const relatedServices = (service: Service, limit = 3): Service[] => {
  const family = servicesInFamily(service.family);
  const index = family.findIndex((s) => s.slug === service.slug);
  // Start after the current service and wrap, so links are spread across the family.
  const first = (relatedFirst[service.slug] ?? []).map((slug) => getService(slug)).filter((s): s is Service => s !== undefined);
  const own = [...first, ...family.slice(index + 1), ...family.slice(0, index)];
  const paired = getFamilyContent(service.family)
    .pairs.filter(isPublishedFamily)
    .map((slug) => servicesInFamily(slug)[0])
    .filter(Boolean);
  return [...own, ...paired].filter((s, i, all) => all.indexOf(s) === i).slice(0, limit);
};

/** Services on the menu today (packages and massage are unpublished; see services.ts). */
export const serviceCount = publishedServices.length;
