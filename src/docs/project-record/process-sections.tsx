/**
 * Start Here › Process & roadmap: how a round works, the rounds so far, what
 * is in flight, what is left before launch and what Meraki needs to send.
 */
import { Card, CardGrid, Cta, CtaRow, PageHeader, Steps, Timeline, docs } from '../components';
import { clientTodos, todosByFile } from './client-todos';
import s from './process.module.css';

export const ProcessHero = () => (
  <PageHeader
    eyebrow="Process & roadmap"
    title={
      <>
        From first prototype to launch, <em>one round at a time</em>
      </>
    }
    lead="Each round ends with something Meraki can click through and a dated record of what was decided. This page shows the rounds so far, what is being built now, what is left before launch, and what we are waiting on."
    chips={['Twenty-one rounds so far', 'Launch candidate', `${clientTodos.length} items waiting on Meraki`]}
    actions={
      <CtaRow>
        <Cta kind="primary" href={docs('Project record/Nov 23 · Launch readiness')}>
          This round’s review page
        </Cta>
        <Cta kind="secondary" href={docs('Project record/How to review')}>
          How to review
        </Cta>
      </CtaRow>
    }
  />
);

export const RoundSteps = () => (
  <Steps
    items={[
      { title: 'Build it here', body: 'Pages are built as real, working HTML and shown in Storybook, each on its own, at desktop, tablet and phone size.', who: 'Design' },
      { title: 'Review together', body: 'Meraki looks at the pages, on a call or alone, and says what works and what does not. Notes are kept.', who: 'Meraki, with design' },
      { title: 'Apply and freeze', body: 'Feedback is applied, the round gets its own page in this record, and the round’s pages stay in Storybook as the record.', who: 'Design' },
      { title: 'Publish', body: 'The round is merged, and the “Latest” prototype and this Storybook update on their own.', who: 'Design' },
    ]}
  />
);

