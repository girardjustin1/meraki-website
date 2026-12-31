// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec31PhonePill.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as LinksStories from '../../../v2/templates/Links.stories';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 31 · Floating phone bar/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-31-·-floating-phone-bar-edits',
  tags: ['completed'],
} satisfies Meta;

export const MobileBarPillDec31 = { ...reshow(ShellV2Stories, 'MobileBarPillDec31'), name: 'Phone bar · Floating pill (Dec 31)', tags: ['completed'] };
export const MobileBarPillFooterDec31 = { ...reshow(ShellV2Stories, 'MobileBarPillFooterDec31'), name: 'Phone bar · Floating pill, end of the page (Dec 31)', tags: ['completed'] };
export const MobileBarPillCallOnlyDec31 = { ...reshow(ShellV2Stories, 'MobileBarPillCallOnlyDec31'), name: 'Phone bar · Floating pill, Call only (Dec 31)', tags: ['completed'] };
export const MobileBarOwnActionDec9 = { ...reshow(ShellV2Stories, 'MobileBarOwnActionDec9'), name: 'Phone bar · A page’s own action (Dec 9)', tags: ['completed'] };
export const Headline1 = { ...reshow(LinksStories, 'Headline1'), name: 'Headline 1 · Saw something you like?', tags: ['completed'] };
export const BookCardDec31 = { ...reshow(LinksStories, 'BookCardDec31'), name: 'Link page · Floating Book card, both salons closed (Dec 31)', tags: ['completed'] };
export const OneSalonClosed = { ...reshow(LinksStories, 'OneSalonClosed'), name: 'Link page · One salon closed today (example)', tags: ['completed'] };
