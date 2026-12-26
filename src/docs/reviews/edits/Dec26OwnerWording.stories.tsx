// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec26OwnerWording.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as SectionsStories from '../../../v2/components/sections.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 26 · The owner’s wording, page by page/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-26-·-the-owner-s-wording-page-by-page-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailLashLiftStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailLashLiftStepsDec26'),
  name: 'Service detail · Lash lift, its own steps (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailLashLiftStepsMobileDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailLashLiftStepsMobileDec26'),
  name: 'Service detail · Lash lift, its own steps (Dec 26, mobile)',
  tags: ['in-review'],
};
export const ServiceDetailLashTintStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailLashTintStepsDec26'),
  name: 'Service detail · Lash tint, its own steps (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailGelXStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailGelXStepsDec26'),
  name: 'Service detail · Gel X, what’s included (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailAcrylicStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailAcrylicStepsDec26'),
  name: 'Service detail · Acrylic nails, what’s included (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailAcrylicStepsMobileDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailAcrylicStepsMobileDec26'),
  name: 'Service detail · Acrylic nails, what’s included (Dec 26, mobile)',
  tags: ['in-review'],
};
export const ServiceDetailStructuredGelStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailStructuredGelStepsDec26'),
  name: 'Service detail · Structured gel, what’s included (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailGelApplicationStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailGelApplicationStepsDec26'),
  name: 'Service detail · Gel application, what’s included (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailDipPowderStepsDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailDipPowderStepsDec26'),
  name: 'Service detail · Dip powder, what happens (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailPolishTrimsIntroDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailPolishTrimsIntroDec26'),
  name: 'Service detail · Polish and trims, what’s on the menu (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailJuniorMiniIntroDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailJuniorMiniIntroDec26'),
  name: 'Service detail · Junior and mini, what’s on the menu (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailNailEnhancementsIntroDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailNailEnhancementsIntroDec26'),
  name: 'Service detail · Nail enhancements, what’s on the menu and the builder gel refill time (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailNailEnhancementsIntroMobileDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailNailEnhancementsIntroMobileDec26'),
  name: 'Service detail · Nail enhancements, what’s on the menu and the builder gel refill time (Dec 26, mobile)',
  tags: ['in-review'],
};
export const ServiceDetailPlatinumTimeDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailPlatinumTimeDec26'),
  name: 'Service detail · Platinum HydraFacial, 80 minutes (Dec 26)',
  tags: ['in-review'],
};
export const ServiceDetailDeepBikiniDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailDeepBikiniDec26'),
  name: 'Service detail · Bikini and Brazilian, the deep bikini line (Dec 26)',
  tags: ['in-review'],
};
export const ReviewLineDec26 = { ...reshow(HomeStories, 'ReviewLineDec26'), name: 'Home · 327 Google reviews across both salons (Dec 26)', tags: ['in-review'] };
export const ReviewLineMobileDec26 = {
  ...reshow(HomeStories, 'ReviewLineMobileDec26'),
  name: 'Home · 327 Google reviews across both salons (Dec 26, mobile)',
  tags: ['in-review'],
};
export const FamilyHubLashesReviewLineDec26 = {
  ...reshow(ServicesStories, 'FamilyHubLashesReviewLineDec26'),
  name: 'Family hub · Lashes, 327 reviews across both salons (Dec 26)',
  tags: ['in-review'],
};
export const ServiceHubNailsReviewLineDec26 = {
  ...reshow(ServicesStories, 'ServiceHubNailsReviewLineDec26'),
  name: 'Service hub · Nails, the review line added (Dec 26)',
  tags: ['in-review'],
};
export const FamilyHubFacialsReviewLineDec26 = {
  ...reshow(ServicesStories, 'FamilyHubFacialsReviewLineDec26'),
  name: 'Family hub · Facials, 4.7 from the Lynnfield reviews (Dec 26)',
  tags: ['in-review'],
};
export const FamilyHubHydraFacialsReviewLineDec26 = {
  ...reshow(ServicesStories, 'FamilyHubHydraFacialsReviewLineDec26'),
  name: 'Family hub · HydraFacials, 4.7 from the Lynnfield reviews (Dec 26)',
  tags: ['in-review'],
};
export const FaqsWalkInsBothSalonsDec26 = { ...reshow(CompanyStories, 'FaqsWalkInsBothSalonsDec26'), name: 'FAQs · Walk-ins at both salons (Dec 26)', tags: ['in-review'] };
export const TopicSkinDec26 = { ...reshow(JournalStories, 'TopicSkinDec26'), name: 'Topic · Skin, a new intro (Dec 26)', tags: ['in-review'] };
export const TopicVisitGuidesDec26 = { ...reshow(JournalStories, 'TopicVisitGuidesDec26'), name: 'Topic · Visit guides, a new intro (Dec 26)', tags: ['in-review'] };
export const TopicDescriptionsDec26 = { ...reshow(JournalStories, 'TopicDescriptionsDec26'), name: 'Topics · Google descriptions (Dec 26)', tags: ['in-review'] };
export const WaxSameForEveryAreaDec26 = {
  ...reshow(JournalStories, 'WaxSameForEveryAreaDec26'),
  name: 'Waxing article · Is it the same for every area? (Dec 26)',
  tags: ['in-review'],
};
export const GelArticleDipLampDec26 = {
  ...reshow(JournalStories, 'GelArticleDipLampDec26'),
  name: 'Gel article · Dip powder’s top coat is cured under a lamp (Dec 26)',
  tags: ['in-review'],
};
export const NumberedStepList = { ...reshow(SectionsStories, 'NumberedStepList'), name: 'Sections · NumberedSteps (Dec 26)', tags: ['in-review'] };
