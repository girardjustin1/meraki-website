// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec25SearchSnippets.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 25 · What Google may quote/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-25-·-what-google-may-quote-edits',
  tags: ['in-review'],
} satisfies Meta;

export const HeaderNoSnippetDec25 = { ...reshow(ShellV2Stories, 'HeaderNoSnippetDec25'), name: 'Header · Parts Google may not quote, marked (Dec 25)', tags: ['in-review'] };
export const HeaderNoSnippetMobileDec25 = {
  ...reshow(ShellV2Stories, 'HeaderNoSnippetMobileDec25'),
  name: 'Header · Menu and Call unchanged (Dec 25, mobile)',
  tags: ['in-review'],
};
export const TileSpacingDec25 = { ...reshow(HomeStories, 'TileSpacingDec25'), name: 'Home · Tile names and prices read as separate words (Dec 25)', tags: ['in-review'] };
export const SiteNameSchemaDec25 = { ...reshow(HomeStories, 'SiteNameSchemaDec25'), name: 'Home · Site name in the search-engine data (Dec 25)', tags: ['in-review'] };
