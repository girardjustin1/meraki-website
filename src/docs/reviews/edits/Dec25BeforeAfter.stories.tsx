// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec25BeforeAfter.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 25 · Before vs after, to Dec 23/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-25-·-before-vs-after-to-dec-23-edits',
  tags: ['in-review'],
} satisfies Meta;

export const BookingBeforeAfterDec25 = {
  ...reshow(SeoChannelsStories, 'BookingBeforeAfterDec25'),
  name: 'Channel blocks · Bookings and calls, before vs after, to Dec 23 (Dec 25)',
  tags: ['in-review'],
};
