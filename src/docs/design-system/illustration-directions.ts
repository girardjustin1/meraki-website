/**
 * Three illustration directions, concepted on Nov 16, 2026. Review material
 * only: nothing here is used by the site. Every image is a concept, not
 * finished artwork, and none of the people are Meraki guests. The working
 * notes and rejected tests are in `reference/illustration-directions/`, which
 * is kept on the working computer and not in this repo.
 */
import type { SiteImage } from '../../data/images';
import { asset } from '../../lib/asset';
import type { Mask } from '../components';

export interface Shot {
  image: SiteImage;
  /** The mask it is meant for on the site. */
  mask: Mask;
  ratio: string;
  /** The job this image would do. */
  label: string;
}

const illo = (folder: string, file: string, alt: string, width: number, height: number): SiteImage => ({
  src: asset(`/images/illustration/${folder}/${file}.jpg`),
  alt,
  width,
  height,
  concept: true,
});

const shot = (image: SiteImage, mask: Mask, ratio: string, label: string): Shot => ({ image, mask, ratio, label });

const cp = (file: string, alt: string, w: number, h: number) => illo('cut-paper', file, alt, w, h);
const ss = (file: string, alt: string, w: number, h: number) => illo('swan-stroke', file, alt, w, h);
const pr = (file: string, alt: string, w: number, h: number) => illo('painted-regulars', file, alt, w, h);

export const cutPaper = {
  manicure: cp('manicure', 'Cut-paper illustration of three nail polish bottles, a nail file and five color chips on a mint ground.', 1600, 1194),
  pedicure: cp('pedicure', 'Cut-paper illustration of slide sandals, a foot file and a rolled white towel on a deep teal mat.', 1600, 1194),
  lashBrow: cp('lash-brow', 'Cut-paper illustration of a lash wand, tweezers, a brow brush and a small pot.', 1600, 1600),
  facial: cp('facial', 'Cut-paper illustration of a folded towel, a dropper bottle, an open jar and a fan brush on a deep teal tray.', 1600, 1194),
  giftCard: cp('gift-card', 'Cut-paper illustration of an aqua gift card in a white envelope with a ribbon, on dark teal.', 1600, 1062),
  winterHands: cp('winter-hands', 'Cut-paper illustration of a hand cream tube, a dropper bottle and a pair of teal mittens.', 1600, 904),
};

export const swanStroke = {
  polish: ss('polish', 'Brush-stroke drawing of a nail polish bottle with its brush lifted, over an aqua circle.', 1600, 1600),
  wake: ss('wake', 'Two light aqua brush strokes spreading like a wake across dark teal.', 1600, 904),
  clock: ss('clock', 'Brush-stroke drawing of a clock face with two hands, over a light aqua circle.', 1600, 1600),
  bow: ss('bow', 'Brush-stroke drawing of a ribbon bow with two trailing ends, over an aqua circle.', 1600, 1062),
  towel: ss('towel', 'Brush-stroke drawing of a rolled towel with three curls of steam, over an aqua circle.', 1062, 1600),
  mirror: ss('mirror', 'Brush-stroke drawing of a round hand mirror with a short handle, over a pale aqua circle.', 1600, 1194),
};

export const paintedRegulars = {
  silverBob: pr('silver-bob', 'Painted portrait of a woman with a silver bob, eyes closed and smiling, in a deep teal roll-neck.', 1062, 1600),
  coils: pr('coils', 'Painted portrait of a woman with dark coiled hair, chin lifted and eyes closed, in an aqua shirt.', 1062, 1600),
  beard: pr('beard', 'Painted portrait of a man with a short beard, eyes lowered and smiling, in a deep teal tee.', 1062, 1600),
  ponytail: pr('ponytail', 'Painted portrait of a woman with a low ponytail, eyes closed, her head tilted back.', 1062, 1600),
  motherDaughter: pr('mother-daughter', 'Painted portrait of an older woman with gray hair and a younger woman, heads together, eyes closed.', 1600, 1600),
  friends: pr('friends', 'Painted portrait of two friends leaning together and smiling, on dark teal.', 1600, 1062),
};

export const shots = {
  cutPaper: [
    shot(cutPaper.manicure, 'card', '4 / 3', 'Nails & pedicures card'),
    shot(cutPaper.pedicure, 'card', '4 / 3', 'Pedicure, or a second nails card'),
    shot(cutPaper.lashBrow, 'card', '1 / 1', 'Lashes and brows card'),
    shot(cutPaper.facial, 'card', '4 / 3', 'Facials card (no machine drawn)'),
    shot(cutPaper.giftCard, 'card', '3 / 2', 'Gift card band and gift ads'),
    shot(cutPaper.winterHands, 'xl', '16 / 9', 'Journal header: winter hand care'),
  ],
  swanStroke: [
    shot(swanStroke.polish, 'circle', '1 / 1', 'Step or spot: choose a service'),
    shot(swanStroke.clock, 'circle', '1 / 1', 'Step or spot: pick a time'),
    shot(swanStroke.towel, 'capsule', '2 / 3', 'Spot: what to expect'),
    shot(swanStroke.mirror, 'card', '4 / 3', 'Empty state or 404'),
    shot(swanStroke.bow, 'card', '3 / 2', 'Gift cards, email header'),
    shot(swanStroke.wake, 'xl', '16 / 9', 'Dark band and closing band art'),
  ],
  paintedRegulars: [
    shot(paintedRegulars.silverBob, 'capsule', '2 / 3', 'Hero capsule'),
    shot(paintedRegulars.coils, 'capsule', '2 / 3', 'Hero capsule'),
    shot(paintedRegulars.beard, 'capsule', '2 / 3', 'Hero capsule'),
    shot(paintedRegulars.ponytail, 'capsule', '2 / 3', 'Hero capsule'),
    shot(paintedRegulars.motherDaughter, 'circle', '1 / 1', 'Gift card and "bring someone" campaigns'),
    shot(paintedRegulars.friends, 'xl', '3 / 2', 'Ad or email hero, copy on the left'),
  ],
} satisfies Record<string, Shot[]>;

/** The vector test: the same recipe asked for as SVG. A real vector file with the exact brand colors. */
export const vectorProof: SiteImage = {
  src: asset('/images/illustration/swan-stroke/polish-vector.svg'),
  alt: 'Vector brush-stroke drawing of a nail polish bottle with its brush lifted, over an aqua circle.',
  width: 1024,
  height: 1024,
  concept: true,
};

const out = (file: string, alt: string): SiteImage => illo('ruled-out', file, alt, 604, 900);

/** Tested in the debate and withdrawn by the seat that proposed each one. */
export const ruledOut: { image: SiteImage; name: string; why: string }[] = [
  { image: out('line-face', 'A woman’s profile drawn in sweeping teal brush lines.'), name: 'A face in brush line', why: 'Came out as the logo of a hair salon. Meraki does not do hair, and any salon could use it.' },
  { image: out('flat-vector-figure', 'A flat vector woman with curly hair and closed eyes.'), name: 'Flat vector figure', why: 'Reads as an app avatar. The white top disappears into the mint ground.' },
  { image: out('turned-away', 'A woman with a gray bun seen from behind, a towel on her shoulders.'), name: 'Figure turned away', why: 'Honest but cold. With no face there is nothing to warm to.' },
  { image: out('painted-scene', 'A person in a white robe kneeling, seen from behind, against an aqua wall.'), name: 'Painted scene, no face', why: 'It shows a robe, a floor pose, clasped fingers and teal hair that nobody asked for. None of it is Meraki.' },
];
