// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec26SmallFixes.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 26 · Links, narrow phones and page source/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-26-·-links-narrow-phones-and-page-source-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailStepsLinkManicureDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailStepsLinkManicureDec26'),
  name: 'Service detail · Signature manicure, no “Read each step” link under the steps (Dec 26)',
  tags: ['in-review'],
};
export const LynnfieldNarrowDec26 = { ...reshow(LocationsStories, 'LynnfieldNarrowDec26'), name: 'Lynnfield · Find us fits a narrow phone (Dec 26, 320)', tags: ['in-review'] };
export const FamilyHubBrowsNarrowDec26 = {
  ...reshow(ServicesStories, 'FamilyHubBrowsNarrowDec26'),
  name: 'Family hub · Brows, the guides button fits a narrow phone (Dec 26, 320)',
  tags: ['in-review'],
};
export const ServiceDetailGelXNarrowDec26 = {
  ...reshow(ServicesStories, 'ServiceDetailGelXNarrowDec26'),
  name: 'Service detail · Gel X, the prices fit a narrow phone (Dec 26, 320)',
  tags: ['in-review'],
};
export const IndexNarrowDec26 = { ...reshow(LocationsStories, 'IndexNarrowDec26'), name: 'Index · The salon table fits a narrow phone (Dec 26, 320)', tags: ['in-review'] };
