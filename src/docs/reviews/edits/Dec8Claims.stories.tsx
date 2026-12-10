// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec8Claims.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 8 · Answers without claims/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-8-·-answers-without-claims-edits',
  tags: ['in-review'],
} satisfies Meta;

export const FamilyHubFacialsClaimsDec8 = { ...reshow(ServicesStories, 'FamilyHubFacialsClaimsDec8'), name: 'Family hub · Facials, answers without unsupported claims (Dec 8)', tags: ['in-review'] };
export const FamilyHubHydraFacialsClaimsDec8 = { ...reshow(ServicesStories, 'FamilyHubHydraFacialsClaimsDec8'), name: 'Family hub · HydraFacials, answers without unsupported claims (Dec 8)', tags: ['in-review'] };
export const FamilyHubWaxingClaimsDec8 = { ...reshow(ServicesStories, 'FamilyHubWaxingClaimsDec8'), name: 'Family hub · Waxing, answers without unsupported claims (Dec 8)', tags: ['in-review'] };
export const FaqsAutoclaveDec8 = { ...reshow(CompanyStories, 'FaqsAutoclaveDec8'), name: 'FAQs · Tools answer, medical-grade autoclave (Dec 8)', tags: ['in-review'] };
export const PoliciesSanitationDec8 = { ...reshow(CompanyStories, 'PoliciesSanitationDec8'), name: 'Spa policies · Four sanitation points (Dec 8)', tags: ['in-review'] };
export const ServiceHubNailsThreePointsDec8 = { ...reshow(ServicesStories, 'ServiceHubNailsThreePointsDec8'), name: 'Service hub · Nails, three points we hold ourselves to (Dec 8)', tags: ['in-review'] };
export const AboutFiveAmenitiesDec8 = { ...reshow(CompanyStories, 'AboutFiveAmenitiesDec8'), name: 'About · Step inside, five amenities (Dec 8)', tags: ['in-review'] };
