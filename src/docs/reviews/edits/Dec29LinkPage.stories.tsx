// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29LinkPage.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as LinksStories from '../../../v2/templates/Links.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 29 · Instagram link page/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-29-·-instagram-link-page-edits',
  tags: ['in-review'],
} satisfies Meta;

export const VersionA = { ...reshow(LinksStories, 'VersionA'), name: 'A · Lakeside', tags: ['in-review'] };
export const DesktopA = { ...reshow(LinksStories, 'DesktopA'), name: 'A · Desktop', tags: ['in-review'] };
export const VersionB = { ...reshow(LinksStories, 'VersionB'), name: 'B · Two towns', tags: ['in-review'] };
export const VersionBChosen = { ...reshow(LinksStories, 'VersionBChosen'), name: 'B · Newburyport chosen', tags: ['in-review'] };
export const DesktopB = { ...reshow(LinksStories, 'DesktopB'), name: 'B · Desktop', tags: ['in-review'] };
export const VersionC = { ...reshow(LinksStories, 'VersionC'), name: 'C · Services first', tags: ['in-review'] };
export const DesktopC = { ...reshow(LinksStories, 'DesktopC'), name: 'C · Desktop', tags: ['in-review'] };
export const VersionD = { ...reshow(LinksStories, 'VersionD'), name: 'D · Poster', tags: ['in-review'] };
export const DesktopD = { ...reshow(LinksStories, 'DesktopD'), name: 'D · Desktop', tags: ['in-review'] };
export const VersionE = { ...reshow(LinksStories, 'VersionE'), name: 'E · Two postcards', tags: ['in-review'] };
export const DesktopE = { ...reshow(LinksStories, 'DesktopE'), name: 'E · Desktop', tags: ['in-review'] };
export const VersionF = { ...reshow(LinksStories, 'VersionF'), name: 'F · Profile', tags: ['in-review'] };
export const DesktopF = { ...reshow(LinksStories, 'DesktopF'), name: 'F · Desktop', tags: ['in-review'] };
export const SideBySide = { ...reshow(LinksStories, 'SideBySide'), name: 'Link page · All six, side by side', tags: ['in-review'] };
export const Featured = { ...reshow(LinksStories, 'Featured'), name: 'A · Featured link filled (example)', tags: ['in-review'] };