export const Rounds = () => (
  <Timeline
    items={[
      {
        date: 'Oct 28, 2026',
        title: 'Menu snapshot',
        status: 'done',
        body: 'All 43 services, with options, prices and times, captured from Meraki’s published menus into one data file. Everything since reads from it.',
      },
      {
        date: 'Oct 29, 2026',
        title: 'Round 1 · First prototype',
        status: 'done',
        body: 'The first full site: home, services with search and filters, a page per salon, team, booking, before you book and the Journal.',
        links: [
          ['Review page', docs('Project record/Oct 29 · First prototype')],
        ],
      },
      {
        date: 'Nov 13, 2026',
        title: 'Round 2 · Client feedback edits',
        status: 'done',
        body: 'Meraki’s review applied: a self-care opening, a photo and a description for every service, gift cards made prominent, a policies page, real salon photos, hours, and massage shown as returning to Lynnfield.',
        links: [
          ['Review page', docs('Project record/Nov 13 · Client feedback')],
          ['Pages', docs('Archive/Nov 13 prototype/About this prototype')],
        ],
      },
      {
        date: 'Nov 15, 2026',
        title: 'Round 3 · New site',
        status: 'done',
        body: 'A new structure, layout and content plan modeled on an audit of hellotend.com, in Meraki’s brand. Real Google reviews, a map of both salons, seven family pages, a booking chooser and a marketing kit.',
        links: [
          ['Review page', docs('Project record/Nov 15 · New site')],
          ['Pages', docs('Site pages/About this site')],
          ['The audit', docs('Research/Tend audit/Overview')],
        ],
      },
      {
        date: 'Nov 16, 2026',
        title: 'Round 4 · Illustrated site',
        status: 'done',
        body: 'A working round: one painted illustration style for guests, the team, service scenes and spa objects, applied page by page and across the marketing kit.',
        links: [['Review page', docs('Project record/Nov 16 · Illustrated site')]],
      },
      {
        date: 'Nov 23 to 30, 2026',
        title: 'Round 5 · Launch readiness',
        status: 'now',
        statusLabel: 'Launch candidate',
        body: 'Redirects from the old site, one launch switch, location pages built for local search, the first service hub, and the owner’s answers on prices, parking and policies. Merged, and waiting on the last approvals and real photography.',
        links: [
          ['Review page', docs('Project record/Nov 23 · Launch readiness')],
          ['Where it stands', docs('Project record/Status board')],
        ],
      },
      {
        date: 'Dec 8, 2026',
        title: 'Round 6 · Copy fact fixes',
        status: 'done',
        body: 'The service-page drafts caught up with the owner’s Dec 2 answers, the HydraFacial pages released from their hold, and brow lamination shown as Lynnfield only.',
        links: [['Review page', docs('Project record/Dec 8 · Copy fact fixes')]],
      },
      {
        date: 'Dec 8, 2026',
        title: 'Round 7 · Page speed',
        status: 'done',
        body: 'Smaller copies of every picture, one first picture on each page, and headings that hold still while the fonts load. Measured before and after on phone and desktop.',
        links: [['Review page', docs('Project record/Dec 8 · Page speed')]],
      },
      {
        date: 'Dec 8, 2026',
        title: 'Round 8 · Owner quote',
        status: 'done',
        body: 'The words the owner chose for the About page, placed exactly as she chose them, in place of the draft.',
        links: [['Review page', docs('Project record/Dec 8 · Owner quote')]],
      },
      {
        date: 'Dec 8, 2026',
        title: 'Round 9 · Newburyport photos',
        status: 'done',
        body: 'Four photos of the Newburyport salon in place of the one older photo, on the Newburyport, Locations, Booking and About pages.',
        links: [['Review page', docs('Project record/Dec 8 · Newburyport photos')]],
      },
      {
        date: 'Dec 8, 2026',
        title: 'Round 10 · Answers without claims',
        status: 'done',
        body: 'Ten answers on the Facials, HydraFacials and Waxing pages reworded: nothing said for “many guests” without figures, and no health reassurance.',
        links: [['Review page', docs('Project record/Dec 8 · Answers without claims')]],
      },
      {
        date: 'Dec 9, 2026',
        title: 'Round 11 · Answers from the owner',
        status: 'done',
        body: 'Holiday hours at both salons, the door to look for in Newburyport, her title under the quote, and the founding story on the About page.',
        links: [['Review page', docs('Project record/Dec 9 · Answers from the owner')]],
      },
      {
        date: 'Dec 9, 2026',
        title: 'Round 12 · Campaign tracking',
        status: 'done',
        body: 'Campaign tags survive every redirect and reach GA4, booking and phone clicks carry the campaign a visit landed with, and one table lists the tagged link for every channel.',
        links: [['Review page', docs('Project record/Dec 9 · Campaign tracking')]],
      },
      {
        date: 'Dec 10, 2026',
        title: 'Round 13 · Photo descriptions',
        status: 'done',
        body: 'Real photos keep their description for screen readers at the top of the service pages and on a phone, ready for the photos that replace the paintings.',
        links: [['Review page', docs('Project record/Dec 10 · Photo descriptions')]],
      },
      {
        date: 'Dec 9 to 10, 2026',
        title: 'Round 14 · Careers page',
        status: 'done',
        body: 'The Front Desk Receptionist post and a careers hub, with the draft copy in and the owner’s open facts marked as placeholders. Kept off the live site until she approves the post.',
        links: [['Review page', docs('Project record/Dec 9 · Careers page')]],
      },
      {
        date: 'Dec 11, 2026',
        title: 'Round 15 · Privacy and terms',
        status: 'done',
        body: 'A Privacy Policy and Terms of Use in plain language, linked from the footer, effective Dec 11, 2026.',
        links: [['Review page', docs('Project record/Dec 11 · Privacy and terms')]],
      },
      {
        date: 'Dec 11, 2026',
        title: 'Round 16 · Newburyport tinting',
        status: 'done',
        body: 'Brow and lash tinting offered at both salons, as the owner confirmed on Dec 10. Brow lamination stays in Lynnfield.',
        links: [['Review page', docs('Project record/Dec 11 · Newburyport tinting')]],
      },
      {
        date: 'Dec 11, 2026',
        title: 'Round 17 · Agent-readable pages',
        status: 'done',
        body: 'A Markdown copy of every page for AI assistants and search agents, made from the page itself, with a check that they never disagree.',
        links: [['Review page', docs('Project record/Dec 11 · Agent-readable pages')]],
      },
      {
        date: 'Dec 11, 2026',
        title: 'Round 18 · Hero pictures load first',
        status: 'done',
        body: 'The largest picture on the first screen loads first, on a phone and on a wide screen, with nothing extra fetched.',
        links: [['Review page', docs('Project record/Dec 11 · Hero pictures load first')]],
      },
      {
        date: 'Dec 11, 2026',
        title: 'Round 19 · Search, AI and tracking settings',
        status: 'done',
        body: 'AI crawlers allowed, Microsoft Clarity paused so visits are measured with Google Analytics only, and the GitHub Pages copy updating again. Nothing changes for visitors.',
        links: [['Review page', docs('Project record/Dec 11 · Search, AI and tracking settings')]],
      },
      {
        date: 'Dec 14, 2026',
        title: 'Round 20 · SEO progress report',
        status: 'now',
        body: 'A weekly report, in plain words, on how people find the salons on Google and Google Maps: before and after, week by week and month by month, search by search.',
        links: [['Review page', docs('Project record/Dec 14 · SEO progress report')]],
      },
      {
        date: 'Dec 14, 2026',
        title: 'Round 21 · Book buttons straight to the salon',
        status: 'now',
        body: 'Book buttons tied to one salon skip the chooser and open that salon’s booking page, and each booking click says which button it came from.',
        links: [['Review page', docs('Project record/Dec 14 · Book buttons straight to the salon')]],
      },
      {
        date: 'Dec 18, 2026',
        title: 'Round 22 · Owner portrait',
        status: 'done',
        body: 'Her own headshot in “A word from our owner” on the About page, in place of her initials.',
        links: [['Review page', docs('Project record/Dec 14 · Owner portrait')]],
      },
      {
        date: 'After that',
        title: 'Launch',
        status: 'next',
        body: 'The launch checklist below is complete, the domain is pointed at the new site, and the Journal starts its two-a-month rhythm.',
      },
    ]}
  />
);

