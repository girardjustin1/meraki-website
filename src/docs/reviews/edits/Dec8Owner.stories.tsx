// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec8Owner.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AboutAndVisitAboutStories from '../../../v2/templates/sizes/AboutAndVisit.About.stories';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 8 · Owner quote/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-8-·-owner-quote-edits',
  tags: ['completed'],
} satisfies Meta;

export const OwnerNoteChosenDec8 = { ...reshow(CompanyStories, 'OwnerNoteChosenDec8'), name: 'About · Owner note, the owner’s own quote (Dec 8)', tags: ['completed'] };
export const OwnerNoteChosenMobileDec8 = { ...reshow(CompanyStories, 'OwnerNoteChosenMobileDec8'), name: 'About · Owner note, the owner’s own quote (Dec 8, mobile)', tags: ['completed'] };
export const Desktop = { ...reshow(AboutAndVisitAboutStories, 'Desktop'), name: 'About · Desktop 1440' };
export const OwnerNoteDraft = { ...reshow(CompanyStories, 'OwnerNoteDraft'), name: 'About · Owner note, draft quote (Nov 24)' };
export const OwnerNoteProduction = { ...reshow(CompanyStories, 'OwnerNoteProduction'), name: 'About · Owner note on the live site (hidden while a draft)' };
