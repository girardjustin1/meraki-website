/**
 * Concept imagery carried over from the pitch. Every image here was made
 * for the concept phase. It is not real Meraki staff, guests, rooms or results,
 * and must be replaced with approved photography before launch.
 */
import { asset } from '../lib/asset';
import { lookImages, photoLookImages } from './lookImages';
import { inLook } from './painted';

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** True for concept art that must be replaced before launch. */
  concept?: boolean;
  /**
   * What the picture shows, for captions and galleries. Painted illustrations are
   * decorative on the site (alt=""), so their description lives here instead.
   */
  description?: string;
  /**
   * Smaller copies of the picture, as a `srcset` (see src/data/imageVariants.mjs).
   * Set by the data files; the image components add `sizes`.
   */
  srcSet?: string;
}

const landscape = { width: 1264, height: 848 };
const portrait = { width: 928, height: 1152 };

const img = (file: string, alt: string, size: { width: number; height: number }): SiteImage => ({
  src: asset(`/images/concepts/${file}`),
  alt,
  ...size,
  concept: true,
});

/** The pitch photographs, whatever the look. */
export const photoImages = {
  // These two replace beauty-hero.jpg (removed Nov 13, 2026).
  selfCare: photoLookImages['home/self-care-hero'],
  nailsGelDip: photoLookImages['services/dip-powder'],
  beautyConsult: img('beauty-consult.jpg', 'A provider in a black apron talks with a guest across a white consultation table.', landscape),
  beautyProvider: img('beauty-provider.jpg', 'A provider in a black Meraki apron smiles, holding a folded white towel.', portrait),
  browEditorial: img('brow-editorial.jpg', 'A guest in a white robe smiles and touches her freshly shaped brow.', portrait),
  eyesAndBrows: img('eyes-and-brows.jpg', 'A guest checks her lashes and brows in a round hand mirror.', landscape),
  facialPreparation: img('facial-preparation.jpg', 'A provider prepares a facial while a guest rests under an aqua blanket.', landscape),
  facialRitual: img('facial-ritual.jpg', 'A provider mixes a mask in a small bowl beside a reclining guest.', portrait),
  giftMoment: img('gift-moment.jpg', 'A hand slides a white gift card from an aqua envelope on an aqua surface.', landscape),
  hydraStill: img('hydra-still.jpg', 'Serum bottles and droplets arranged on a clear glass tray.', portrait),
  lashDetail: img('lash-detail.jpg', 'A guest in a white robe studies her lashes in a small round mirror.', portrait),
  lashEditorial: img('lash-editorial.jpg', 'A close portrait of a guest with defined lashes against an aqua wall.', portrait),
  skinEditorial: img('skin-editorial.jpg', 'A guest with short silver hair laughs, her skin glowing after a facial.', portrait),
  waxLeg: img('wax-leg.jpg', 'A gloved provider applies wax to a guest’s lower leg on a treatment bed.', portrait),
  waxStill: img('wax-still.jpg', 'A wax warmer, wooden spatulas and a folded aqua towel on a white counter.', portrait),
  waxingStillLife: img('waxing-still-life.jpg', 'Rolled towels, spatulas and a wax pot arranged beside aqua glass panels.', landscape),
  // Journal heroes made Nov 15, 2026 (files in public/images/nov15/).
  nailCare: { src: asset('/images/nov15/journal-cuticle-oil.jpg'), alt: 'Hands with a nude gel manicure apply cuticle oil from a dropper bottle.', width: 1400, height: 940, concept: true },
  reception: { src: asset('/images/nov15/journal-reception.jpg'), alt: 'A receptionist in a black apron welcomes a guest at a bright salon desk.', width: 1400, height: 940, concept: true },
  // Hero of the first-HydraFacial article. The painted look shows an esthetician and a customer mid-facial;
  // no machine is drawn, because it would have to be Meraki's exact device.
  firstFacial: img('hydra-still.jpg', 'Serum bottles and droplets arranged on a clear glass tray.', portrait),
  // Real Meraki assets (from merakispainc.com), not concept art.
  giftCards: {
    src: asset('/images/meraki/gift-cards.jpg'),
    alt: 'Three teal Meraki gift cards with the swan logo and "Nails | Massage | Beauty".',
    width: 1200,
    height: 852,
  },
} satisfies Record<string, SiteImage>;

/** The same set in the look chosen in look.ts. The real gift card photograph is never swapped. */
export const images = {
  ...inLook(photoImages, {
    beautyConsult: 'scenes/consultation',
    beautyProvider: 'team/plait',
    browEditorial: 'customers/fringe',
    eyesAndBrows: 'scenes/brows',
    facialPreparation: 'stills/facial-preparation',
    facialRitual: 'stills/facial-ritual',
    giftMoment: 'stills/gift-envelope',
    hydraStill: 'stills/hydra',
    lashDetail: 'customers/coils',
    lashEditorial: 'customers/copper-waves',
    skinEditorial: 'customers/silver-bob',
    waxLeg: 'scenes/tall-waxing',
    waxStill: 'stills/wax-warmer',
    waxingStillLife: 'stills/waxing-row',
    nailCare: 'stills/cuticle-oil',
    reception: 'scenes/front-desk',
    firstFacial: 'journal/first-facial',
  }),
  selfCare: lookImages['home/self-care-hero'],
  nailsGelDip: lookImages['services/dip-powder'],
};

export type ImageKey = keyof typeof images;
