import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleArticles } from '../../journal/sample-articles';
import { homePageSchema, webSiteSchema } from '../../lib/seo';
import { TILE_FROM_PROPOSAL } from '../data/homeSettings';
import { liveSampleArticles } from '../data/sampleArticlesV2';
import { locationsV2 } from '../data/site';
import { HomeV2 } from './HomeV2';
import { SearchPhoto } from './samples/SearchPhoto';

/**
 * The Nov 15, 2026 version: site structure, layout and content strategy
 * modeled on the audit of hellotend.com, in Meraki's own brand.
 */
const meta = {
  title: 'Site pages/States & options/Home',
  id: 'prototypes-nov-15-2026-·-new-site-home',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };

/**
 * As it will launch. The Journal is live from Dec 6, 2026 (JOURNAL_LAUNCH = 'live'),
 * so the home page shows its newest three published articles, as the route does.
 */
export const Desktop: Story = { render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };
export const Mobile: Story = { globals: mobile, render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };

/** The home page as it was while the Journal was hidden (until Dec 6, 2026): no article row. */
export const JournalHidden: Story = { name: 'Before the Journal went live: no article row', render: () => <HomeV2 articles={[]} /> };

/**
 * Journal option (a), Nov 23: publish the three newest articles, the ones the
 * home page shows, and keep the article row. Set JOURNAL_LAUNCH to
 * 'homepage-three' in src/config/launch.mjs.
 */
export const JournalOptionA: Story = {
  name: 'Journal option (a): three articles published',
  render: () => <HomeV2 articles={sampleArticles.slice(0, 3)} />,
};

/**
 * Proposal, Nov 24 (setting TILE_FROM_SERVICE in src/v2/data/homeSettings.ts):
 * the Nails tile quotes the express manicure, "from $25", instead of the $5
 * nail design or repair. Adopted on Nov 30 (the owner): this is now the site default.
 */
export const TilePriceManicure: Story = { name: 'Option · Nails tile from $25 (Nov 24)', render: () => <HomeV2 articles={[]} tileFrom={TILE_FROM_PROPOSAL} /> };

/** Proposal, Nov 24 (HOME_TILE_ORDER = 'value'): Nails, Facials, Waxing, Lashes, HydraFacials, Brows. */
export const TileOrderValue: Story = { name: 'Option · Tiles led by facials and waxing (Nov 24)', render: () => <HomeV2 articles={[]} tileOrder="value" /> };

/** Proposal, Nov 24 (HOME_GIFT_POSITION = 'after-tiles'): the gift card band straight under the tiles, for a December launch. */
export const GiftAfterTiles: Story = { name: 'Option · Gift cards under the tiles (Nov 24)', render: () => <HomeV2 articles={[]} giftPosition="after-tiles" /> };

/** All three proposals together: the December version of the home page. */
export const DecemberAllOptions: Story = {
  name: 'Option · December, all three (Nov 24)',
  render: () => <HomeV2 articles={[]} tileOrder="value" giftPosition="after-tiles" tileFrom={TILE_FROM_PROPOSAL} />,
};
export const DecemberAllOptionsMobile: Story = {
  name: 'Option · December, all three (Nov 24, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={[]} tileOrder="value" giftPosition="after-tiles" tileFrom={TILE_FROM_PROPOSAL} />,
};

/** Nov 24 (the owner's call): the first-time offer band under the tiles. Off on the site (OFFER_ENABLED) and empty until Meraki sets the offer. */
export const OfferBandPreview: Story = { name: 'Option · First-time offer band (off on the site, Nov 24)', render: () => <HomeV2 articles={[]} offerPreview /> };

/** Nov 30 (the owner): add-ons are their own category, so the Nails tile now quotes the express manicure ($25) on the site. */
export const NailsTileNov30: Story = { name: 'Nails tile from $25, now on the site (Nov 30)', render: () => <HomeV2 articles={[]} /> };

/** Nov 30 (Justin): no review that names staff is shown; the home carousel mixes 10 cards from both salons after the Nov 30 refresh. */
export const HomeReviewsNoStaffNov30: Story = { name: 'Home · Reviews that name no staff (Nov 30)', render: () => <HomeV2 articles={[]} /> };

