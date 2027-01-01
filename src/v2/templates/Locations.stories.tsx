import type { Meta, StoryObj } from '@storybook/react-vite';
import { getLocationV2 } from '../data/site';
import { LocationPageV2 } from './LocationPageV2';
import { LocationsIndexV2 } from './LocationsIndexV2';
import { salonSchema, specialHours } from '../data/salonSchema';
import { salonGuides } from '../data/locationContent';
import { sampleArticlesV2 } from '../data/sampleArticlesV2';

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
/** The narrowest phones, 320 pixels wide. */
const narrow = { viewport: { value: 'narrow', isRotated: false } };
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

/** Nov 30 (the owner; copy draft 3): parking is free for guests; directions say Route 1 South; new rushed, parking and touch-up FAQs. The landmark was Starbucks until Dec 19; since then it is Nova Adventure Park (see the Dec 20 stories below). Nova's lot is not the guest lot. */
export const LynnfieldParkingNov30: Story = { name: 'Lynnfield · Free parking, Route 1 South (Nov 30)', render: () => <LocationPageV2 location={lynnfield} /> };
/** Nov 30 (the owner): Newburyport is in a shopping plaza with plenty of parking. Whether it is free is still open. */
export const NewburyportParkingNov30: Story = { name: 'Newburyport · Parking in the plaza (Nov 30)', render: () => <LocationPageV2 location={newburyport} /> };
/** Nov 30 (Justin): no review that names staff is shown anywhere; after the Nov 30 refresh Lynnfield shows 12 cards, and keeps its star-rating line. Switch: HIDE_STAFF_NAMED_REVIEWS in src/v2/data/reviews.ts. */
export const LynnfieldReviewsNoStaffNov30: Story = { name: 'Lynnfield · Reviews that name no staff (Nov 30)', render: () => <LocationPageV2 location={lynnfield} /> };
/** Nov 30 (Justin): the same rule site-wide. Newburyport shows 12 review cards from the Nov 30 refresh, none naming staff; the star-rating line stays. */
export const NewburyportReviewsNoStaffNov30: Story = { name: 'Newburyport · Reviews that name no staff (Nov 30)', render: () => <LocationPageV2 location={newburyport} /> };
/** Dec 8: Newburyport lists only what it offers. No Brows card (both brow services are Lynnfield only for now), Brows under "Not at this salon", and the Lashes card counts 4 services from $85, without lash tinting. */
/** The salon's own photos, supplied Dec 8, 2026, in place of the single older photo. The lobby photo, with its holiday tree, shows on the About page only. */
export const NewburyportPhotosDec8: Story = { tags: ['completed'], name: 'Newburyport · The salon’s own photos (Dec 8)', render: () => <LocationPageV2 location={newburyport} /> };
export const NewburyportPhotosMobileDec8: Story = { tags: ['completed'], name: 'Newburyport · The salon’s own photos (Dec 8, mobile)', globals: mobile, render: () => <LocationPageV2 location={newburyport} /> };
export const IndexNewburyportPhotoDec8: Story = { tags: ['completed'], name: 'Index · Newburyport card, new photo (Dec 8)', render: () => <LocationsIndexV2 /> };
export const NewburyportOffersDec8: Story = { tags: ['completed'], name: 'Newburyport · Lists only what it offers (Dec 8)', render: () => <LocationPageV2 location={newburyport} /> };
/** Dec 8: the postcard’s small line is now only the “Find the salon” link. The pages no longer explain how the pictures were made (Justin, Dec 8). */
export const LynnfieldPostcardCaptionDec8: Story = { tags: ['completed'], name: 'Lynnfield · Postcard caption, link only (Dec 8)', render: () => <LocationPageV2 location={lynnfield} /> };

