// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec8Photos.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as BookingBookStories from '../../../v2/templates/sizes/Booking.Book.stories';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 8 · Newburyport photos/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-8-·-newburyport-photos-edits',
  tags: ['in-review'],
} satisfies Meta;

export const NewburyportPhotosDec8 = { ...reshow(LocationsStories, 'NewburyportPhotosDec8'), name: 'Newburyport · The salon’s own photos (Dec 8)', tags: ['in-review'] };
export const NewburyportPhotosMobileDec8 = { ...reshow(LocationsStories, 'NewburyportPhotosMobileDec8'), name: 'Newburyport · The salon’s own photos (Dec 8, mobile)', tags: ['in-review'] };
export const IndexNewburyportPhotoDec8 = { ...reshow(LocationsStories, 'IndexNewburyportPhotoDec8'), name: 'Index · Newburyport card, new photo (Dec 8)', tags: ['in-review'] };
export const Desktop = { ...reshow(BookingBookStories, 'Desktop'), name: 'Book · Desktop 1440' };
export const StepInsideNewburyportDec8 = { ...reshow(CompanyStories, 'StepInsideNewburyportDec8'), name: 'About · Step inside, with Newburyport’s photos (Dec 8)', tags: ['in-review'] };
