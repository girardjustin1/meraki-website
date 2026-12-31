import { site } from '../../data/site';
import type { ArticleSummary } from '../../journal/types';
import { DarkBand, ChipGrid, FamilyTiles, OfferBand, FeatureBand, HeroEyebrow, HeroV2, JournalRow, LocationsSection, RatingLine, ReviewCarousel, Split } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, CheckList, ClientTodo, MaskedImage, Pill, TextLink } from '../components/ui';
import { HOME_GIFT_POSITION, HOME_PHOTO_BAND, HOME_TILE_ORDER, TILE_FROM_SERVICE, VALUE_TILE_ORDER, type GiftPosition, type TileOrder } from '../data/homeSettings';
import { careArt, giftArt, portraits } from '../data/images';
import { mixedReviews } from '../data/reviews';
import { benefits, locationsV2, mainFamilies } from '../data/site';
import t from './home.module.css';

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const features = [
  {
    title: 'Clean tools, every guest',
    body: 'Tools are sealed and sterilized in a medical-grade autoclave. Files and liners are single-use.',
    icon: icon('M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4'),
  },
  {
    title: 'Prices before you book',
    body: 'Every service lists its base price and time, so there are no surprises at the desk.',
    icon: icon('M12 3v18M16 7.500c-.8-1-2.2-1.5-4-1.5-2.2 0-4 1.1-4 3s1.8 2.6 4 3 4 1.1 4 3-1.8 3-4 3c-1.8 0-3.2-.5-4-1.5'),
  },
  {
    title: 'Time that is yours',
    body: 'Your appointment is reserved just for you, and we keep to a prompt schedule.',
    icon: icon('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2'),
  },
  {
    title: 'Made to fit you',
    body: 'Bring a photo or an idea. Your provider shapes the service around the look you want.',
    icon: icon('M12 20s-7-4.4-7-9.500A4 4 0 0 1 12 8a4 4 0 0 1 7 2.500C19 15.6 12 20 12 20Z'),
  },
];

/** The home hero's pictures. The page preloads the right one (`heroPreload`). */
export const homeHero = { left: portraits.nails, right: portraits.glow, strip: [portraits.silver, portraits.lashes] };

export interface HomeV2Props {
  articles?: ArticleSummary[];
  /** Service tile order. Defaults to HOME_TILE_ORDER (src/v2/data/homeSettings.ts). */
  tileOrder?: TileOrder;
  /** Where the gift card band sits. Defaults to HOME_GIFT_POSITION. */
  giftPosition?: GiftPosition;
  /** Which service each tile's "from $X" quotes. Defaults to TILE_FROM_SERVICE. */
  tileFrom?: Partial<Record<string, string>>;
  /** A wide salon photo under the hero. Defaults to HOME_PHOTO_BAND. */
  photoBand?: boolean;
  /** Storybook: show the first-time offer band although OFFER_ENABLED is off. */
  offerPreview?: boolean;
}

