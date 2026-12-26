// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec26PhoneFit.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 26 · Nail pages that fit a phone/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-26-·-nail-pages-that-fit-a-phone-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailPhoneFitPolishDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailPhoneFitPolishDec26'),
  name: 'Service detail · Polish and trims fits a phone (Dec 26, mobile)',
  tags: ['in-review'],
};
export const ServiceDetailPhoneFitCombosDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailPhoneFitCombosDec26'),
  name: 'Service detail · Combinations fits a phone (Dec 26, mobile)',
  tags: ['in-review'],
};
export const ServiceDetailPhoneFitGelXDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailPhoneFitGelXDec26'),
  name: 'Service detail · Gel X fits a phone (Dec 26, mobile)',
  tags: ['in-review'],
};
