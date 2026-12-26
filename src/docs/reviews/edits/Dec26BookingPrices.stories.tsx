// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec26BookingPrices.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 26 · Three prices match the booking system/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-26-·-three-prices-match-the-booking-system-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailStructuredGelRefillPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailStructuredGelRefillPriceDec26'),
  name: 'Service detail · Structured gel, refill $70 (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailDipPowderFillPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailDipPowderFillPriceDec26'),
  name: 'Service detail · Dip powder, fill $65 (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailBrowLaminationPriceDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailBrowLaminationPriceDec26'),
  name: 'Service detail · Brow lamination $80 (Dec 26)',
  tags: ['in-review'],
};
export const FamilyHubBrowsLaminationPriceDec26 = {
  ...reshow(ServicesStories, 'FamilyHubBrowsLaminationPriceDec26'),
  name: 'Family hub · Brows, brow lamination $80 (Dec 26)',
  tags: ['in-review'],
};
