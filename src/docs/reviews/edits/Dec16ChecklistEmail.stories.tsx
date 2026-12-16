// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec16ChecklistEmail.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SetupChecklistStories from '../../../components/SetupChecklist/SetupChecklist.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 16 · No personal email in the library/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-16-·-no-personal-email-in-the-library-edits',
  tags: ['in-review'],
} satisfies Meta;

export const LandingPage = { ...reshow(SetupChecklistStories, 'LandingPage'), name: 'Kickoff checklist · Landing page — Kickoff checklist' };
