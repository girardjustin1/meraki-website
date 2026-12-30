import type { Meta, StoryObj } from '@storybook/react-vite';
import { todayInMassachusetts } from '../../data/holidayDates';
import { StoryFrame, draftDecorator } from '../../docs/components';
import { LinksV2 } from './LinksV2';

/**
 * /links/, the page behind the link in the Instagram profile (Dec 29, 2026, round 3).
 * The owner has not approved it, so it is not on the site (LINKS_LIVE in src/config/launch.mjs).
 * One page with three headlines to choose from. What it lists is in src/v2/data/linksPage.ts.
 */
const meta = {
  title: 'Site pages/Instagram links/Link page',
  tags: ['in-review'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** Our pick. It starts from the post the guest has just seen. */
export const Headline1: Story = { name: 'Headline 1 · Saw something you like?', globals: mobile, render: () => <LinksV2 headline="1" /> };
export const Headline2: Story = { name: 'Headline 2 · From your feed to our chair', globals: mobile, render: () => <LinksV2 headline="2" /> };
export const Headline3: Story = { name: 'Headline 3 · An hour that belongs to you', globals: mobile, render: () => <LinksV2 headline="3" /> };

export const Desktop: Story = { name: 'Desktop', render: () => <LinksV2 /> };

/** The place for one seasonal link. It is empty on the page; this fills it with a link that is already on the site. */
export const Featured: Story = {
  name: 'Featured link filled (example)',
  globals: mobile,
  render: () => <LinksV2 featured={{ title: 'HydraFacial in Lynnfield', href: '/services/hydrafacials/', icon: 'calendar' }} />,
};

/** A day when one salon is closed and the other is open. An example: neither salon has such a day set. */
export const OneSalonClosed: Story = {
  name: 'One salon closed today (example)',
  globals: mobile,
  render: () => <LinksV2 oneOff={{ newburyport: [{ date: todayInMassachusetts() }], lynnfield: [] }} />,
};

const id = 'site-pages-instagram-links-link-page';
/** The three headlines next to each other, live, each in a 375 x 667 phone window. */
export const SideBySide: Story = {
  name: 'All three, side by side',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 23.5rem))', gap: 24, justifyContent: 'center', padding: 24 }}>
      <StoryFrame id={`${id}--headline-1`} title="Headline 1" width={375} height={667} caption="1 · Saw something you like?" />
      <StoryFrame id={`${id}--headline-2`} title="Headline 2" width={375} height={667} caption="2 · From your feed to our chair" />
      <StoryFrame id={`${id}--headline-3`} title="Headline 3" width={375} height={667} caption="3 · An hour that belongs to you" />
    </div>
  ),
};
