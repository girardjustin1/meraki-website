/**
 * Placeholder imagery generated with Higgsfield (GPT Image 2.6) on Nov 15, 2026
 * for the Tend-style layout: single-person studio portraits on flat pastel
 * backdrops (shown in capsule masks) and candid staff shots (shown in circles).
 * None of these are real Meraki guests or staff; replace before launch.
 *
 * Each set is exported twice: `photoPortraits` and so on are always the
 * photographs; `portraits` and so on follow the look set in src/data/look.ts,
 * so with the painted look they return the matching illustration.
 */
import { images, type SiteImage } from '../../data/images';
import { inLook, lookImage } from '../../data/painted';
import { asset } from '../../lib/asset';

const gen = (file: string, alt: string, width: number, height: number): SiteImage => ({
  src: asset(`/images/nov15/${file}.jpg`),
  alt,
  width,
  height,
  concept: true,
});

export const photoPortraits = {
  nails: gen('portrait-nails-aqua', 'A guest laughs with her eyes closed, holding up a fresh nude-pink manicure.', 739, 1100),
  glow: gen('portrait-glow-blush', 'A guest with glowing skin looks up and smiles.', 739, 1100),
  silver: gen('portrait-silver-mint', 'A guest with a silver bob laughs, one hand against her cheek.', 739, 1100),
  lashes: gen('portrait-lashes-sand', 'A guest with lash extensions winks, her coral manicure under her chin.', 739, 1100),
  brows: gen('portrait-brows-aqua', 'A guest with softly defined brows laughs and looks to one side.', 739, 1100),
  relaxed: gen('portrait-relaxed-mist', 'A guest grins with his eyes closed, completely at ease.', 739, 1100),
  giftCard: gen('portrait-giftcard-blush', 'A guest laughs with her eyes closed, holding an aqua gift card beside her cheek.', 739, 1100),
  hydraGlow: gen('portrait-hydra-aqua', 'A guest in a white headband and robe smiles with her eyes closed, her skin glowing.', 739, 1100),
  greySand: gen('portrait-grey-sand', 'A guest with short gray hair laughs and looks up.', 739, 1100),
  manMint: gen('portrait-man-mint', 'A guest in a cream sweater grins with his eyes closed.', 739, 1100),
  lashProfile: gen('portrait-lash-profile-blush', 'A guest in profile looks down, showing natural lash extensions.', 739, 1100),
};

/** 9:16 service photos with the subject in the middle third, for Story, Reel and TikTok frames. */
export const photoVerticals = {
  manicure: gen('vertical-manicure', 'A hand with a soft pink manicure rests on a rolled white towel.', 1074, 1920),
  pedicure: gen('vertical-pedicure', 'Feet with coral polish rest on a white towel beside a basin with petals.', 1074, 1920),
  hydrafacial: gen('vertical-hydrafacial', 'An esthetician glides a facial wand across a relaxed guest’s cheek.', 1074, 1920),
};

/** Still lifes for gifting and seasonal campaigns. The gift card is blank so the real card art can be added. */
export const photoStills = {
  giftCard: gen('still-giftcard', 'An aqua gift card half out of a blush envelope, with ribbon and eucalyptus.', 1400, 940),
  winter: gen('still-winter', 'White ornaments, aqua ribbon, eucalyptus and blush tissue on white marble.', 1080, 1350),
};

/** Journal article heroes. */
export const photoJournalPhotos = {
  cuticleOil: gen('journal-cuticle-oil', 'Hands with a nude gel manicure apply cuticle oil from a dropper bottle.', 1400, 940),
  reception: gen('journal-reception', 'A receptionist in a black apron welcomes a guest at a bright salon desk.', 1400, 940),
};

export const photoTeamPhotos = {
  nailTech: gen('team-nail-tech', 'A nail technician in a black apron laughs mid-conversation.', 1100, 1100),
  esthetician: gen('team-esthetician', 'An esthetician in a black apron smiles, holding a folded towel.', 1100, 1100),
  hands: gen('team-hands', 'A technician brushes soft pink polish onto a guest’s nail.', 1100, 1100),
};

/* ── The same sets in the current look ─────────────────── */

export const portraits = inLook(photoPortraits, { nails: 'people/nails-show', glow: 'customers/hijab', silver: 'customers/silver-bob', lashes: 'customers/braid', brows: 'customers/fringe', relaxed: 'customers/glasses', giftCard: 'people/gift-recipient', hydraGlow: 'people/facial-glow', greySand: 'customers/ponytail', manMint: 'customers/grey-beard', lashProfile: 'customers/coils' });
export const verticals = inLook(photoVerticals, { manicure: 'scenes/story-manicure', pedicure: 'stills/vertical-pedicure', hydrafacial: 'stills/vertical-hydrafacial' });
export const stills = inLook(photoStills, { giftCard: 'scenes/gift', winter: 'stills/winter' });
export const journalPhotos = inLook(photoJournalPhotos, { cuticleOil: 'stills/cuticle-oil', reception: 'scenes/front-desk' });
/** The two pictures beside the home page's care band: spa things, not staff. */
export const careArt = { left: lookImage(images.nailsGelDip, 'elements/polish-trio'), right: lookImage(images.facialRitual, 'elements/towel-roll') };

export const teamPhotos = inLook(photoTeamPhotos, { nailTech: 'team/ponytail', esthetician: 'team/plait', hands: 'team/top-bun' });

/**
 * Gift card pictures for the site. In the painted look every card is plain deep
 * teal with a bow on top and the real Meraki swan in the middle: the swan is
 * placed from the logo file (public/brand/meraki-swan-teal.svg) after the
 * picture is painted, never drawn by the model. In the photo look these fall
 * back to Meraki's own gift card photo and the Nov 15 placeholders.
 */
export const giftArt = {
  /** Three cards and an envelope: the quiet still life. */
  cards: lookImage(images.giftCards, 'gift/cards'),
  /** Cards tumbling out of an envelope with a looping ribbon: the lively one. */
  envelope: lookImage(images.giftCards, 'gift/envelope'),
  /** A team member shows the card to a delighted customer. */
  friends: lookImage(photoStills.giftCard, 'gift/friends'),
  /** Buying: a customer with her phone. */
  byPhone: lookImage(photoStills.giftCard, 'people/gift-by-phone'),
  /** Giving: one friend hands the card to another. */
  given: lookImage(photoStills.giftCard, 'scenes/gift'),
  /** Using it: the card handed over at the front desk. */
  atDesk: lookImage(photoStills.giftCard, 'people/gift-at-desk'),
};
