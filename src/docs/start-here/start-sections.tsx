/**
 * Start Here, for someone meeting this project for the first time: a recruiter,
 * a design manager, a new collaborator. Facts come from the data files and from
 * Storybook's own index, so the pages cannot drift from the work.
 */
import { useEffect, useState } from 'react';
import { serviceRecords } from '../../data/services.generated';
import { locationsV2, mainFamilies } from '../../v2/data/site';
import { Card, CardGrid, Cta, CtaRow, DocTable, Facts, NOV15, PageHeader, StoryFrame, docs, published, story } from '../components';

const home = story('Site pages/Home', 'Desktop');
const whatsInside = docs('Start Here/What’s inside');

export const StartHero = () => (
  <PageHeader
    eyebrow="Meraki Spa · Website and design system"
    title={
      <>
        A nail salon’s website, <em>rebuilt around booking</em>
      </>
    }
    lead={
      <>
        Meraki Spa is a nail salon with two locations north of Boston. This is the rebuild of its website: every page, the design system the pages are made from, and the record of each review with the owner.
      </>
    }
    chips={['26 pages, each at three widths', `${serviceRecords.length} services`, `${locationsV2.length} salons`, 'Preview live, launch pending']}
    actions={
      <CtaRow>
        <Cta kind="primary" href={home}>
          See the home page
        </Cta>
        <Cta kind="secondary" href={whatsInside}>
          What’s inside
        </Cta>
        <Cta href={published.latest}>The working preview</Cta>
      </CtaRow>
    }
  />
);

