// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec11Legal.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AboutAndVisitPrivacyStories from '../../../v2/templates/sizes/AboutAndVisit.Privacy.stories';
import * as AboutAndVisitTermsStories from '../../../v2/templates/sizes/AboutAndVisit.Terms.stories';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 11 · Privacy and terms/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-11-·-privacy-and-terms-edits',
  tags: ['in-review'],
} satisfies Meta;

export const Desktop = { ...reshow(AboutAndVisitPrivacyStories, 'Desktop'), name: 'Privacy · Desktop 1440' };
export const Mobile = { ...reshow(AboutAndVisitPrivacyStories, 'Mobile'), name: 'Privacy · Mobile 390' };
export const PrivacyDec11 = { ...reshow(CompanyStories, 'PrivacyDec11'), name: 'About & visit · Privacy Policy (Dec 11)', tags: ['in-review'] };
export const AboutAndVisitTermsStoriesDesktop = { ...reshow(AboutAndVisitTermsStories, 'Desktop'), name: 'Terms · Desktop 1440' };
export const AboutAndVisitTermsStoriesMobile = { ...reshow(AboutAndVisitTermsStories, 'Mobile'), name: 'Terms · Mobile 390' };
export const TermsDec11 = { ...reshow(CompanyStories, 'TermsDec11'), name: 'About & visit · Terms of Use (Dec 11)', tags: ['in-review'] };
export const FooterLegalRowDec11 = { ...reshow(ShellV2Stories, 'FooterLegalRowDec11'), name: 'Footer · Privacy, Terms and Spa policies (Dec 11)', tags: ['in-review'] };
export const SitemapLegalDec11 = { ...reshow(CompanyStories, 'SitemapLegalDec11'), name: 'Sitemap · Legal group, Privacy Policy and Terms of Use (Dec 11)', tags: ['in-review'] };
export const PrivacyDateSetDec11 = { ...reshow(CompanyStories, 'PrivacyDateSetDec11'), name: 'About & visit · Privacy Policy, effective date set (sample date, Dec 11)', tags: ['in-review'] };
