// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov13.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as GiftCardSectionStories from '../../../components/GiftCardSection/GiftCardSection.stories';
import * as PagesStories from '../../../templates/Pages.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 13 · Client feedback/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-13-·-client-feedback-edits',
  tags: ['completed'],
} satisfies Meta;

export const Home = { ...reshow(PagesStories, 'Home'), name: 'Pages · Home' };
export const Services = { ...reshow(PagesStories, 'Services'), name: 'Pages · Services' };
export const LocationLynnfield = { ...reshow(PagesStories, 'LocationLynnfield'), name: 'Pages · Location — Lynnfield' };
export const LocationNewburyport = { ...reshow(PagesStories, 'LocationNewburyport'), name: 'Pages · Location — Newburyport' };
export const Team = { ...reshow(PagesStories, 'Team'), name: 'Pages · Team' };
export const Policies = { ...reshow(PagesStories, 'Policies'), name: 'Pages · Policies' };
export const CompareAll = { ...reshow(GiftCardSectionStories, 'CompareAll'), name: 'Gift card section · Compare all options' };
