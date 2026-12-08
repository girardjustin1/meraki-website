// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec8.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as BookingStories from '../../../v2/templates/Booking.stories';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HomeStories from '../../../v2/templates/sizes/Home.stories';
import * as JournalIndexStories from '../../../v2/templates/sizes/Journal.Index.stories';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as SectionsStories from '../../../v2/components/sections.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 8 · Copy fact fixes/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-8-·-copy-fact-fixes-edits',
  tags: ['completed'],
} satisfies Meta;

export const DraftBrazilianNov30 = { ...reshow(ServicesStories, 'DraftBrazilianNov30'), name: 'Draft copy · Bikini & Brazilian waxing (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftGelXNov30 = { ...reshow(ServicesStories, 'DraftGelXNov30'), name: 'Draft copy · Gel X (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftDipNov30 = { ...reshow(ServicesStories, 'DraftDipNov30'), name: 'Draft copy · Dip powder (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftClassicLashNov30 = { ...reshow(ServicesStories, 'DraftClassicLashNov30'), name: 'Draft copy · Classic lash extensions (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftRussianVolumeNov30 = { ...reshow(ServicesStories, 'DraftRussianVolumeNov30'), name: 'Draft copy · Russian volume lashes, linked to classic (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftLashLiftNov30 = { ...reshow(ServicesStories, 'DraftLashLiftNov30'), name: 'Draft copy · ElleeBana lash lift (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftBrowLaminationNov30 = { ...reshow(ServicesStories, 'DraftBrowLaminationNov30'), name: 'Draft copy · Brow lamination (Nov 30)', tags: ['!completed', 'waiting-on-client'] };
export const DraftSignatureHydraFacialDec8 = { ...reshow(ServicesStories, 'DraftSignatureHydraFacialDec8'), name: 'Draft copy · Signature HydraFacial (Dec 8)', tags: ['!completed', 'waiting-on-client'] };
export const DraftClarifyingHydraFacialDec8 = { ...reshow(ServicesStories, 'DraftClarifyingHydraFacialDec8'), name: 'Draft copy · Clarifying HydraFacial (Dec 8)', tags: ['!completed', 'waiting-on-client'] };
export const DraftPlatinumHydraFacialDec8 = { ...reshow(ServicesStories, 'DraftPlatinumHydraFacialDec8'), name: 'Draft copy · Platinum HydraFacial, two questions open (Dec 8)', tags: ['!completed', 'waiting-on-client'] };
export const ServiceDetailBrowLaminationLynnfieldDec8 = { ...reshow(ServicesStories, 'ServiceDetailBrowLaminationLynnfieldDec8'), name: 'Service detail · Brow lamination, Lynnfield only (Dec 8)', tags: ['completed'] };
export const FamilyHubBrowsDec8 = { ...reshow(ServicesStories, 'FamilyHubBrowsDec8'), name: 'Family hub · Brows, lamination in Lynnfield only (Dec 8)', tags: ['completed'] };
export const BrowLaminationNewburyportDec8 = { ...reshow(BookingStories, 'BrowLaminationNewburyportDec8'), name: 'Full flow · Brow lamination is not offered in Newburyport (Dec 8)', tags: ['completed'] };
export const Desktop = { ...reshow(HomeStories, 'Desktop'), name: 'Home · Desktop 1440' };
export const JournalIndexStoriesDesktop = { ...reshow(JournalIndexStories, 'Desktop'), name: 'Index · Desktop 1440' };
export const ServiceDetailSignaturePedicureCallusDec8 = { ...reshow(ServicesStories, 'ServiceDetailSignaturePedicureCallusDec8'), name: 'Service detail · Signature Pedicure, a callus buff (Dec 8)', tags: ['completed'] };
export const ServiceDetailLashTintingLynnfieldDec8 = { ...reshow(ServicesStories, 'ServiceDetailLashTintingLynnfieldDec8'), name: 'Service detail · Lash tinting, Lynnfield only for now (Dec 8)', tags: ['completed'] };
export const NewburyportOffersDec8 = { ...reshow(LocationsStories, 'NewburyportOffersDec8'), name: 'Newburyport · Lists only what it offers (Dec 8)', tags: ['completed'] };
export const FamilyHubLashesDec8 = { ...reshow(ServicesStories, 'FamilyHubLashesDec8'), name: 'Family hub · Lashes, rewritten (Dec 8)', tags: ['completed'] };
export const Article = { ...reshow(JournalStories, 'Article'), name: 'Journal · Article' };
export const Index = { ...reshow(JournalStories, 'Index'), name: 'Journal · Index' };
export const FamilyHubWaxingDec8 = { ...reshow(ServicesStories, 'FamilyHubWaxingDec8'), name: 'Family hub · Waxing, brow pairing in Lynnfield (Dec 8)', tags: ['completed'] };
export const About = { ...reshow(CompanyStories, 'About'), name: 'About & visit · About' };
export const Faqs = { ...reshow(CompanyStories, 'Faqs'), name: 'About & visit · FAQs' };
export const ReviewsCenteredDec8 = { ...reshow(SectionsStories, 'ReviewsCenteredDec8'), name: 'ReviewCarousel · quote centered, shortest and longest (Dec 8)', tags: ['completed'] };
export const ReviewsCenteredTabletDec8 = { ...reshow(SectionsStories, 'ReviewsCenteredTabletDec8'), name: 'ReviewCarousel · quote centered (Dec 8, tablet)', tags: ['completed'] };
export const ReviewsCenteredMobileDec8 = { ...reshow(SectionsStories, 'ReviewsCenteredMobileDec8'), name: 'ReviewCarousel · quote centered (Dec 8, mobile)', tags: ['completed'] };
export const LynnfieldPostcardCaptionDec8 = { ...reshow(LocationsStories, 'LynnfieldPostcardCaptionDec8'), name: 'Lynnfield · Postcard caption, link only (Dec 8)', tags: ['completed'] };
export const IndexSceneLeadDec8 = { ...reshow(ServicesStories, 'IndexSceneLeadDec8'), name: 'Index · Scene strip lead (Dec 8)', tags: ['completed'] };
export const RealPhotosLooksLiveDec8 = { ...reshow(SectionsStories, 'RealPhotosLooksLiveDec8'), name: 'RealPhotoBand · looks on the live site, no label (Dec 8)', tags: ['completed'] };
export const RealPhotosLooksLiveLashesDec8 = { ...reshow(SectionsStories, 'RealPhotosLooksLiveLashesDec8'), name: 'RealPhotoBand · lash looks on the live site (Dec 8)', tags: ['completed'] };
