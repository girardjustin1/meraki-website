import { images } from '../../data/images';
import type { ArticleSummary } from '../../journal/types';

/** Storybook fixtures mirroring the seven articles in src/content/journal, newest first. All seven are published: six on Dec 6, 2026 and the HydraFacial article on Dec 8. */
export const liveSampleArticles = () => sampleArticlesV2.filter((a) => !a.draft);

/** Every article, drafts included. */
export const sampleArticlesV2: ArticleSummary[] = [
  {
    slug: 'your-first-hydrafacial',
    title: 'Your first HydraFacial: *what to expect.*',
    description: 'The three HydraFacial tiers at Meraki Lynnfield, how long each takes, and how to get ready for your visit.',
    category: 'Skin',
    published: '2026-11-17',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.firstFacial,
    draft: false,
  },
  {
    slug: 'your-first-visit-to-meraki-spa',
    title: 'Your first visit to Meraki Spa: *what to expect*',
    description: 'What happens at your first Meraki Spa appointment? Which salon to choose, when to arrive, what to bring, and how payment and gratuity work.',
    category: 'Visit guides',
    published: '2026-11-15',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.reception,
    draft: false,
  },
  {
    slug: 'how-long-should-hair-be-before-waxing',
    title: 'How long should hair be *before waxing?*',
    description: 'How long should hair be before a wax? About a quarter of an inch. How many weeks that takes, what to do if it is too short or too long, and how to prepare.',
    category: 'Waxing',
    published: '2026-11-12',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.waxingStillLife,
    draft: false,
  },
  {
    slug: 'lash-lift-or-extensions',
    title: 'Lash lift or extensions? *A side-by-side guide.*',
    description: 'A lift curls your own lashes; extensions add length and fullness. Compare price, time and upkeep to choose.',
    category: 'Lashes & brows',
    published: '2026-11-10',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.lashDetail,
    draft: false,
  },
  {
    slug: 'lash-extension-aftercare',
    title: 'Lash extension aftercare: *the first 48 hours*',
    description: 'What should you do, and avoid, in the first 48 hours after lash extensions? A simple routine to help your set last until your refill.',
    category: 'Lashes & brows',
    published: '2026-11-08',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.lashEditorial,
    draft: false,
  },
  {
    slug: 'gel-manicure-aftercare',
    title: 'Gel manicure aftercare: *how to make it last*',
    description: 'How do you keep a gel manicure glossy and chip-free at home? The daily habits that help, what to avoid, and when to book your next visit.',
    category: 'Nails',
    published: '2026-11-06',
    readingMinutes: 4,
    author: 'Meraki Spa',
    image: images.nailCare,
    draft: false,
  },
  {
    slug: 'gel-dip-or-structured-gel',
    title: 'Gel, dip or structured gel: *which is right for you?*',
    description: 'How the three most-asked-about nail services differ in price, application and what they are best for, and how to choose.',
    category: 'Nails',
    published: '2026-11-03',
    readingMinutes: 5,
    author: 'Meraki Spa',
    image: images.nailsGelDip,
    draft: false,
  },
];

export const sampleArticle = (slug: string) => sampleArticlesV2.find((a) => a.slug === slug)!;
