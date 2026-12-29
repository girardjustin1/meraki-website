import { useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryFrame } from '../../docs/components';
import { LinksV2 } from './LinksV2';

/**
 * /links/, the page behind the link in the Instagram profile (Dec 29, 2026).
 * Six versions to choose from (round 2), with the same main links and only words
 * that are already on the live site. What each lists is in src/v2/data/linksPage.ts.
 */
const meta = {
  title: 'Site pages/Instagram links/Link page',
  tags: ['in-review'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** The lake from the foot of every page, with a white card over the water. One stack of buttons, Book first. */
export const VersionA: Story = { name: 'A · Lakeside', globals: mobile, render: () => <LinksV2 version="a" /> };
/** Newburyport's harbor and Lynnfield's pond as one view. Choose a salon, then see only that salon's links. */
export const VersionB: Story = { name: 'B · Two towns', globals: mobile, render: () => <LinksV2 version="b" /> };

/** The salon is part of the address (/links/#newburyport), so the story sets it and takes it off again. */
function Chosen() {
  useEffect(() => {
    window.location.hash = 'newburyport';
    return () => window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);
  return <LinksV2 version="b" />;
}
export const VersionBChosen: Story = { name: 'B · Newburyport chosen', globals: mobile, render: () => <Chosen /> };

/** A deep teal header with a portrait, then the services. Both Book buttons stay at the bottom of the screen. */
export const VersionC: Story = { name: 'C · Services first', globals: mobile, render: () => <LinksV2 version="c" /> };
/** One picture fills the first screen, with both Book buttons across the bottom. */
export const VersionD: Story = { name: 'D · Poster', globals: mobile, render: () => <LinksV2 version="d" /> };
/** One postcard per salon, with book, call and directions together. */
export const VersionE: Story = { name: 'E · Two postcards', globals: mobile, render: () => <LinksV2 version="e" /> };
/** Laid out like an Instagram profile: cover, round logo, name, then a grid. */
export const VersionF: Story = { name: 'F · Profile', globals: mobile, render: () => <LinksV2 version="f" /> };

export const DesktopA: Story = { name: 'A · Desktop', render: () => <LinksV2 version="a" /> };
export const DesktopB: Story = { name: 'B · Desktop', render: () => <LinksV2 version="b" /> };
export const DesktopC: Story = { name: 'C · Desktop', render: () => <LinksV2 version="c" /> };
export const DesktopD: Story = { name: 'D · Desktop', render: () => <LinksV2 version="d" /> };
export const DesktopE: Story = { name: 'E · Desktop', render: () => <LinksV2 version="e" /> };
export const DesktopF: Story = { name: 'F · Desktop', render: () => <LinksV2 version="f" /> };

/** The place for one seasonal link. It is empty on the page; this fills it with a link that is already on the site. */
export const Featured: Story = {
  name: 'A · Featured link filled (example)',
  globals: mobile,
  render: () => <LinksV2 version="a" featured={{ title: 'HydraFacial in Lynnfield', href: '/services/hydrafacials/', icon: 'calendar' }} />,
};

const id = 'site-pages-instagram-links-link-page';
/** The six versions next to each other, live, each in a 375 x 667 phone window. */
export const SideBySide: Story = {
  name: 'All six, side by side',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 23.5rem))', gap: 24, justifyContent: 'center', padding: 24 }}>
      <StoryFrame id={`${id}--version-a`} title="Version A" width={375} height={667} caption="A · Lakeside" />
      <StoryFrame id={`${id}--version-b`} title="Version B" width={375} height={667} caption="B · Two towns" />
      <StoryFrame id={`${id}--version-c`} title="Version C" width={375} height={667} caption="C · Services first" />
      <StoryFrame id={`${id}--version-d`} title="Version D" width={375} height={667} caption="D · Poster" />
      <StoryFrame id={`${id}--version-e`} title="Version E" width={375} height={667} caption="E · Two postcards" />
      <StoryFrame id={`${id}--version-f`} title="Version F" width={375} height={667} caption="F · Profile" />
    </div>
  ),
};
