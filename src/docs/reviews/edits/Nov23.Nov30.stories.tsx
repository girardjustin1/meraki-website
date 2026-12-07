// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov23.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories the round's page cites under its Nov 30 headings, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 23 · Launch readiness/Edits/Nov 30',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-23-·-launch-readiness-edits-nov-30',
  tags: ['completed'],
} satisfies Meta;

export const ServiceDetailAcrylicNov30 = { ...reshow(ServicesStories, 'ServiceDetailAcrylicNov30'), name: 'Service detail · Acrylic nails, prices confirmed (Nov 30)' };
export const ServiceHubNailsNov30 = { ...reshow(ServicesStories, 'ServiceHubNailsNov30'), name: 'Service hub · Nails, acrylic prices and add-ons apart (Nov 30)' };
export const ServiceDetailAcrylicDraftNov30 = { ...reshow(ServicesStories, 'ServiceDetailAcrylicDraftNov30'), name: 'Service detail · Acrylic nails, draft copy for approval (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const LynnfieldParkingNov30 = { ...reshow(LocationsStories, 'LynnfieldParkingNov30'), name: 'Lynnfield · Free parking, Route 1 South (Nov 30)' };
export const Policies = { ...reshow(CompanyStories, 'Policies'), name: 'About & visit · Spa policies' };
export const DraftBrazilianNov30 = { ...reshow(ServicesStories, 'DraftBrazilianNov30'), name: 'Draft copy · Bikini & Brazilian waxing (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftGelXNov30 = { ...reshow(ServicesStories, 'DraftGelXNov30'), name: 'Draft copy · Gel X (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftDipNov30 = { ...reshow(ServicesStories, 'DraftDipNov30'), name: 'Draft copy · Dip powder (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftClassicLashNov30 = { ...reshow(ServicesStories, 'DraftClassicLashNov30'), name: 'Draft copy · Classic lash extensions (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftLightVolumeNov30 = { ...reshow(ServicesStories, 'DraftLightVolumeNov30'), name: 'Draft copy · Light volume lashes, linked to classic and Russian (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftRussianVolumeNov30 = { ...reshow(ServicesStories, 'DraftRussianVolumeNov30'), name: 'Draft copy · Russian volume lashes, linked to classic (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftLashLiftNov30 = { ...reshow(ServicesStories, 'DraftLashLiftNov30'), name: 'Draft copy · ElleeBana lash lift (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftBrowLaminationNov30 = { ...reshow(ServicesStories, 'DraftBrowLaminationNov30'), name: 'Draft copy · Brow lamination (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const ServiceDetailGelXTimeNov30 = { ...reshow(ServicesStories, 'ServiceDetailGelXTimeNov30'), name: 'Service detail · Gel X, 45 min to 1 hr (Nov 30)' };
export const ServiceDetailStructuredGelTimeNov30 = { ...reshow(ServicesStories, 'ServiceDetailStructuredGelTimeNov30'), name: 'Service detail · Structured gel, 45 min to 1 hr (Nov 30)' };
export const ServiceDetailGelManicureNov30 = { ...reshow(ServicesStories, 'ServiceDetailGelManicureNov30'), name: 'Service detail · Gel manicure & pedicure, gel pedicure $65 (Nov 30)' };
export const ServiceDetailGelApplicationNov30 = { ...reshow(ServicesStories, 'ServiceDetailGelApplicationNov30'), name: 'Service detail · Gel application, not a gel manicure (Nov 30)' };
export const FamilyHubAddOnsNov30 = { ...reshow(ServicesStories, 'FamilyHubAddOnsNov30'), name: 'Family hub · Add-ons, nail finishes and art moved here (Nov 30)' };
export const NailsTileNov30 = { ...reshow(HomeStories, 'NailsTileNov30'), name: 'Home · Nails tile from $25, now on the site (Nov 30)' };
export const Newburyport = { ...reshow(LocationsStories, 'Newburyport'), name: 'Locations · Newburyport' };
export const NewburyportParkingNov30 = { ...reshow(LocationsStories, 'NewburyportParkingNov30'), name: 'Newburyport · Parking in the plaza (Nov 30)' };
export const ServiceDetailCombinationsNov30 = { ...reshow(ServicesStories, 'ServiceDetailCombinationsNov30'), name: 'Service detail · Combinations, what each includes (Nov 30)' };
export const FamilyHubMassageNov30 = { ...reshow(ServicesStories, 'FamilyHubMassageNov30'), name: 'Family hub · Massage, no prices until January (Nov 30)' };
export const LynnfieldReviewsNoStaffNov30 = { ...reshow(LocationsStories, 'LynnfieldReviewsNoStaffNov30'), name: 'Lynnfield · Reviews that name no staff (Nov 30)' };
export const NewburyportReviewsNoStaffNov30 = { ...reshow(LocationsStories, 'NewburyportReviewsNoStaffNov30'), name: 'Newburyport · Reviews that name no staff (Nov 30)' };
export const HomeReviewsNoStaffNov30 = { ...reshow(HomeStories, 'HomeReviewsNoStaffNov30'), name: 'Home · Reviews that name no staff (Nov 30)' };
