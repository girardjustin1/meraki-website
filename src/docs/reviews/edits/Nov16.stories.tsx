// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov16.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as FluidSwanStories from '../../../components/Logo/FluidSwan.stories';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as PrintStories from '../../../marketing/print/Print.stories';
import * as SectionsStories from '../../../v2/components/sections.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 16 · Illustrated site/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-16-·-illustrated-site-edits',
  tags: ['completed'],
} satisfies Meta;

export const EaselPosters = { ...reshow(PrintStories, 'EaselPosters'), name: 'Easel posters · 22 × 28 in' };
export const Explorations = { ...reshow(FluidSwanStories, 'Explorations'), name: 'Swan · Ten explorations' };
export const ServiceDetailNails = { ...reshow(ServicesStories, 'ServiceDetailNails'), name: 'Service detail · Signature Pedicure' };
export const FamilyHubNails = { ...reshow(ServicesStories, 'FamilyHubNails'), name: 'Family hub · Nails & pedicures (before the hub)' };
export const Index = { ...reshow(ServicesStories, 'Index'), name: 'Services · Index' };
export const GiftCards = { ...reshow(CompanyStories, 'GiftCards'), name: 'About & visit · Gift Cards' };
export const FlyerGiftCards = { ...reshow(PrintStories, 'FlyerGiftCards'), name: 'Flyer · Gift cards' };
export const Team = { ...reshow(CompanyStories, 'Team'), name: 'About & visit · Team (unpublished)' };
export const Lynnfield = { ...reshow(LocationsStories, 'Lynnfield'), name: 'Locations · Lynnfield' };
export const Newburyport = { ...reshow(LocationsStories, 'Newburyport'), name: 'Locations · Newburyport' };
export const Article = { ...reshow(JournalStories, 'Article'), name: 'Journal · Article' };
export const EaselPlayfulLines = { ...reshow(PrintStories, 'EaselPlayfulLines'), name: 'Easel poster · editorial with playful lines' };
export const EaselManicurePictures = { ...reshow(PrintStories, 'EaselManicurePictures'), name: 'Easel poster · three manicure pictures' };
export const Steps = { ...reshow(SectionsStories, 'Steps'), name: 'Sections · IllustratedSteps' };
export const Scenes = { ...reshow(SectionsStories, 'Scenes'), name: 'Sections · SceneStrip' };
