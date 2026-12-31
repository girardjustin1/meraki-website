import type { Meta, StoryObj } from '@storybook/react-vite';
import { portraits } from '../data/images';
import { HeroV2 } from './sections';
import { ShellV2 } from './ShellV2';
import { BookButton, Pill } from './ui';

/**
 * The wrapper around every Nov 15 page: the value-prop ticker, the header with
 * its salon chooser fused to Book now, the closing booking band, the footer,
 * and on phones the sticky bar, which takes over from the header's chooser.
 * Pages only supply what goes in between.
 */
const meta = {
  title: 'Components/Site components/Page shell',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-site-components-·-nov-15-page-shell',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/** A stand-in page body, so the shell is seen around something. */
const body = (location?: 'lynnfield' | 'newburyport') => (
  <HeroV2
    title="Self-care you’ll *look forward to*"
    lead="Whether it’s a quick manicure or a slow afternoon, we make it easy to step away."
    left={portraits.nails}
    right={portraits.glow}
    strip={[portraits.silver, portraits.lashes]}
    actions={
      <>
        <BookButton location={location} label={location === 'lynnfield' ? 'Book Lynnfield' : undefined} />
        <Pill href="/services/" variant="outline">
          See the menu
        </Pill>
      </>
    }
  />
);

/** As on the home page: no salon chosen yet, and the default closing band. */
export const Default: Story = { render: () => <ShellV2 currentPath="/">{body()}</ShellV2> };

/** On a location page the header's chooser and every Book now start with that salon selected. */
export const OnALocationPage: Story = {
  name: 'On a location page',
  render: () => (
    <ShellV2 currentPath="/locations/lynnfield/" location="lynnfield" closing="See you in *Lynnfield*">
      {body('lynnfield')}
    </ShellV2>
  ),
};

/** The closing band's button can be swapped, here for the gift card page. */
export const WithAClosingAction: Story = {
  name: 'Closing band with another action',
  render: () => (
    <ShellV2
      currentPath="/gift-cards/"
      closing="Give the gift of *time off*"
      closingAction={
        <Pill href="/gift-cards/" variant="solid">
          Buy a gift card
        </Pill>
      }
    >
      {body()}
    </ShellV2>
  ),
};

/** `closing={null}` leaves the band out, as the booking page does: the page is already the booking step. */
export const WithoutClosingBand: Story = {
  name: 'Without the closing band',
  render: () => (
    <ShellV2 currentPath="/book/" closing={null}>
      {body()}
    </ShellV2>
  ),
};

/** On a phone the nav becomes a menu and a sticky bar keeps Book now and Call in reach. */
export const Mobile: Story = { globals: mobile, render: () => <ShellV2 currentPath="/">{body()}</ShellV2> };

/**
 * Nov 23 audit fix. At 390px the first screen used to show three Book now
 * buttons and two menu controls, and the header took about a third of it.
 * On phones (up to 48rem, where the fixed bottom bar appears) the header now
 * drops its location-and-booking band, since the bottom bar carries Book now
 * and Call for both salons, and tightens the ticker and logo row. The menu
 * is one labeled button in the header; the bottom bar no longer repeats it.
 * All of it is CSS media queries, so nothing moves after the page loads.
 * Tablets keep the band, and desktop is unchanged.
 */
export const HeaderMobileNov23: Story = {
  name: 'Header · Mobile (Nov 23)',
  globals: mobile,
  render: () => (
    <ShellV2 currentPath="/locations/lynnfield/" location="lynnfield" closing="See you in *Lynnfield*">
      {body('lynnfield')}
    </ShellV2>
  ),
};

/**
 * Nov 24 audit fix. The scrolling ticker cut words in half on phones ("rth
 * Shore salons"), so phones show one still message and the Gift cards link.
 * Wider screens keep the ticker; under prefers-reduced-motion it stands still
 * at every width.
 */
export const UtilityBarMobileNov24: Story = {
  name: 'Header · Mobile, still message (Nov 24)',
  globals: mobile,
  render: () => <ShellV2 currentPath="/">{body()}</ShellV2>,
};

/**
 * Dec 31, 2026. On phones, Book now and Call sit in a floating pill in place of
 * the solid bar across the bottom of the screen. It is clear of the iPhone's
 * swipe bar, and the page shows around it.
 */
export const MobileBarPillDec31: Story = {
  name: 'Phone bar · Floating pill (Dec 31)',
  tags: ['completed'],
  globals: mobile,
  render: () => <ShellV2 currentPath="/">{body()}</ShellV2>,
};

/** Dec 31, 2026. The pill over the footer, which is the same dark green: a light ring keeps it visible, and the last line stays clear above it. */
export const MobileBarPillFooterDec31: Story = {
  name: 'Phone bar · Floating pill, end of the page (Dec 31)',
  tags: ['completed'],
  globals: mobile,
  render: () => <ShellV2 currentPath="/">{body()}</ShellV2>,
  play: () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
};

/** Dec 31, 2026. The booking page before a salon is chosen: Call on its own. Once one is chosen, Book now joins it. */
export const MobileBarPillCallOnlyDec31: Story = {
  name: 'Phone bar · Floating pill, Call only (Dec 31)',
  tags: ['completed'],
  globals: mobile,
  render: () => <ShellV2 currentPath="/book/">{body()}</ShellV2>,
};

/**
 * Dec 31, 2026, replaced the same day by the floating pill, which is what this
 * story now shows. The solid bar had 34px under its buttons (it was 10px), so
 * they cleared the iPhone's swipe bar when the site is opened from Instagram.
 * The footer's last line, which the bar used to cover, shows above it.
 */
export const MobileBarRoomDec31: Story = {
  name: 'Phone bar · Room under the buttons (Dec 31)',
  tags: ['completed'],
  globals: mobile,
  render: () => <ShellV2 currentPath="/">{body()}</ShellV2>,
};

/**
 * Dec 9, 2026. A page can put its own action in the phone bar in place of
 * Book now and Call. The job post uses it for "Email your application"; the
 * post asks for no phone calls, so Call is left out there. White on the dark
 * bar, since cobalt is kept for booking.
 */
export const MobileBarOwnActionDec9: Story = {
  name: 'Phone bar · A page’s own action (Dec 9)',
  tags: ['completed'],
  globals: mobile,
  render: () => (
    <ShellV2 currentPath="/careers/front-desk-receptionist/" mobileAction={{ href: 'mailto:info@merakispainc.com?subject=Front%20Desk%20Receptionist', label: 'Email your application' }}>
      {body()}
    </ShellV2>
  ),
};

/** Dec 11, 2026. The footer's legal row links the Privacy Policy and Terms of Use, beside Spa policies. */
export const FooterLegalRowDec11: Story = {
  name: 'Footer · Privacy, Terms and Spa policies (Dec 11)',
  tags: ['completed'],
  render: () => <ShellV2 currentPath="/privacy/">{body()}</ShellV2>,
};

/** Outlines what Google is asked not to quote. Only in these stories; the site shows no marks. */
const markNoSnippet = (
  <style>{`
    span[data-nosnippet], [data-nosnippet] > * { outline: 2px dashed #c2410c; outline-offset: 3px; }
  `}</style>
);

/**
 * Dec 25, 2026. Google was free to quote header text in search results. The
 * main menu, the phone menu, the Call list and the ticker's repeats now carry
 * data-nosnippet, on a div or span, because Google ignores it on nav. The dashed
 * outlines mark those parts here; on the site nothing looks different.
 */
export const HeaderNoSnippetDec25: Story = {
  name: 'Header · Parts Google may not quote, marked (Dec 25)',
  tags: ['in-review'],
  render: () => (
    <>
      {markNoSnippet}
      <ShellV2 currentPath="/">{body()}</ShellV2>
    </>
  ),
};

/** Dec 25, on a phone, as on the site: open Menu and Call to see that both work as before. */
export const HeaderNoSnippetMobileDec25: Story = {
  name: 'Header · Menu and Call unchanged (Dec 25, mobile)',
  tags: ['in-review'],
  globals: mobile,
  render: () => <ShellV2 currentPath="/">{body()}</ShellV2>,
};
