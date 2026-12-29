import { useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryFrame } from '../../docs/components';
import { LinksV2 } from './LinksV2';

/**
 * /links/, the page behind the link in the Instagram profile (Dec 29, 2026).
 * Three versions to choose from, with the same main links and the same words,
 * all already on the live site. What each lists is in src/v2/data/linksPage.ts.
 */
const meta = {
  title: 'Site pages/Instagram links/Link page',
  tags: ['in-review'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** One stack of buttons, the two Book buttons first. One tap from the page to the booking screen. */
export const VersionA: Story = { name: 'A · One stack', globals: mobile, render: () => <LinksV2 version="stack" /> };
/** Choose a salon, then see only that salon's links. */
export const VersionB: Story = { name: 'B · Salon first', globals: mobile, render: () => <LinksV2 version="salon" /> };

/** The salon is part of the address (/links/#newburyport), so the story sets it and takes it off again. */
function Chosen() {
  useEffect(() => {
    window.location.hash = 'newburyport';
    return () => window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);
  return <LinksV2 version="salon" />;
}
export const VersionBChosen: Story = { name: 'B · Newburyport chosen', globals: mobile, render: () => <Chosen /> };

/** Service pictures first; both Book buttons stay at the bottom of the screen. */
export const VersionC: Story = { name: 'C · Services first', globals: mobile, render: () => <LinksV2 version="services" /> };

export const DesktopA: Story = { name: 'A · Desktop', render: () => <LinksV2 version="stack" /> };
export const DesktopB: Story = { name: 'B · Desktop', render: () => <LinksV2 version="salon" /> };
export const DesktopC: Story = { name: 'C · Desktop', render: () => <LinksV2 version="services" /> };

/** The place for one seasonal link. It is empty on the page; this fills it with a link that is already on the site. */
export const Featured: Story = {
  name: 'A · Featured link filled (example)',
  globals: mobile,
  render: () => <LinksV2 version="stack" featured={{ title: 'HydraFacial in Lynnfield', href: '/services/hydrafacials/', icon: 'calendar' }} />,
};

const id = 'site-pages-instagram-links-link-page';
/** The three versions next to each other, live, each in a 375 x 667 phone window. */
export const ThreeSideBySide: Story = {
  name: 'All three, side by side',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 23.5rem))', gap: 24, justifyContent: 'center', padding: 24 }}>
      <StoryFrame id={`${id}--version-a`} title="Version A" width={375} height={667} caption="A · One stack (our pick)" />
      <StoryFrame id={`${id}--version-b`} title="Version B" width={375} height={667} caption="B · Salon first" />
      <StoryFrame id={`${id}--version-c`} title="Version C" width={375} height={667} caption="C · Services first" />
    </div>
  ),
};