export const InFlight = () => (
  <CardGrid min={220}>
    <Card eyebrow="Pages" title="The site" status="now" statusLabel="Launch candidate" href={docs('Site pages/About this site')} cta="What is in it">
      Home, services, locations, about and visit pages, Journal and the booking step, each with desktop and phone views.
    </Card>
    <Card eyebrow="Marketing" title="The marketing kit" status="now" href={docs('Marketing/Overview')} cta="Open the kit">
      Ads, social posts, landing pages, email and print, drawn with the site’s own components and data.
    </Card>
    <Card eyebrow="Storybook" title="This library, reorganised" status="now" href={docs('Start Here/Overview')} cta="Back to the overview">
      Seven folders, a page for every review round, the research written up, and the older work archived.
    </Card>
    <Card eyebrow="Reviews feed" title="Real Google reviews" status="done" statusLabel="Snapshot in" href={docs('Research/Reviews & maps')} cta="How it works">
      Both salons’ reviews are in the site as a dated snapshot. The scheduled refresh is the next step.
    </Card>
  </CardGrid>
);

export const NextUp = () => (
  <CardGrid min={220}>
    <Card eyebrow="Content" title="Journal: 14 at launch, then two a month" status="draft" href={docs('Research/Content strategy')} cta="The content plan">
      Six topics. Two articles a month around the 1st and 15th, with extra pieces before prom and wedding season, summer and the holidays.
    </Card>
    <Card eyebrow="Data" title="Review feed becomes a scheduled sync" status="next" href={docs('Research/Reviews & maps')} cta="The plan">
      A scheduled job refreshes ratings and reviews before each build. If a fetch fails, the site keeps the last good copy.
    </Card>
    <Card eyebrow="Booking" title="Hand-off to the booking engine" status="open" href={docs('Research/Booking flow')} cta="What we know">
      Today the chooser ends with a summary and a link to Meevo. The goal is for Meevo to open with the salon and service already chosen.
    </Card>
    <Card eyebrow="Search" title="Phase 2 pages" status="hold" href={docs('Research/Sitemap')} cta="The sitemap">
      Salon and service pages such as “Lashes in Newburyport”, built only when each has its own photos, prices and reviews.
    </Card>
  </CardGrid>
);

/** The notes exactly as they stand in the code, grouped by file. */
export const TodoList = () => (
  <div className={`sb-unstyled ${s.todos}`}>
    {todosByFile().map(([file, items]) => (
      <section key={file} className={s.todoFile}>
        <h4 className={s.todoFileName}>
          <code>{file}</code> <span>{items.length}</span>
        </h4>
        <ul>
          {items.map((todo) => (
            <li key={todo.line}>{todo.text}</li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export const todoCount = clientTodos.length;

export const Marketing = () => (
  <CardGrid min={220}>
    <Card eyebrow="Same look" title="One set of tokens and components" tone="mint">
      An ad, an email and a page use the same colors, type, masks and buttons, so a guest who taps an ad lands on something that looks like what they tapped.
    </Card>
    <Card eyebrow="Same facts" title="Prices, hours and reviews from the data" tone="mint">
      Creative reads the same files as the site (<code>src/data</code>, <code>src/v2/data</code>). When a price changes, the ad that quotes it changes too.
    </Card>
    <Card eyebrow="Same destination" title="Every link is a booking deep link" tone="mint">
      Campaign links go to a landing page or to <code>/book/</code> with the salon and service chosen, tagged so each visit traces back to its channel and creative.
    </Card>
    <Card eyebrow="Same rounds" title="Reviewed the same way" tone="mint" href={docs('Marketing/Overview')} cta="Open the marketing kit">
      Campaigns live under Marketing in the sidebar and are reviewed in the same dated rounds, with their own entry on the Reviews pages.
    </Card>
  </CardGrid>
);
