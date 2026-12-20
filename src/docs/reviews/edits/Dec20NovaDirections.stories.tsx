// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec20NovaDirections.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as LocationsStories from '../../../v2/templates/Locations.stories';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 20 · Lynnfield next to Nova Adventure Park/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-20-·-lynnfield-next-to-nova-adventure-park-edits',
  tags: ['in-review'],
} satisfies Meta;

export const LynnfieldNovaDirectionsDec20 = {
  ...reshow(LocationsStories, 'LynnfieldNovaDirectionsDec20'),
  name: 'Lynnfield · Next to Nova Adventure Park (Dec 20)',
  tags: ['in-review'],
};
export const LynnfieldNovaDirectionsMobileDec20 = {
  ...reshow(LocationsStories, 'LynnfieldNovaDirectionsMobileDec20'),
  name: 'Lynnfield · Next to Nova Adventure Park (Dec 20, mobile)',
  tags: ['in-review'],
};
export const FamilyHubFacialsNovaDec20 = {
  ...reshow(ServicesStories, 'FamilyHubFacialsNovaDec20'),
  name: 'Family hub · Facials, Lynnfield next to Nova Adventure Park (Dec 20)',
  tags: ['in-review'],
};
