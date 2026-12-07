import type { Meta, StoryObj } from '@storybook/react-vite';
import { BookV2 } from '../templates/BookV2';
import { BookFlowV2 } from './BookFlowV2';
import { HandoffDialog } from './HandoffDialog';

/**
 * The screen between any Book link and Meevo (Nov 24, 2026). Meevo opens on a
 * bare sign-in box, so this says first that it is Meraki's booking system,
 * what the guest will do there, and that a card holds the booking (from the
 * published policies). It continues on its own after BOOK_INTERSTITIAL_SECONDS
 * (8), and always offers Continue now and Stay on this page. Setting:
 * BOOK_INTERSTITIAL in src/data/site.ts ('timed', 'manual' or 'off').
 * Events: book_interstitial (shown, continue, auto, stay); book_click is sent
 * when the guest actually leaves for Meevo.
 */
const meta = {
  title: 'Components/Site components/Booking hand-off screen',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-site-components-·-nov-15-booking-hand-off-screen',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
const shade = { background: 'rgb(16 42 42 / 0.55)', minHeight: '100vh', padding: '1px 0' };
/** The site's tokens live under .v2 (ShellV2 adds it on every page). */
const frame = (salon: 'lynnfield' | 'newburyport' | 'any') => () => (
  <div className="v2" style={shade}>
    <HandoffDialog preview={salon} />
  </div>
);

export const Lynnfield: Story = { name: 'Lynnfield', render: frame('lynnfield') };
export const Newburyport: Story = { name: 'Newburyport', render: frame('newburyport') };
/** From a link that names no salon: Meevo shows its list of both salons first. */
export const NoSalonYet: Story = { name: 'No salon chosen yet', render: frame('any') };
export const NewburyportMobile: Story = { name: 'Newburyport · Mobile', globals: mobile, render: frame('newburyport') };

/** Live: press any Book link on this page to open the screen and watch the countdown (the console logs the events). */
export const OnTheBookingPage: Story = { name: 'Try it on the booking page', render: () => <BookV2 flow={<BookFlowV2 initial={{ location: 'newburyport' }} />} /> };
