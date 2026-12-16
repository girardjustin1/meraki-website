// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec16SiteFixes.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 16 · Three fixes from the site audit/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-16-·-three-fixes-from-the-site-audit-edits',
  tags: ['in-review'],
} satisfies Meta;

export const LashAftercareTableDec16 = { ...reshow(JournalStories, 'LashAftercareTableDec16'), name: 'Lash aftercare article · The do/avoid table is back (Dec 16)', tags: ['in-review'] };
export const LashAftercareTableMobileDec16 = { ...reshow(JournalStories, 'LashAftercareTableMobileDec16'), name: 'Lash aftercare article · The do/avoid table is back (Dec 16, mobile)', tags: ['in-review'] };
export const ServiceDetailLashTintingNoStepsDec16 = { ...reshow(ServicesStories, 'ServiceDetailLashTintingNoStepsDec16'), name: 'Service detail · Lash tinting without the lash-extension steps (Dec 16)', tags: ['in-review'] };
export const ServiceDetailGelXNoStepsDec16 = { ...reshow(ServicesStories, 'ServiceDetailGelXNoStepsDec16'), name: 'Service detail · Gel X without the manicure steps (Dec 16)', tags: ['in-review'] };
export const ServiceDetailExpressFacialNoStepsMobileDec16 = { ...reshow(ServicesStories, 'ServiceDetailExpressFacialNoStepsMobileDec16'), name: 'Service detail · Express Facial without the Signature Facial steps (Dec 16, mobile)', tags: ['in-review'] };
export const ServiceDetailSignatureManicureStepsDec16 = { ...reshow(ServicesStories, 'ServiceDetailSignatureManicureStepsDec16'), name: 'Service detail · Signature Manicure keeps its steps (Dec 16)', tags: ['in-review'] };
