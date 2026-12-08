import type { Meta, StoryObj } from '@storybook/react-vite';
import { BookFlowV2, type BookFlowInitial } from '../components/BookFlowV2';
import { site } from '../../data/site';
import { BookV2 } from './BookV2';

/**
 * The /book/ chooser. Its length is a setting (BOOK_FLOW in src/data/site.ts):
 * 'short', the default, is choose a salon, then that salon's Meevo booking; the
 * "Full flow" stories show 'long' (type, service, option, review). Since Nov 24,
 * 2026 both salons have their own Meevo link (Lynnfield 201081, Newburyport
 * 200831). On the site the selections live in the query string; in these
 * stories they are held in memory via `initial`. Each step view logs a GA4
 * `book_step` event ("[analytics] event book_step ..." in the console).
 */
const meta = {
  title: 'Site pages/States & options/Booking',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-15-2026-·-new-site-booking',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
const page = (initial: BookFlowInitial) => () => <BookV2 flow={<BookFlowV2 initial={initial} />} />;

/** The real per-salon links, so the long-flow stories hand off to the right salon. */
const mockSalonLinks = site.salonBookingUrls;
const fullPage = (initial: BookFlowInitial) => () => <BookV2 flow={<BookFlowV2 initial={initial} salonBookingUrls={mockSalonLinks} flow="long" />} />;

/* ── Now: choose a salon, then Meevo ─────────────────────────── */

/** /book/ today: each salon card is a cobalt Book link straight to Meevo. */
export const Start: Story = { name: 'Book · Salon hand-off (now)', render: page({}) };

/** /book/?location=lynnfield, as linked from a salon page: one click to Meevo. */
export const LocationPreSelected: Story = { name: 'Book · Hand-off, salon pre-selected (now)', render: page({ location: 'lynnfield' }) };

/** /book/?location=lynnfield&service=lashes: the Book link carries data-service="lashes" for analytics. */
export const HandoffWithService: Story = { name: 'Book · Hand-off with a service (now)', render: page({ location: 'lynnfield', service: 'lashes' }) };

/** /book/?service=signature-hydrafacial: Lynnfield is selected for the guest, with the reason. */
export const LynnfieldOnlyService: Story = { name: 'Book · Lynnfield-only service (now)', render: page({ service: 'signature-hydrafacial' }) };

/** /book/?location=newburyport&service=facials: the salon is kept and the switch to Lynnfield is offered. */
export const HandoffNotOffered: Story = { name: 'Book · Not offered at the chosen salon (now)', render: page({ location: 'newburyport', service: 'facials' }) };

/** /book/?service=massage: massage is not on the menu, so the notice shows above the salons. */
export const HandoffMassage: Story = { name: 'Book · Massage notice (now)', render: page({ service: 'massage' }) };

export const Mobile: Story = { name: 'Book · Mobile salon hand-off (now)', globals: mobile, render: page({}) };
export const MobileHandoffSalon: Story = { name: 'Book · Mobile hand-off, salon pre-selected (now)', globals: mobile, render: page({ location: 'newburyport' }) };

/* ── Later: the full flow, once per-salon links exist (mock links) ── */

/** /book/ with both salons' own links: salon, type, service, option, review. */
export const FullFlow: Story = { name: 'Book · Full flow (once per-salon links exist)', render: fullPage({}) };

/** /book/?location=lynnfield&service=lashes, as linked from a family page. */
export const FamilyPreSelected: Story = { name: 'Full flow · Family pre-selected', render: fullPage({ location: 'lynnfield', service: 'lashes' }) };

/** /book/?location=lynnfield&service=classic-lash-extensions: starts on the option step; choose one to reach the review. */
export const ServicePreSelected: Story = { name: 'Full flow · Service pre-selected', render: fullPage({ location: 'lynnfield', service: 'classic-lash-extensions' }) };

/** /book/?location=newburyport&service=signature-manicure: one option, so it opens on the review and hand-off. */
export const Review: Story = { name: 'Full flow · Review and hand-off', render: fullPage({ location: 'newburyport', service: 'signature-manicure' }) };

/** /book/?location=newburyport&service=facials: the salon is kept and the switch to Lynnfield is offered. */
export const NotOfferedAtSalon: Story = { name: 'Full flow · Not offered at the chosen salon', render: fullPage({ location: 'newburyport', service: 'facials' }) };

/** Only Lynnfield has its own link: Lynnfield goes on to the full flow, Newburyport still books straight from its card. */
export const MixedLinks: Story = {
  name: 'Full flow · Only one salon has its own link',
  render: () => <BookV2 flow={<BookFlowV2 initial={{}} salonBookingUrls={{ lynnfield: mockSalonLinks.lynnfield, newburyport: null }} flow="long" />} />,
};

export const MobileReview: Story = {
  name: 'Full flow · Mobile review',
  globals: mobile,
  render: fullPage({ location: 'lynnfield', service: 'classic-lash-extensions', option: '2-week-refill' }),
};

/**
 * Nov 24 audit fix, /book/?location=lynnfield&service=waxing at 390 px: the
 * Book link sits straight under the "Book in Lynnfield" heading, above the salon
 * card, and the bottom bar shows "Book now" next to Call (Nov 29 label standard), both to Lynnfield's
 * own Meevo page (locationId 201081). Wider screens keep the link on the card.
 */
export const MobileHandoffNov24: Story = { name: 'Book · Mobile hand-off, Book above the card (Nov 24)', globals: mobile, render: page({ location: 'lynnfield', service: 'waxing' }) };
export const MobileHandoffNewburyportNov24: Story = { name: 'Book · Mobile hand-off, Newburyport (Nov 24)', globals: mobile, render: page({ location: 'newburyport' }) };

/** Dec 8: brow lamination is Lynnfield only (the owner, Dec 2), so the full flow does not offer it to a Newburyport guest. */
export const BrowLaminationNewburyportDec8: Story = { tags: ['in-review'], name: 'Full flow · Brow lamination is not offered in Newburyport (Dec 8)', render: fullPage({ location: 'newburyport', service: 'brow-lamination' }) };
