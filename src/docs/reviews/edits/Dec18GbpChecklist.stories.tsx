// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec18GbpChecklist.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 18 · Google profile checklist/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-18-·-google-profile-checklist-edits',
  tags: ['in-review'],
} satisfies Meta;

export const GbpChecklistDec18 = { ...reshow(SeoChannelsStories, 'GbpChecklistDec18'), name: 'Channel blocks · Google profile checklist (Dec 18)', tags: ['in-review'] };
