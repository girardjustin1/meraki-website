// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec11Tinting.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 11 · Newburyport tinting/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-11-·-newburyport-tinting-edits',
  tags: ['completed'],
} satisfies Meta;

export const ServiceDetailLashTintingBothDec11 = { ...reshow(ServicesStories, 'ServiceDetailLashTintingBothDec11'), name: 'Service detail · Lash tinting, both salons (Dec 11)', tags: ['completed'] };
export const ServiceDetailBrowTintingBothDec11 = { ...reshow(ServicesStories, 'ServiceDetailBrowTintingBothDec11'), name: 'Service detail · Brow tinting, both salons (Dec 11)', tags: ['completed'] };
export const NewburyportTintingDec11 = { ...reshow(LocationsStories, 'NewburyportTintingDec11'), name: 'Newburyport · Brow and lash tinting (Dec 11)', tags: ['completed'] };
export const NewburyportTintingMobileDec11 = { ...reshow(LocationsStories, 'NewburyportTintingMobileDec11'), name: 'Newburyport · Brow and lash tinting (Dec 11, mobile)', tags: ['completed'] };
export const IndexNewburyportTintingDec11 = { ...reshow(LocationsStories, 'IndexNewburyportTintingDec11'), name: 'Index · Newburyport card, brow tinting (Dec 11)', tags: ['completed'] };
export const FamilyHubLashesTintingDec11 = { ...reshow(ServicesStories, 'FamilyHubLashesTintingDec11'), name: 'Family hub · Lashes, tinting at both salons (Dec 11)', tags: ['completed'] };
export const FamilyHubBrowsTintingDec11 = { ...reshow(ServicesStories, 'FamilyHubBrowsTintingDec11'), name: 'Family hub · Brows, tinting at both salons (Dec 11)', tags: ['completed'] };
export const FamilyHubWaxingTintingDec11 = { ...reshow(ServicesStories, 'FamilyHubWaxingTintingDec11'), name: 'Family hub · Waxing, brow pairing at either salon (Dec 11)', tags: ['completed'] };
export const ServiceDetailLashLiftTintDec11 = { ...reshow(ServicesStories, 'ServiceDetailLashLiftTintDec11'), name: 'Service detail · Lash lift, add a tint at either salon (Dec 11)', tags: ['completed'] };
export const FaqsTintingDec11 = { ...reshow(CompanyStories, 'FaqsTintingDec11'), name: 'FAQs · Brow and lash tinting at both salons (Dec 11)', tags: ['completed'] };
export const AboutTintingDec11 = { ...reshow(CompanyStories, 'AboutTintingDec11'), name: 'About · Newburyport offers brow and lash tinting (Dec 11)', tags: ['completed'] };
