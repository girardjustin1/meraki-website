/**
 * A painted scene of the treatment itself for each service: a team member and
 * the person receiving it. Service pages lead with it; menus and cards keep the
 * smaller still life, so a list of services does not become a wall of faces.
 *
 * Added Nov 16, 2026 for the painted look. Every person is an invented
 * concept, not a real guest or team member. HydraFacial is always shown as a
 * conversation or a result, never with a machine, because the picture would
 * have to show Meraki's exact device. Massage has no scene while it is not
 * offered, and the junior service keeps its still life.
 */
import type { SiteImage } from './images';
import { LOOK } from './look';
import { hasPainted, painted } from './painted';

const sceneFor: Record<string, string> = {
  // Lashes
  'classic-lash-extensions': 'service-scenes/lash-extensions',
  'light-volume-lash-extensions': 'service-scenes/lash-extensions',
  'russian-volume-lash-extensions': 'service-scenes/lash-extensions',
  'lash-tinting': 'service-scenes/lash-lift-tint',
  'elleebana-lash-lift': 'service-scenes/lash-lift-tint',
  // Brows
  'brow-tinting': 'service-scenes/brow-tint',
  'brow-lamination': 'service-scenes/brow-lamination',
  // Facials
  'express-facial': 'service-scenes/facial-cleanse',
  'signature-facial': 'service-scenes/facial-mask',
  'ultimate-hydrating-facial': 'service-scenes/facial-hydrate',
  'ageless-glow-facial': 'service-scenes/facial-massage',
  'meraki-purifying-facial': 'service-scenes/facial-clay',
  'meraki-luminous-facial': 'service-scenes/facial-serum',
  // HydraFacials: no machine is drawn
  'signature-hydrafacial': 'service-scenes/skin-consultation',
  'clarifying-hydrafacial': 'journal/first-facial',
  'platinum-hydrafacial': 'service-scenes/skin-reveal',
  // Waxing
  'facial-waxing': 'service-scenes/wax-face',
  'body-waxing': 'service-scenes/wax-leg',
  'bikini-brazilian-waxing': 'service-scenes/wax-private',
  // Nails and pedicures
  'express-manicure': 'service-scenes/nails-file',
  'signature-manicure': 'service-scenes/nails-polish',
  'seasonal-spa-manicure': 'service-scenes/hand-massage',
  'gel-application-on-nails': 'service-scenes/gel-lamp',
  'signature-pedicure': 'service-scenes/pedicure-soak',
  'express-pedicure': 'service-scenes/pedicure-polish',
  'seasonal-spa-pedicure': 'service-scenes/foot-massage',
  'structured-gel': 'service-scenes/gel-build',
  'gel-x-full-set': 'service-scenes/gel-x-tips',
  'dip-powder': 'service-scenes/dip-powder',
  'french-polish-finish': 'service-scenes/nails-polish',
  'nail-design-or-repair': 'service-scenes/nail-art',
  'manicure-pedicure-combinations': 'service-scenes/mani-pedi',
  'meraki-works-treatments': 'service-scenes/treatment-mitts',
  'acrylic-nails': 'service-scenes/gel-x-tips',
  'additional-nail-enhancements': 'service-scenes/gel-build',
  'polish-trims-removals': 'service-scenes/polish-removal',
  'gel-manicure-pedicure': 'service-scenes/gel-lamp',
  // Add-ons and packages
  'skin-care-add-ons': 'service-scenes/eye-patches',
  'hydrafacial-add-ons': 'service-scenes/skin-consultation',
  'nail-spa-upgrades': 'service-scenes/forearm-massage',
  'signature-facial-packages': 'service-scenes/facial-mask',
  'signature-hydrafacial-packages': 'service-scenes/skin-reveal',
};

/** The scene for one service, in the painted look. Undefined in the photo look or when there is none. */
export const serviceScene = (slug: string): SiteImage | undefined => {
  const key = sceneFor[slug];
  return LOOK === 'painted' && key && hasPainted(key) ? painted(key) : undefined;
};

/** Three services whose scenes introduce each family: on the family page and the services index. */
export const familySceneServices: Record<string, string[]> = {
  'nails-and-pedicures': ['signature-manicure', 'signature-pedicure', 'gel-x-full-set'],
  lashes: ['classic-lash-extensions', 'elleebana-lash-lift'],
  brows: ['brow-lamination', 'brow-tinting'],
  facials: ['signature-facial', 'ultimate-hydrating-facial', 'ageless-glow-facial'],
  hydrafacials: ['signature-hydrafacial', 'platinum-hydrafacial'],
  waxing: ['facial-waxing', 'body-waxing'],
  'add-ons': ['skin-care-add-ons', 'nail-spa-upgrades'],
  packages: ['signature-facial-packages'],
};

/** One service per family for the services index, in menu order. */
export const indexSceneServices = ['signature-manicure', 'classic-lash-extensions', 'brow-lamination', 'signature-facial'];
