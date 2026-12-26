import type { Meta, StoryObj } from '@storybook/react-vite';
import { getLocation } from '../../data/locations';
import { photoSlots } from '../../data/realPhotos';
import { getFamily } from '../../data/services';
import { site } from '../../data/site';
import { sampleArticles } from '../../journal/sample-articles';
import { v2Decorator } from '../../docs/components/v2Decorator';
import { giftArt, portraits, teamPhotos } from '../data/images';
import { familySteps } from '../data/steps';
import { familyScenes } from '../templates/FamilyPageV2';
import { allReviews, mixedReviews, reviewsFor } from '../data/reviews';
import { benefits, locationsV2, mainFamilies } from '../data/site';
import {
  ChipGrid,
  DarkBand,
  ExpandPills,
  FamilyCardV2,
  FamilyTiles,
  FaqSection,
  FeatureBand,
  HeroEyebrow,
  HeroRating,
  HeroV2,
  IllustratedSteps,
  JournalRow,
  NumberedSteps,
  LocationMap,
  LocationRow,
  LocationsSection,
  OfferBand,
  RatingLine,
  RealPhotoBand,
  ReviewCarousel,
  SceneStrip,
  Split,
  type Feature,
} from './sections';
import { serviceSteps } from '../data/serviceSteps';
import { BookButton, CheckList, MaskedImage, Pill, TextLink } from './ui';

/**
 * The page sections every Nov 15 template is assembled from. Each mirrors a
 * module from the Tend audit, rebuilt for a two-salon spa. One story per
 * export of `sections.tsx`, with the same content the home page uses.
 */
