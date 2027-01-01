// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Jan1PhoneBarHero.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Jan 1 · Phone bar after the hero/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-jan-1-·-phone-bar-after-the-hero-edits',
  tags: ['completed'],
} satisfies Meta;

export const BarAfterHeroJan1 = { ...reshow(HomeStories, 'BarAfterHeroJan1'), name: 'Home · Phone bar waits for the hero (Jan 1, mobile)', tags: ['completed'] };
export const BarAfterHeroScrolledJan1 = { ...reshow(HomeStories, 'BarAfterHeroScrolledJan1'), name: 'Home · Phone bar, past the hero (Jan 1, mobile)', tags: ['completed'] };
export const LocationsStoriesBarAfterHeroJan1 = { ...reshow(LocationsStories, 'BarAfterHeroJan1'), name: 'Lynnfield · Phone bar waits for the hero (Jan 1, mobile)', tags: ['completed'] };
