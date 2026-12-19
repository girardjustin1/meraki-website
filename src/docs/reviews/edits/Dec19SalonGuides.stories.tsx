// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec19SalonGuides.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 19 · Salon pages link to three guides/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-19-·-salon-pages-link-to-three-guides-edits',
  tags: ['in-review'],
} satisfies Meta;

export const LynnfieldGuidesDec19 = { ...reshow(LocationsStories, 'LynnfieldGuidesDec19'), name: 'Lynnfield · Guides from the journal (Dec 19)', tags: ['in-review'] };
export const NewburyportGuidesMobileDec19 = { ...reshow(LocationsStories, 'NewburyportGuidesMobileDec19'), name: 'Newburyport · Guides from the journal (Dec 19, mobile)', tags: ['in-review'] };
