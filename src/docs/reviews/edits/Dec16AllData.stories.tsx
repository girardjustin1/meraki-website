// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec16AllData.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import * as SeoReportStories from '../../seo-report/SeoReport.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 16 · All SEO numbers and prices in the library/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-16-·-all-seo-numbers-and-prices-in-the-library-edits',
  tags: ['in-review'],
} satisfies Meta;

export const BeforeAndAfter = { ...reshow(SeoReportStories, 'BeforeAndAfter'), name: 'Blocks · Before and after (Dec 14)', tags: ['in-review'] };
export const WeeklyVisitsAndBooking = { ...reshow(SeoReportStories, 'WeeklyVisitsAndBooking'), name: 'Blocks · Visits and clicks to book, week by week (Dec 14)', tags: ['in-review'] };
export const BookAndCall = { ...reshow(SeoReportStories, 'BookAndCall'), name: 'Blocks · Book and call clicks (Dec 14)', tags: ['in-review'] };
export const CompetitorPricesStory = { ...reshow(SeoChannelsStories, 'CompetitorPricesStory'), name: 'Channel blocks · Competitor prices (Dec 16)', tags: ['in-review'] };
