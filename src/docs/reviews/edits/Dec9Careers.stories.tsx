// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec9Careers.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as CareersStories from '../../../v2/templates/Careers.stories';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 9 · Careers page/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-9-·-careers-page-edits',
  tags: ['waiting-on-client'],
} satisfies Meta;

export const FrontDeskReceptionistDec9 = { ...reshow(CareersStories, 'FrontDeskReceptionistDec9'), name: 'Careers · Front Desk Receptionist (Dec 9)', tags: ['waiting-on-client'] };
export const FrontDeskReceptionistTabletDec9 = { ...reshow(CareersStories, 'FrontDeskReceptionistTabletDec9'), name: 'Front Desk Receptionist · Tablet 768 (Dec 9)', tags: ['waiting-on-client'] };
export const FrontDeskReceptionistMobileDec9 = { ...reshow(CareersStories, 'FrontDeskReceptionistMobileDec9'), name: 'Front Desk Receptionist · Mobile (Dec 9)', tags: ['waiting-on-client'] };
export const MobileBarOwnActionDec9 = { ...reshow(ShellV2Stories, 'MobileBarOwnActionDec9'), name: 'Phone bar · A page’s own action (Dec 9)', tags: ['!waiting-on-client', 'completed'] };
export const HubDec9 = { ...reshow(CareersStories, 'HubDec9'), name: 'Careers hub (Dec 9)', tags: ['waiting-on-client'] };
export const HubMobileDec9 = { ...reshow(CareersStories, 'HubMobileDec9'), name: 'Careers hub · Mobile (Dec 9)', tags: ['waiting-on-client'] };
export const HubNoOpenRolesDec9 = { ...reshow(CareersStories, 'HubNoOpenRolesDec9'), name: 'Careers hub · No open roles (Dec 9)', tags: ['waiting-on-client'] };
export const FrontDeskReceptionistFilledDec9 = { ...reshow(CareersStories, 'FrontDeskReceptionistFilledDec9'), name: 'Front Desk Receptionist · Filled (Dec 9)', tags: ['waiting-on-client'] };
