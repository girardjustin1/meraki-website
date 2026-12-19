// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec19BeforeAfter.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 19 · Bookings and calls, before vs after/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-19-·-bookings-and-calls-before-vs-after-edits',
  tags: ['in-review'],
} satisfies Meta;

export const BookingBeforeAfterDec19 = { ...reshow(SeoChannelsStories, 'BookingBeforeAfterDec19'), name: 'Channel blocks · Bookings and calls, before vs after (Dec 19)', tags: ['in-review'] };
export const MeevoBookingsDec19 = { ...reshow(SeoChannelsStories, 'MeevoBookingsDec19'), name: 'Channel blocks · Appointments booked online, from Meevo (Dec 19)', tags: ['in-review'] };
