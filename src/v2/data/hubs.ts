/**
 * Service hubs (Nov 23, 2026): one strong page per kind of treatment, with the
 * smaller treatments as anchored sections on it. The full list of hubs waits on
 * keyword research (see Storybook › Reviews › Service hub proposal); Nails is the
 * worked example and renders at /services/nails-and-pedicures/.
 *
 * Structure follows the owner's Nov 15 feedback: nails split into natural nail
 * care and enhancements. Prices and times are never typed here; the template
 * reads them from src/data/services.ts, so the page follows the menu.
 *
 * DRAFT COPY for Meraki to review. Anchor ids are part of the URL contract
 * (other pages and future redirects link to them): do not rename them casually.
 */
import { getService, type Service } from '../../data/services';
import { getFamilyContent, type FaqItem } from './familyContent';

export interface HubSection {
  /** Stable anchor id, e.g. "gel-x" for /services/nails-and-pedicures/#gel-x. */
  id: string;
  title: string;
  /** One or two sentences on what it is and when to choose it. */
  summary: string;
  /** Service slugs in this section, in the order shown. Each keeps its own detailed page. May be empty while a treatment has no confirmed menu entry. */
  services: string[];
  /** TODO(client): what Meraki still needs to confirm for this section. Staging only. */
  todo?: string;
}

export interface HubGroup {
  id: string;
  /** Group heading, with an optional *accent*. */
  title: string;
  lead: string;
  sections: HubSection[];
}

export interface ServiceHub {
  /** URL slug under /services/. Matches the service family it replaces. */
  slug: string;
  /** Short name for buttons and sentences: "Book nails in Lynnfield". */
  noun: string;
  name: string;
  /** The one H1, with an optional *accent*. */
  h1: string;
  /** Under 60 characters with the " | Meraki Spa" suffix the layout adds. */
  title: string;
  /** About 150 characters, with a reason to book. */
  description: string;
  /** What it is, in a sentence. */
  what: string;
  /** Open questions for Meraki about this hub's facts, shown as "To confirm" notes on staging only. */
  todos?: string[];
  /** Who it is for, in a sentence. */
  who: string;
  /** Section ids whose lowest price is quoted in the intro, with the phrase used for each. */
  priceFrom: { section: string; label: string }[];
  /** Section ids whose published times give the intro's time range. */
  timeFrom: string[];
  /** What the time range covers: "for manicures, pedicures and combinations". */
  timeLabel: string;
  /** Note on times the menu does not publish. */
  timeNote?: string;
  groups: HubGroup[];
  /** Shown on the page in full, and only these feed the FAQPage structured data. */
  faqs: FaqItem[];
  /** Families to suggest at the foot of the page. */
  pairs: string[];
}

const nailFaqs = getFamilyContent('nails-and-pedicures').faqs;
const faq = (start: string): FaqItem => {
  const found = nailFaqs.find((f) => f.question.startsWith(start));
  if (!found) throw new Error(`hubs: no nail FAQ starting "${start}"`);
  return found;
};

