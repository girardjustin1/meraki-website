// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec15LinkOnly.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 15 · Links on words already on the site/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-15-·-links-on-words-already-on-the-site-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceLinksUnderTilesDec15 = { ...reshow(HomeStories, 'ServiceLinksUnderTilesDec15'), name: 'Home · Three services linked under the tiles (Dec 15)', tags: ['in-review'] };
export const ServiceLinksUnderTilesMobileDec15 = { ...reshow(HomeStories, 'ServiceLinksUnderTilesMobileDec15'), name: 'Home · Three services linked under the tiles (Dec 15, mobile)', tags: ['in-review'] };
export const GelArticleLinksDec15 = { ...reshow(JournalStories, 'GelArticleLinksDec15'), name: 'Gel article · Links on gel manicure and structured gel (Dec 15)', tags: ['in-review'] };
export const AftercareArticleLinksDec15 = { ...reshow(JournalStories, 'AftercareArticleLinksDec15'), name: 'Gel aftercare article · Gel manicure links to its page (Dec 15)', tags: ['in-review'] };
export const LashArticleLinksDec15 = { ...reshow(JournalStories, 'LashArticleLinksDec15'), name: 'Lash article · Links on lash lift, Light and Russian Volume (Dec 15)', tags: ['in-review'] };
export const LashArticleLinksMobileDec15 = { ...reshow(JournalStories, 'LashArticleLinksMobileDec15'), name: 'Lash article · Links on lash lift, Light and Russian Volume (Dec 15, mobile)', tags: ['in-review'] };
export const WaxArticleLinksDec15 = { ...reshow(JournalStories, 'WaxArticleLinksDec15'), name: 'Waxing article · Link on body waxing (Dec 15)', tags: ['in-review'] };
export const FirstVisitArticleLinksDec15 = { ...reshow(JournalStories, 'FirstVisitArticleLinksDec15'), name: 'First-visit article · Links on facials, HydraFacials and brows (Dec 15)', tags: ['in-review'] };
export const LynnfieldAcrylicDec15 = { ...reshow(LocationsStories, 'LynnfieldAcrylicDec15'), name: 'Lynnfield · Acrylic Nails in Book a service (Dec 15)', tags: ['in-review'] };
export const NewburyportAcrylicMobileDec15 = { ...reshow(LocationsStories, 'NewburyportAcrylicMobileDec15'), name: 'Newburyport · Acrylic Nails in Book a service (Dec 15, mobile)', tags: ['in-review'] };
export const ServiceDetailBrowLaminationLashLiftDec15 = { ...reshow(ServicesStories, 'ServiceDetailBrowLaminationLashLiftDec15'), name: 'Service detail · Brow lamination suggests the lash lift (Dec 15)', tags: ['in-review'] };
export const ServiceDetailBrowTintingLashLiftDec15 = { ...reshow(ServicesStories, 'ServiceDetailBrowTintingLashLiftDec15'), name: 'Service detail · Brow tinting suggests the lash lift (Dec 15)', tags: ['in-review'] };