/** The owner's answers, Dec 9, 2026: holiday hours under the hours table (in the hours pill and the Visit section) and in the hours FAQ. Sunday no longer says "& holidays". */
export const LynnfieldHolidayHoursDec9: Story = { tags: ['completed'], name: 'Lynnfield · Holiday hours (Dec 9)', render: () => <LocationPageV2 location={lynnfield} /> };
export const NewburyportHolidayHoursMobileDec9: Story = { tags: ['completed'], name: 'Newburyport · Holiday hours (Dec 9, mobile)', globals: mobile, render: () => <LocationPageV2 location={newburyport} /> };
/** One salon's holiday hours as the schema publishes them, for the story below. */
function SpecialHoursTable({ slug }: { slug: 'lynnfield' | 'newburyport' }) {
  const location = getLocationV2(slug)!;
  const rows = specialHours(location);
  const when = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return (
    <table style={{ borderCollapse: 'collapse', margin: '0 0 1.5rem', minWidth: 320 }}>
      <caption style={{ textAlign: 'left', fontWeight: 600, padding: '0 0 0.5rem' }}>{location.name}: holiday hours in the search-engine data</caption>
      <thead>
        <tr>
          <th style={{ textAlign: 'left', padding: '0.3rem 1rem 0.3rem 0' }}>Date</th>
          <th style={{ textAlign: 'left', padding: '0.3rem 0' }}>Hours</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.validFrom}>
            <td style={{ padding: '0.3rem 1rem 0.3rem 0' }}>{when(r.validFrom)}</td>
            <td style={{ padding: '0.3rem 0' }}>{r.opens === '00:00' && r.closes === '00:00' ? 'Closed' : '9:30 AM to 5 PM'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Dec 14: the same holiday hours in the search-engine data (schema) of both location pages and the home page, each holiday's next date
 * from the day the site is built. The visible pages don't change.
 */
export const HolidayHoursSchemaDec14: Story = {
  tags: ['in-review'],
  name: 'Holiday hours in the search-engine data (Dec 14)',
  render: () => (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-body, system-ui)' }}>
      <SpecialHoursTable slug="lynnfield" />
      <SpecialHoursTable slug="newburyport" />
    </div>
  ),
};

/**
 * Dec 14, later: both salons' search-engine data (NailSalon) now gives a price band of "$$", on the location pages and the home page.
 * A plain band, not a range worked out from the menu (cleared by the SEO check). Google's test listed it as the one optional field missing.
 */
export const PriceBandSchemaDec14: Story = {
  tags: ['in-review'],
  name: 'Price band in the search-engine data (Dec 14)',
  render: () => (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-body, system-ui)' }}>
      <table style={{ borderCollapse: 'collapse', minWidth: 320 }}>
        <caption style={{ textAlign: 'left', fontWeight: 600, padding: '0 0 0.5rem' }}>Price band in the search-engine data</caption>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '0.3rem 1rem 0.3rem 0' }}>Salon</th>
            <th style={{ textAlign: 'left', padding: '0.3rem 0' }}>Price band</th>
          </tr>
        </thead>
        <tbody>
          {[lynnfield, newburyport].map((l) => (
            <tr key={l.slug}>
              <td style={{ padding: '0.3rem 1rem 0.3rem 0' }}>{l.name}</td>
              <td style={{ padding: '0.3rem 0' }}>{String((salonSchema(l, 'https://example.com') as Record<string, unknown>).priceRange)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

/** Dec 14: the service names already in each intro link to their pages (no new words), and “Book online any time.” sits under the Book button. */
export const LynnfieldIntroLinksDec14: Story = { tags: ['in-review'], name: 'Lynnfield · Intro links, book any time (Dec 14)', render: () => <LocationPageV2 location={lynnfield} /> };
export const NewburyportIntroLinksMobileDec14: Story = {
  tags: ['in-review'],
  name: 'Newburyport · Intro links, book any time (Dec 14, mobile)',
  globals: mobile,
  render: () => <LocationPageV2 location={newburyport} />,
};

/** The plaza doors show no suite numbers, so the directions say to look for Meraki on the door. The address block keeps Ste 5. */
export const NewburyportDoorDec9: Story = { tags: ['completed'], name: 'Newburyport · Look for Meraki on the door (Dec 9)', render: () => <LocationPageV2 location={newburyport} /> };
/** Dec 11: brow and lash tinting are offered at Newburyport too (the owner, Dec 10). The page lists the Brows family, links both tint pages, and its intro, nearby-towns line, bullet and FAQ say so. Brow lamination stays in Lynnfield. */
export const NewburyportTintingDec11: Story = { tags: ['completed'], name: 'Newburyport · Brow and lash tinting (Dec 11)', render: () => <LocationPageV2 location={newburyport} /> };
export const NewburyportTintingMobileDec11: Story = { tags: ['completed'], name: 'Newburyport · Brow and lash tinting (Dec 11, mobile)', globals: mobile, render: () => <LocationPageV2 location={newburyport} /> };
/** Dec 11: the Newburyport card's summary names brow tinting, and leaves only facials, HydraFacials and brow lamination to Lynnfield. */
export const IndexNewburyportTintingDec11: Story = { tags: ['completed'], name: 'Index · Newburyport card, brow tinting (Dec 11)', render: () => <LocationsIndexV2 /> };
export const IndexHoursFaqDec9: Story = { tags: ['completed'], name: 'Index · Hours answer with holidays (Dec 9)', render: () => <LocationsIndexV2 /> };
/** Dec 15, link-only batch: Acrylic Nails joins “Book a service in …” at both salons, by its menu name and price. Nothing was swapped out. */
export const LynnfieldAcrylicDec15: Story = { tags: ['in-review'], name: 'Lynnfield · Acrylic Nails in Book a service (Dec 15)', render: () => <LocationPageV2 location={lynnfield} /> };
export const NewburyportAcrylicMobileDec15: Story = {
  tags: ['in-review'],
  name: 'Newburyport · Acrylic Nails in Book a service (Dec 15, mobile)',
  globals: mobile,
  render: () => <LocationPageV2 location={newburyport} />,
};

// Dec 19, 2026: journal guides on each salon page (waxing, gel aftercare, lash aftercare), each only
// where its service is offered. Same selection as the built page (salonGuides); the article cards
// come from the Storybook copies of the real articles.
export const LynnfieldGuidesDec19: Story = {
  tags: ['in-review'],
  name: 'Lynnfield · Guides from the journal (Dec 19)',
  render: () => <LocationPageV2 location={lynnfield} articles={salonGuides(lynnfield, sampleArticlesV2)} />,
};
export const NewburyportGuidesMobileDec19: Story = {
  tags: ['in-review'],
  name: 'Newburyport · Guides from the journal (Dec 19, mobile)',
  globals: mobile,
  render: () => <LocationPageV2 location={newburyport} articles={salonGuides(newburyport, sampleArticlesV2)} />,
};

// Dec 20, 2026 (the owner, Dec 19): Lynnfield's landmark is now "next to Nova Adventure Park" (there are two
// Starbucks on Route 1 South). Three lines on the salon page: directions, nearby towns and the parking answer.
// Nova is a landmark only: no link to it, not in the salon's business schema (the FAQ schema repeats the visible answers), and the guest lot is not Nova's lot.
export const LynnfieldNovaDirectionsDec20: Story = {
  tags: ['in-review'],
  name: 'Lynnfield · Next to Nova Adventure Park (Dec 20)',
  render: () => <LocationPageV2 location={lynnfield} articles={salonGuides(lynnfield, sampleArticlesV2)} />,
};
export const LynnfieldNovaDirectionsMobileDec20: Story = {
  tags: ['in-review'],
  name: 'Lynnfield · Next to Nova Adventure Park (Dec 20, mobile)',
  globals: mobile,
  render: () => <LocationPageV2 location={lynnfield} articles={salonGuides(lynnfield, sampleArticlesV2)} />,
};

/** Dec 25: spaces in the code between the address lines, phone number, labels, buttons and prices, so they read as separate words to search engines. It looks the same. */
export const LynnfieldSpacingDec25: Story = {
  tags: ['in-review'],
  name: 'Lynnfield · Address, phone and prices read as separate words (Dec 25)',
  render: () => <LocationPageV2 location={lynnfield} articles={salonGuides(lynnfield, sampleArticlesV2)} />,
};

/** Dec 26: on the narrowest phones (320 pixels) the table and the Directions button ran off the right side. They fit now. */
export const IndexNarrowDec26: Story = { tags: ['in-review'], name: 'Index · The salon table fits a narrow phone (Dec 26, 320)', globals: narrow, render: () => <LocationsIndexV2 /> };
export const LynnfieldNarrowDec26: Story = {
  tags: ['in-review'],
  name: 'Lynnfield · Find us fits a narrow phone (Dec 26, 320)',
  globals: narrow,
  render: () => <LocationPageV2 location={lynnfield} articles={salonGuides(lynnfield, sampleArticlesV2)} />,
};
/** Dec 29: the touch-up answer says 5 days for gel and Dazzle Dry (the owner). */
export const LynnfieldTouchUpsDec29: Story = {
  tags: ['in-review'],
  name: 'Lynnfield · Gel touch-ups within 5 days (Dec 29)',
  render: () => <LocationPageV2 location={lynnfield} articles={salonGuides(lynnfield, sampleArticlesV2)} />,
};

/** Jan 1, 2027. A salon page: the phone bar stays away until Book now and the phone number have scrolled off the top. */
export const BarAfterHeroJan1: Story = { tags: ['in-review'], name: 'Lynnfield · Phone bar waits for the hero (Jan 1, mobile)', globals: mobile, render: () => <LocationPageV2 location={lynnfield} /> };