/** Who made this, under the opening of the Overview. */
export const Credit = () => (
  <p className="sb-unstyled" style={{ margin: '0 0 1.5rem', fontSize: '0.9375rem', color: '#3d5158' }}>
    Designed and built by{' '}
    <a href={published.portfolio} style={{ color: '#245b59', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>
      Justin Girard
    </a>
  </p>
);

/** The home page itself, live, at desktop width. */
export const HomeFrame = () => (
  <StoryFrame id="site-pages-home--desktop" title="The Meraki Spa home page at desktop width" width={1440} height={900} caption="The home page, live in this Storybook. Every screen shown here is a working page, not a picture of one." />
);

/** One page at the three widths it is reviewed at. */
export const WidthsFrame = () => (
  <StoryFrame
    id="site-pages-locations-lynnfield--side-by-side"
    title="The Lynnfield salon page at mobile, tablet and desktop width"
    width={1500}
    height={640}
    caption="The Lynnfield salon page at 390, 768 and 1440 pixels. Each of the 26 pages has this view."
  />
);

export const CaseLines = () => (
  <DocTable plain>
    <table>
      <tbody>
        <tr>
          <td>
            <b>Problem</b>
          </td>
          <td>
            The salon’s site ran on Wix, and booking could be reached from the home page only. A guest reading the menu or a salon’s page had no way to book from there.
          </td>
        </tr>
        <tr>
          <td>
            <b>Researched</b>
          </td>
          <td>
            An <a href={docs('Research/Tend audit/Overview')}>audit of hellotend.com</a>, a booking-led brand with the same job to do, set the structure: a page per service family, a page per salon, and one path into booking. The design, brand and words are Meraki’s own.
          </td>
        </tr>
        <tr>
          <td>
            <b>Built</b>
          </td>
          <td>
            <a href={home}>Every page</a> as fast, static HTML. Prices, times and salon details come from one menu file, so pages cannot disagree. One color, cobalt, is kept for booking and used for nothing else, and <a href={story('Site pages/Booking/Book', 'Desktop')}>every Book now button</a> leads to the same place.
          </td>
        </tr>
        <tr>
          <td>
            <b>Reviewed</b>
          </td>
          <td>
            Five rounds of work between October 29 and November 30, 2026, shaped by the owner’s reviews. Each round is <a href={docs('Project record/About this record')}>written up</a>: what was asked, what changed and what is still open.
          </td>
        </tr>
        <tr>
          <td>
            <b>Status</b>
          </td>
          <td>
            The <a href={published.latest}>working preview</a> is live. Launch on <a href={published.currentSite}>merakispainc.com</a> waits on the owner’s last approvals, so that address still shows the previous site.
          </td>
        </tr>
      </tbody>
    </table>
  </DocTable>
);

export const WhereToLook = () => (
  <CardGrid min={230}>
    <Card eyebrow="1 minute" title="This page" tone="mint">
      The whole case, top to bottom.
    </Card>
    <Card eyebrow="5 minutes" title="Three finished pages" tone="mint" href={home} cta="Home" links={[['Nails menu', story('Site pages/Services/Nails hub', 'Desktop')], ['A salon, at three widths', story('Site pages/Locations/Lynnfield', 'Side By Side')]]}>
      The front door, the largest menu and a salon page shown at phone, tablet and desktop width.
    </Card>
    <Card eyebrow="15 minutes" title="The system" tone="mint" href={docs('Components/Site components/Overview')} cta="Components" links={[['Style guide', docs('Brand/Style guide')], ['Colors', docs('Foundations/Colors')]]}>
      The building blocks, the brand rules and the foundations the pages are made from.
    </Card>
    <Card eyebrow="A specific question" title="What’s inside" tone="mint" href={whatsInside} cta="Open the inventory">
      Every folder, what it holds and how much is in it.
    </Card>
  </CardGrid>
);

export const RealAndNot = () => (
  <DocTable plain>
    <table>
      <thead>
        <tr>
          <th>What you see</th>
          <th>What it is</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Service names, prices and times</td>
          <td>Real. They come from Meraki’s own menu.</td>
        </tr>
        <tr>
          <td>Addresses, phone numbers, hours and ratings</td>
          <td>Real, for both salons.</td>
        </tr>
        <tr>
          <td>Guest reviews</td>
          <td>Real Google reviews, quoted as written, with the reviewer’s first name and initial.</td>
        </tr>
        <tr>
          <td>Salon photos and the gift card</td>
          <td>Real photos of the salons, from their public listings, and Meraki’s own gift card.</td>
        </tr>
        <tr>
          <td>Portraits, painted scenes and illustrations</td>
          <td>
            Generated, and labeled as such. Nobody shown is a Meraki guest or team member. The <a href={docs('Brand/Image inventory')}>image inventory</a> lists every image and marks which are real.
          </td>
        </tr>
        <tr>
          <td>Team members</td>
          <td>Samples named Provider A, B and C. The team asked not to be shown, so the team page is not published.</td>
        </tr>
        <tr>
          <td>Words on the pages</td>
          <td>
            Written for this site. Under Site pages you see only what will launch. Copy that still waits for the owner’s approval is kept apart, under <a href={story(`${NOV15}/Services`, 'Draft Gel X Nov 30')}>States &amp; options</a>, and marked as a draft.
          </td>
        </tr>
        <tr>
          <td>Journal articles</td>
          <td>Written for this site and seen by the owner before they were published.</td>
        </tr>
      </tbody>
    </table>
  </DocTable>
);

/* ------------------------------------------------------------ What's inside --- */

interface Entry {
  title: string;
  type: 'story' | 'docs';
}

const folders: { root: string; holds: string; open: [string, string] }[] = [
  { root: 'Site pages', holds: 'Every page of the site as it will launch, each at desktop, tablet and phone width and side by side. Then each page’s other states: options that were weighed, drafts, and every step of booking.', open: ['The home page', home] },
  { root: 'Components', holds: 'The building blocks of the site: the page shell, the sections, the small pieces, the booking hand-off screen and the analytics events.', open: ['The overview', docs('Components/Site components/Overview')] },
  { root: 'Brand', holds: 'The style guide, the logo and swan, the illustration system, the imagery rules and an inventory of every image with its source.', open: ['The style guide', docs('Brand/Style guide')] },
  { root: 'Foundations', holds: 'Colors with live contrast checks, typography, spacing, shape and motion, accessibility, and how the site is read by search engines and AI agents.', open: ['Colors', docs('Foundations/Colors')] },
  { root: 'Marketing', holds: 'Campaign briefs, landing pages, ads, social posts, email and print, built from the same components and the same menu data.', open: ['The kit', docs('Marketing/Overview')] },
  { root: 'Related work', holds: 'The inventory app for the salons’ supplies: a separate working prototype with its own code and Storybook, shown here in six pictures with links to try it.', open: ['The inventory app', docs('Related work/Inventory app')] },
  { root: 'Research', holds: 'The audit of hellotend.com and what came out of it: the sitemap, the content strategy, the internal-link rules, the booking flow, and how reviews and maps are handled.', open: ['The audit', docs('Research/Tend audit/Overview')] },
  { root: 'Project record', holds: 'The working pages used with the client: where each piece of work stands, how to review, the roadmap, and a page for each of the five review rounds with the stories it changed.', open: ['About this record', docs('Project record/About this record')] },
  { root: 'Archive', holds: 'Work that has been replaced and is kept for comparison: the Nov 13 prototype, the first-design components and the kickoff checklist.', open: ['About the archive', docs('Archive/About the archive')] },
];

/** Every folder with what it holds and how much is in it, counted from Storybook's own index when the page opens. */
export function Inventory() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  useEffect(() => {
    let live = true;
    fetch('./index.json')
      .then((r) => r.json())
      .then((data: { entries: Record<string, Entry> }) => live && setEntries(Object.values(data.entries)))
      .catch(() => live && setEntries([]));
    return () => {
      live = false;
    };
  }, []);

  const count = (root: string) => {
    if (!entries?.length) return '';
    const inRoot = entries.filter((e) => e.title === root || e.title.startsWith(`${root}/`));
    const pages = inRoot.filter((e) => e.type === 'docs').length;
    const stories = inRoot.filter((e) => e.type === 'story').length;
    return [stories && `${stories} stories`, pages && `${pages} written ${pages === 1 ? 'page' : 'pages'}`].filter(Boolean).join(' · ');
  };

  return (
    <CardGrid min={320}>
      {folders.map((f) => (
        <Card key={f.root} eyebrow={count(f.root)} title={f.root} href={f.open[1]} cta={f.open[0]} tone="soft">
          {f.holds}
        </Card>
      ))}
    </CardGrid>
  );
}

export const AtAGlance = () => (
  <Facts
    items={[
      ['26', 'Pages, each at three widths'],
      [String(serviceRecords.length), 'Services with prices and times'],
      [String(mainFamilies.length), 'Service families'],
      ['5', 'Rounds of work, each written up'],
    ]}
  />
);

export const HowItIsBuilt = () => (
  <DocTable plain>
    <table>
      <thead>
        <tr>
          <th>To understand</th>
          <th>Open</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>What it is built with, and why</td>
          <td>
            <a href={docs('Foundations/Tech Stack')}>Foundations › Tech Stack</a>
          </td>
        </tr>
        <tr>
          <td>How one switch separates the preview from the live site</td>
          <td>
            <a href={docs('Project record/Nov 23 · Launch readiness')}>Project record › Nov 23 · Launch readiness</a>
          </td>
        </tr>
        <tr>
          <td>How booking works</td>
          <td>
            <a href={docs('Research/Booking flow')}>Research › Booking flow</a>
          </td>
        </tr>
        <tr>
          <td>Where every image comes from</td>
          <td>
            <a href={docs('Brand/Image inventory')}>Brand › Image inventory</a>
          </td>
        </tr>
        <tr>
          <td>How the pages are checked for accessibility and search</td>
          <td>
            <a href={docs('Foundations/Accessibility')}>Accessibility</a> and <a href={docs('Foundations/SEO & Agents')}>SEO &amp; Agents</a>
          </td>
        </tr>
      </tbody>
    </table>
  </DocTable>
);
