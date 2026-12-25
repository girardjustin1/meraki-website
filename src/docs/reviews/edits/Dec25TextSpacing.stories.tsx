// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec25TextSpacing.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as UiStories from '../../../v2/components/ui.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 25 · Words that ran together/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-25-·-words-that-ran-together-edits',
  tags: ['in-review'],
} satisfies Meta;

export const SeparateWordsDec25 = { ...reshow(UiStories, 'SeparateWordsDec25'), name: 'Buttons, links and stars · Read as separate words (Dec 25)', tags: ['in-review'] };
export const NeighborSpacingDec25 = {
  ...reshow(HomeStories, 'NeighborSpacingDec25'),
  name: 'Home · Tiles, buttons and phone numbers read as separate words (Dec 25)',
  tags: ['in-review'],
};
export const LynnfieldSpacingDec25 = {
  ...reshow(LocationsStories, 'LynnfieldSpacingDec25'),
  name: 'Lynnfield · Address, phone and prices read as separate words (Dec 25)',
  tags: ['in-review'],
};
