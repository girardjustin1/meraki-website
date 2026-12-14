// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14BookDeepLinks.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AnalyticsStories from '../../../v2/components/Analytics.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · Book buttons straight to the salon/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-book-buttons-straight-to-the-salon-edits',
  tags: ['in-review'],
} satisfies Meta;

export const DeepLinksDec14 = { ...reshow(AnalyticsStories, 'DeepLinksDec14'), name: 'Analytics events · Book buttons straight to the salon (Dec 14)', tags: ['in-review'] };