export const nailsHub: ServiceHub = {
  slug: 'nails-and-pedicures',
  noun: 'nails',
  name: 'Nails',
  h1: 'Manicures, pedicures and *nail enhancements*',
  title: 'Nail Salon in Lynnfield & Newburyport, MA',
  description: 'Manicures, pedicures, gel, dip and Gel X at Meraki Spa in Lynnfield and Newburyport, MA. Prices up front, sterilized tools. Book online.',
  what: 'Natural nail care (manicures, pedicures, polish and gel color on your own nails) and enhancements that add strength or length, from structured gel and dip powder to Gel X and acrylic sets.',
  who: 'Anyone who wants tidy, healthy nails or longer-lasting color, from a quick polish change to a full set. Junior and mini services are sized for younger guests.',
  priceFrom: [
    { section: 'manicures', label: 'Manicures' },
    { section: 'pedicures', label: 'pedicures' },
    { section: 'gel', label: 'gel' },
    { section: 'dip', label: 'dip powder' },
    { section: 'gel-x', label: 'Gel X' },
  ],
  timeFrom: ['manicures', 'pedicures', 'mani-pedi'],
  timeLabel: 'for manicures, pedicures and combinations',
  // Gel X and structured gel times: the owner, Nov 30, 2026.
  timeNote: 'Gel X and structured gel take about 45 minutes to 1 hour, depending on your technician. Other enhancement times are confirmed when you book.',
  groups: [
    {
      id: 'natural-nail-care',
      title: 'Natural nail *care*',
      lead: 'Care and color for your own nails: shaping, cuticle care, a soak for feet, and regular polish or gel.',
      sections: [
        {
          id: 'manicures',
          title: 'Manicures',
          summary: 'Shaping, cuticle care and polish. The express version is for a quick tidy; the signature and seasonal versions add a hand massage and, for seasonal, a soak, scrub and mask.',
          services: ['express-manicure', 'signature-manicure', 'seasonal-spa-manicure'],
        },
        {
          id: 'pedicures',
          title: 'Pedicures',
          summary: 'A warm soak in a pipeless basin with a fresh single-use liner, nail and cuticle care and polish. Signature and seasonal pedicures add a callus buff, a scrub and a longer massage.',
          services: ['express-pedicure', 'signature-pedicure', 'seasonal-spa-pedicure'],
        },
        {
          id: 'mani-pedi',
          title: 'Manicure and pedicure together',
          summary: 'Hands and feet in one visit, priced together, on your own or side by side with a friend.',
          services: ['manicure-pedicure-combinations', 'meraki-works-treatments'],
        },
        {
          id: 'polish-change',
          title: 'Polish changes, trims and removal',
          summary: 'A fresh coat of color, a nail trim, or gel and enhancement removal, with or without another service.',
          services: ['polish-trims-removals'],
        },
        {
          id: 'kids',
          title: 'Junior and mini nail care',
          // Last sentence: the owner's Dec 14 answer (approved Dec 15, 2026), as in the children question below.
          summary: 'Gentle manicures, pedicures and polish sized for younger guests. There is no minimum age, and we recommend that a parent or guardian stays during the service.',
          services: ['junior-mini-nail-care'],
        },
      ],
    },
    {
      id: 'enhancements',
      title: 'Nail *enhancements*',
      lead: 'Longer-wearing color, extra strength, or added length. Your technician will help you choose the system that suits your nails.',
      sections: [
        {
          id: 'gel',
          title: 'Gel manicures and pedicures',
          // Two different services (the owner, Nov 30, 2026): keep them apart on the menu.
          summary: 'A gel manicure is a full manicure, with a soak, cuticle care, a hot towel and a massage, finished in gel. A gel application is gel polish only: shaping, filing, buffing and gel color. Gel stays glossy for around two weeks for most guests.',
          services: ['gel-manicure-pedicure', 'gel-application-on-nails'],
        },
        {
          id: 'structured-gel',
          title: 'Structured gel',
          summary: 'A thicker gel overlay that strengthens natural nails and helps them grow without breaking.',
          services: ['structured-gel'],
        },
        {
          id: 'dip',
          title: 'Dip powder',
          summary: 'Color built up in layers of fine powder for a hard, chip-resistant finish.',
          services: ['dip-powder'],
        },
        {
          id: 'gel-x',
          title: 'Gel X extensions',
          summary: 'Soft-gel tips for length and shape without acrylic, with refills to keep them fresh.',
          services: ['gel-x-full-set'],
        },
        {
          // Prices confirmed by the owner on Nov 30, 2026: full set $65, refill $50, gel polish finish +$15.
          // Both salons offer acrylics. "Acrylic nails" gets about 2,400 searches a month in Massachusetts, peaking in December.
          id: 'acrylic',
          title: 'Acrylic nails',
          summary: 'A full set of acrylic nails for length and shape, or a refill for the set you have, at both salons. Choose regular polish, or a gel polish finish for longer wear.',
          services: ['acrylic-nails'],
        },
        {
          // The anchor stays "acrylic-builder-gel": old Wix links to /services/additional-nail-enhancements/ land here.
          id: 'acrylic-builder-gel',
          title: 'Builder gel and other sets',
          summary: 'Builder gel, hybrid gel, liquid gel and pink and white sets, with refills and overlays.',
          services: ['additional-nail-enhancements'],
        },
      ],
    },
    {
      // Add-ons are their own category, apart from core nail services (the owner, Nov 30, 2026): their low
      // prices made the menu look odd next to manicures and pedicures. The anchor "nail-art" is kept.
      id: 'nail-add-ons',
      title: 'Nail *add-ons*',
      lead: 'Extras to add to a manicure or pedicure. Add them when you book, so we can allow the time.',
      sections: [
        {
          id: 'nail-art',
          title: 'Finishes, nail art and upgrades',
          summary: 'A French finish, nail art by the nail, a quick repair, or an upgrade such as a gel polish finish, Dazzle Dry, paraffin or hot stones.',
          services: ['french-polish-finish', 'nail-design-or-repair', 'nail-spa-upgrades'],
        },
      ],
    },
  ],
  // The owner's Dec 14 answers (approved Dec 15, 2026) add six questions, grouped as SEO asked on Dec 14: wear time after the
  // appointment length, builder gel after the gel comparison, then children, men, pregnancy and medical pedicures.
  faqs: [
    faq('How much does a manicure or pedicure cost'),
    faq('How long does a nail appointment take'),
    faq('How long do dip powder, Gel X, structured gel and acrylic last'),
    faq('What’s the difference between gel, dip powder and structured gel'),
    faq('Is structured gel the same as builder gel'),
    faq('Can you remove gel, dip or acrylic'),
    faq('Are your nail tools sterilized'),
    faq('Do you offer manicures and pedicures for children'),
    faq('Do you offer men’s manicures and pedicures'),
    faq('Can I get a manicure or pedicure while pregnant'),
    faq('Do you offer medical, waterless or diabetic pedicures'),
    faq('Are nail services available at both'),
  ],
  pairs: ['waxing', 'brows', 'lashes'],
};

export const hubs: ServiceHub[] = [nailsHub];
export const getHub = (slug: string) => hubs.find((h) => h.slug === slug);

/** The services of a section, skipping any slug the menu no longer has. */
export const sectionServices = (section: HubSection): Service[] => section.services.map((slug) => getService(slug)).filter((s): s is Service => s !== undefined);

/** The hub and section a service is listed in, for a link from its own page: /services/nails-and-pedicures/#gel-x. */
export const hubSectionFor = (serviceSlug: string): { hub: ServiceHub; section: HubSection; href: string } | undefined => {
  for (const hub of hubs)
    for (const group of hub.groups)
      for (const section of group.sections) if (section.services.includes(serviceSlug)) return { hub, section, href: `/services/${hub.slug}/#${section.id}` };
  return undefined;
};
