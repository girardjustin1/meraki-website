/**
 * Design System › Imagery: every image the site uses, read from the data
 * files, shown in the mask it should be used in, and marked real or placeholder.
 */
import { photoLookImages as lookImages } from '../../data/lookImages';
import { photoImages as images, type SiteImage } from '../../data/images';
import { locations } from '../../data/locations';
import { ownerNote } from '../../v2/data/aboutContent';
import { photoPortraits as portraits, photoTeamPhotos as teamPhotos } from '../../v2/data/images';
import { Facts, ImageGrid, ImageTile, type Mask } from '../components';

const entries = <T extends Record<string, SiteImage>>(set: T) => Object.entries(set) as [string, SiteImage][];

const lookSet = entries(lookImages);
const inFolder = (folder: string) => lookSet.filter(([key]) => key.startsWith(`${folder}/`));
const salonPhotos = locations.flatMap((l) => l.photos.map((photo): [string, SiteImage] => [l.name, photo]));
/** The pitch set: everything in `images` that lives in public/images/concepts. */
const pitch = entries(images).filter(([, image]) => image.src.includes('/images/concepts/'));

const all: SiteImage[] = [...lookSet.map(([, i]) => i), ...pitch.map(([, i]) => i), ...Object.values(portraits), ...Object.values(teamPhotos), ...salonPhotos.map(([, i]) => i), images.giftCards, ...(ownerNote.portrait ? [ownerNote.portrait] : [])];
const real = all.filter((i) => !i.concept).length;

export const ImageFacts = () => (
  <Facts
    items={[
      [String(all.length), 'Images in the data files'],
      [String(real), 'Real: salon photos, the owner’s portrait and Meraki’s gift card image'],
      [String(all.length - real), 'Placeholders to replace before launch'],
      ['3', 'Kinds of photo, never mixed in one frame'],
    ]}
  />
);

const Tiles = ({ list, mask, ratio, min }: { list: [string, SiteImage][]; mask: Mask; ratio?: string; min?: number }) => (
  <ImageGrid min={min}>
    {list.map(([key, image]) => (
      <ImageTile key={image.src} image={image} mask={mask} ratio={ratio} name={key} />
    ))}
  </ImageGrid>
);

/** Mode A: one guest, a flat pastel backdrop, a capsule mask. */
export const Portraits = () => <Tiles list={entries(portraits).map(([k, i]) => [`portraits.${k}`, i])} mask="capsule" min={150} />;

/** Mode B: the team, candid, in a circle. */
export const Team = () => <Tiles list={entries(teamPhotos).map(([k, i]) => [`teamPhotos.${k}`, i])} mask="circle" min={170} />;

/** Mode C: the real rooms. */
export const Salons = () => <Tiles list={salonPhotos.map(([name, i]) => [`${name} · ${i.src.split('/').slice(-1)[0]}`, i])} mask="card" ratio="4 / 3" min={230} />;

/** The owner's portrait (Dec 14, 2026), in the About page's capsule. */
export const OwnerPortrait = () =>
  ownerNote.portrait ? <Tiles list={[['ownerNote.portrait', ownerNote.portrait]]} mask="capsule" ratio={ownerNote.portraitFrame?.ratio} min={200} /> : null;

export const GiftCards = () => <Tiles list={[['images.giftCards', images.giftCards]]} mask="card" ratio="3 / 2" min={300} />;

export const HomeAndFamilies = () => <Tiles list={[...inFolder('home'), ...inFolder('families')]} mask="card" ratio="4 / 3" min={190} />;

export const Services = () => <Tiles list={inFolder('services')} mask="card" ratio="4 / 3" min={170} />;

export const Pitch = () => <Tiles list={pitch.map(([k, i]) => [`images.${k}`, i])} mask="card" ratio="4 / 3" min={170} />;

export const counts = {
  portraits: Object.keys(portraits).length,
  team: Object.keys(teamPhotos).length,
  salons: salonPhotos.length,
  families: inFolder('families').length + inFolder('home').length,
  services: inFolder('services').length,
  pitch: pitch.length,
};
