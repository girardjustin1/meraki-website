// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec9Attribution.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AnalyticsStories from '../../../v2/components/Analytics.stories';
import * as BookingBookStories from '../../../v2/templates/sizes/Booking.Book.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 9 · Campaign tracking/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-9-·-campaign-tracking-edits',
  tags: ['completed'],
} satisfies Meta;

export const CampaignTagsDec9 = { ...reshow(AnalyticsStories, 'CampaignTagsDec9'), name: 'Analytics events · Campaign tags on book and phone clicks (Dec 9)', tags: ['completed'] };
export const Desktop = { ...reshow(BookingBookStories, 'Desktop'), name: 'Book · Desktop 1440' };
