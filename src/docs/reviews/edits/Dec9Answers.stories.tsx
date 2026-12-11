// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec9Answers.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 9 · Answers from the owner/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-9-·-answers-from-the-owner-edits',
  tags: ['completed'],
} satisfies Meta;

export const LynnfieldHolidayHoursDec9 = { ...reshow(LocationsStories, 'LynnfieldHolidayHoursDec9'), name: 'Lynnfield · Holiday hours (Dec 9)', tags: ['completed'] };
export const NewburyportHolidayHoursMobileDec9 = { ...reshow(LocationsStories, 'NewburyportHolidayHoursMobileDec9'), name: 'Newburyport · Holiday hours (Dec 9, mobile)', tags: ['completed'] };
export const IndexHoursFaqDec9 = { ...reshow(LocationsStories, 'IndexHoursFaqDec9'), name: 'Index · Hours answer with holidays (Dec 9)', tags: ['completed'] };
export const FaqsHolidayHoursDec9 = { ...reshow(CompanyStories, 'FaqsHolidayHoursDec9'), name: 'FAQs · Hours answer with holidays (Dec 9)', tags: ['completed'] };
export const NewburyportDoorDec9 = { ...reshow(LocationsStories, 'NewburyportDoorDec9'), name: 'Newburyport · Look for Meraki on the door (Dec 9)', tags: ['completed'] };
export const OwnerTitleDec9 = { ...reshow(CompanyStories, 'OwnerTitleDec9'), name: 'About · Owner note, Founder and CEO (Dec 9)', tags: ['completed'] };
export const AboutFoundingStoryDec9 = { ...reshow(CompanyStories, 'AboutFoundingStoryDec9'), name: 'About · The founding story (Dec 9)', tags: ['completed'] };
export const AboutFoundingStoryMobileDec9 = { ...reshow(CompanyStories, 'AboutFoundingStoryMobileDec9'), name: 'About · The founding story (Dec 9, mobile)', tags: ['completed'] };
