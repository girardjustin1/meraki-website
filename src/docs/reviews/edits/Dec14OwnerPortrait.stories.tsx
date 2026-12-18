// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14OwnerPortrait.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · Owner portrait/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-owner-portrait-edits',
  tags: ['in-review'],
} satisfies Meta;

export const AboutOwnerPortraitDec18 = { ...reshow(CompanyStories, 'AboutOwnerPortraitDec18'), name: 'About · Her photo on the About page (Dec 18)', tags: ['in-review'] };
export const OwnerInitialsBeforeDec14 = { ...reshow(CompanyStories, 'OwnerInitialsBeforeDec14'), name: 'About · Owner note, before: initials (Dec 14)', tags: ['in-review'] };
export const OwnerPortraitDec14 = { ...reshow(CompanyStories, 'OwnerPortraitDec14'), name: 'About · Owner note, her portrait (Dec 14)', tags: ['in-review'] };
export const OwnerPortraitMobileDec14 = { ...reshow(CompanyStories, 'OwnerPortraitMobileDec14'), name: 'About · Owner note, her portrait (Dec 14, mobile)', tags: ['in-review'] };
export const OwnerPortraitSizesDec14 = { ...reshow(CompanyStories, 'OwnerPortraitSizesDec14'), name: 'About · Owner note, her portrait (Dec 14, three widths)', tags: ['in-review'] };
export const About = { ...reshow(CompanyStories, 'About'), name: 'About & visit · About' };
export const AboutMobile = { ...reshow(CompanyStories, 'AboutMobile'), name: 'About & visit · About (mobile)' };
export const OwnerNoteChosenDec8 = { ...reshow(CompanyStories, 'OwnerNoteChosenDec8'), name: 'About · Owner note, the owner’s own quote (Dec 8)', tags: ['!in-review', 'completed'] };
export const OwnerTitleDec9 = { ...reshow(CompanyStories, 'OwnerTitleDec9'), name: 'About · Owner note, Founder and CEO (Dec 9)', tags: ['!in-review', 'completed'] };
export const OwnerPortraitZoomOptionsDec14 = { ...reshow(CompanyStories, 'OwnerPortraitZoomOptionsDec14'), name: 'About · Owner portrait, zoom-out options (Dec 14)', tags: ['in-review'] };
export const OwnerPortraitZoomOptionsMobileDec14 = { ...reshow(CompanyStories, 'OwnerPortraitZoomOptionsMobileDec14'), name: 'About · Owner portrait, zoom-out options (Dec 14, mobile)', tags: ['in-review'] };
export const OwnerPortraitFirstVsChosenDec14 = { ...reshow(CompanyStories, 'OwnerPortraitFirstVsChosenDec14'), name: 'About · Owner note, 2:3 first vs 3:4 chosen (Dec 14)', tags: ['in-review'] };
export const AboutOwnerPortraitMobileDec18 = { ...reshow(CompanyStories, 'AboutOwnerPortraitMobileDec18'), name: 'About · Her photo on the About page (Dec 18, mobile)', tags: ['in-review'] };