const meta = {
  title: 'Components/Site components/Sections',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-site-components-·-nov-15-sections',
  decorators: [v2Decorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const mobile = { viewport: { value: 'mobile', isRotated: false } };
const [lynnfield, newburyport] = locationsV2;

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/** The same four points the home page makes. */
const features: Feature[] = [
  {
    title: 'Clean tools, every guest',
    body: 'Tools are sealed and sterilized in a medical-grade autoclave. Files and liners are single-use.',
    icon: icon('M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4'),
  },
  {
    title: 'Prices before you book',
    body: 'Every service lists its base price and time, so there are no surprises at the desk.',
    icon: icon('M12 3v18M16 7.5c-.8-1-2.2-1.5-4-1.5-2.2 0-4 1.1-4 3s1.8 2.6 4 3 4 1.1 4 3-1.8 3-4 3c-1.8 0-3.2-.5-4-1.5'),
  },
  {
    title: 'Time that is yours',
    body: 'Your appointment is reserved just for you, and we keep to a prompt schedule.',
    icon: icon('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2'),
  },
  {
    title: 'Made to fit you',
    body: 'Bring a photo or an idea. Your provider shapes the service around the look you want.',
    icon: icon('M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20Z'),
  },
];

const hero = (
  <HeroV2
    title="Self-care you’ll *look forward to*"
    lead={
      <>
        Whether it’s a quick manicure or a slow afternoon, we make it easy to step away, with prices up front and <strong>time reserved just for you.</strong>
      </>
    }
    left={portraits.nails}
    right={portraits.glow}
    strip={[portraits.silver, portraits.lashes]}
    actions={
      <>
        <BookButton />
        <Pill href="/services/" variant="outline">
          See the menu
        </Pill>
      </>
    }
  />
);

/** Centered promise between two capsule portraits. It holds the page's only h1. */
export const Hero: Story = { name: 'HeroV2', render: () => hero };
export const HeroMobile: Story = { name: 'HeroV2 (mobile)', globals: mobile, render: () => hero };

/**
 * Dec 8, page speed: only the left portrait loads first (it is the one the page preloads); the right one and the phone strip follow.
 * Each portrait also has a 400 px copy, which is the file a phone or a standard desktop screen now gets. Nothing looks different.
 */
export const HeroOneLeadPictureDec8: Story = { tags: ['completed'], name: 'HeroV2 · one lead picture, smaller copies (Dec 8)', render: () => hero };
export const HeroOneLeadPictureMobileDec8: Story = { tags: ['completed'], name: 'HeroV2 · one lead picture, smaller copies (Dec 8, mobile)', globals: mobile, render: () => hero };

/**
 * Dec 10, alt text: a real photo in the hero keeps its description, on a desktop and on a phone, where the strip
 * stands in for the two side pictures. Painted pictures stay alt="" (their data says so). Shown here with two of
 * the Newburyport salon photos; no page puts real photos in a hero yet.
 */
const [firstPhoto, secondPhoto] = getLocation('newburyport')!.photos;
const photoHero = (
  <HeroV2
    title="Self-care you’ll *look forward to*"
    lead="The same hero, with two of the Newburyport salon photos in place of the painted portraits."
    left={firstPhoto}
    right={secondPhoto}
    strip={[portraits.silver]}
    actions={<BookButton />}
  />
);
export const HeroRealPhotosAltDec10: Story = { tags: ['completed'], name: 'HeroV2 · real photos keep their alt text (Dec 10)', render: () => photoHero };
export const HeroRealPhotosAltMobileDec10: Story = { tags: ['completed'], name: 'HeroV2 · real photos keep their alt text (Dec 10, mobile)', globals: mobile, render: () => photoHero };

/** Text-only quick links to each family page, straight under the hero. */
export const Tiles: Story = { name: 'FamilyTiles', render: () => <FamilyTiles families={mainFamilies} heading="A full menu of services, *head to toe*" /> };

/**
 * Nov 23, 2026 (home page): each tile adds a small decorative picture and the
 * family's lowest base price, so lashes and HydraFacial read as real services.
 */
export const TilesWithPrices: Story = {
  name: 'FamilyTiles · with prices (Nov 23)',
  render: () => <FamilyTiles families={mainFamilies} heading="A full menu of services, *head to toe*" withPrices />,
};
/** Nov 24 proposal: the Nails tile quotes the express manicure ($25), not the $5 nail repair. Setting: TILE_FROM_SERVICE. */
export const TilesWithPricesManicure: Story = {
  name: 'FamilyTiles · Nails from the manicure (Nov 24 option)',
  render: () => <FamilyTiles families={mainFamilies} heading="A full menu of services, *head to toe*" withPrices fromService={{ 'nails-and-pedicures': 'express-manicure' }} />,
};
export const TilesWithPricesMobile: Story = {
  name: 'FamilyTiles · with prices (Nov 23, mobile)',
  globals: mobile,
  render: () => <FamilyTiles families={mainFamilies} heading="A full menu of services, *head to toe*" withPrices />,
};

/**
 * Nov 23, 2026: the line above the home H1 that says what and where, and a
 * compact rating that always names its salon (the two profiles differ).
 */
export const HeroEyebrowRating: Story = {
  name: 'HeroEyebrow + HeroRating (Nov 23)',
  render: () => (
    <div className="container" style={{ display: 'grid', justifyItems: 'center', gap: '1rem', padding: '2rem var(--gutter)' }}>
      <HeroEyebrow><span>Nail salon</span> · <span>Lynnfield &amp; Newburyport, MA</span></HeroEyebrow>
      <HeroRating location={lynnfield} />
      <HeroRating location={newburyport} />
    </div>
  ),
};

/**
 * Nov 23, 2026: a slot for REAL photos (src/data/realPhotos.ts). Empty,
 * staging and Storybook show the brief; production shows nothing.
 */
export const RealPhotos: Story = {
  name: 'RealPhotoBand · empty slot (Nov 23)',
  render: () => <RealPhotoBand slot={photoSlots['hydrafacial-machine']} title="In the *treatment room*" placeholders />,
};

/**
 * Nov 23, 2026: while a slot has no real photos, painted stand-ins in the
 * site's style fill it under a "looks to ask for" title. They carry no label,
 * and show on the live site too since Dec 8, 2026 (STAND_INS_IN_PRODUCTION).
 */
export const RealPhotosStandIns: Story = {
  name: 'RealPhotoBand · illustrated stand-ins (Nov 23)',
  render: () => <RealPhotoBand slot={photoSlots['nails-work']} title="Recent *work*" placeholders />,
};
export const RealPhotosStandInsLashes: Story = {
  name: 'RealPhotoBand · stand-ins, lashes (Nov 23)',
  render: () => <RealPhotoBand slot={photoSlots['lashes-work']} title="Recent *work*" placeholders />,
};
export const RealPhotosStandInsMobile: Story = {
  name: 'RealPhotoBand · stand-ins (Nov 23, mobile)',
  globals: mobile,
  render: () => <RealPhotoBand slot={photoSlots['nails-work']} title="Recent *work*" placeholders />,
};

/**
 * Dec 8, 2026: the band as the live site shows it. The pictures carry no label,
 * the lead reads "Popular looks", and the note for Meraki is staging only.
 */
export const RealPhotosLooksLiveDec8: Story = {
  tags: ['completed'],
  name: 'RealPhotoBand · looks on the live site, no label (Dec 8)',
  render: () => <RealPhotoBand slot={photoSlots['nails-work']} title="Recent *work*" placeholders={false} standIns />,
};
export const RealPhotosLooksLiveLashesDec8: Story = {
  tags: ['completed'],
  name: 'RealPhotoBand · lash looks on the live site (Dec 8)',
  render: () => <RealPhotoBand slot={photoSlots['lashes-work']} title="Recent *work*" placeholders={false} standIns />,
};

/** The same band once photos are added. Shown here with the real Lynnfield salon photos, only to preview the layout. */
export const RealPhotosFilled: Story = {
  name: 'RealPhotoBand · filled, layout preview (Nov 23)',
  render: () => (
    <RealPhotoBand
      slot={{ ...photoSlots['newburyport-salon'], photos: lynnfield.photos.slice(0, 4).map((p) => ({ ...p, source: 'Meraki Spa', permission: 'layout preview only' })) }}
      title="Inside the *salon*"
      lead="Layout preview with the Lynnfield photos; the Newburyport slot is still empty."
    />
  ),
};

/** The numbers come from the two Google profiles on the day the reviews were fetched. */
export const Rating: Story = {
  name: 'RatingLine',
  render: () => (
    <div className="container" style={{ display: 'grid', gap: '1rem', padding: '2rem var(--gutter)' }}>
      <RatingLine />
      <RatingLine location={lynnfield} />
      <RatingLine location={newburyport} />
      <RatingLine location={lynnfield} textOnly />
      <div style={{ padding: '1.5rem', borderRadius: 25, background: 'var(--v2-band)' }}>
        <RatingLine onDark />
      </div>
    </div>
  ),
};

/** Image beside copy. Here with a rating line, the booking button and a chip grid, as on the home page. */
export const SplitFeature: Story = {
  name: 'Split',
  render: () => (
    <Split id="difference" image={lynnfield.photos[0]} title="The Meraki *difference*">
      <p>Meraki means doing something with soul, creativity and love. For us that is a calm, spotless salon, providers who listen, and an hour that belongs to you from the moment you sit down.</p>
      <RatingLine />
      <BookButton />
      <ChipGrid chips={benefits} />
    </Split>
  ),
};

export const SplitFlipped: Story = {
  name: 'Split, image on the right',
  render: () => (
    <Split id="rooms" flip shape="card" ratio="4 / 3" image={lynnfield.photos[2]} title="Quiet rooms for *skin care*">
      <p>Facials and HydraFacials are offered at our Lynnfield salon.</p>
      <BookButton location="lynnfield" service="facials" label="Book Lynnfield" />
    </Split>
  ),
};

/** Two columns of check chips. Chips past `visible` sit behind a "View more" toggle. */
export const Chips: Story = {
  name: 'ChipGrid',
  render: () => (
    <div className="container" style={{ maxWidth: 720, padding: '2rem var(--gutter)' }}>
      <ChipGrid chips={benefits} />
    </div>
  ),
};

/**
 * Nov 24: on phones only 4 chips show before "View more" (the other 8 are
 * behind it); wider screens still show 8. Set with `visibleSmall`.
 */
export const ChipsMobile: Story = {
  name: 'ChipGrid · Mobile, 4 then View more (Nov 24)',
  globals: mobile,
  render: () => (
    <div className="container" style={{ padding: '2rem var(--gutter)' }}>
      <ChipGrid chips={benefits} />
    </div>
  ),
};

/** Real Google reviews, shown as written, with the month and the salon on every card. */
export const Reviews: Story = { name: 'ReviewCarousel', render: () => <ReviewCarousel reviews={mixedReviews(10)} /> };

/** The shortest and the longest review that the site shows, with two in between. */
const byLength = [...allReviews].sort((a, b) => a.text.length - b.text.length);
const shortAndLong = [byLength[0], byLength[byLength.length - 1], byLength[Math.floor(byLength.length / 2)], byLength[1]];
const reviewsCentered = () => <ReviewCarousel reviews={shortAndLong} />;

/** Dec 8: the quote is centered in the space above the footer row, so a short review no longer hangs at the top of a tall card. The cards keep one height. */
export const ReviewsCenteredDec8: Story = { tags: ['completed'], name: 'ReviewCarousel · quote centered, shortest and longest (Dec 8)', render: reviewsCentered };
export const ReviewsCenteredTabletDec8: Story = { tags: ['completed'], name: 'ReviewCarousel · quote centered (Dec 8, tablet)', globals: { viewport: { value: 'tablet768', isRotated: false } }, render: reviewsCentered };
export const ReviewsCenteredMobileDec8: Story = { tags: ['completed'], name: 'ReviewCarousel · quote centered (Dec 8, mobile)', globals: mobile, render: reviewsCentered };

export const ReviewsForOneSalon: Story = {
  name: 'ReviewCarousel, one salon',
  render: () => <ReviewCarousel reviews={reviewsFor('lynnfield').slice(0, 8)} location={lynnfield} title="What guests say in *Lynnfield*" />,
};

/** MapLibre with OpenFreeMap tiles, loaded only when scrolled near. Without JavaScript it is a list of addresses with directions links. */
export const Map: Story = {
  name: 'LocationMap',
  render: () => (
    <div className="container" style={{ maxWidth: 760, padding: '2rem var(--gutter)' }}>
      <LocationMap />
    </div>
  ),
};

/** One salon as a soft rounded row: name, rating, address, hours and three actions. */
export const Row: Story = {
  name: 'LocationRow',
  render: () => (
    <div className="container" style={{ display: 'grid', gap: '1rem', maxWidth: 720, padding: '2rem var(--gutter)' }}>
      <LocationRow location={lynnfield} />
      <LocationRow location={newburyport} />
    </div>
  ),
};

/** Both rows beside the map: the home page's locations section. */
export const Locations: Story = {
  name: 'LocationsSection',
  render: () => <LocationsSection lead="Find us in Lynnfield and Newburyport. Both salons are open seven days a week, with evening hours on weekdays." />,
};
export const LocationsMobile: Story = { name: 'LocationsSection (mobile)', globals: mobile, render: Locations.render };

/** The one dark band on a page. On the home page it carries gift cards. */
export const Band: Story = {
  name: 'DarkBand',
  render: () => (
    <DarkBand id="gift" title="Give the gift of *time off*" lead="A Meraki gift card works for any service at either salon, and you can send one online in minutes.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center', marginTop: '2.5rem' }}>
        <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start' }}>
          <CheckList onDark items={['Good for any service on the menu', 'Use it in Lynnfield or Newburyport', 'Buy online and send it by email']} />
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
            <Pill href={site.giftUrl} variant="light" rel="noopener">
              Buy a gift card
            </Pill>
            <TextLink href="/gift-cards/" onDark>
              How gift cards work
            </TextLink>
          </div>
        </div>
        <MaskedImage image={giftArt.cards} shape="card" ratio="3 / 2" />
      </div>
    </DarkBand>
  ),
};

/** Four icon cards between two circular team photos. */
export const Features: Story = {
  name: 'FeatureBand',
  render: () => (
    <FeatureBand
      id="team"
      title="Artists who love *what they do*"
      lead="Nail technicians, lash artists and estheticians who take their time, and take care of the details."
      features={features}
      left={teamPhotos.nailTech}
      right={teamPhotos.esthetician}
      link={{ label: 'Meet the team', href: '/team/' }}
    />
  ),
};

/** Three articles with a link to the Journal. Renders nothing when there are no articles. */
export const Journal: Story = { name: 'JournalRow', render: () => <JournalRow articles={sampleArticles} /> };

/** Pill-row accordion on native details elements, so the answers are in the HTML and it works without JavaScript. */
export const Faq: Story = {
  name: 'FaqSection',
  render: () => (
    <FaqSection
      title="Good to know *before you book*"
      lead="Short answers to what guests ask most."
      items={[
        { question: 'Which services does each salon offer?', answer: `Lynnfield: ${lynnfield.summary} Newburyport: ${newburyport.summary}` },
        { question: 'Can I book a massage?', answer: 'Not yet. Massage resumes at our Lynnfield salon in January 2027, and it is not offered in Newburyport.' },
        { question: 'Where can I use a Meraki gift card?', answer: 'A Meraki gift card works for any service on the menu, at either salon.' },
      ]}
    />
  ),
};

const pillItems = features.map((f) => ({ label: f.title, detail: f.body }));

/** Expandable rows for "what is included" (ticks) or "how it goes" (numbers). */
export const Expand: Story = {
  name: 'ExpandPills',
  render: () => (
    <div className="container" style={{ display: 'grid', gap: '2rem', maxWidth: 760, padding: '2rem var(--gutter)' }}>
      <ExpandPills items={pillItems} />
      <ExpandPills ordered items={pillItems.slice(0, 3)} />
    </div>
  ),
};

/**
 * The written steps with a painted illustration each (Nov 16). On a family page they sit in the dark band with
 * their detail text; on a service page they are a short row of picture and label. Painted look only.
 */
export const Steps: Story = {
  name: 'IllustratedSteps',
  render: () => {
    const steps = familySteps('facials') ?? [];
    return (
      <div style={{ display: 'grid', gap: '3rem', padding: '2rem 0' }}>
        <div className="container">
          <IllustratedSteps steps={steps} compact />
        </div>
        <DarkBand id="steps-band" title="What’s included in your *facial?*" lead="The same six steps, with their detail, as on the family page.">
          <IllustratedSteps steps={steps} onDark />
        </DarkBand>
      </div>
    );
  },
};

/** A row of painted treatment scenes, each a link to the service it shows (Nov 16). Painted look only. */
export const Scenes: Story = {
  name: 'SceneStrip',
  render: () => <SceneStrip id="scene-strip" title="A look at the *treatments*" lead="Services on this page. Choose one for its price, time and details." scenes={familyScenes('nails-and-pedicures')} />,
};

/** A family as a card: photo, summary, "from" price, and its two actions. Massage has no Book button. */
export const FamilyCards: Story = {
  name: 'FamilyCardV2',
  render: () => (
    <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 'var(--v2-gap)', padding: '2rem var(--gutter)' }}>
      {mainFamilies.map((f) => (
        <FamilyCardV2 key={f.slug} family={f} />
      ))}
    </div>
  ),
};

