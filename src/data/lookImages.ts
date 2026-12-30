/**
 * Concept photographs made on Nov 13, 2026 from the
 * client's feedback: one photo per service and a self-care hero. People shown are
 * a natural mix of backgrounds and ages, guests and staff alike (redone Nov 13). Not real Meraki
 * guests or rooms, so `concept: true`; replace with real photography when
 * available. Files live in public/images/photo-look/.
 */
import { asset } from '../lib/asset';
import type { SiteImage } from './images';
import { hasPainted, inLook, painted } from './painted';
import { LOOK } from './look';

const gen = (key: string, alt: string, width: number, height: number): SiteImage => ({
  src: asset(`/images/photo-look/${key}.jpg`),
  alt,
  width,
  height,
  concept: true,
});

/** The photographs, whatever the look. */
export const photoLookImages = {
  "services/classic-lash-extensions": gen("services/classic-lash-extensions", "A guest rests with eyes closed, wearing a natural classic lash set.", 1200, 904),
  "services/light-volume-lash-extensions": gen("services/light-volume-lash-extensions", "A smiling guest with soft, fluffy light-volume lash extensions.", 1200, 904),
  "services/russian-volume-lash-extensions": gen("services/russian-volume-lash-extensions", "A guest with full, dramatic Russian volume lashes looks down.", 1200, 904),
  "services/lash-tinting": gen("services/lash-tinting", "A technician in black gloves tints a reclining guest’s lashes.", 1200, 904),
  "services/elleebana-lash-lift": gen("services/elleebana-lash-lift", "A guest with naturally lifted, curled lashes after a lash lift.", 1200, 903),
  "services/brow-tinting": gen("services/brow-tinting", "A technician brushes tint onto a reclining guest’s brows.", 1200, 904),
  "services/brow-lamination": gen("services/brow-lamination", "A smiling guest with brushed-up, laminated brows.", 1200, 904),
  "services/express-facial": gen("services/express-facial", "An esthetician gently cleanses a reclining guest’s skin.", 1200, 904),
  "services/signature-facial": gen("services/signature-facial", "An esthetician brushes a cream mask onto a relaxed guest.", 1200, 904),
  "services/ultimate-hydrating-facial": gen("services/ultimate-hydrating-facial", "A guest relaxes under an aqua blanket wearing a hydrating mask.", 1200, 904),
  "services/ageless-glow-facial": gen("services/ageless-glow-facial", "An esthetician massages a smiling older guest’s jawline.", 1200, 904),
  "services/meraki-purifying-facial": gen("services/meraki-purifying-facial", "A guest relaxes wearing a green clay purifying mask.", 1200, 904),
  "services/meraki-luminous-facial": gen("services/meraki-luminous-facial", "An esthetician presses serum into a guest’s glowing skin.", 1200, 904),
  "services/signature-hydrafacial": gen("services/signature-hydrafacial", "An esthetician glides a hydradermabrasion wand across a guest’s cheek.", 1200, 904),
  "services/clarifying-hydrafacial": gen("services/clarifying-hydrafacial", "A gloved hand holds a hydradermabrasion wand near a guest’s forehead.", 1200, 904),
  "services/platinum-hydrafacial": gen("services/platinum-hydrafacial", "A guest under an aqua blanket receives a HydraFacial treatment.", 1200, 903),
  "services/facial-waxing": gen("services/facial-waxing", "A gloved esthetician applies wax above a guest’s brow.", 1200, 904),
  "services/body-waxing": gen("services/body-waxing", "A wax warmer, wooden spatulas and aqua towels on a white counter.", 1200, 903),
  "services/bikini-brazilian-waxing": gen("services/bikini-brazilian-waxing", "A private waxing room with a fresh treatment bed and folded towels.", 1200, 903),
  "services/express-manicure": gen("services/express-manicure", "A technician files a guest’s short natural nails.", 1200, 904),
  "services/signature-manicure": gen("services/signature-manicure", "A hand with soft pink polish rests on a white towel.", 1200, 904),
  "services/seasonal-spa-manicure": gen("services/seasonal-spa-manicure", "Hands soak in a glass bowl with citrus slices and petals.", 1200, 904),
  "services/gel-application-on-nails": gen("services/gel-application-on-nails", "A hand cures rose gel polish under an LED nail lamp.", 1200, 904),
  "services/signature-pedicure": gen("services/signature-pedicure", "A technician massages a guest’s foot in a pedicure basin with petals.", 1200, 904),
  "services/express-pedicure": gen("services/express-pedicure", "Freshly pedicured feet with red polish on a white towel.", 1200, 904),
  "services/seasonal-spa-pedicure": gen("services/seasonal-spa-pedicure", "Feet soak in a basin with lavender and orange slices.", 1200, 903),
  "services/structured-gel": gen("services/structured-gel", "A hand with sheer pink structured gel nails.", 1200, 904),
  "services/gel-x-full-set": gen("services/gel-x-full-set", "A hand with long almond Gel X extensions in glossy nude.", 1200, 904),
  "services/dip-powder": gen("services/dip-powder", "A technician dips a guest’s fingertip into mauve dip powder.", 1200, 904),
  "services/french-polish-finish": gen("services/french-polish-finish", "A hand with a classic French manicure on white marble.", 1200, 904),
  "services/nail-design-or-repair": gen("services/nail-design-or-repair", "A hand with minimalist gold and white nail art.", 1200, 904),
  "services/junior-mini-nail-care": gen("services/junior-mini-nail-care", "Small hands with pastel lavender polish on a white towel.", 1200, 904),
  "services/manicure-pedicure-combinations": gen("services/manicure-pedicure-combinations", "Two friends laugh together in pedicure chairs.", 1200, 904),
  "services/meraki-works-treatments": gen("services/meraki-works-treatments", "A technician prepares a warm paraffin hand treatment.", 1200, 904),
  "services/additional-nail-enhancements": gen("services/additional-nail-enhancements", "A technician sculpts an acrylic nail extension.", 1200, 904),
  "services/polish-trims-removals": gen("services/polish-trims-removals", "A row of pink, nude, red and aqua polish bottles on a shelf.", 1200, 903),
  "services/gel-manicure-pedicure": gen("services/gel-manicure-pedicure", "A matching coral gel manicure and pedicure.", 1200, 904),
  "services/skin-care-add-ons": gen("services/skin-care-add-ons", "Green and pink jelly masks in glass bowls with serum ampoules.", 1200, 903),
  "services/hydrafacial-add-ons": gen("services/hydrafacial-add-ons", "Serum vials on a clear glass tray.", 1200, 903),
  "services/nail-spa-upgrades": gen("services/nail-spa-upgrades", "Warm basalt stones, massage oil and a top coat on a white towel.", 1200, 903),
  "services/signature-facial-packages": gen("services/signature-facial-packages", "Folded towels and skincare bottles on a facial room shelf.", 1200, 903),
  "services/signature-hydrafacial-packages": gen("services/signature-hydrafacial-packages", "A hydradermabrasion machine beside a facial bed.", 1200, 903),
  "services/massage-availability": gen("services/massage-availability", "A calm massage room with a linen-dressed table and an orchid.", 1200, 903),
  "home/self-care-hero": gen("home/self-care-hero", "A guest in a white robe relaxes with a cup of tea, eyes closed and smiling.", 1200, 806),
  "families/nails-and-pedicures": gen("families/nails-and-pedicures", "A hand with a glossy nude manicure rests on a white towel.", 960, 1200),
  "families/lashes": gen("families/lashes", "A guest with natural lash extensions against an aqua wall.", 960, 1200),
  "families/brows": gen("families/brows", "A smiling guest with softly defined brows in a white robe.", 960, 1200),
  "families/facials": gen("families/facials", "A laughing guest with glowing skin in a white robe.", 960, 1200),
  "families/hydrafacials": gen("families/hydrafacials", "Facial serums and a HydraFacial wand tip on a glass tray.", 960, 1200),
  "families/waxing": gen("families/waxing", "A smooth bare leg on a treatment bed beside a wax warmer.", 960, 1200),
  "families/add-ons": gen("families/add-ons", "A tray with a jelly mask, serum and top coat.", 960, 1200),
  "families/packages": gen("families/packages", "Spa towels tied with an aqua ribbon beside a skincare bottle.", 960, 1200),
  "families/massage": gen("families/massage", "A guest relaxes face down as a therapist massages her shoulders.", 960, 1200),
} satisfies Record<string, SiteImage>;

