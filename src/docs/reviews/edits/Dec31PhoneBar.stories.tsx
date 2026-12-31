// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec31PhoneBar.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ShellV2Stories from '../../../v2/components/ShellV2.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 31 · Room under the phone bar/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-31-·-room-under-the-phone-bar-edits',
  tags: ['completed'],
} satisfies Meta;

export const MobileBarRoomDec31 = { ...reshow(ShellV2Stories, 'MobileBarRoomDec31'), name: 'Phone bar · Room under the buttons (Dec 31)', tags: ['completed'] };
export const MobileBarOwnActionDec9 = { ...reshow(ShellV2Stories, 'MobileBarOwnActionDec9'), name: 'Phone bar · A page’s own action (Dec 9)', tags: ['completed'] };
