import type { Meta, StoryObj } from '@storybook/react-vite';
import { ByTool, ChannelIntro, ChannelMetrics, ChannelProgress, DecisionsWaiting, Scorecard } from './channel';
import { CompetitorPricesReport } from './competitorprices';
import { CompetitorNotes, SalonCompetitors } from './competitors';
import { BookingBeforeAfter, MeevoBookings } from './beforeafter';
import { GbpChecklist } from './gbpchecklist';
import { BookTapsByFirstPage, GeneralSearchesToPages, SearchPageTable, SearchesToPages } from './searchflow';
import { DemandByTown, MapGridSummary, SearchByTown, TownGaps, TownPositions } from './geo';

/**
 * The by-channel blocks of the SEO progress report (Dec 14): the scorecard, the
 * shared channel template, the "By tool" cards, and the Where we show up and
 * Competitors views. Like the other blocks, they read the report data (the local
 * file, else the public copy; see ./data.ts) and show a placeholder without it.
 */
const meta = {
  title: 'SEO progress/Report parts (for Design)/Channel blocks',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'seo-progress-channel-blocks',
  parameters: { layout: 'padded' },
  tags: ['in-review'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const wide = { maxWidth: 1000 };

export const ScorecardStory: Story = {
  name: 'Scorecard (Dec 14)',
  render: () => (
    <div style={wide}>
      <Scorecard />
    </div>
  ),
};

export const Decisions: Story = {
  name: 'Decisions waiting (Dec 14)',
  render: () => (
    <div style={wide}>
      <DecisionsWaiting />
    </div>
  ),
};

export const ChannelTemplate: Story = {
  name: 'Channel template: Google Maps (Dec 14)',
  render: () => (
    <div style={wide}>
      <ChannelIntro id="google-maps" />
      <ChannelMetrics id="google-maps" />
      <ChannelProgress id="google-maps" />
    </div>
  ),
};

export const Tools: Story = {
  name: 'By tool (Dec 14)',
  render: () => (
    <div style={wide}>
      <ByTool />
    </div>
  ),
};

export const WhereWeShowUp: Story = {
  name: 'Where we show up: Lynnfield (Dec 14)',
  render: () => (
    <div style={wide}>
      <TownPositions salon="lynnfield" />
      <MapGridSummary salon="lynnfield" />
      <TownGaps salon="lynnfield" />
    </div>
  ),
};

export const SearchByTownStory: Story = {
  name: 'Search by town (Dec 14)',
  render: () => (
    <div style={wide}>
      <SearchByTown />
      <DemandByTown />
    </div>
  ),
};

export const CompetitorsNewburyport: Story = {
  name: 'Competitors: Newburyport (Dec 14)',
  render: () => (
    <div style={wide}>
      <SalonCompetitors salon="newburyport" />
      <CompetitorNotes />
    </div>
  ),
};

/** Dec 19: bookings and calls before vs after the redesign, per day. Reads src/data/booking-funnel.public.json (npm run seo:funnel). */
export const BookingBeforeAfterDec19: Story = {
  name: 'Bookings and calls, before vs after (Dec 19)',
  render: () => (
    <div style={wide}>
      <BookingBeforeAfter />
    </div>
  ),
};

/** Dec 19: appointments booked online, from Meevo's own report, with the same dates in 2025. Reads src/data/meevo-bookings.public.json (npm run seo:meevo). Revenue only as a change. */
export const MeevoBookingsDec19: Story = {
  name: 'Appointments booked online, from Meevo (Dec 19)',
  render: () => (
    <div style={wide}>
      <MeevoBookings />
    </div>
  ),
};

/** Dec 18: a dated reminder of the Google profile scores, what raises them and what not to chase. Figures as given on Dec 18; not read from the data file. */
export const GbpChecklistDec18: Story = {
  name: 'Google profile checklist (Dec 18)',
  render: () => (
    <div style={wide}>
      <GbpChecklist />
    </div>
  ),
};

/** Reads src/data/competitor-prices.json, the SEO check's file. */
export const CompetitorPricesStory: Story = {
  name: 'Competitor prices (Dec 16)',
  render: () => (
    <div style={wide}>
      <CompetitorPricesReport />
    </div>
  ),
};

export const CompetitorPricesWithoutData: Story = {
  name: 'Competitor prices: no data file (Dec 16)',
  render: () => (
    <div style={wide}>
      <CompetitorPricesReport data={null} />
    </div>
  ),
};

export const ChannelsWithoutData: Story = {
  name: 'Without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <Scorecard data={null} />
      <ChannelIntro id="google-search" data={null} />
      <ByTool data={null} />
      <TownPositions salon="lynnfield" data={null} />
      <SalonCompetitors salon="lynnfield" data={null} />
    </div>
  ),
};

/** Dec 25: the same page with the new site's window grown to Dec 11–23 (13 days). The Meevo section keeps its own dates until its report is refreshed. */
export const BookingBeforeAfterDec25: Story = {
  name: 'Bookings and calls, before vs after, to Dec 23 (Dec 25)',
  tags: ['in-review'],
  render: () => (
    <div style={wide}>
      <BookingBeforeAfter />
    </div>
  ),
};

/** Dec 28: which Google searches bring clicks to which pages, as a flow chart, with a closer look at the general searches. Reads src/data/search-pages.public.json (npm run seo:searches). */
export const SearchesToPagesDec28: Story = {
  name: 'Searches to pages (Dec 28)',
  tags: ['in-review'],
  render: () => (
    <div style={wide}>
      <SearchesToPages />
      <GeneralSearchesToPages />
      <BookTapsByFirstPage />
      <SearchPageTable />
    </div>
  ),
};

/** Dec 29: the same page with the corrected booking counts, and the new site's window grown to Dec 11–27 (17 days). */
export const BookingBeforeAfterDec29: Story = {
  name: 'Bookings and calls, before vs after, booking counts corrected (Dec 29)',
  tags: ['in-review'],
  render: () => (
    <div style={wide}>
      <BookingBeforeAfter />
    </div>
  ),
};
