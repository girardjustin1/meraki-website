// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec8Speed.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as BookingBookStories from '../../../v2/templates/sizes/Booking.Book.stories';
import * as HomeStories from '../../../v2/templates/sizes/Home.stories';
import * as JournalArticleStories from '../../../v2/templates/sizes/Journal.Article.stories';
import * as LocationsIndexStories from '../../../v2/templates/sizes/Locations.Index.stories';
import * as LocationsLynnfieldStories from '../../../v2/templates/sizes/Locations.Lynnfield.stories';
import * as LocationsNewburyportStories from '../../../v2/templates/sizes/Locations.Newburyport.stories';
import * as SectionsStories from '../../../v2/components/sections.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 8 · Page speed/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-8-·-page-speed-edits',
  tags: ['completed'],
} satisfies Meta;

export const Mobile = { ...reshow(LocationsIndexStories, 'Mobile'), name: 'Index · Mobile 390' };
export const Desktop = { ...reshow(LocationsLynnfieldStories, 'Desktop'), name: 'Lynnfield · Desktop 1440' };
export const BookingBookStoriesDesktop = { ...reshow(BookingBookStories, 'Desktop'), name: 'Book · Desktop 1440' };
export const HeroOneLeadPictureDec8 = { ...reshow(SectionsStories, 'HeroOneLeadPictureDec8'), name: 'HeroV2 · one lead picture, smaller copies (Dec 8)', tags: ['completed'] };
export const HeroOneLeadPictureMobileDec8 = { ...reshow(SectionsStories, 'HeroOneLeadPictureMobileDec8'), name: 'HeroV2 · one lead picture, smaller copies (Dec 8, mobile)', tags: ['completed'] };
export const HomeStoriesDesktop = { ...reshow(HomeStories, 'Desktop'), name: 'Home · Desktop 1440' };
export const LocationsNewburyportStoriesDesktop = { ...reshow(LocationsNewburyportStories, 'Desktop'), name: 'Newburyport · Desktop 1440' };
export const LocationsNewburyportStoriesMobile = { ...reshow(LocationsNewburyportStories, 'Mobile'), name: 'Newburyport · Mobile 390' };
export const JournalArticleStoriesDesktop = { ...reshow(JournalArticleStories, 'Desktop'), name: 'Article · Desktop 1440' };
export const HomeStoriesMobile = { ...reshow(HomeStories, 'Mobile'), name: 'Home · Mobile 390' };
