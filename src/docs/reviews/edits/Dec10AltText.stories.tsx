// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec10AltText.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SectionsStories from '../../../v2/components/sections.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 10 · Photo descriptions/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-10-·-photo-descriptions-edits',
  tags: ['completed'],
} satisfies Meta;

export const ServiceHubNails = { ...reshow(ServicesStories, 'ServiceHubNails'), name: 'Service hub · Nails' };
export const ServiceHubNailsMobile = { ...reshow(ServicesStories, 'ServiceHubNailsMobile'), name: 'Service hub · Nails · Mobile' };
export const HeroRealPhotosAltDec10 = { ...reshow(SectionsStories, 'HeroRealPhotosAltDec10'), name: 'HeroV2 · real photos keep their alt text (Dec 10)', tags: ['completed'] };
export const HeroRealPhotosAltMobileDec10 = { ...reshow(SectionsStories, 'HeroRealPhotosAltMobileDec10'), name: 'HeroV2 · real photos keep their alt text (Dec 10, mobile)', tags: ['completed'] };
export const HeroMobile = { ...reshow(SectionsStories, 'HeroMobile'), name: 'Sections · HeroV2 (mobile)' };
