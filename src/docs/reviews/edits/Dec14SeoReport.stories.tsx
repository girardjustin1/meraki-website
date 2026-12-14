// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14SeoReport.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoReportStories from '../../seo-report/SeoReport.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · SEO progress report/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-seo-progress-report-edits',
  tags: ['in-review'],
} satisfies Meta;

export const BeforeAndAfter = { ...reshow(SeoReportStories, 'BeforeAndAfter'), name: 'Blocks · Before and after (Dec 14)', tags: ['in-review'] };
export const WeeklyClicks = { ...reshow(SeoReportStories, 'WeeklyClicks'), name: 'Blocks · Clicks from Google, week by week (Dec 14)', tags: ['in-review'] };
export const WeeklyShown = { ...reshow(SeoReportStories, 'WeeklyShown'), name: 'Blocks · Times shown on Google, week by week (Dec 14)', tags: ['in-review'] };
export const WeeklyVisitsAndBooking = { ...reshow(SeoReportStories, 'WeeklyVisitsAndBooking'), name: 'Blocks · Visits and clicks to book, week by week (Dec 14)', tags: ['in-review'] };
export const MonthByMonth = { ...reshow(SeoReportStories, 'MonthByMonth'), name: 'Blocks · Month by month (Dec 14)', tags: ['in-review'] };
export const Searches = { ...reshow(SeoReportStories, 'Searches'), name: 'Blocks · Where the site shows on Google, search by search (Dec 14)', tags: ['in-review'] };
export const Maps = { ...reshow(SeoReportStories, 'Maps'), name: 'Blocks · On Google Maps, near each salon (Dec 14)', tags: ['in-review'] };
export const WithoutData = { ...reshow(SeoReportStories, 'WithoutData'), name: 'Blocks · Without the data: the published library (Dec 14)', tags: ['in-review'] };
