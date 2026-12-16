// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec16CareersEmail.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CareersStories from '../../../v2/templates/Careers.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 16 · One apply address on the careers page/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-16-·-one-apply-address-on-the-careers-page-edits',
  tags: ['in-review'],
} satisfies Meta;

export const FrontDeskReceptionistApplyDec16 = { ...reshow(CareersStories, 'FrontDeskReceptionistApplyDec16'), name: 'Front Desk Receptionist · Apply to info@ (Dec 16)', tags: ['!in-review', 'waiting-on-client'] };
