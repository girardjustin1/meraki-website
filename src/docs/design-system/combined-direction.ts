/**
 * The combined direction (concepts 1 + 3, "Paper & Paint") set against every
 * image the two site versions use today. Each replacement is keyed to the image
 * it would replace, so the comparison is one to one. Review material only:
 * nothing here is wired into the site.
 *
 * Generated on Nov 16, 2026 with Higgsfield (GPT Image 2.6). The people are
 * invented and the tools drawn are not yet checked against Meraki's own.
 */
import { photoGeneratedImages as generatedImages } from '../../data/generatedImages';
import { photoImages as images, type SiteImage } from '../../data/images';
import { locations } from '../../data/locations';
import { families, services } from '../../data/services';
import { asset } from '../../lib/asset';
import { photoJournalPhotos as journalPhotos, photoPortraits as portraits, photoStills as stills, photoTeamPhotos as teamPhotos, photoVerticals as verticals } from '../../v2/data/images';
import type { Mask } from '../components';
import manifest from './combined-manifest.json';

/** paint: a painted person. paper: cut-paper objects. both: a painted person with cut-paper objects. */
export type Kind = 'paint' | 'paper' | 'both';

interface Entry {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: string;
  reused: boolean;
}

export interface Pair {
  key: string;
  label: string;
  current: SiteImage;
  next: SiteImage;
  kind: Kind;
  /** Carried over from the first concept sets instead of generated again. */
  reused: boolean;
}

export interface Group {
  id: string;
  title: string;
  /** Which site version or kit shows these today. */
  usedBy: string;
  note: string;
  mask: Mask;
  ratio: string;
  pairs: Pair[];
}

const entries = manifest as Record<string, Entry>;
const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function pair(key: string, label: string, current: SiteImage): Pair {
  const entry = entries[key];
  if (!entry) throw new Error(`No combined-direction image for "${key}"`);
  const { src, alt, width, height } = entry;
  return { key, label, current, next: { src: asset(src), alt, width, height, concept: true }, kind: entry.kind as Kind, reused: entry.reused };
}

const fromSet = (folder: string, set: Record<string, SiteImage>) => Object.entries(set).map(([name, image]) => pair(`${folder}/${kebab(name)}`, `${folder}.${name}`, image));

const gen = generatedImages as Record<string, SiteImage>;

export const homeGroup: Group = {
  id: 'home',
  title: 'Home hero',
  usedBy: 'Nov 13 site',
  note: 'The self-care hero that opens the Nov 13 home page.',
  mask: 'xl',
  ratio: '3 / 2',
  pairs: [pair('home/self-care-hero', 'Self-care hero', gen['home/self-care-hero'])],
};

export const familyGroup: Group = {
  id: 'families',
  title: 'Service families',
  usedBy: 'Both sites',
  note: 'One image per service family: the family cards on the Services page and the top of each family page.',
  mask: 'card',
  ratio: '4 / 5',
  pairs: families.map((f) => pair(`families/${f.slug}`, f.name, gen[`families/${f.slug}`])),
};

/** One group of services per family, in menu order. Services added after the Nov 16 set (Acrylic Nails, Nov 30) have no pair and are left out. */
export const serviceGroups: Group[] = families
  .map((f) => ({
    id: `services-${f.slug}`,
    title: f.name,
    usedBy: 'Both sites',
    note: '',
    mask: 'card' as Mask,
    ratio: '4 / 3',
    pairs: services.filter((s) => s.family === f.slug && entries[`services/${s.slug}`]).map((s) => pair(`services/${s.slug}`, s.name, gen[`services/${s.slug}`])),
  }))
  .filter((g) => g.pairs.length > 0);

export const portraitGroup: Group = {
  id: 'portraits',
  title: 'Hero portraits',
  usedBy: 'Nov 15 site and the marketing kit',
  note: 'The capsule portraits either side of every Nov 15 hero, and in portrait ads.',
  mask: 'capsule',
  ratio: '2 / 3',
  pairs: fromSet('portraits', portraits),
};

export const teamGroup: Group = {
  id: 'team',
  title: 'Team',
  usedBy: 'Nov 15 site',
  note: 'The circles beside the team band. Meraki’s team is shy about photos, so a drawn stand-in may suit better than an invented photograph.',
  mask: 'circle',
  ratio: '1 / 1',
  pairs: fromSet('team', teamPhotos),
};

export const journalGroup: Group = {
  id: 'journal',
  title: 'Journal',
  usedBy: 'Nov 15 site',
  note: 'Article headers.',
  mask: 'card',
  ratio: '3 / 2',
  pairs: fromSet('journal', journalPhotos),
};

export const verticalGroup: Group = {
  id: 'verticals',
  title: 'Story and Reel frames',
  usedBy: 'Marketing kit',
  note: 'Tall frames with the subject in the middle third, leaving room for a headline above and a button below.',
  mask: 'card',
  ratio: '9 / 16',
  pairs: fromSet('verticals', verticals),
};

export const stillGroup: Group = {
  id: 'stills',
  title: 'Gifting and seasonal still lifes',
  usedBy: 'Marketing kit',
  note: 'Email, social and print for gift cards and the holidays.',
  mask: 'card',
  ratio: '4 / 3',
  pairs: fromSet('stills', stills),
};

const pitchKeys = ['beautyConsult', 'beautyProvider', 'browEditorial', 'eyesAndBrows', 'facialPreparation', 'facialRitual', 'giftMoment', 'hydraStill', 'lashDetail', 'lashEditorial', 'skinEditorial', 'waxLeg', 'waxStill', 'waxingStillLife'] as const;

export const pitchGroup: Group = {
  id: 'pitch',
  title: 'From the original pitch',
  usedBy: 'Both sites, in places',
  note: 'The oldest placeholders. Some still appear on Before you book and in Journal samples.',
  mask: 'card',
  ratio: '4 / 3',
  pairs: pitchKeys.map((name) => pair(`pitch/${kebab(name)}`, `images.${name}`, images[name])),
};

/** Real photographs. The combined direction does not draw rooms, storefronts or Meraki's own card. */
export const realPhotos: { label: string; image: SiteImage }[] = [
  ...locations.flatMap((l) => l.photos.map((image) => ({ label: l.name, image }))),
  { label: 'Meraki’s gift card', image: images.giftCards },
];

export const allGroups: Group[] = [homeGroup, familyGroup, ...serviceGroups, portraitGroup, teamGroup, journalGroup, verticalGroup, stillGroup, pitchGroup];
export const allPairs: Pair[] = allGroups.flatMap((g) => g.pairs);

const count = (kind: Kind) => allPairs.filter((p) => p.kind === kind).length;

export const totals = {
  pairs: allPairs.length,
  fresh: allPairs.filter((p) => !p.reused).length,
  reused: allPairs.filter((p) => p.reused).length,
  paint: count('paint'),
  paper: count('paper'),
  both: count('both'),
  real: realPhotos.length,
  services: serviceGroups.reduce((sum, g) => sum + g.pairs.length, 0),
};

const byKey = (key: string) => allPairs.find((p) => p.key === key)!;

/** One of each frame type, to explain the direction. */
export const examples = {
  paint: byKey('portraits/grey-sand'),
  paper: byKey('services/gel-x-full-set'),
  both: byKey('families/facials'),
};
