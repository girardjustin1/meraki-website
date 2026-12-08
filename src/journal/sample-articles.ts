import { images } from '../data/images';
import type { ArticleSummary } from './types';

/** Storybook fixtures mirroring src/content/journal. */
export const sampleArticles: ArticleSummary[] = [
  {
    slug: 'gel-dip-or-structured-gel',
    title: 'Gel, dip or structured gel: *which is right for you?*',
    description: 'How the three most-asked-about nail services differ in price, time and finish, and how to choose.',
    category: 'Nails',
    published: '2026-11-03',
    readingMinutes: 5,
    author: 'Meraki Spa',
    image: images.nailsGelDip,
    draft: false,
  },
  {
    slug: 'lash-lift-or-extensions',
    title: 'Lash lift or extensions? *A side-by-side guide.*',
    description: 'A lift curls your own lashes; extensions add length and volume. Here is how to decide.',
    category: 'Lashes & brows',
    published: '2026-11-10',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.lashDetail,
    draft: false,
  },
  {
    slug: 'your-first-hydrafacial',
    title: 'Your first HydraFacial: *what to expect.*',
    description: 'The three HydraFacial tiers, how long each takes, and how to prepare for your visit in Lynnfield.',
    category: 'Skin',
    published: '2026-11-17',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.firstFacial,
    draft: false,
  },
];
