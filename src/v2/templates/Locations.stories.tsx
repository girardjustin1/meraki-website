import type { Meta, StoryObj } from '@storybook/react-vite';
import { getLocationV2 } from '../data/site';
import { LocationPageV2 } from './LocationPageV2';
import { LocationsIndexV2 } from './LocationsIndexV2';

/**
 * Locations index (two salon cards, map, availability matrix) and the
 * location detail template, per reference/tend-audit/audit-3-studios.md.
 */
const meta = {
  title: 'Site pages/States & options/Locations',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'prototypes-nov-15-2026-·-new-site-locations',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
const lynnfield = getLocationV2('lynnfield')!;
const newburyport = getLocationV2('newburyport')!;

export const Index: Story = { render: () => <LocationsIndexV2 /> };
export const Lynnfield: Story = { render: () => <LocationPageV2 location={lynnfield} /> };
export const Newburyport: Story = { render: () => <LocationPageV2 location={newburyport} /> };
export const IndexMobile: Story = { globals: mobile, render: () => <LocationsIndexV2 /> };
export const LynnfieldMobile: Story = { globals: mobile, render: () => <LocationPageV2 location={lynnfield} /> };

/** Nov 24: the map fits both salons with room around the pins, and refits when its size changes. On phones the map credit starts folded. */
export const IndexMapNov24: Story = { name: 'Index · Map fits both salons (Nov 24)', render: () => <LocationsIndexV2 /> };
export const NewburyportMobile: Story = { name: 'Newburyport · Mobile', globals: mobile, render: () => <LocationPageV2 location={newburyport} /> };

/** Nov 24: the review shortcut note under the reviews (staging only). /review/lynnfield/ is a 302 to Google's review form, live on Vercel. */
export const LynnfieldReviewShortcut: Story = { name: 'Lynnfield · Review shortcut note (Nov 24)', render: () => <LocationPageV2 location={lynnfield} /> };

/** Nov 30 (the owner; copy draft 3): parking is free for guests; directions say Route 1 South, next to Starbucks; new rushed, parking and touch-up FAQs. Nova Adventure Park is a different lot and is not mentioned. */
export const LynnfieldParkingNov30: Story = { name: 'Lynnfield · Free parking, Route 1 South (Nov 30)', render: () => <LocationPageV2 location={lynnfield} /> };
/** Nov 30 (the owner): Newburyport is in a shopping plaza with plenty of parking. Whether it is free is still open. */
export const NewburyportParkingNov30: Story = { name: 'Newburyport · Parking in the plaza (Nov 30)', render: () => <LocationPageV2 location={newburyport} /> };
/** Nov 30 (Justin): no review that names staff is shown anywhere; after the Nov 30 refresh Lynnfield shows 12 cards, and keeps its star-rating line. Switch: HIDE_STAFF_NAMED_REVIEWS in src/v2/data/reviews.ts. */
export const LynnfieldReviewsNoStaffNov30: Story = { name: 'Lynnfield · Reviews that name no staff (Nov 30)', render: () => <LocationPageV2 location={lynnfield} /> };
/** Nov 30 (Justin): the same rule site-wide. Newburyport shows 12 review cards from the Nov 30 refresh, none naming staff; the star-rating line stays. */
export const NewburyportReviewsNoStaffNov30: Story = { name: 'Newburyport · Reviews that name no staff (Nov 30)', render: () => <LocationPageV2 location={newburyport} /> };
/** Dec 8: Newburyport lists only what it offers. No Brows card (both brow services are Lynnfield only for now), Brows under "Not at this salon", and the Lashes card counts 4 services from $85, without lash tinting. */
export const NewburyportOffersDec8: Story = { tags: ['in-review'], name: 'Newburyport · Lists only what it offers (Dec 8)', render: () => <LocationPageV2 location={newburyport} /> };
/** Dec 8: the postcard’s small line is now only the “Find the salon” link. The pages no longer explain how the pictures were made (Justin, Dec 8). */
export const LynnfieldPostcardCaptionDec8: Story = { tags: ['in-review'], name: 'Lynnfield · Postcard caption, link only (Dec 8)', render: () => <LocationPageV2 location={lynnfield} /> };
