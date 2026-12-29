// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29BookingCounts.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import * as SeoReportStories from '../../seo-report/SeoReport.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 29 · Booking counts corrected/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-29-·-booking-counts-corrected-edits',
  tags: ['in-review'],
} satisfies Meta;

export const BookingBeforeAfterDec29 = {
  ...reshow(SeoChannelsStories, 'BookingBeforeAfterDec29'),
  name: 'Channel blocks · Bookings and calls, before vs after, booking counts corrected (Dec 29)',
  tags: ['in-review'],
};
export const WeeklyVisitsAndBooking = {
  ...reshow(SeoReportStories, 'WeeklyVisitsAndBooking'),
  name: 'Blocks · Visits and clicks to book, week by week (Dec 14)',
  tags: ['in-review'],
};
export const MonthByMonth = { ...reshow(SeoReportStories, 'MonthByMonth'), name: 'Blocks · Month by month (Dec 14)', tags: ['in-review'] };
