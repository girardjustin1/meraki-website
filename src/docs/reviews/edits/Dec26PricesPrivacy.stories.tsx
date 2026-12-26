// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec26PricesPrivacy.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 26 · Two prices and a privacy line/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-26-·-two-prices-and-a-privacy-line-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailFacialWaxingPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailFacialWaxingPriceDec26'),
  name: 'Service detail · Facial waxing, brow waxing $20 (Dec 26)',
  tags: ['in-review'],
};
export const FamilyHubWaxingPriceDec26 = { ...reshow(ServicesStories, 'FamilyHubWaxingPriceDec26'), name: 'Family hub · Waxing, brow waxing $20 (Dec 26)', tags: ['in-review'] };
export const FamilyHubBrowsWaxPriceDec26 = {
  ...reshow(ServicesStories, 'FamilyHubBrowsWaxPriceDec26'),
  name: 'Family hub · Brows, the answer that names the brow waxing price (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailLiquidGelPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailLiquidGelPriceDec26'),
  name: 'Service detail · Additional nail enhancements, Liquid Gel full set $90 (Dec 26)',
  tags: ['in-review'],
};
export const PrivacyBookOrCallDec26 = {
  ...reshow(CompanyStories, 'PrivacyBookOrCallDec26'),
  name: 'Privacy Policy · When you click to book or call (Dec 26)',
  tags: ['in-review'],
};
