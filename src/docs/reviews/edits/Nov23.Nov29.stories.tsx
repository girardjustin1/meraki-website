// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov23.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import * as UiStories from '../../../v2/components/ui.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories the round's page cites under its Nov 29 headings, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 23 · Launch readiness/Edits/Nov 29',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-23-·-launch-readiness-edits-nov-29',
  tags: ['completed'],
} satisfies Meta;

export const BookLabelStandard = { ...reshow(UiStories, 'BookLabelStandard'), name: 'BookButton · Label standard (Nov 29)' };
export const ServiceHubNailsAcrylic = { ...reshow(ServicesStories, 'ServiceHubNailsAcrylic'), name: 'Service hub · Nails, with Acrylic nails (Nov 24)' };
export const Lynnfield = { ...reshow(LocationsStories, 'Lynnfield'), name: 'Locations · Lynnfield' };
export const Policies = { ...reshow(CompanyStories, 'Policies'), name: 'About & visit · Spa policies' };
export const LynnfieldMobile = { ...reshow(LocationsStories, 'LynnfieldMobile'), name: 'Locations · Lynnfield Mobile' };
