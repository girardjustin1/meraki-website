// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec26MorePrices.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 26 · Three more prices match the booking system/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-26-·-three-more-prices-match-the-booking-system-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailBrowTintingPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailBrowTintingPriceDec26'),
  name: 'Service detail · Brow tinting $25 (Dec 26)',
  tags: ['in-review'],
};
export const FamilyHubBrowsTintingPriceDec26 = {
  ...reshow(ServicesStories, 'FamilyHubBrowsTintingPriceDec26'),
  name: 'Family hub · Brows, brow tinting $25 (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailBodyWaxingHalfBackPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailBodyWaxingHalfBackPriceDec26'),
  name: 'Service detail · Body waxing, half back $45 (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailGelRemovalPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailGelRemovalPriceDec26'),
  name: 'Service detail · Polish and trims, gel removal on its own $15 (Dec 26)',
  tags: ['in-review'],
};
