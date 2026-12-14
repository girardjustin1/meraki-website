// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec11Settings.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SearchFilesStories from '../../../v2/components/SearchFiles.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 11 · Search, AI and tracking settings/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-11-·-search-ai-and-tracking-settings-edits',
  tags: ['completed'],
} satisfies Meta;

export const RobotsDec11 = { ...reshow(SearchFilesStories, 'RobotsDec11'), name: 'robots.txt · AI crawlers allowed (Dec 11)', tags: ['completed'] };
export const TrackingDec11 = { ...reshow(SearchFilesStories, 'TrackingDec11'), name: 'Files for search and AI · What loads to measure visits: Clarity paused (Dec 11)', tags: ['completed'] };
export const AgentCopyDec11 = { ...reshow(SearchFilesStories, 'AgentCopyDec11'), name: 'Files for search and AI · A page as an AI assistant reads it (Dec 11)', tags: ['completed'] };
