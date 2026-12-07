import { getCollection, type CollectionEntry } from 'astro:content';
import { isArticleLive } from '../config/launch.mjs';
import { images } from '../data/images';
import type { ArticleSummary } from '../journal/types';

export const toSummary = (entry: CollectionEntry<'journal'>): ArticleSummary => ({
  slug: entry.id,
  title: entry.data.title,
  description: entry.data.description,
  category: entry.data.category,
  published: entry.data.published,
  updated: entry.data.updated,
  readingMinutes: entry.data.readingMinutes,
  author: entry.data.author,
  image: images[entry.data.image],
  // Published or not under the JOURNAL_LAUNCH setting (src/config/launch.mjs), not only the frontmatter flag.
  draft: !isArticleLive(entry.id, entry.data.draft),
});

/** Newest first, drafts included. Article pages build for every one; unpublished ones are noindex. */
export async function getArticles() {
  const entries = await getCollection('journal');
  return entries.sort((a, b) => b.data.published.localeCompare(a.data.published));
}

/** Published articles only, newest first. Use for every list or row that links to articles. */
export async function getLiveArticles() {
  return (await getArticles()).map(toSummary).filter((a) => !a.draft);
}
