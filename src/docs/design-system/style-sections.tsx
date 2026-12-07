/**
 * Start Here › Style guide. Each rule sits beside a live sample built from the
 * real Nov 15 components, so the guide cannot drift from the site.
 */
import { locationsV2 } from '../../v2/data/site';
import { portraits, teamPhotos } from '../../v2/data/images';
import { BookButton, CheckChip, MaskedImage, Pill, SectionIntro, Stars, TextLink } from '../../v2/components/ui';
import { Cta, CtaRow, DoDont, NOV15, PageHeader, Points, Rule, Sample, Swatch, SwatchGrid, V2Stage, docs, story } from '../components';
import t from './style.module.css';

const salonPhoto = locationsV2[0].photos[0];

export const StyleHero = () => (
  <PageHeader
    eyebrow="The Nov 15 style guide"
    title={
      <>
        Eight rules, each shown on <em>a real piece of the site</em>
      </>
    }
    lead="The brand and design rules on one page. They come from Meraki's own palette and logo, from the audit of hellotend.com, and from what Meraki asked for on Nov 13. Every sample below is the live component, not a picture of it."
    chips={['Color', 'Type', 'Shape', 'Photography', 'Buttons', 'Layout', 'Voice', 'Honest facts']}
    actions={
      <CtaRow>
        <Cta kind="primary" href={story(`${NOV15}/Home`, 'Desktop')}>
          See it on the home page
        </Cta>
        <Cta kind="secondary" href={docs('Components/Site components/Overview')}>
          The building blocks
        </Cta>
      </CtaRow>
    }
  />
);

/* ---------------------------------------------------------------- Color --- */

export const ColourRoles = () => (
  <SwatchGrid>
    <Swatch token="--color-white" hex="#ffffff" name="White" role="The page. Most of every screen." />
    <Swatch token="--v2-soft" hex="#f4f8f8" name="Soft" role="Quiet surfaces: the nav pill, rows, chips." />
    <Swatch token="--color-mint-50" hex="#e7f7f7" name="Mint" role="Tiles and pods that group things." />
    <Swatch token="--color-aqua-500" hex="#65c5c3" name="Aqua" role="The brand color. Fills, icon circles, stars. Never text on white." />
    <Swatch token="--color-deep-700" hex="#245b59" name="Deep teal" role="Headings, links, review cards, solid buttons." />
    <Swatch token="--v2-band" hex="#173f3d" name="Band" role="The one dark band mid-page, and the footer." />
    <Swatch token="--color-ink-900" hex="#17262e" name="Ink" role="Strong text and the darkest surfaces." />
    <Swatch token="--v2-body" hex="#3d5158" name="Body" role="Running text. Softer than ink, still 8.4:1 on white." />
    <Swatch token="--color-cobalt-600" hex="#345cff" name="Cobalt" role="Booking only. Nothing else on the site is this color." />
  </SwatchGrid>
);

export const BookingColour = () => (
  <Rule
    n={1}
    label="Color"
    title="Cobalt means book, and nothing else"
    sample={
      <Sample
        tone="white"
        center
        caption="The header pairing on every page: one cobalt button, everything around it in teal, white and mint."
      >
        <V2Stage className={t.buttons}>
          <BookButton />
          <Pill href="#" variant="outline">
            See the menu
          </Pill>
          <TextLink href="#">How gift cards work</TextLink>
        </V2Stage>
      </Sample>
    }
  >
    <Points
      items={[
        ['One saturated color, one job.', 'The palette is white, mint, aqua and deep teal. The single bright blue appears only on booking buttons, so the eye finds it without reading.'],
        ['Aqua is a fill.', 'It is the logo color and it is 2.0:1 on white, so it colors shapes, circles and stars, and never words on a light background.'],
        ['No yellow, no maroon, no gold.', 'They are not in the brand and they date the page.'],
      ]}
    />
  </Rule>
);

/* ------------------------------------------------------------------ Type --- */

