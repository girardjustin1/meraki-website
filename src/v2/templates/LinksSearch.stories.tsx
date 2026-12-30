import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryFrame } from '../../docs/components';
import { LinksSearch } from './LinksSearch';

/**
 * A search-led version of the Instagram link page (Dec 29, 2026), to compare with round 3 and round 1,
 * version C. No live page uses it. What it lists is in src/v2/data/linksSearch.ts.
 */
const meta = {
  title: 'Site pages/Instagram links/Search-led version',
  tags: ['in-review'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

export const SearchLed: Story = { name: 'Search-led', globals: mobile, render: () => <LinksSearch /> };
export const SearchLedDesktop: Story = { name: 'Desktop', render: () => <LinksSearch /> };
/** From January 1: the dated offer has left by itself. */
export const AfterTheOffer: Story = { name: 'After the offer ends', globals: mobile, render: () => <LinksSearch offer={null} /> };

/** The three versions next to each other, live, each in a 375 x 667 phone window. */
export const ThreeVersions: Story = {
  name: 'Three versions, side by side',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 23.5rem))', gap: 24, justifyContent: 'center', padding: 24 }}>
      <StoryFrame id="site-pages-instagram-links-round-1--round-one-c" title="Round 1, option C" width={375} height={667} caption="Round 1, option C" />
      <StoryFrame id="site-pages-instagram-links-link-page--headline-1" title="Round 3" width={375} height={667} caption="Round 3, headline 1" />
      <StoryFrame id="site-pages-instagram-links-search-led-version--search-led" title="Search-led" width={375} height={667} caption="Search-led" />
    </div>
  ),
};
