// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec31HomePhoto.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as HomeStories from '../../../v2/templates/Home.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 31 · Home page photo/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-31-·-home-page-photo-edits',
  tags: ['completed'],
} satisfies Meta;

export const SearchPhotoDec31 = { ...reshow(HomeStories, 'SearchPhotoDec31'), name: 'Home · Photo for search and shared links (Dec 31)', tags: ['completed'] };
export const SalonPhotoDec31 = { ...reshow(HomeStories, 'SalonPhotoDec31'), name: 'Home · Salon photo beside The Meraki difference (Dec 31)', tags: ['completed'] };
export const SalonPhotoMobileDec31 = {
  ...reshow(HomeStories, 'SalonPhotoMobileDec31'),
  name: 'Home · Salon photo beside The Meraki difference (Dec 31, mobile)',
  tags: ['completed'],
};
export const PhotoBandDec31 = { ...reshow(HomeStories, 'PhotoBandDec31'), name: 'Option · Salon photo under the hero (Dec 31)', tags: ['!completed', 'on-hold'] };
export const PhotoBandMobileDec31 = {
  ...reshow(HomeStories, 'PhotoBandMobileDec31'),
  name: 'Option · Salon photo under the hero (Dec 31, mobile)',
  tags: ['!completed', 'on-hold'],
};
