// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov15.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as PagesStories from '../../../templates/Pages.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 15 · New site/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-15-·-new-site-edits',
  tags: ['completed'],
} satisfies Meta;

export const Desktop = { ...reshow(HomeStories, 'Desktop'), name: 'Home · Desktop' };
export const Home = { ...reshow(PagesStories, 'Home'), name: 'Pages · Home' };
export const Index = { ...reshow(ServicesStories, 'Index'), name: 'Services · Index' };
export const FamilyHubMassage = { ...reshow(ServicesStories, 'FamilyHubMassage'), name: 'Family hub · Massage, returning in January (Nov 24)' };
export const About = { ...reshow(CompanyStories, 'About'), name: 'About & visit · About' };
export const Team = { ...reshow(CompanyStories, 'Team'), name: 'About & visit · Team (unpublished)' };
export const Lynnfield = { ...reshow(LocationsStories, 'Lynnfield'), name: 'Locations · Lynnfield' };
export const Newburyport = { ...reshow(LocationsStories, 'Newburyport'), name: 'Locations · Newburyport' };
export const GiftCards = { ...reshow(CompanyStories, 'GiftCards'), name: 'About & visit · Gift Cards' };
