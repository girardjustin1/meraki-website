import type { SiteImage } from '../data/images';

export const journalCategories = ['Nails', 'Lashes & brows', 'Skin', 'Waxing', 'Visit guides'] as const;
export type JournalCategory = (typeof journalCategories)[number];

/** What a card or listing needs. Astro maps content-collection entries to this. */
export interface ArticleSummary {
  slug: string;
  title: string;
  description: string;
  category: JournalCategory;
  published: string;
  updated?: string;
  readingMinutes: number;
  author: string;
  image: SiteImage;
  draft?: boolean;
}

export const topicSlug = (c: string) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');
