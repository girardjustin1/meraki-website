/**
 * Copy and derived facts for the locations index and the two location pages.
 * Everything here restates `src/data/locations.ts`, `src/data/policies.ts` and
 * `site.ts`; nothing is invented. Where Meraki has to supply a detail the copy
 * stays neutral and a TODO(client) says what is missing.
 */
import { NEWBURYPORT_STREET, newburyportStreet } from '../../data/locations';
import { policies } from '../../data/policies';
import { getService, isPublishedService, type Service, type ServiceFamily } from '../../data/services';
import type { ArticleSummary } from '../../journal/types';
import type { Faq } from '../components/sections';
import { benefits, locationsV2, mainFamilies, offersFamily, serviceAtSalon, type LocationSlug, type LocationV2 } from './site';

/* ── Hours ─────────────────────────────────────────────── */

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export interface HoursRow {
  /** As written in the data, e.g. "Monday to Friday". */
  days: string;
  /** As written in the data, e.g. "9:30 AM to 7 PM". */
  hours: string;
  /** schema.org day names this row covers. */
  dayOfWeek: string[];
  /** 24-hour times for structured data, e.g. "09:30". */
  opens?: string;
  closes?: string;
}

const to24 = (time: string) => {
  const m = time.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return undefined;
  const hour = (Number(m[1]) % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0);
  return `${String(hour).padStart(2, '0')}:${m[2] ?? '00'}`;
};

const daysIn = (label: string) => {
  const named = WEEK.filter((d) => label.includes(d));
  if (label.includes(' to ') && named.length === 2) return WEEK.slice(WEEK.indexOf(named[0]), WEEK.indexOf(named[1]) + 1);
  return named;
};

/** Splits the "Days: open to close" lines in locations.ts into table rows. */
export const hoursRows = (location: LocationV2): HoursRow[] =>
  (location.hours ?? []).map((line) => {
    const at = line.indexOf(': ');
    const days = line.slice(0, at);
    const hours = line.slice(at + 2);
    const [opens, closes] = hours.split(' to ').map(to24);
    return { days, hours, dayOfWeek: daysIn(days), opens, closes };
  });

export const openEveryDay = (location: LocationV2) => new Set(hoursRows(location).flatMap((r) => r.dayOfWeek)).size === 7;

/**
 * One line for cards and the hours pill. Built at build time, so it names the
 * weekday hours rather than claiming "open now".
 */
export const hoursLine = (location: LocationV2) => {
  const first = hoursRows(location)[0];
  if (!first) return 'Call for hours';
  const days = first.days === 'Monday to Friday' ? 'Weekdays' : first.days;
  return `${openEveryDay(location) ? 'Open seven days · ' : ''}${days} ${first.hours}`;
};

