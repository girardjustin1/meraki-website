// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14GelArticle.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · Gel article: structured gel/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-gel-article-structured-gel-edits',
  tags: ['in-review'],
} satisfies Meta;

export const GelArticleDec14 = { ...reshow(JournalStories, 'GelArticleDec14'), name: 'Gel article · Structured gel answered first (Dec 14)', tags: ['in-review'] };
export const GelArticleMobileDec14 = { ...reshow(JournalStories, 'GelArticleMobileDec14'), name: 'Gel article · Structured gel answered first (Dec 14, mobile)', tags: ['in-review'] };
