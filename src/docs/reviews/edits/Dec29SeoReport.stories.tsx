// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29SeoReport.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoReportStories from '../../seo-report/SeoReport.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 29 · SEO report, week of Dec 21–27/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-29-·-seo-report-week-of-dec-21-27-edits',
  tags: ['in-review'],
} satisfies Meta;

export const WeekInSearchDec29 = {
  ...reshow(SeoReportStories, 'WeekInSearchDec29'),
  name: 'Blocks · Google Search, Christmas week vs the week before (Dec 29)',
  tags: ['in-review'],
};
export const FinishedBookingsDec29 = { ...reshow(SeoReportStories, 'FinishedBookingsDec29'), name: 'Blocks · Finished online bookings, at least (Dec 29)', tags: ['in-review'] };
export const TaggedLinksDec23 = { ...reshow(SeoReportStories, 'TaggedLinksDec23'), name: 'Blocks · Tagged links with visits (Dec 23)', tags: ['in-review'] };
export const BeforeAfterCardsDec29 = {
  ...reshow(SeoReportStories, 'BeforeAfterCardsDec29'),
  name: 'Blocks · Before and after cards, booking counts not rated (Dec 29)',
  tags: ['in-review'],
};
export const LocaloProfileDec23 = { ...reshow(SeoReportStories, 'LocaloProfileDec23'), name: 'Blocks · Google profile checks, Localo (Dec 23)', tags: ['in-review'] };
export const LocaloCompetitorsDec23 = { ...reshow(SeoReportStories, 'LocaloCompetitorsDec23'), name: 'Blocks · Nearby competitors’ moves, Localo (Dec 23)', tags: ['in-review'] };
export const GeoCitiesDec23 = { ...reshow(SeoReportStories, 'GeoCitiesDec23'), name: 'Blocks · Where website visitors are (Dec 23)', tags: ['in-review'] };
export const ThisWeeksQuestionsDec23 = { ...reshow(SeoReportStories, 'ThisWeeksQuestionsDec23'), name: 'Blocks · This week’s long questions (Dec 23)', tags: ['in-review'] };
export const DateNotesDec29 = { ...reshow(SeoReportStories, 'DateNotesDec29'), name: 'Blocks · Notes on parts that keep an earlier date (Dec 29)', tags: ['in-review'] };
