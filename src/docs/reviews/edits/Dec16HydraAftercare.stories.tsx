// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec16HydraAftercare.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 16 · Two aftercare lines off the HydraFacials page/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-16-·-two-aftercare-lines-off-the-hydrafacials-page-edits',
  tags: ['in-review'],
} satisfies Meta;

export const FamilyHubHydraFacialsAftercareDec16 = { ...reshow(ServicesStories, 'FamilyHubHydraFacialsAftercareDec16'), name: 'Family hub · HydraFacials, two aftercare lines removed (Dec 16)', tags: ['in-review'] };
