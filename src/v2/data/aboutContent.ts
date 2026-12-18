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

/**
 * The founding story opens the section, so the meaning of the word is said once, under the heading that names it.
 * The story's facts and wording approved by the owner, Dec 9, 2026; the general meaning of the Greek word is unchanged.
 */
export const meaning = {
  title: 'What *Meraki* means',
  paragraphs: [
    'Meraki opened in 2016 on the North Shore of Massachusetts. Its name is a Greek word for doing something with soul, creativity and love, and leaving a little of yourself in the work. That’s the spirit of every visit: a beauty salon for nails, lashes and waxing, where you can step away from your day, take time for yourself and leave feeling better. Meraki is owned by Krysteen Ng, with two salons, in Lynnfield and Newburyport.',
    'In our salons that looks like simple things done properly. A spotless station. A provider who asks what you want and listens to the answer. Time that is not shared with anyone else.',
    'It is why we publish our prices, keep to our schedule and sterilize our tools for every guest. Care shows up in the details.',
  ],
};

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
    body: 'Both salons are open every day, with weekday evenings until 7. Lynnfield offers the full menu, including facials and HydraFacials. Newburyport offers nails, lash extensions, lash lifts, brow and lash tinting, and waxing.',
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
  'A single-use liner for every pedicure',
];
// TODO(client): the original Lynnfield photos with permission to publish them, and a storefront photo of each salon. Newburyport has four interiors from Dec 8, 2026.

export interface OwnerNote {
  /** Leave empty until the owner supplies it; the page then shows a placeholder. */
  quote: string;
  name: string;
  role: string;
  portrait?: SiteImage;
  /** How the portrait is framed. Defaults to a 2:3 capsule centered on the picture. */
  portraitFrame?: PortraitFrame;
  /**
   * True while the words are a draft written to show the direction, not the
   * owner's own. A draft shows on staging and in Storybook with a "Draft" tag
   * and a note, and the whole block is left out of production.
   */
  draft?: boolean;
}

export interface PortraitFrame {
  shape: 'capsule' | 'circle';
  /** CSS aspect-ratio of the frame, e.g. '4 / 5'. A circle is always 1 / 1. */
  ratio?: string;
  /** object-position: which part of the picture stays in view when the frame crops it. */
  focus?: string;
}

/**
 * The owner's portrait (Dec 14, 2026): her whole 512 × 512 headshot, outdoors,
 * with all metadata removed. The frame decides how much of it shows. Justin
 * asked for it zoomed out a little more than the first 2:3 capsule, and the
 * original is a close selfie that fills its square, so the only real zoom-out
 * is a wider frame. Justin chose the 3:4 capsule (Dec 14): it shows 75% of the
 * width (the 2:3 one showed 67%) and draws her face about 11% smaller. Never
 * scaled up and never filled in. Set OWNER_PORTRAIT_READY to false to go back
 * to her initials.
 */
const OWNER_PORTRAIT_READY = true;

const ownerPortrait: SiteImage = {
  src: asset('/images/about/owner.jpg'),
  alt: 'Krysteen Ng, Founder and CEO',
  width: 512,
  height: 512,
};

/** The frames compared in Storybook on Dec 14 (About & visit → Owner portrait zoom options). */
export const ownerPortraitFrames = {
  twoByThree: { shape: 'capsule', ratio: '2 / 3', focus: '67% 50%' },
  threeByFour: { shape: 'capsule', ratio: '3 / 4', focus: '60% 50%' },
  fourByFive: { shape: 'capsule', ratio: '4 / 5', focus: '62% 50%' },
  circle: { shape: 'circle' },
} satisfies Record<string, PortraitFrame>;

/** Chosen by the owner, Dec 2, 2026. Her own words: change them only on her say. Her title as she asked, Dec 9, 2026. */
export const ownerNote: OwnerNote = {
  quote:
    '“We all carry a lot of responsibilities. I want Meraki to be the place where you can put them down for a while, take care of yourself, and walk out feeling better than when you came in.”',
  name: 'Krysteen Ng',
  role: 'Founder and CEO',
  portrait: OWNER_PORTRAIT_READY ? ownerPortrait : undefined,
  portraitFrame: ownerPortraitFrames.threeByFour,
  draft: false,
};

// TODO(client): open roles and how to apply. Until then this only invites people to get in touch.
export const workWithUs = {
  title: 'Work *with us*',
  body: 'If you care about your craft and about the person in your chair, we would like to meet you. Call either salon, or stop by and say hello.',
};