// Dec 11: the right portrait is the hero's main picture. It is preloaded and loads first, and the phone strip puts
// it in the higher of the two pictures a phone sees first (it was a lazy-loaded extra picture before).
export const HeroPictureDec11: Story = { tags: ['completed'], name: 'Home · Hero picture loads first (Dec 11)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };
export const HeroPictureMobileDec11: Story = { tags: ['completed'], name: 'Home · Hero picture loads first (Dec 11, mobile)', globals: mobile, render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };

/** Dec 14: under the hero buttons, “Book online any time.” and the Sunday hours (open seven days, Sundays 10 AM to 5 PM), from questions people search. */
export const HeroBookAnyTimeDec14: Story = { tags: ['in-review'], name: 'Home · Book any time, Sunday hours (Dec 14)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };
export const HeroBookAnyTimeMobileDec14: Story = {
  tags: ['in-review'],
  name: 'Home · Book any time, Sunday hours (Dec 14, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} />,
};
/** Dec 15, link-only batch: Signature Pedicure, Signature Manicure and Acrylic Nails linked by their menu names under the service tiles. No heading, no new words. */
export const ServiceLinksUnderTilesDec15: Story = { tags: ['in-review'], name: 'Home · Three services linked under the tiles (Dec 15)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };
export const ServiceLinksUnderTilesMobileDec15: Story = {
  tags: ['in-review'],
  name: 'Home · Three services linked under the tiles (Dec 15, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} />,
};

/** Dec 25: a space in the code between each tile's name and price, so search engines read "Lashes from $30", not "Lashesfrom $30". It looks the same. */
export const TileSpacingDec25: Story = { tags: ['in-review'], name: 'Home · Tile names and prices read as separate words (Dec 25)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };

/** Dec 25, second pass: the same space between one tile and the next ("$30 Brows"), and around the addresses and phone numbers further down and in the footer. It looks the same. */
export const NeighborSpacingDec25: Story = { tags: ['in-review'], name: 'Home · Tiles, buttons and phone numbers read as separate words (Dec 25)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };

/** Dec 25: the site-name details in the home page's search-engine data, from the same code the page uses. The visible page doesn't change. */
export const SiteNameSchemaDec25: Story = {
  tags: ['in-review'],
  name: 'Home · Site name in the search-engine data (Dec 25)',
  render: () => (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-body, system-ui)' }}>
      <p style={{ fontWeight: 600 }}>The home page’s WebSite block, as published</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(webSiteSchema('https://www.merakispainc.com'), null, 2)}</pre>
    </div>
  ),
};

/** Dec 26: the opening shows one Google review count for both salons, with no stars or rating, and the second line further down is gone. */
export const ReviewLineDec26: Story = { tags: ['in-review'], name: 'Home · 327 Google reviews across both salons (Dec 26)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };
export const ReviewLineMobileDec26: Story = { tags: ['in-review'], name: 'Home · 327 Google reviews across both salons (Dec 26, mobile)', globals: mobile, render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };

const salonPhoto = locationsV2[0].photos[1];

/** Dec 31: the photo the home page suggests to Google and to shared links, how it crops, and the search-engine data that names it. */
export const SearchPhotoDec31: Story = {
  tags: ['completed'],
  name: 'Home · Photo for search and shared links (Dec 31)',
  render: () => <SearchPhoto photo={salonPhoto} schema={homePageSchema(salonPhoto, 'https://www.merakispainc.com')} />,
};
/** Dec 31: the same photo sits beside “The Meraki difference”, where the manicure bar photo was, so guests see the photo that search results may show. */
export const SalonPhotoDec31: Story = { tags: ['completed'], name: 'Home · Salon photo beside The Meraki difference (Dec 31)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} /> };
export const SalonPhotoMobileDec31: Story = {
  tags: ['completed'],
  name: 'Home · Salon photo beside The Meraki difference (Dec 31, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} />,
};
/** Dec 31, option, not approved (HOME_PHOTO_BAND in src/v2/data/homeSettings.ts): the manicure bar photo wide under the hero. Off on the site. */
export const PhotoBandDec31: Story = { tags: ['on-hold'], name: 'Option · Salon photo under the hero (Dec 31)', render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} photoBand /> };
export const PhotoBandMobileDec31: Story = {
  tags: ['on-hold'],
  name: 'Option · Salon photo under the hero (Dec 31, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} photoBand />,
};

/** Jan 1, 2027. On phones the hero's own buttons show on their own: the floating bar waits until they have scrolled away. Scroll down to bring it up. */
export const BarAfterHeroJan1: Story = {
  tags: ['in-review'],
  name: 'Home · Phone bar waits for the hero (Jan 1, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} />,
};
/** Jan 1, 2027. The same page, scrolled past the hero's buttons: the bar is up. */
export const BarAfterHeroScrolledJan1: Story = {
  tags: ['in-review'],
  name: 'Home · Phone bar, past the hero (Jan 1, mobile)',
  globals: mobile,
  render: () => <HomeV2 articles={liveSampleArticles().slice(0, 3)} />,
  play: () => window.scrollTo({ top: 900, behavior: 'instant' }),
};
