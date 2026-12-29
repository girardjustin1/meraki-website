// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec28SearchesToPages.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 28 · Searches to pages/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-28-·-searches-to-pages-edits',
  tags: ['in-review'],
} satisfies Meta;

export const SearchesToPagesDec28 = { ...reshow(SeoChannelsStories, 'SearchesToPagesDec28'), name: 'Channel blocks · Searches to pages (Dec 28)', tags: ['in-review'] };
