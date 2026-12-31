import type { Meta, StoryObj } from '@storybook/react-vite';
import { todayInMassachusetts } from '../../data/holidayDates';
import { StoryFrame, draftDecorator } from '../../docs/components';
import { LinksV2 } from './LinksV2';

/**
 * /links/, the page behind the link in the Instagram profile (Dec 29, 2026, round 3).
 * The owner approved it with headline 1 on Dec 31, 2026 (LINKS_LIVE in src/config/launch.mjs). Headlines 2
 * and 3 were not chosen, so they keep the draft line. What it lists is in src/v2/data/linksPage.ts.
 */
const meta = {
  title: 'Site pages/Instagram links/Link page',
  tags: ['completed'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** The one on the site. It starts from the post the guest has just seen. */
export const Headline1: Story = { name: 'Headline 1 · Saw something you like?', globals: mobile, render: () => <LinksV2 headline="1" /> };
export const Headline2: Story = { name: 'Headline 2 · From your feed to our chair', decorators: [draftDecorator], globals: mobile, render: () => <LinksV2 headline="2" /> };
export const Headline3: Story = { name: 'Headline 3 · An hour that belongs to you', decorators: [draftDecorator], globals: mobile, render: () => <LinksV2 headline="3" /> };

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

/**
 * Dec 31, 2026. On phones, the two Book buttons float in a card with today's hours above them, like
 * the booking pill on the other pages. This is a day when both salons are closed, the longest message.
 */
export const BookCardDec31: Story = {
  name: 'Floating Book card, both salons closed (Dec 31)',
  globals: mobile,
  render: () => <LinksV2 oneOff={{ newburyport: [{ date: todayInMassachusetts() }], lynnfield: [{ date: todayInMassachusetts() }] }} />,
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
