// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec23SeoWeekly.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoReportStories from '../../seo-report/SeoReport.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 23 · SEO report, week of Dec 14–20/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-23-·-seo-report-week-of-dec-14-20-edits',
  tags: ['in-review'],
} satisfies Meta;

export const WeekInSearchDec23 = { ...reshow(SeoReportStories, 'WeekInSearchDec23'), name: 'Blocks · Google Search this week vs last (Dec 23)', tags: ['in-review'] };
export const MeevoBookingsLineDec23 = {
  ...reshow(SeoReportStories, 'MeevoBookingsLineDec23'),
  name: 'Blocks · Bookings finished in Meevo, own line (Dec 23)',
  tags: ['in-review'],
};
export const TaggedLinksDec23 = { ...reshow(SeoReportStories, 'TaggedLinksDec23'), name: 'Blocks · Tagged links with visits (Dec 23)', tags: ['in-review'] };
export const LaunchWeekBeforeAfterDec23 = {
  ...reshow(SeoReportStories, 'LaunchWeekBeforeAfterDec23'),
  name: 'Blocks · A typical week before launch vs after, website only (Dec 23)',
  tags: ['in-review'],
};
export const LocaloMapsLynnfieldDec23 = { ...reshow(SeoReportStories, 'LocaloMapsLynnfieldDec23'), name: 'Blocks · Localo maps, Lynnfield (Dec 23)', tags: ['in-review'] };
export const LocaloMapsNewburyportDec23 = { ...reshow(SeoReportStories, 'LocaloMapsNewburyportDec23'), name: 'Blocks · Localo maps, Newburyport (Dec 23)', tags: ['in-review'] };
export const LocaloProfileDec23 = { ...reshow(SeoReportStories, 'LocaloProfileDec23'), name: 'Blocks · Google profile checks, Localo (Dec 23)', tags: ['in-review'] };
export const LocaloCompetitorsDec23 = { ...reshow(SeoReportStories, 'LocaloCompetitorsDec23'), name: 'Blocks · Nearby competitors’ moves, Localo (Dec 23)', tags: ['in-review'] };
export const LocalFalconLatestScanDec14 = {
  ...reshow(SeoReportStories, 'LocalFalconLatestScanDec14'),
  name: 'Blocks · Local Falcon maps, latest scan Dec 14 (Dec 23)',
  tags: ['in-review'],
};
export const GeoCitiesDec23 = { ...reshow(SeoReportStories, 'GeoCitiesDec23'), name: 'Blocks · Where website visitors are (Dec 23)', tags: ['in-review'] };
export const ThisWeeksQuestionsDec23 = { ...reshow(SeoReportStories, 'ThisWeeksQuestionsDec23'), name: 'Blocks · This week’s long questions (Dec 23)', tags: ['in-review'] };
export const WeeklyBlocksPhoneDec23 = { ...reshow(SeoReportStories, 'WeeklyBlocksPhoneDec23'), name: 'Blocks · Weekly update blocks, phone (Dec 23)', tags: ['in-review'] };
export const WeeklyBlocksWithoutDataDec23 = {
  ...reshow(SeoReportStories, 'WeeklyBlocksWithoutDataDec23'),
  name: 'Blocks · Weekly update blocks without the data (Dec 23)',
  tags: ['in-review'],
};
