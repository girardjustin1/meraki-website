// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29ServiceList.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 29 · HydraFacial tiers and junior times/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-29-·-hydrafacial-tiers-and-junior-times-edits',
  tags: ['in-review'],
} satisfies Meta;

export const FamilyHubHydraFacialsTwoTiersDec29 = {
  ...reshow(ServicesStories, 'FamilyHubHydraFacialsTwoTiersDec29'),
  name: 'Family hub · HydraFacials, two tiers (Dec 29)',
  tags: ['in-review'],
};
export const FamilyHubHydraFacialsTwoTiersMobileDec29 = {
  ...reshow(ServicesStories, 'FamilyHubHydraFacialsTwoTiersMobileDec29'),
  name: 'Family hub · HydraFacials, two tiers (Dec 29, mobile)',
  tags: ['in-review'],
};
export const ServicesIndexTwoTiersDec29 = {
  ...reshow(ServicesStories, 'ServicesIndexTwoTiersDec29'),
  name: 'Services index · HydraFacials, two tiers (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailPlatinumTwoTiersDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailPlatinumTwoTiersDec29'),
  name: 'Service detail · Platinum HydraFacial, the fuller of two (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailJuniorMiniTimesDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailJuniorMiniTimesDec29'),
  name: 'Service detail · Junior and mini, three times added (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailJuniorMiniTimesMobileDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailJuniorMiniTimesMobileDec29'),
  name: 'Service detail · Junior and mini, three times added (Dec 29, mobile)',
  tags: ['in-review'],
};
