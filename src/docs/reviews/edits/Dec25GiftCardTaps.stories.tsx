// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec25GiftCardTaps.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AnalyticsStories from '../../../v2/components/Analytics.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 25 · Gift card taps/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-25-·-gift-card-taps-edits',
  tags: ['in-review'],
} satisfies Meta;

export const GiftCardTapsDec25 = { ...reshow(AnalyticsStories, 'GiftCardTapsDec25'), name: 'Gift card taps · Counted on their own (Dec 25)', tags: ['in-review'] };
export const Events = { ...reshow(AnalyticsStories, 'Events'), name: 'Analytics events · Events' };
