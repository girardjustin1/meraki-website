// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29LinkPage.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as InstagramProfileStories from '../instagram-profile/InstagramProfile.stories';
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

export const TryIt = { ...reshow(InstagramProfileStories, 'TryIt'), name: 'Instagram profile · Try it', tags: ['in-review'] };
export const StepByStep = { ...reshow(InstagramProfileStories, 'StepByStep'), name: 'Instagram profile · Step by step', tags: ['in-review'] };
export const Profile = { ...reshow(InstagramProfileStories, 'Profile'), name: 'Instagram profile · Profile', tags: ['in-review'] };
export const OneSalonClosed = { ...reshow(LinksStories, 'OneSalonClosed'), name: 'Link page · One salon closed today (example)', tags: ['in-review'] };
export const Featured = { ...reshow(LinksStories, 'Featured'), name: 'Link page · Featured link filled (example)', tags: ['in-review'] };
export const Headline1 = { ...reshow(LinksStories, 'Headline1'), name: 'Headline 1 · Saw something you like?', tags: ['in-review'] };
export const Headline2 = { ...reshow(LinksStories, 'Headline2'), name: 'Headline 2 · From your feed to our chair', tags: ['in-review'] };
export const Headline3 = { ...reshow(LinksStories, 'Headline3'), name: 'Headline 3 · An hour that belongs to you', tags: ['in-review'] };
export const Desktop = { ...reshow(LinksStories, 'Desktop'), name: 'Link page · Desktop', tags: ['in-review'] };
export const SideBySide = { ...reshow(LinksStories, 'SideBySide'), name: 'Link page · All three, side by side', tags: ['in-review'] };
