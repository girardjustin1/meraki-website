// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Nov23.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as BookingStories from '../../../v2/templates/Booking.stories';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import * as HandoffDialogStories from '../../../v2/components/HandoffDialog.stories';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as SectionsStories from '../../../v2/components/sections.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories the round's page cites under its Nov 24 headings, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Nov 23 · Launch readiness/Edits/Nov 24',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-nov-23-·-launch-readiness-edits-nov-24',
  tags: ['completed'],
} satisfies Meta;

export const Desktop = { ...reshow(HomeStories, 'Desktop'), name: 'Home · Desktop' };
export const HeroEyebrowRating = { ...reshow(SectionsStories, 'HeroEyebrowRating'), name: 'Sections · HeroEyebrow + HeroRating (Nov 23)' };
export const Lynnfield = { ...reshow(LocationsStories, 'Lynnfield'), name: 'Locations · Lynnfield' };
export const About = { ...reshow(CompanyStories, 'About'), name: 'About & visit · About' };
export const ServiceHubNailsAcrylic = { ...reshow(ServicesStories, 'ServiceHubNailsAcrylic'), name: 'Service hub · Nails, with Acrylic nails (Nov 24)' };
export const ServiceHubNailsMobileFolded = { ...reshow(ServicesStories, 'ServiceHubNailsMobileFolded'), name: 'Service hub · Nails · Mobile, folded sections (Nov 24)' };
export const LynnfieldReviewShortcut = { ...reshow(LocationsStories, 'LynnfieldReviewShortcut'), name: 'Lynnfield · Review shortcut note (Nov 24)' };
export const OfferBandEmpty = { ...reshow(SectionsStories, 'OfferBandEmpty'), name: 'OfferBand · empty slot, home (Nov 24)' };
export const OfferBandLayout = { ...reshow(SectionsStories, 'OfferBandLayout'), name: 'OfferBand · layout with placeholder text' };
export const OfferBandMobile = { ...reshow(SectionsStories, 'OfferBandMobile'), name: 'OfferBand · empty slot (mobile)' };
export const OfferBandPreview = { ...reshow(HomeStories, 'OfferBandPreview'), name: 'Option · First-time offer band (off on the site, Nov 24)' };
export const FamilyHubFacialsOffer = { ...reshow(ServicesStories, 'FamilyHubFacialsOffer'), name: 'Family hub · Facials, with the offer band (Nov 24)' };
export const FamilyHubMassage = { ...reshow(ServicesStories, 'FamilyHubMassage'), name: 'Family hub · Massage, returning in January (Nov 24)' };
export const FamilyHubMassageMobile = { ...reshow(ServicesStories, 'FamilyHubMassageMobile'), name: 'Family hub · Massage · Mobile' };
export const Newburyport = { ...reshow(LocationsStories, 'Newburyport'), name: 'Locations · Newburyport' };
export const FamilyHubLashes = { ...reshow(ServicesStories, 'FamilyHubLashes'), name: 'Family hub · Lashes' };
export const MobileHandoffNov24 = { ...reshow(BookingStories, 'MobileHandoffNov24'), name: 'Book · Mobile hand-off, Book above the card (Nov 24)' };
export const MobileHandoffNewburyportNov24 = { ...reshow(BookingStories, 'MobileHandoffNewburyportNov24'), name: 'Book · Mobile hand-off, Newburyport (Nov 24)' };
export const Start = { ...reshow(BookingStories, 'Start'), name: 'Book · Salon hand-off (now)' };
export const HandoffDialogStoriesLynnfield = { ...reshow(HandoffDialogStories, 'Lynnfield'), name: 'Booking hand-off screen · Lynnfield' };
export const NewburyportMobile = { ...reshow(HandoffDialogStories, 'NewburyportMobile'), name: 'Newburyport · Mobile' };
export const NoSalonYet = { ...reshow(HandoffDialogStories, 'NoSalonYet'), name: 'Booking hand-off screen · No salon chosen yet' };
export const OnTheBookingPage = { ...reshow(HandoffDialogStories, 'OnTheBookingPage'), name: 'Booking hand-off screen · Try it on the booking page' };
export const TilePriceManicure = { ...reshow(HomeStories, 'TilePriceManicure'), name: 'Option · Nails tile from $25 (Nov 24)' };
export const TilesWithPricesManicure = { ...reshow(SectionsStories, 'TilesWithPricesManicure'), name: 'FamilyTiles · Nails from the manicure (Nov 24 option)' };
export const FamilyHubLashesMobileFolded = { ...reshow(ServicesStories, 'FamilyHubLashesMobileFolded'), name: 'Family hub · Lashes · Mobile, folded menu (Nov 24)' };
export const UtilityBarMobileNov24 = { ...reshow(ShellV2Stories, 'UtilityBarMobileNov24'), name: 'Header · Mobile, still message (Nov 24)' };
export const ChipsMobile = { ...reshow(SectionsStories, 'ChipsMobile'), name: 'ChipGrid · Mobile, 4 then View more (Nov 24)' };
export const Mobile = { ...reshow(HomeStories, 'Mobile'), name: 'Home · Mobile' };
export const TileOrderValue = { ...reshow(HomeStories, 'TileOrderValue'), name: 'Option · Tiles led by facials and waxing (Nov 24)' };
export const GiftAfterTiles = { ...reshow(HomeStories, 'GiftAfterTiles'), name: 'Option · Gift cards under the tiles (Nov 24)' };
export const DecemberAllOptions = { ...reshow(HomeStories, 'DecemberAllOptions'), name: 'Option · December, all three (Nov 24)' };
export const DecemberAllOptionsMobile = { ...reshow(HomeStories, 'DecemberAllOptionsMobile'), name: 'Option · December, all three (Nov 24, mobile)' };
export const ServiceDetailGelXNeedsCopy = { ...reshow(ServicesStories, 'ServiceDetailGelXNeedsCopy'), name: 'Service detail · Gel X, needs its own copy (Nov 24)' };
export const ServiceDetailGelXWithCopy = { ...reshow(ServicesStories, 'ServiceDetailGelXWithCopy'), name: 'Service detail · Gel X, with its own copy (layout, Nov 24)' };
export const FamilyCards = { ...reshow(SectionsStories, 'FamilyCards'), name: 'Sections · FamilyCardV2' };
export const ServiceHubNails = { ...reshow(ServicesStories, 'ServiceHubNails'), name: 'Service hub · Nails' };
export const OwnerNoteDraft = { ...reshow(CompanyStories, 'OwnerNoteDraft'), name: 'About · Owner note, draft quote (Nov 24)' };
export const OwnerNoteDraftMobile = { ...reshow(CompanyStories, 'OwnerNoteDraftMobile'), name: 'About · Owner note, draft quote (mobile)' };
export const OwnerNoteProduction = { ...reshow(CompanyStories, 'OwnerNoteProduction'), name: 'About · Owner note on the live site (hidden while a draft)' };
export const IndexMapNov24 = { ...reshow(LocationsStories, 'IndexMapNov24'), name: 'Index · Map fits both salons (Nov 24)' };
