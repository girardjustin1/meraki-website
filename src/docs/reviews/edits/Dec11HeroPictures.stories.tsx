// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec11HeroPictures.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HomeStories from '../../../v2/templates/Home.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 11 · Hero pictures load first/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-11-·-hero-pictures-load-first-edits',
  tags: ['completed'],
} satisfies Meta;

export const HeroPictureDec11 = { ...reshow(HomeStories, 'HeroPictureDec11'), name: 'Home · Hero picture loads first (Dec 11)', tags: ['completed'] };
export const HeroPictureMobileDec11 = { ...reshow(HomeStories, 'HeroPictureMobileDec11'), name: 'Home · Hero picture loads first (Dec 11, mobile)', tags: ['completed'] };
export const AboutHeroPictureMobileDec11 = { ...reshow(CompanyStories, 'AboutHeroPictureMobileDec11'), name: 'About · Hero picture loads first (Dec 11, mobile)', tags: ['completed'] };
