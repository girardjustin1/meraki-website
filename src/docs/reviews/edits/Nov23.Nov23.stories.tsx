// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov23.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as AnalyticsStories from '../../../v2/components/Analytics.stories';
import * as BookingStories from '../../../v2/templates/Booking.stories';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as SectionsStories from '../../../v2/components/sections.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories the round's page cites under its Nov 23 headings, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 23 · Launch readiness/Edits/Nov 23',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-23-·-launch-readiness-edits-nov-23',
  tags: ['completed'],
} satisfies Meta;

export const ServiceHubNails = { ...reshow(ServicesStories, 'ServiceHubNails'), name: 'Service hub · Nails' };
export const Newburyport = { ...reshow(LocationsStories, 'Newburyport'), name: 'Locations · Newburyport' };
export const ServiceHubNailsMobile = { ...reshow(ServicesStories, 'ServiceHubNailsMobile'), name: 'Service hub · Nails · Mobile' };
export const Lynnfield = { ...reshow(LocationsStories, 'Lynnfield'), name: 'Locations · Lynnfield' };
export const Events = { ...reshow(AnalyticsStories, 'Events'), name: 'Analytics events · Events' };
export const NotFound = { ...reshow(CompanyStories, 'NotFound'), name: 'About & visit · 404' };
export const Faqs = { ...reshow(CompanyStories, 'Faqs'), name: 'About & visit · FAQs' };
export const Start = { ...reshow(BookingStories, 'Start'), name: 'Book · Salon hand-off (now)' };
export const LocationPreSelected = { ...reshow(BookingStories, 'LocationPreSelected'), name: 'Book · Hand-off, salon pre-selected (now)' };
export const FullFlow = { ...reshow(BookingStories, 'FullFlow'), name: 'Book · Full flow (once per-salon links exist)' };
export const Desktop = { ...reshow(HomeStories, 'Desktop'), name: 'Home · Desktop' };
export const JournalOptionA = { ...reshow(HomeStories, 'JournalOptionA'), name: 'Home · Journal option (a): three articles published' };
export const HeroEyebrowRating = { ...reshow(SectionsStories, 'HeroEyebrowRating'), name: 'Sections · HeroEyebrow + HeroRating (Nov 23)' };
export const TilesWithPrices = { ...reshow(SectionsStories, 'TilesWithPrices'), name: 'FamilyTiles · with prices (Nov 23)' };
export const HeaderMobileNov23 = { ...reshow(ShellV2Stories, 'HeaderMobileNov23'), name: 'Header · Mobile (Nov 23)' };
export const RealPhotos = { ...reshow(SectionsStories, 'RealPhotos'), name: 'RealPhotoBand · empty slot (Nov 23)' };
export const RealPhotosFilled = { ...reshow(SectionsStories, 'RealPhotosFilled'), name: 'RealPhotoBand · filled, layout preview (Nov 23)' };
export const RealPhotosStandIns = { ...reshow(SectionsStories, 'RealPhotosStandIns'), name: 'RealPhotoBand · illustrated stand-ins (Nov 23)' };
export const RealPhotosStandInsLashes = { ...reshow(SectionsStories, 'RealPhotosStandInsLashes'), name: 'RealPhotoBand · stand-ins, lashes (Nov 23)' };
