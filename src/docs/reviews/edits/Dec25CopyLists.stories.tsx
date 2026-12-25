// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec25CopyLists.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AboutAndVisitPoliciesStories from '../../../v2/templates/sizes/AboutAndVisit.Policies.stories';
import * as JournalArticleStories from '../../../v2/templates/sizes/Journal.Article.stories';
import * as LocationsLynnfieldStories from '../../../v2/templates/sizes/Locations.Lynnfield.stories';
import * as ServicesNailsHubStories from '../../../v2/templates/sizes/Services.NailsHub.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 25 · Empty lists in the text copies/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-25-·-empty-lists-in-the-text-copies-edits',
  tags: ['in-review'],
} satisfies Meta;

export const Desktop = { ...reshow(JournalArticleStories, 'Desktop'), name: 'Article · Desktop 1440' };
export const AboutAndVisitPoliciesStoriesDesktop = { ...reshow(AboutAndVisitPoliciesStories, 'Desktop'), name: 'Policies · Desktop 1440' };
export const ServicesNailsHubStoriesDesktop = { ...reshow(ServicesNailsHubStories, 'Desktop'), name: 'Nails hub · Desktop 1440' };
export const LocationsLynnfieldStoriesDesktop = { ...reshow(LocationsLynnfieldStories, 'Desktop'), name: 'Lynnfield · Desktop 1440' };