export const TypeRule = () => (
  <Rule
    n={2}
    label="Type"
    title="A serif for headlines, Figtree for everything else"
    sample={
      <div className={t.pair}>
        <Sample tone="white" caption="Nov 15 language: Fraunces display, deep teal, italic on the closing words.">
          <V2Stage className={t.type15}>
            <h2>
              Self-care you’ll <em>look forward to</em>
            </h2>
            <p className={t.typeBody}>Prices up front, and time reserved just for you.</p>
            <span className={t.typeMeta}>Fraunces 650 · Figtree 400</span>
          </V2Stage>
        </Sample>
        <Sample tone="white" caption="Nov 13 language: Figtree headline with one Instrument Serif accent.">
          <div className={t.type13}>
            <h2>
              Time <em>for you.</em>
            </h2>
            <p className={t.typeBody}>Nails, lashes, brows and skin in Lynnfield and Newburyport.</p>
            <span className={t.typeMeta}>Figtree 600 · Instrument Serif italic</span>
          </div>
        </Sample>
      </div>
    }
  >
    <Points
      items={[
        ['Headlines are sentence case.', 'A capital at the start and on names. Uppercase is for buttons and small labels only.'],
        ['The accent closes the line.', 'Wrap the last one or two words in asterisks in the copy and they render in italic. One accent per headline.'],
        ['Two languages, one at a time.', 'Nov 15 pages and the marketing kit use Fraunces. The Nov 13 prototype keeps its Figtree and Instrument Serif pairing. They are never mixed on a page.'],
      ]}
    />
  </Rule>
);

/* ----------------------------------------------------------------- Shape --- */

export const ShapeRule = () => (
  <Rule
    n={3}
    label="Shape"
    title="Nothing has a square corner"
    sample={
      <Sample tone="white" caption="Three radii cover the whole site. Full-width bands are the only square edges.">
        <div className={t.shapes}>
          <div className={`${t.shape} ${t.shapeCard}`}>25px card</div>
          <div className={`${t.shape} ${t.shapeXl}`}>50px large block</div>
          <div className={`${t.shape} ${t.shapePill}`}>Full pill</div>
        </div>
      </Sample>
    }
  >
    <Points
      items={[
        ['Flat fills, separated by color.', 'No shadows and no outlines on cards. A card is a block of mint, soft gray-green or deep teal on a white page.'],
        ['Pills for anything you press.', 'Buttons, chips, rows in a list and the nav are fully rounded.'],
        ['44px is the smallest target.', 'Buttons are 48px tall, small ones 40px with room around them.'],
      ]}
    />
  </Rule>
);

/* ----------------------------------------------------------- Photography --- */

export const PhotoRule = () => (
  <Rule
    n={4}
    label="Photography"
    title="People in capsules and circles, rooms in rounded frames"
    sample={
      <Sample tone="soft" caption="Left to right: a guest portrait on flat color, a candid of the team, the real Lynnfield salon.">
        <V2Stage className={t.photos}>
          <figure>
            <MaskedImage image={portraits.lashes} shape="capsule" />
            <span className={t.photoLabel}>Portrait · capsule</span>
          </figure>
          <figure>
            <MaskedImage image={teamPhotos.nailTech} shape="circle" />
            <span className={t.photoLabel}>Team · circle</span>
          </figure>
          <figure>
            <MaskedImage image={salonPhoto} shape="card" ratio="4 / 3" />
            <span className={t.photoLabel}>Salon · 25px</span>
          </figure>
        </V2Stage>
      </Sample>
    }
  >
    <Points
      items={[
        ['Three kinds of photo, never mixed in one frame.', 'One person on a flat pastel backdrop; the team at work, mid-laugh; bright, uncluttered rooms.'],
        ['Real expressions.', 'Eyes closed and smiling, a wink, a look away. Nobody gives a catalog smile.'],
        ['Generated images are placeholders.', 'They show the style and are marked in the data. They are never used as proof of a result, a room or a person.'],
      ]}
    />
    <Cta href={docs('Brand/Image inventory')}>Every image and its rules</Cta>
  </Rule>
);

/* --------------------------------------------------------------- Buttons --- */

export const ButtonRule = () => (
  <Rule
    n={5}
    label="Buttons"
    title="The booking label is always the same two words"
    sample={
      <Sample tone="white" caption="Booking buttons carry what the page already knows, so the chooser opens with it selected.">
        <V2Stage className={t.buttons}>
          <BookButton />
          <BookButton label="Book Lynnfield" location="lynnfield" />
          <Pill href="#" variant="solid">
            Buy a gift card
          </Pill>
          <Pill href="#" variant="outline" size="sm">
            Directions
          </Pill>
          <CheckChip>Open seven days a week</CheckChip>
        </V2Stage>
      </Sample>
    }
  >
    <Points
      items={[
        ['“Book now”, or “Book” plus the salon.', 'Never “Reserve”, “Schedule” or “Get started”. The same words in the same color, every time.'],
        ['One booking button per section.', 'Other actions are solid teal, outlined, or a text link with a chevron.'],
        ['Buttons say where they go.', '“See the menu”, “Directions”, “Buy a gift card”. Never “Click here” or “Learn more”.'],
      ]}
    />
  </Rule>
);

/* ---------------------------------------------------------------- Layout --- */

