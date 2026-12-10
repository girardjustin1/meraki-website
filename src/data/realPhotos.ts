/**
 * REAL PHOTO SLOTS: every place on the site that should show a real photo of
 * Meraki's work or salons, and what it needs. Added Nov 23, 2026.
 *
 * The owner has raised concerns about the painted illustrations, and no real
 * photo of nail work exists on the site yet. Until real photos arrive, a slot
 * that has stand-ins shows them (see STAND_INS_IN_PRODUCTION below). A slot
 * without any shows its brief on staging and in Storybook (a "To confirm with
 * Meraki" note) and nothing at all in production.
 *
 * Nov 30, 2026: the owner is sending a photo dump through Justin, and team
 * photos may be used. Use MERAKI_PERMISSION_NOV30 for the `permission` of
 * those photos. The original Lynnfield salon photos are in the same batch:
 * they replace the three files behind `lynnfieldPhotos` in src/data/locations.ts
 * (same file names, full size), not a slot here.
 *
 * To fill a slot:
 *   1. Get the photo from Meraki, or from the salon's Instagram WITH Meraki's
 *      permission (and the guest's, if a hand or face is recognisable).
 *   2. Save it as WebP under public/images/real/<slot id>/, at least 1200 px on
 *      the long side, 4:5 portrait unless the slot says otherwise.
 *   3. Add it to the slot's `photos` below with real alt text (what the work is:
 *      "Almond Gel X set in a sheer pink with gold foil"), its size, where it
 *      came from and who approved it.
 *   4. Run `npm run images` to make its smaller copies, and commit them with it.
 * The slot appears on its page automatically; nothing else changes.
 */
import { url } from '../lib/asset';
import { srcSetFor } from './imageVariants.mjs';

/**
 * STAND-INS (Nov 23, 2026; live from Dec 8, 2026). While a slot has no real
 * photos, it shows painted pictures in the site's style under its own title
 * ("Nail looks to ask for", never "Recent work"). They carry no label, are never
 * called Meraki's work, and give way to real photos as soon as a slot has any.
 *   STAND_INS_IN_PRODUCTION = true   on the live site too (Justin, Dec 8, 2026)
 *   STAND_INS_IN_PRODUCTION = false  staging and Storybook only
 * Not made on purpose: the HydraFacial machine (the owner wants their actual
 * machine shown) and the Newburyport salon (a picture of a room that is not theirs).
 * The Newburyport salon has real photos from Dec 8, 2026: see src/data/locations.ts.
 */
export const STAND_INS_IN_PRODUCTION = true;

/** The owner agreed on Nov 30, 2026 to the website using Meraki's own photos, team photos included. */
export const MERAKI_PERMISSION_NOV30 = 'Krysteen Ng (owner), Nov 30, 2026: Meraki photos and team photos OK for the website';

export interface StandIn {
  src: string;
  /** Smaller copies of the picture (see src/data/imageVariants.mjs). */
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
}

export interface RealPhoto {
  src: string;
  /** Smaller copies of the photo (see src/data/imageVariants.mjs). */
  srcSet?: string;
  /** Describe the work itself: shape, color, finish, service. */
  alt: string;
  width: number;
  height: number;
  /** Where it came from, e.g. "Meraki Spa Instagram, Oct 2026". */
  source: string;
  /** Who agreed to its use on the website, and when. */
  permission: string;
}

export interface PhotoSlot {
  id: string;
  /** The page and section the photos appear in. */
  page: string;
  href: string;
  /** What to photograph, for whoever takes or picks the pictures. */
  brief: string;
  /** How many the section is designed for. */
  count: string;
  /** How much the slot matters for launch and search. */
  priority: 'Before launch' | 'Soon after launch' | 'Nice to have';
  photos: RealPhoto[];
  /** Painted stand-ins shown while `photos` is empty (see STAND_INS_IN_PRODUCTION). */
  standIns?: StandIn[];
  /** Section title while stand-ins show, since they are not "recent work". */
  standInTitle?: string;
}

// Alt text for a stand-in begins "Painting:" and then describes the look (Justin, Dec 8, 2026). It is for screen readers only: the word is never shown on the page.
const standIn = (slot: string, name: string, alt: string): StandIn => {
  const src = url(`/images/system/looks/${slot}/${name}.webp`);
  return { src, srcSet: srcSetFor(src, 960), alt, width: 960, height: 1200 };
};

/** Helper for entries: `real('nails-work', 'almond-gelx.webp', 'Almond Gel X…', 1200, 1500, …)`. */
export const real = (slot: string, file: string, alt: string, width: number, height: number, source: string, permission: string): RealPhoto => ({
  src: url(`/images/real/${slot}/${file}`),
  // `npm run images` makes the copies this names; `npm run check:images` fails if one is missing.
  srcSet: srcSetFor(url(`/images/real/${slot}/${file}`), width),
  alt,
  width,
  height,
  source,
  permission,
});