const hoursSentence = (location: LocationV2) => {
  const parts = hoursRows(location).map((r) => `${r.days.replace('&', 'and')} ${r.hours}`);
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}` : (parts[0] ?? '');
};

/** The holiday sentence that follows the hours in a location's hours FAQ (the owner, Dec 9, 2026). */
const holidaySentence = ({ holidays }: LocationV2) =>
  holidays ? ` We are closed on ${holidays.closed}, and open ${holidays.short}.` : '';

/* ── What is offered where ─────────────────────────────── */

/** Families with a known return date at a salon. From `availabilityNote` in locations.ts. */
// Massage returns to Lynnfield in January 2027 (the owner, Nov 24, 2026); it is not bookable yet.
const returning: Partial<Record<LocationSlug, Record<string, string>>> = { lynnfield: { massage: 'From January 2027' } };

export interface FamilyStatus {
  state: 'offered' | 'soon' | 'none';
  label: string;
}

export const familyStatus = (location: LocationV2, familySlug: string): FamilyStatus => {
  if (offersFamily(location, familySlug)) return { state: 'offered', label: 'Offered' };
  const soon = returning[location.slug]?.[familySlug];
  return soon ? { state: 'soon', label: soon } : { state: 'none', label: 'Not offered' };
};

export const familiesAt = (location: LocationV2): ServiceFamily[] => mainFamilies.filter((f) => familyStatus(location, f.slug).state === 'offered');

/**
 * Journal guides linked from each salon page (Dec 19, 2026): the three that Google shows but few
 * click, so more of the site points at them. Each shows only where its service is offered.
 */
export const SALON_GUIDES: [articleSlug: string, familySlug: string][] = [
  ['how-long-should-hair-be-before-waxing', 'waxing'],
  ['gel-manicure-aftercare', 'nails-and-pedicures'],
  ['lash-extension-aftercare', 'lashes'],
];

/** The salon guides, in that order, from the articles given (the live ones on the site, samples in Storybook). */
export const salonGuides = (location: LocationV2, articles: ArticleSummary[]): ArticleSummary[] => {
  const offered = new Set(familiesAt(location).map((f) => f.slug));
  return SALON_GUIDES.filter(([, family]) => offered.has(family))
    .map(([slug]) => articles.find((a) => a.slug === slug))
    .filter((a): a is ArticleSummary => Boolean(a));
};

export interface Elsewhere {
  family: ServiceFamily;
  note: string;
  /** The salon that offers it, when one does. */
  at?: LocationV2;
}

/** Main families this salon does not offer today, with where to go instead. */
export const notOfferedAt = (location: LocationV2): Elsewhere[] =>
  mainFamilies
    .filter((f) => familyStatus(location, f.slug).state !== 'offered')
    .map((family) => {
      const here = familyStatus(location, family.slug);
      if (here.state === 'soon') return { family, note: 'returns here in January 2027.' };
      const at = locationsV2.find((l) => l.slug !== location.slug && familyStatus(l, family.slug).state === 'offered');
      if (at) return { family, note: `Offered at our ${at.name} salon.`, at };
      const later = locationsV2.find((l) => l.slug !== location.slug && familyStatus(l, family.slug).state === 'soon');
      return { family, note: later ? `Not offered in ${location.name}. It resumes at our ${later.name} salon in January 2027.` : `Not offered in ${location.name}.` };
    });

const listOf = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : (names[0] ?? ''));
const familyNames = (location: LocationV2) => listOf(familiesAt(location).map((f) => f.name.toLowerCase().replace('&', 'and').replace('hydrafacials', 'HydraFacials')));

/** "Nails and pedicures, lashes, brows and waxing." for cards, from what the salon offers today. */
export const offerLine = (location: LocationV2) => {
  const names = familyNames(location);
  return `${names.charAt(0).toUpperCase()}${names.slice(1)}.`;
};

/* ── Benefit chips ─────────────────────────────────────── */

/** Chips in `benefits` that are not true of a salon and cannot be told from their link. */
const hiddenBenefits: Partial<Record<LocationSlug, string[]>> = {
  // "Skin" means facials, which Newburyport does not offer.
  newburyport: ['Nails, lashes, brows and skin'],
};

/** The shared benefit chips, minus any that point at a family this salon does not offer. */
export const benefitsFor = (location: LocationV2) =>
  benefits.filter(
    (b) => !mainFamilies.some((f) => b.href === `/services/${f.slug}/` && !offersFamily(location, f.slug)) && !(hiddenBenefits[location.slug] ?? []).includes(b.label),
  );

/* ── Per-location copy ─────────────────────────────────── */

export interface LocationContent {
  /** 50 to 80 words: what is offered here. No landmarks until Meraki supplies them. Service names may link as [label](/path/) (Dec 14). */
  intro: string;
  bullets: string[];
  /** "How to find us" note under the address. */
  wayfinding: string;
  /** Closing band headline; *asterisks* mark the italic accent. */
  closing: string;
  /** Optional headings written for this salon; the page falls back to its shared ones. */
  reviewsTitle?: string;
  visitTitle?: string;
}

// TODO(client): more Newburyport photos (the gallery has one) and an exterior
// shot of each salon so guests recognise the storefront.
// TODO(client): per-service availability by salon. The menu snapshot only
// confirms availability by family, so the intros stay at family level.
export const locationContent: Record<LocationSlug, LocationContent> = {
  lynnfield: {
    intro:
      'Meraki Spa Lynnfield is a nail salon at 28 Broadway, right on Route 1. Come in for a [manicure or pedicure](/services/nails-and-pedicures/), gel, dip powder, Gel X or acrylics, or book [lashes](/services/lashes/), [brows](/services/brows/) or [waxing](/services/waxing/). This is also where we offer [facials](/services/facials/) and [HydraFacials](/services/hydrafacials/). The salon is bright and calm, with a manicure bar, pedicure chairs and quiet treatment rooms, and your appointment time is reserved just for you.',
    // Copy: reference/copy/LYNNFIELD_COPY.md (Nov 29, 2026). Touch-ups and acrylics confirmed by Justin, Nov 29.
    bullets: ['Free touch-ups if a nail chips or lifts', 'Facials and HydraFacials, Lynnfield only', 'Open seven days, weekdays until 7 PM', 'Tools sterilized in a medical-grade autoclave'],
    // Lynnfield wayfinding (the owner, Dec 19, 2026): on Route 1 South, next to Nova Adventure Park. Starbucks is
    // dropped (there are two on Route 1 South). Nova is a landmark only: the guest lot is NOT the Nova lot (the owner,
    // Nov 30), so never say or imply guests park at Nova, never link to Nova, and never put Nova in the schema.
    // Never mention Christmas Tree Shops (closed). Parking: free for guests.
    // Wording: reference/copy/LYNNFIELD_COPY.md, draft 3 (slot 7.7).
    wayfinding:
      'We are on Route 1 South at 28 Broadway, next to Nova Adventure Park. The buttons below open turn-by-turn directions in Google Maps or Apple Maps. Not sure which door is ours? Call us and we will point you the right way.',
    closing: 'Time set aside for you, *in Lynnfield.*',
    reviewsTitle: 'What guests say *in Lynnfield*',
    visitTitle: 'Find our Lynnfield *nail salon*',
  },
  newburyport: {
    intro:
      `Our Newburyport salon at ${newburyportStreet} is the place for [nails and pedicures](/services/nails-and-pedicures/), [lash extensions and lash lifts](/services/lashes/), [brow](/services/brow-tinting/) and [lash tinting](/services/lash-tinting/), and [waxing](/services/waxing/), from brow waxing to a Brazilian. Settle into a pedicure chair, choose a color for your manicure, or book time for a lash set. Every service lists its base price and time before you book, and your appointment is reserved just for you. For facials, HydraFacials and brow lamination, visit our Lynnfield salon.`,
    bullets: ['Nails and pedicures, lashes, brows and waxing', 'Open seven days, weekdays until 7 PM', 'Prices and times listed before you book', 'Tools sterilized in a medical-grade autoclave'],
    // Newburyport wayfinding (the owner, Dec 9, 2026): the plaza doors show no suite numbers, so guests look
    // for the Meraki name on the door. The postal address stays Ste 5 (address block, schema, Google).
    // Newburyport parking: a shopping plaza with plenty of parking (the owner, Nov 30, 2026), shown in the
    // Parking block from src/data/locations.ts. TODO(client): whether it is free, and accessible spaces.
    wayfinding:
      `You will find us at ${NEWBURYPORT_STREET} in Newburyport. The doors here don’t show suite numbers, so look for Meraki on the door. The directions links below open turn-by-turn directions in Google Maps or Apple Maps. If you are still not sure which door is ours, call us and we will point you the right way.`,
    closing: 'A little time for you, *right here in Newburyport.*',
  },
};

/* ── Nearby towns ──────────────────────────────────────── */

/**
 * The towns each salon is a short drive from, in sentences people would say,
 * not a keyword list. Geography only: no claims about where guests come from.
 * Drive times from Mapbox (typical traffic, town center to salon). Lynnfield, rechecked by the SEO
 * agent on Nov 29, 2026: Saugus 12 min, Wakefield 12, Reading 12, Peabody 15, Danvers 19, Lynn 21.
 *   The salon itself is on US 1 (Route 1), which runs along Broadway. Newburyport, Nov 23, 2026:
 *   Newbury 12, Amesbury 11, Salisbury 13, West Newbury 12, Seabrook 12, Haverhill 24; to Lynnfield 29.
 * Lynnfield names Saugus first, since "meraki saugus" is a real search (GSC, Nov 2026). Danvers, Lynn
 * and Haverhill were added Nov 23, 2026 for town searches (about 1,080, 580 and 480 a month).
 * Each town is named once, in an ordinary sentence: no lists of towns for their own sake.
 */
export const nearbyCopy: Record<LocationSlug, { title: string; paragraphs: string[] }> = {
  lynnfield: {
    title: 'On Route 1, close to *Saugus, Danvers and Peabody*',
    paragraphs: [
      'Meraki Spa Lynnfield is at 28 Broadway, right on Route 1 South next to Nova Adventure Park. It is about 12 minutes from Saugus and a short drive from Wakefield and Reading. From Peabody it is about 15 minutes, and from Danvers or Lynn about 20. If you have been searching for a nail salon near Saugus, this is the Meraki you are looking for.',
      'It is our full-menu salon, so it is also the place to book a facial or a HydraFacial if you live anywhere on the North Shore.',
    ],
  },
  newburyport: {
    title: 'Close to *Amesbury, Newbury and Salisbury*',
    paragraphs: [
      `Meraki Spa Newburyport is at ${newburyportStreet}, ten to fifteen minutes from Amesbury, Newbury, Salisbury and West Newbury, and about the same from Seabrook, New Hampshire. From Haverhill it is about twenty-five minutes.`,
      'Come for a manicure or pedicure, a lash set or lift, a brow or lash tint, or waxing. For facials, HydraFacials and brow lamination, our Lynnfield salon is about half an hour down Route 95.',
    ],
  },
};

/**
 * Services linked from each location page.
 * TODO(client): replace with each salon's most-booked services from Meevo
 * reports. Until then these are core services from each family the salon offers.
 */
// Dec 15, link-only batch: acrylic nails added to both lists (an interim choice until Meevo's most-booked services replace them).
const featuredSlugs: Record<LocationSlug, string[]> = {
  lynnfield: ['signature-manicure', 'gel-manicure-pedicure', 'signature-pedicure', 'dip-powder', 'gel-x-full-set', 'classic-lash-extensions', 'brow-lamination', 'signature-hydrafacial', 'acrylic-nails'],
  newburyport: ['signature-manicure', 'gel-manicure-pedicure', 'signature-pedicure', 'dip-powder', 'gel-x-full-set', 'classic-lash-extensions', 'brow-lamination', 'bikini-brazilian-waxing', 'acrylic-nails'],
};

export const featuredServices = (location: LocationV2): Service[] =>
  featuredSlugs[location.slug]
    .map((slug) => getService(slug))
    .filter((s): s is Service => !!s && isPublishedService(s) && offersFamily(location, s.family) && serviceAtSalon(s.slug, location.slug));

/* ── FAQs ──────────────────────────────────────────────── */

const policy = (question: string) => policies.find((p) => p.question === question)?.answer ?? '';
/** First `count` sentences of a policy answer, so FAQ copy cannot drift from policies.ts. */
const sentences = (text: string, count: number) => text.split(/(?<=\.)\s+/).slice(0, count).join(' ');

const cancellation = () => sentences(policy('Cancellations and no-shows'), 2);
const cardHold = () => sentences(policy('Reservations'), 3).split(/(?<=\.)\s+/).slice(-1)[0];

/** Written once per salon rather than spun from one template; facts come from the data. */
export const locationFaqs = (location: LocationV2): Faq[] => {
  const other = locationsV2.find((l) => l.slug !== location.slug)!;
  if (location.slug === 'lynnfield') {
    return [
      {
        question: 'What can I book at Meraki Spa Lynnfield?',
        answer: `Lynnfield carries the full Meraki menu: ${familyNames(location)}. Most services list a base price and time online, so you know what to expect before you book.`,
      },
      {
        question: 'Are facials available in Lynnfield?',
        answer: 'Yes. Facials and HydraFacials are offered in Lynnfield, and it is the only Meraki salon that offers them. Massage returns here in January 2027.',
      },
      {
        question: 'Is there a Meraki Spa in Saugus?',
        answer: `Our nearest salon to Saugus is Meraki Spa Lynnfield, at ${location.street}, ${location.city}, ${location.region} ${location.postalCode}. It is about 12 minutes from Saugus on Route 1.`,
      },
      {
        question: 'When is the Lynnfield salon open?',
        answer: `We are open seven days a week: ${hoursSentence(location)}.${holidaySentence(location)}`,
      },
      {
        question: 'How do I book an appointment in Lynnfield?',
        answer: `Book online at any time: choose Lynnfield, pick your service and a time that suits you. You can also call the salon on ${location.phone}. ${cardHold()}`,
      },
      // Three FAQs from the copywriter (draft 3, Nov 30, 2026; reference/copy/LYNNFIELD_COPY.md). They feed the
      // page's FAQPage schema like the rest. Rushed: Lynnfield only (the owner, Nov 30: if a technician runs late,
      // the guest is told as soon as possible and still gets the full service time). Touch-ups restate
      // "Nail care after your service" in src/data/policies.ts.
      {
        question: 'Will my appointment feel rushed?',
        answer: "Your time is reserved just for you. If your technician runs behind, we’ll tell you early, and you still get your full appointment time.",
      },
      ...(location.parking
        ? [{ question: 'Is there parking at the Lynnfield salon?', answer: "Yes, parking is free for guests. We’re at 28 Broadway on Route 1 South, next to Nova Adventure Park." }]
        : []),
      {
        question: 'What if a nail chips or lifts after my visit?',
        answer: "Tell us within the window, with a photo, and we’ll touch it up free: regular polish the same day, and gel, Dazzle Dry and enhancements within 5 days.",
      },
      {
        question: 'What if I need to cancel or reschedule?',
        answer: `${cancellation()} The Lynnfield salon is on ${location.phone}.`,
      },
      {
        question: 'Can I use a gift card in Lynnfield?',
        answer: 'Yes. A Meraki gift card works for any service in Lynnfield or Newburyport, and you can buy one online. Gift cards cannot be used for gratuity.',
      },
    ];
  }
  return [
    {
      question: 'What can I book at Meraki Spa Newburyport?',
      answer: `Our Newburyport salon offers ${familyNames(location)}. Base prices and times are listed for every service before you book.`,
    },
    {
      question: 'Can I get a facial in Newburyport?',
      answer: `Not in Newburyport. Facials and HydraFacials are offered at our ${other.name} salon, at ${other.street}, ${other.city}: choose ${other.name} as your location when you book online.`,
    },
    {
      question: 'What are the Newburyport opening hours?',
      answer: `The salon is open every day of the week. Hours are ${hoursSentence(location)}.${holidaySentence(location)}`,
    },
    {
      question: 'How do I book in Newburyport?',
      answer: `Choose Newburyport when you book online, then pick a service and a time. If you would rather talk to someone, call us on ${location.phone}. ${cardHold()}`,
    },
    {
      question: 'What is the cancellation policy?',
      answer: `${cancellation()} You can reach the Newburyport salon on ${location.phone}.`,
    },
    {
      question: 'Do you accept gift cards in Newburyport?',
      answer: 'Yes. Meraki gift cards are sold online and can be used for any service at either salon. They cannot be used for gratuity.',
    },
  ];
};

/** Locations index: which salon offers what, hours, booking and gift cards. */
export const indexFaqs = (): Faq[] => {
  const [lynnfield, newburyport] = locationsV2;
  const sameHours = JSON.stringify([lynnfield.hours, lynnfield.holidays]) === JSON.stringify([newburyport.hours, newburyport.holidays]);
  const holidays = lynnfield.holidays;
  return [
    {
      question: 'Which Meraki salon should I book?',
      answer: `Both salons offer ${familyNames(newburyport)}. Facials and HydraFacials are offered in Lynnfield only, so choose Lynnfield for skin treatments. For everything else, pick the salon that is easier for you to get to.`,
    },
    {
      question: 'Are the two salons open the same hours?',
      answer: sameHours
        ? `Yes. Both salons are open seven days a week: ${hoursSentence(lynnfield)}.${holidays ? ` Both close on ${holidays.closed}, and both are open ${holidays.short}.` : ''}`
        : `Lynnfield: ${hoursSentence(lynnfield)}.${holidaySentence(lynnfield)} Newburyport: ${hoursSentence(newburyport)}.${holidaySentence(newburyport)}`,
    },
    {
      question: 'How do I book at a specific salon?',
      answer: `Choose your salon first when you book online, then your service and time. You can also call Lynnfield on ${lynnfield.phone} or Newburyport on ${newburyport.phone}. ${cardHold()}`,
    },
    {
      question: 'Can I use a gift card at either salon?',
      answer: 'Yes. A Meraki gift card works for any service in Lynnfield or Newburyport, and you can buy one online. Gift cards cannot be used for gratuity.',
    },
  ];
};

/** Meta description: address, families offered, hours cue, how to book (audit-4 section 7d). */
const writtenDescriptions: Partial<Record<LocationSlug, string>> = {
  lynnfield: 'Nail salon at 28 Broadway on Route 1 in Lynnfield, near Saugus. Manicures, pedicures, gel, Gel X and lashes, plus facials and HydraFacials. Book online.',
};
export const locationDescription = (location: LocationV2) => {
  const written = writtenDescriptions[location.slug];
  if (written) return written;
  // The longest hours cue that keeps the description within 150 characters.
  const cues = openEveryDay(location) ? [' Open seven days a week.', ' Open seven days.', ' Open daily.', ''] : [''];
  const write = (cue: string) => `Meraki Spa at ${location.street}, ${location.city}: ${familyNames(location)}.${cue} Book online or call ${location.phone}.`;
  return write(cues.find((cue) => write(cue).length <= 150) ?? cues[cues.length - 1]);
};

/** Index meta description (140 to 155 characters). */
export const indexDescription = 'Find Meraki Spa in Lynnfield and Newburyport, MA. Compare what each salon offers, see hours and directions, read Google reviews and book online.';
