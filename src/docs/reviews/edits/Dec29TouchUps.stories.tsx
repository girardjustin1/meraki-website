// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29TouchUps.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 29 · Five-day touch-ups/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-29-·-five-day-touch-ups-edits',
  tags: ['in-review'],
} satisfies Meta;

export const PoliciesTouchUpsDec29 = { ...reshow(CompanyStories, 'PoliciesTouchUpsDec29'), name: 'Spa policies · Gel touch-ups within 5 days (Dec 29)', tags: ['in-review'] };
export const PoliciesTouchUpsMobileDec29 = {
  ...reshow(CompanyStories, 'PoliciesTouchUpsMobileDec29'),
  name: 'Spa policies · Gel touch-ups within 5 days (Dec 29, mobile)',
  tags: ['in-review'],
};
export const FaqsTouchUpsDec29 = { ...reshow(CompanyStories, 'FaqsTouchUpsDec29'), name: 'FAQs · Gel touch-ups within 5 days (Dec 29)', tags: ['in-review'] };
export const LynnfieldTouchUpsDec29 = { ...reshow(LocationsStories, 'LynnfieldTouchUpsDec29'), name: 'Lynnfield · Gel touch-ups within 5 days (Dec 29)', tags: ['in-review'] };
export const AftercareTouchUpsDec29 = {
  ...reshow(JournalStories, 'AftercareTouchUpsDec29'),
  name: 'Gel aftercare article · Touch-ups within five days (Dec 29)',
  tags: ['in-review'],
};
