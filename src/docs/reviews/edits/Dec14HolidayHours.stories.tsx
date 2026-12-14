// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14HolidayHours.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · Holiday hours for search engines/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-holiday-hours-for-search-engines-edits',
  tags: ['in-review'],
} satisfies Meta;

export const HolidayHoursSchemaDec14 = { ...reshow(LocationsStories, 'HolidayHoursSchemaDec14'), name: 'Locations · Holiday hours in the search-engine data (Dec 14)', tags: ['in-review'] };
export const PriceBandSchemaDec14 = { ...reshow(LocationsStories, 'PriceBandSchemaDec14'), name: 'Locations · Price band in the search-engine data (Dec 14)', tags: ['in-review'] };
