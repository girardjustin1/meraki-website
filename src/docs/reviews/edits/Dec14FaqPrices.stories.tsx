// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14FaqPrices.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CompanyStories from '../../../v2/templates/Company.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · Price answers on the FAQs/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-price-answers-on-the-faqs-edits',
  tags: ['in-review'],
} satisfies Meta;

export const FaqsPricesDec14 = { ...reshow(CompanyStories, 'FaqsPricesDec14'), name: 'FAQs · How much is a pedicure, a gel manicure, a lash set (Dec 14)', tags: ['in-review'] };
export const FaqsPricesMobileDec14 = { ...reshow(CompanyStories, 'FaqsPricesMobileDec14'), name: 'FAQs · Price answers (Dec 14, mobile)', tags: ['in-review'] };