export const photoSlots = {
  'nails-work': {
    id: 'nails-work',
    page: 'Nails hub, "Recent work"',
    href: '/services/nails-and-pedicures/',
    brief:
      'Real photos of Meraki nail work: finished sets across natural care and enhancements (a gel manicure, a pedicure, dip, structured gel, Gel X and acrylics, which both salons offer), ideally a before and after. Taken in the salon, with the guest’s permission.',
    count: '6 to 9',
    priority: 'Before launch',
    photos: [],
    standInTitle: 'Nail looks *to ask for*',
    standIns: [
      standIn('nails-work', 'gel-manicure', 'Painting: short natural nails with a sheer pink gel manicure, resting on a folded towel.'),
      standIn('nails-work', 'pedicure', 'Painting: a pedicure with toenails in glossy deep teal.'),
      standIn('nails-work', 'gel-x-almond', 'Painting: medium almond soft-gel extensions in milky white with a thin aqua French tip.'),
      standIn('nails-work', 'dip-aqua', 'Painting: short squoval nails in an aqua dip-powder finish.'),
      standIn('nails-work', 'structured-gel', 'Painting: natural-length nails strengthened with a clear nude structured gel.'),
      standIn('nails-work', 'nail-art', 'Painting: short blush-pink nails with minimal nail art, white dots and a fine teal line.'),
    ],
  },
  'lashes-work': {
    id: 'lashes-work',
    page: 'Lashes page, "Recent work"',
    href: '/services/lashes/',
    brief: 'Close-ups of finished lash work: a classic set, a hybrid or volume set, and a lash lift. Eyes closed or looking down is fine; no heavy filters, so the lashes look as they will in person.',
    count: '4 to 6',
    priority: 'Before launch',
    photos: [],
    standInTitle: 'Lash looks *to ask for*',
    standIns: [
      standIn('lashes-work', 'classic', 'Painting: closed eyes with a natural classic lash set.'),
      standIn('lashes-work', 'volume', 'Painting: closed eyes with a full, fluffy volume lash set.'),
      standIn('lashes-work', 'lift', 'Painting: natural lashes curled and lifted after a lash lift.'),
    ],
  },
  'brows-work': {
    id: 'brows-work',
    page: 'Brows page, "Recent work"',
    href: '/services/brows/',
    brief: 'Brow lamination, tinting and shaping, ideally before and after in the same light.',
    count: '3 to 4',
    priority: 'Soon after launch',
    photos: [],
    standInTitle: 'Brow looks *to ask for*',
    standIns: [
      standIn('brows-work', 'lamination', 'Painting: full brows brushed up and set after brow lamination.'),
      standIn('brows-work', 'tint', 'Painting: softly tinted, defined brows with a natural arch.'),
      standIn('brows-work', 'shaping', 'Painting: clean, neatly shaped brows with a soft arch.'),
    ],
  },
  'hydrafacial-machine': {
    id: 'hydrafacial-machine',
    page: 'HydraFacials page, "In the treatment room"',
    href: '/services/hydrafacials/',
    brief: 'Meraki’s own HydraFacial machine in the Lynnfield treatment room (the owner asked that HydraFacial pictures show their actual machine). One wide shot of the room and one closer shot of the machine.',
    count: '1 to 2',
    priority: 'Before launch',
    photos: [],
  },
  'newburyport-salon': {
    id: 'newburyport-salon',
    page: 'Newburyport location page, "Inside the salon"',
    href: '/locations/newburyport/',
    // Four photos arrived on Dec 8, 2026 (front desk, lobby, polish wall, pedicure row) and lead the page: src/data/locations.ts.
    brief: 'Still wanted for the Newburyport salon: the storefront with its sign as you arrive, a nail station, and the lobby without the holiday tree. No staff faces.',
    count: '2 to 3',
    priority: 'Soon after launch',
    photos: [],
  },
  team: {
    id: 'team',
    // Not on a public page yet: the team page (src/pages/_team.astro) is unpublished and uses painted stand-ins
    // (src/v2/data/teamAvatars.ts). Team photos are OK to use (the owner, Nov 30, 2026); names and roles still need
    // each person's agreement before the page goes live.
    page: 'Team page (not published yet)',
    href: '/team/',
    brief: 'One portrait of each team member who agrees to appear, in the salon, in daylight, from the shoulders up, with their first name, role, the services they do and the salon they work at.',
    count: 'One per person',
    priority: 'Soon after launch',
    photos: [],
  },
} satisfies Record<string, PhotoSlot>;

export type PhotoSlotId = keyof typeof photoSlots;
export const allPhotoSlots: PhotoSlot[] = Object.values(photoSlots);
