/**
 * One painted illustration per written step, for the six families whose pages
 * list what a visit includes. The words are the ones already on the family
 * page (`expect` in familyContent); this only pairs each with its picture, in
 * the same order.
 *
 * The pictures are objects on a clear background, with no people in them.
 */
import type { SiteImage } from '../../data/images';
import { LOOK } from '../../data/look';
import { hasPainted, painted } from '../../data/painted';
import { getFamilyContent } from './familyContent';

export const stepArt: Record<string, string[]> = {
  'nails-and-pedicures': ['nails-colour', 'nails-shape', 'nails-cuticle', 'nails-soak', 'nails-massage', 'nails-polish'],
  lashes: ['consult', 'lashes-cleanse', 'lashes-pads', 'lashes-apply', 'lashes-check', 'lashes-refill'],
  brows: ['consult', 'brows-shade', 'brows-prep', 'brows-tint', 'brows-shape', 'aftercare'],
  facials: ['consult', 'facial-cleanse', 'facial-exfoliate', 'facial-mask', 'facial-moisturize', 'aftercare'],
  hydrafacials: ['consult', 'hydra-cleanse', 'hydra-extract', 'hydra-hydrate', 'hydra-boosters', 'aftercare'],
  waxing: ['consult', 'wax-prep', 'wax-apply', 'wax-remove', 'wax-soothe', 'aftercare'],
};

export interface IllustratedStep {
  label: string;
  detail: string;
  image: SiteImage;
}

/**
 * Service pages where the family's steps describe a different treatment (SEO check, Dec 16, 2026).
 * The block is left off these pages until each has steps of its own. The steps stay in familyContent;
 * take a slug out of this list to show them again. Hiding the block adds no words.
 */
export const STEPS_HIDDEN_ON = new Set([
  // Lashes: the steps and lead describe a full set of extensions.
  'lash-tinting',
  'elleebana-lash-lift',
  // Nails: the steps describe a signature manicure or pedicure, with a soak and massage.
  'gel-x-full-set',
  'structured-gel',
  'acrylic-nails',
  'junior-mini-nail-care',
  'polish-trims-removals',
  'gel-application-on-nails',
  'dip-powder',
  'additional-nail-enhancements',
  'express-manicure',
  'express-pedicure',
  // Facials: the steps are a Signature Facial's.
  'express-facial',
  'ageless-glow-facial',
  'meraki-luminous-facial',
  'meraki-purifying-facial',
  'ultimate-hydrating-facial',
]);

/** The family's written steps with their pictures, in the painted look. Undefined when there are none. */
export const familySteps = (slug: string): IllustratedStep[] | undefined => {
  const keys = stepArt[slug];
  const expect = getFamilyContent(slug).expect;
  if (LOOK !== 'painted' || !keys || !expect) return undefined;
  if (!keys.every((k) => hasPainted(`steps/${k}`))) return undefined;
  return expect.items.map((item, i) => ({ ...item, image: painted(`steps/${keys[i]}`) }));
};
