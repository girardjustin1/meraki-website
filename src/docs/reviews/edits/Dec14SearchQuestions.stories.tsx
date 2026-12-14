// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14SearchQuestions.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as HomeStories from '../../../v2/templates/Home.stories';
import * as JournalStories from '../../../v2/templates/Journal.stories';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · Answers to questions people search/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-answers-to-questions-people-search-edits',
  tags: ['in-review'],
} satisfies Meta;

export const HeroBookAnyTimeDec14 = { ...reshow(HomeStories, 'HeroBookAnyTimeDec14'), name: 'Home · Book any time, Sunday hours (Dec 14)', tags: ['in-review'] };
export const HeroBookAnyTimeMobileDec14 = { ...reshow(HomeStories, 'HeroBookAnyTimeMobileDec14'), name: 'Home · Book any time, Sunday hours (Dec 14, mobile)', tags: ['in-review'] };
export const LynnfieldIntroLinksDec14 = { ...reshow(LocationsStories, 'LynnfieldIntroLinksDec14'), name: 'Lynnfield · Intro links, book any time (Dec 14)', tags: ['in-review'] };
export const NewburyportIntroLinksMobileDec14 = { ...reshow(LocationsStories, 'NewburyportIntroLinksMobileDec14'), name: 'Newburyport · Intro links, book any time (Dec 14, mobile)', tags: ['in-review'] };
export const WaxArticleFirstWaxDec14 = { ...reshow(JournalStories, 'WaxArticleFirstWaxDec14'), name: 'Waxing article · First-wax line (Dec 14)', tags: ['in-review'] };