export function HomeV2({ articles = [], tileOrder = HOME_TILE_ORDER, giftPosition = HOME_GIFT_POSITION, tileFrom = TILE_FROM_SERVICE, photoBand = HOME_PHOTO_BAND, offerPreview }: HomeV2Props) {
  const lynnfield = locationsV2[0];
  const tiles = tileOrder === 'value' ? [...mainFamilies].sort((a, b) => (VALUE_TILE_ORDER.indexOf(a.slug) + 1 || 99) - (VALUE_TILE_ORDER.indexOf(b.slug) + 1 || 99)) : mainFamilies;
  const gift = (
    <DarkBand id="gift" title="Give the gift of *time off*" lead="A Meraki gift card works for any service at either salon, and you can send one online in minutes.">
      <div className={t.gift}>
        <div className={t.giftCopy}>
          <h3>Why it makes a good gift</h3>
          <CheckList onDark items={['Good for any service on the menu', 'Use it in Lynnfield or Newburyport', 'Buy online and send it by email', 'A treat for someone you love, including you']} />
          <div className={t.giftActions}>
            <Pill href={site.giftUrl} variant="light" rel="noopener" data-gift-button="home-band">
              Buy a gift card
            </Pill>
            <TextLink href="/gift-cards/" onDark>
              How gift cards work
            </TextLink>
          </div>
        </div>
        <MaskedImage image={giftArt.friends} shape="card" ratio="3 / 2" className={t.giftImage} />
      </div>
    </DarkBand>
  );
  return (
    <ShellV2 currentPath="/">
      <HeroV2
        // Says what and where above the H1 (audit, Nov 23, 2026): the H1 itself is the brand line.
        above={
          <HeroEyebrow>
            <span>Nail salon</span> · <span>Lynnfield &amp; Newburyport, MA</span>
          </HeroEyebrow>
        }
        title="Self-care you’ll *look forward to*"
        lead={
          <>
            Whether it’s a quick manicure or a slow afternoon, we make it easy to step away, with prices up front and <strong>time reserved just for you.</strong>
          </>
        }
        {...homeHero}
        actions={
          <>
            <BookButton />
            <Pill href="/services/" variant="outline">
              See the menu
            </Pill>
          </>
        }
        // Dec 16, the owner's choice: both salons' reviews in one count, no stars or rating. The home page shows it here only.
        // Dec 14 (SEO questions §7 and §3): booking any time and Sunday hours, right under the buttons.
        below={
          <div className={t.heroBelow}>
            <p className={t.heroNote}>Book online any time. Open seven days in Lynnfield and Newburyport, including Sundays from 10 AM to 5 PM.</p>
            <RatingLine />
          </div>
        }
      />
      {photoBand && (
        <div className={`container ${t.photoBand}`}>
          <MaskedImage image={lynnfield.photos[0]} shape="xl" ratio="21 / 9" focus="50% 72%" sizes="(max-width: 40rem) calc(100vw - 2.5rem), min(94vw, 82rem)" className={t.photoBandImage} />
        </div>
      )}
      {/* Dec 15, link-only batch: the most searched single services, linked by their menu names under the tiles. */}
      <FamilyTiles families={tiles} heading="A full menu of services, *head to toe*" withPrices fromService={tileFrom} serviceLinks={['signature-pedicure', 'signature-manicure', 'acrylic-nails']} />
      {!tileFrom['nails-and-pedicures'] && (
        <div className="container">
          <ClientTodo>
            Quote the manicure at $25 instead? The Nails tile says “from $5” because the lowest nail price is a $5 nail design or repair. Setting: TILE_FROM_SERVICE in src/v2/data/homeSettings.ts.
          </ClientTodo>
        </div>
      )}
      {/* First-time offer: off until Meraki sets it (src/v2/data/offer.ts). */}
      <OfferBand preview={offerPreview} />
      {giftPosition === 'after-tiles' && gift}

      <Split id="difference" image={lynnfield.photos[photoBand ? 1 : 0]} title="The Meraki *difference*">
        <p>Meraki means doing something with soul, creativity and love. For us that is a calm, spotless salon, providers who listen, and an hour that belongs to you from the moment you sit down.</p>
        <BookButton />
        <ChipGrid chips={benefits} />
      </Split>

      <ReviewCarousel reviews={mixedReviews(10)} />

      <LocationsSection lead="Find us in Lynnfield and Newburyport. Both salons are open seven days a week, with evening hours on weekdays." />

      {giftPosition === 'after-locations' && gift}

      {/* No staff pictures or team section: the team prefer not to be shown (owner, Nov 15, 2026). */}
      <FeatureBand
        id="care"
        title="Care in *every detail*"
        lead="Nail technicians, lash artists and estheticians who take their time, and take care of the details."
        features={features}
        left={careArt.left}
        right={careArt.right}
        link={{ label: 'Plan your visit', href: '/plan-your-visit/' }}
      />

      <JournalRow articles={articles} />
    </ShellV2>
  );
}
