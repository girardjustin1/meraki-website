// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec16CompetitorPrices.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 16 · Competitor prices page/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-16-·-competitor-prices-page-edits',
  tags: ['in-review'],
} satisfies Meta;

export const CompetitorPricesStory = { ...reshow(SeoChannelsStories, 'CompetitorPricesStory'), name: 'Channel blocks · Competitor prices (Dec 16)', tags: ['in-review'] };
export const CompetitorPricesWithoutData = { ...reshow(SeoChannelsStories, 'CompetitorPricesWithoutData'), name: 'Channel blocks · Competitor prices: without the data (Dec 16)', tags: ['in-review'] };