export const LayoutRule = () => (
  <Rule
    n={6}
    label="Layout"
    title="Mostly white, one dark band, a short heading on every section"
    sample={
      <Sample tone="soft" caption="The home page from top to bottom. The dark band appears once mid-page and once as the footer.">
        <div className={t.rhythm} role="img" aria-label="Home page sections in order: hero, services, the Meraki difference, reviews on teal cards, locations, gift cards on a dark band, team on mint, journal, booking band, footer on dark.">
          <span>Hero</span>
          <span>Services</span>
          <span>The Meraki difference</span>
          <span className={t.soft}>Reviews</span>
          <span>Locations and map</span>
          <span className={t.dark}>Gift cards</span>
          <span className={t.soft}>Team</span>
          <span>Journal</span>
          <span className={t.soft}>Closing booking band</span>
          <span className={t.dark}>Footer</span>
        </div>
      </Sample>
    }
  >
    <Points
      items={[
        ['Three to ten words, then at most one short paragraph.', 'Every section opens that way before its cards, map or list.'],
        ['Phones first.', 'Every page works at 390px wide with no sideways scrolling, and keeps a sticky bar with Book now and Call.'],
        ['Works without JavaScript.', 'Menus, accordions and the review carousel are plain HTML first.'],
      ]}
    />
  </Rule>
);

export const IntroSample = () => (
  <Sample tone="white" caption="SectionIntro: the opening of every section. The asterisks in the title become the italic accent.">
    <V2Stage>
      <SectionIntro title="Two salons on the *North Shore*" lead="Find us in Lynnfield and Newburyport. Both salons are open seven days a week, with evening hours on weekdays." />
    </V2Stage>
  </Sample>
);

/* -------------------------------------------------------- Do / Don't pairs --- */

export const DoDontPairs = () => (
  <>
    <DoDont
      rule="Keep cobalt for booking"
      doSample={
        <V2Stage className={t.buttons}>
          <BookButton />
          <Pill href="#" variant="outline">
            See the menu
          </Pill>
        </V2Stage>
      }
      doNote="One blue button. The second action is outlined in teal."
      dontSample={
        <div className={t.buttons}>
          <span className={t.fakeBook}>See the menu</span>
          <span className={t.fakeBook}>Gift cards</span>
        </div>
      }
      dontNote="If everything is blue, nothing says “book”."
    />
    <DoDont
      rule="Write headlines the way a person talks"
      doSample={
        <p className={t.quote}>
          Self-care you’ll <em>look forward to</em>
        </p>
      }
      doNote="Sentence case, seven words, the feeling at the end."
      dontSample={<p className={t.shout}>Welcome to the ultimate luxury spa experience!</p>}
      dontNote="Capitals, an exclamation mark and a superlative nobody can back up."
    />
    <DoDont
      rule="Say only what the data supports"
      doSample={<p className={t.plain}>Both salons are open seven days a week, with evening hours on weekdays.</p>}
      doNote={
        <>
          Hours come from <code>src/data/locations.ts</code>.
        </>
      }
      dontSample={<p className={t.plain}>Free parking right outside, and voted the best spa on the North Shore.</p>}
      dontNote="Parking and awards have not been supplied. Write neutral copy and leave a TODO(client) note instead."
    />
    <DoDont
      rule="Be plain about what is not available"
      doSample={<p className={t.plain}>Massage returns to our Lynnfield salon in January 2027.</p>}
      doNote="A fact and a date. No booking button beside it."
      dontSample={<p className={t.plain}>We’re so excited to announce that massage is coming soon. Book today!</p>}
      dontNote="“We’re excited”, a vague date, and a button for something that cannot be booked."
    />
    <DoDont
      rule="Mask every photo"
      doSample={
        <V2Stage className={t.goodPhoto}>
          <MaskedImage image={portraits.brows} shape="capsule" />
        </V2Stage>
      }
      doNote="One person, a flat backdrop, a capsule mask, no shadow."
      dontSample={<img className={t.badPhoto} src={portraits.brows.src} alt="The same portrait cropped square with a drop shadow." />}
      dontNote="Square corners and a drop shadow belong to a different site."
    />
    <DoDont
      rule="Never set aqua text on white"
      doSample={
        <V2Stage className={t.buttons}>
          <p className={t.deepText}>4.7 on Google</p>
          <Stars rating={4.7} tone="deep" label="4.7 out of 5" />
        </V2Stage>
      }
      doNote="Deep teal is 7.7:1 on white. Aqua can still fill the icon circle beside it."
      dontSample={<p className={t.aquaText}>4.7 on Google</p>}
      dontNote="Aqua on white is 2.0:1. It fails for text at any size."
    />
  </>
);