/**
 * Nov 24, 2026 (the owner's call): a first-time offer band for higher-margin
 * services. Off by default (OFFER_ENABLED in src/v2/data/offer.ts) and with no
 * text until Meraki sets the offer: these stories preview the empty slot.
 * It always has a Book link and a line asking for a review that names the service.
 */
export const OfferBandEmpty: Story = { name: 'OfferBand · empty slot, home (Nov 24)', render: () => <OfferBand preview /> };
export const OfferBandFacials: Story = { name: 'OfferBand · on the facials page (Lynnfield only)', render: () => <OfferBand preview family={getFamily('facials')} /> };
/** Layout only: where Meraki's own words go. The text is a placeholder, not an offer. */
export const OfferBandLayout: Story = {
  name: 'OfferBand · layout with placeholder text',
  render: () => (
    <OfferBand
      preview
      family={getFamily('waxing')}
      offer={{ title: 'PLACEHOLDER: the offer headline', body: 'PLACEHOLDER: what a first-time guest gets, on which service.', terms: 'PLACEHOLDER: who qualifies, dates, salons, how to redeem.', families: ['waxing'] }}
    />
  ),
};
export const OfferBandMobile: Story = { name: 'OfferBand · empty slot (mobile)', globals: mobile, render: () => <OfferBand preview family={getFamily('lashes')} /> };

/** Dec 26: a service page's own steps, numbered and without pictures. Three, four or five of them. */
export const NumberedStepList: Story = {
  tags: ['in-review'],
  name: 'NumberedSteps (Dec 26)',
  render: () => (
    <div className="container" style={{ display: 'grid', gap: '3rem', padding: '2rem var(--gutter)' }}>
      {['lash-tinting', 'dip-powder', 'acrylic-nails'].map((slug) => (
        <NumberedSteps key={slug} steps={serviceSteps[slug].items} />
      ))}
    </div>
  ),
};