type Key = keyof typeof photoLookImages;

/** Painted stand-ins that are not simply `stills/<service>`: scenes with people, and 4:5 versions for the family pages. */
const paintedFor: Partial<Record<Key, string>> = {
  'services/manicure-pedicure-combinations': 'scenes/friends',
  // Dec 31, 2026: boosters are no longer offered, so the add-ons no longer show a tray of booster vials.
  'services/hydrafacial-add-ons': 'stills/clarifying-hydrafacial',
  'home/self-care-hero': 'swan/with-customer',
  'families/nails-and-pedicures': 'scenes/tall-manicure',
  'families/lashes': 'scenes/tall-lashes',
  'families/brows': 'scenes/tall-brows',
  'families/facials': 'scenes/tall-facial',
  'families/hydrafacials': 'scenes/tall-consultation',
  'families/waxing': 'scenes/tall-waxing',
  'families/add-ons': 'stills/tall-add-ons',
  'families/packages': 'stills/tall-packages',
  'families/massage': 'stills/tall-massage',
};

for (const key of Object.keys(photoLookImages) as Key[]) {
  const still = key.replace(/^services\//, 'stills/');
  if (!paintedFor[key] && key.startsWith('services/') && hasPainted(still)) paintedFor[key] = still;
}

/** One image per service and family, in the look set in look.ts. */
export const lookImages = inLook(photoLookImages, paintedFor);
const has = (key: string): key is Key => key in lookImages;

/** Photo for one service, if it has its own. */
export const serviceImage = (slug: string) => (has(`services/${slug}`) ? lookImages[`services/${slug}` as Key] : undefined);
/** Photo for a service family, if it has its own. */
export const familyImage = (slug: string) => (has(`families/${slug}`) ? lookImages[`families/${slug}` as Key] : undefined);

/**
 * Landscape art for a family's 4:3 card (FamilyCardV2). The family pages use the
 * tall 4:5 scenes, but cropped to 4:3 those lose heads and feet and leave the
 * figures in a corner (Nov 24, 2026 review), so cards use the wide scenes, whose
 * figures sit in the middle of a plain backdrop. Painted look only.
 */
const familyCardScene: Record<string, string> = {
  'nails-and-pedicures': 'scenes/manicure',
  lashes: 'scenes/lashes',
  brows: 'scenes/brows',
  facials: 'scenes/facial',
  hydrafacials: 'scenes/consultation',
  waxing: 'scenes/waxing',
  'add-ons': 'stills/skin-care-add-ons',
  packages: 'stills/signature-facial-packages',
  massage: 'stills/massage-availability',
};

/** The card picture for a service family, if it has its own landscape one. */
export const familyCardImage = (slug: string) => (LOOK === 'painted' && familyCardScene[slug] && hasPainted(familyCardScene[slug]) ? painted(familyCardScene[slug]) : undefined);
