// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec19OldAddresses.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SearchFilesStories from '../../../v2/components/SearchFiles.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 19 · Old addresses in one redirect/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-19-·-old-addresses-in-one-redirect-edits',
  tags: ['in-review'],
} satisfies Meta;

export const OldAddressesDec19 = { ...reshow(SearchFilesStories, 'OldAddressesDec19'), name: 'Files for search and AI · Old addresses: one redirect each (Dec 19)', tags: ['in-review'] };
export const RobotsDec11 = { ...reshow(SearchFilesStories, 'RobotsDec11'), name: 'robots.txt · AI crawlers allowed (Dec 11)', tags: ['!in-review', 'completed'] };
