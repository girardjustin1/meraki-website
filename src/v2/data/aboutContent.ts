/**
 * Copy for the About page. Structure follows the Tend audit (audit-3, 8e):
 * an empathy-first opening, what the name means, six value cards, a look
 * inside, a word from the owner.
 *
 * Every claim restates something in `policies.ts`, `locations.ts` or the menu.
 * Draft for Meraki to review. Things only Meraki can supply are marked
 * TODO(client) and are left as visible placeholders, never invented.
 */
import type { SiteImage } from '../../data/images';
import { asset } from '../../lib/asset';

export const aboutHero = {
  title: 'Time for yourself, *done with care*',
  /** The last sentence is set in bold by the template. */
  lead: 'A salon visit should never feel rushed, impersonal or uncertain. At Meraki you get a calm, spotless space, clear prices and',
  leadStrong: 'an appointment that is yours alone.',
};

/** "Meraki" is a Greek word; this is its general meaning, not a founding story. */
export const meaning = {
  title: 'What *Meraki* means',
  paragraphs: [
    'Meraki is a Greek word for doing something with soul, creativity and love, and leaving a little of yourself in the work.',
    'In our salons that looks like simple things done properly. A spotless station. A provider who asks what you want and listens to the answer. Time that is not shared with anyone else.',
    'It is why we publish our prices, keep to our schedule and sterilize our tools for every guest. Care shows up in the details.',
  ],
};
// TODO(client): a short founding story (who started Meraki, when and why). None is written here on purpose.

export type ValueIcon = 'shield' | 'price' | 'clock' | 'pin' | 'calendar' | 'gift';

export interface ValueCard {
  title: string;
  /** One bold line under the heading. */
  bold: string;
  /** About 30 to 40 words. */
  body: string;
  icon: ValueIcon;
  link: { label: string; href: string };
}

export const values: ValueCard[] = [
  {
    title: 'Clean tools, every guest',
    bold: 'Sterilized in a medical-grade autoclave.',
    body: 'Tools are individually packaged, sealed and sterilized before your service. Files, buffers and wooden sticks are used once and thrown away, and every pedicure gets a fresh disposable liner.',
    icon: 'shield',
    link: { label: 'Our sanitation standards', href: '/policies/#clean' },
  },
  {
    title: 'Prices up front',
    bold: 'No surprises at the desk.',
    body: 'Every service on the menu shows its base price and time before you book. Nail art, upgrades and add-ons are priced separately, and your provider confirms them with you before starting.',
    icon: 'price',
    link: { label: 'See the menu', href: '/services/' },
  },
  {
    title: 'Time that is yours',
    bold: 'Your appointment is reserved just for you.',
    body: 'We keep to a prompt schedule as a courtesy to every guest, so your visit starts when it should. Arrive a little early and there is time to settle in and choose your color.',
    icon: 'clock',
    link: { label: 'Before you book', href: '/before-you-book/' },
  },
  {
    title: 'Two salons, one standard',
    bold: 'Lynnfield and Newburyport, seven days a week.',
    body: 'Both salons are open every day, with weekday evenings until 7. Lynnfield offers the full menu, including facials and HydraFacials. Newburyport offers nails, lash extensions, lash lifts and waxing.',
    icon: 'pin',
    link: { label: 'Find a salon', href: '/locations/' },
  },
  {
    title: 'Easy to book',
    bold: 'Online, in a few minutes.',
    body: 'Choose your salon and your service online whenever it suits you. Would you rather talk it through? Call either salon and we will help you find a time.',
    icon: 'calendar',
    link: { label: 'Plan your visit', href: '/plan-your-visit/' },
  },
  {
    title: 'A gift worth giving',
    bold: 'Gift cards for any service.',
    body: 'A Meraki gift card can be used for any service at either salon. Buy one online in a few minutes for someone you love, or for yourself. It is an easy way to give an hour off.',
    icon: 'gift',
    link: { label: 'Gift cards', href: '/gift-cards/' },
  },
];

/**
 * "Step inside" chips. Each is visible in the salon photos or stated in the
 * sanitation list.
 */
// TODO(client): confirm this list and add anything guests should know (refreshments, Wi-Fi, parking, accessibility).
export const amenities = [
  'Manicure bar and nail stations',
  'Pedicure chairs at both salons',
  'Treatment rooms in Lynnfield',
  'Polish and dip powder colors to choose from',
  'Ventilation that helps keep the air fresh',
  'A single-use liner for every pedicure',
];
// TODO(client): more interior photos, especially Newburyport (one photo so far), with permission to publish them.

export interface OwnerNote {
  /** Leave empty until the owner supplies it; the page then shows a placeholder. */
  quote: string;
  name: string;
  role: string;
  portrait?: SiteImage;
  /**
   * True while the words are a draft written to show the direction, not the
   * owner's own. A draft shows on staging and in Storybook with a "Draft" tag
   * and a note, and the whole block is left out of production.
   */
  draft?: boolean;
}

/**
 * The owner's portrait, supplied by the agency on Nov 24, 2026 (a 512 × 512
 * selfie, outdoors). Save the file at public/images/about/owner.jpg, then set
 * OWNER_PORTRAIT_READY to true. Until then the block shows her initials: a
 * missing file would show as a broken image.
 */
const OWNER_PORTRAIT_READY = false;

const ownerPortrait: SiteImage = {
  src: asset('/images/about/owner.jpg'),
  alt: 'Krysteen Ng, owner of Meraki Spa, smiling outdoors on a sunny autumn day.',
  width: 512,
  height: 512,
};

/*
 * TODO(client): DRAFT, written Nov 24, 2026 to set a direction for the block,
 * not the owner's words. It reuses only what the site already says (the meaning
 * of "meraki", a calm and clean salon, providers who listen, time reserved for
 * you): no history, dates or claims. The owner rewrites or approves it, confirms
 * her title, and confirms she is happy for her photo to appear; then set
 * draft: false.
 */
export const ownerNote: OwnerNote = {
  quote:
    '“Meraki is a Greek word for putting a piece of yourself into what you do. That is what I want every visit to feel like: a calm, spotless room, a provider who really listens, and an hour that is truly yours. I hope you leave feeling looked after, and a little more like yourself.”',
  name: 'Krysteen Ng',
  role: 'Owner, Meraki Spa',
  portrait: OWNER_PORTRAIT_READY ? ownerPortrait : undefined,
  draft: true,
};

// TODO(client): open roles and how to apply. Until then this only invites people to get in touch.
export const workWithUs = {
  title: 'Work *with us*',
  body: 'If you care about your craft and about the person in your chair, we would like to meet you. Call either salon, or stop by and say hello.',
};
