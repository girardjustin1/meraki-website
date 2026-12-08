/**
 * The painted illustration set, by key (`customers/curls`, `scenes/manicure`,
 * `stills/signature-manicure`). Files are in public/images/system and listed in
 * painted-manifest.json. Made on Nov 16, 2026: every person
 * is invented, so each image is marked as concept art.
 */
import { asset } from '../lib/asset';
import type { SiteImage } from './images';
import { srcSetFor } from './imageVariants.mjs';
import { LOOK } from './look';
import manifest from './painted-manifest.json';

interface Entry {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const entries = manifest as Record<string, Entry>;

export const hasPainted = (key: string) => key in entries;
/** Keys in one folder, or every key when no folder is given. */
export const paintedKeys = (folder?: string) => Object.keys(entries).filter((key) => !folder || key.startsWith(`${folder}/`));

/**
 * A painted illustration. Decorative on the site, so alt is empty (screen
 * readers skip it) and the manifest's description is kept in `description`
 * for Storybook captions. Pass `{ informative: true }` for the rare picture
 * that carries information the page text does not.
 */
export function painted(key: string, { informative = false }: { informative?: boolean } = {}): SiteImage {
  const entry = entries[key];
  if (!entry) throw new Error(`No illustration "${key}"`);
  const src = asset(entry.src);
  return { ...entry, src, srcSet: srcSetFor(src, entry.width), concept: true, alt: informative ? entry.alt : '', description: entry.alt };
}

/**
 * A picture set in the current look: each photo is swapped for the painted
 * image named for it, and anything without one (a real photograph) is kept.
 */
export function inLook<T extends Record<string, SiteImage>>(photos: T, paintedFor: Partial<Record<keyof T, string>>): Record<keyof T, SiteImage> {
  if (LOOK === 'photo') return photos;
  const swapped = {} as Record<keyof T, SiteImage>;
  for (const key of Object.keys(photos) as (keyof T)[]) {
    const to = paintedFor[key];
    swapped[key] = to ? painted(to) : photos[key];
  }
  return swapped;
}

/** One picture in the current look: the painted image when the look is painted, otherwise the photograph given. */
export const lookImage = (photo: SiteImage, paintedKey: string): SiteImage => (LOOK === 'painted' ? painted(paintedKey) : photo);
