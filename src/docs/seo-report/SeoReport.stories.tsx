import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { BeforeAfterCards, KeywordPositions, MapRanks, MonthTiles, WeeklyBars, WeeklyVisits } from './charts';
import { MapGrids } from './mapgrid';
import { MapRescanTable } from './rescan';
import { AbTestPlan, CampaignWatchTable } from './campaigns';
import { AuditPriorityList, ImpactEffortChart, RivalCards, SiteAuditSummary, SpeedTable, WebsiteComparison } from './siteaudit';
import { QuestionImpactEffort, QuestionMethod, QuestionPriorityList, QuestionSummary, QuestionThemeCards } from './questions';
import { FixFirst, PageAnswer, PageFooter, PageSolutions } from './template';
import { BookAndCallSection, ButtonMap } from './bookcall';
import { FocusOnThese, SearchPriorityTable } from './searchpriority';
import { ClickSourcesBlock, PageHealthBlock, RealQuestionsBlock, ServicePagesBlock, VisitFlow } from './depth';
import { MapDemand, MapPriority } from './mapdemand';
import { BrandSearchBlock } from './brand';
import { ServiceDemandBlock } from './services';
import { PriorityPlanBlock } from './plan';
import { GeoCities, LocaloCompetitorMoves, LocaloProfileChecks, MeevoBookingsLine, NotRefreshed, ThisWeeksQuestions, WeekInSearch } from './weekly';
import { publicReport } from './data';

/**
 * The blocks of the SEO progress report, one per story, so each can be
 * reviewed on its own. They read the report data (the local file, else the
 * public copy; see ./data.ts), and with neither each shows its placeholder.
 * “Without the data” shows that state on purpose.
 */
const meta = {
  title: 'SEO progress/Report parts (for Design)/Blocks',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'seo-progress-blocks',
  parameters: { layout: 'padded' },
  tags: ['in-review'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const wide = { maxWidth: 900 };

export const BeforeAndAfter: Story = {
  name: 'Before and after (Dec 14)',
  render: () => (
    <div style={wide}>
      <BeforeAfterCards />
    </div>
  ),
};
export const WeeklyClicks: Story = {
  name: 'Clicks from Google, week by week (Dec 14)',
  render: () => (
    <div style={wide}>
      <WeeklyBars field="clicks" title="Clicks from Google, week by week" unit="clicks" />
    </div>
  ),
};
export const WeeklyShown: Story = {
  name: 'Times shown on Google, week by week (Dec 14)',
  render: () => (
    <div style={wide}>
      <WeeklyBars field="impressions" title="Times the site was shown on Google, week by week" unit="times shown" />
    </div>
  ),
};
export const WeeklyVisitsAndBooking: Story = {
  name: 'Visits and clicks to book, week by week (Dec 14)',
  render: () => (
    <div style={wide}>
      <WeeklyVisits />
    </div>
  ),
};
export const MonthByMonth: Story = {
  name: 'Month by month (Dec 14)',
  render: () => (
    <div style={wide}>
      <MonthTiles />
    </div>
  ),
};
export const Searches: Story = {
  name: 'Where the site shows on Google, search by search (Dec 14)',
  render: () => (
    <div style={wide}>
      <KeywordPositions />
    </div>
  ),
};
export const Maps: Story = {
  name: 'On Google Maps, near each salon (Dec 14)',
  render: () => (
    <div style={wide}>
      <MapRanks />
    </div>
  ),
};
export const WithoutData: Story = {
  name: 'Without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <BeforeAfterCards data={null} />
      <WeeklyBars data={null} field="clicks" title="Clicks from Google, week by week" unit="clicks" />
    </div>
  ),
};

const mapWide = { maxWidth: 1040 };

export const MapGridLynnfield: Story = {
  name: 'Map grid, Lynnfield (Dec 14)',
  render: () => (
    <div style={mapWide}>
      <MapGrids salon="lynnfield" source="Localo" />
    </div>
  ),
};
export const MapGridNewburyport: Story = {
  name: 'Map grid, Newburyport (Dec 14)',
  render: () => (
    <div style={mapWide}>
      <MapGrids salon="newburyport" source="Localo" />
    </div>
  ),
};
export const MapGridLocalFalcon: Story = {
  name: 'Map grid, Local Falcon Nov 23 and Dec 14 (Dec 14)',
  render: () => (
    <div style={mapWide}>
      <MapGrids salon="lynnfield" source="Local Falcon" keyword="nail salon" />
    </div>
  ),
};
/** Dec 14, later: the like-for-like re-scan, with a business picked so the points it leads are ringed. */
export const MapGridRescanLeader: Story = {
  name: 'Map grid, re-scan with #1 ringed (Dec 14)',
  render: () => (
    <div style={mapWide}>
      <MapGrids salon="newburyport" source="Local Falcon" keyword="nail salon" />
    </div>
  ),
};
export const MapGridServiceAreas: Story = {
  name: 'Map grid with the proposed service areas, Newburyport (Dec 14)',
  render: () => (
    <div style={mapWide}>
      <MapGrids salon="newburyport" source="Local Falcon" showServiceAreas />
    </div>
  ),
};
export const MapRescan: Story = {
  name: 'Map re-scan, Nov 23 vs Dec 14 (Dec 14)',
  render: () => (
    <div style={wide}>
      <MapRescanTable />
    </div>
  ),
};
export const MapRescanWithoutData: Story = {
  name: 'Map re-scan without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <MapRescanTable data={null} />
    </div>
  ),
};
export const TaggedLinks: Story = {
  name: 'Tagged links, first seen (Dec 14)',
  render: () => (
    <div style={wide}>
      <CampaignWatchTable />
    </div>
  ),
};
export const ServicesTestPlan: Story = {
  name: 'The /services/ A/B test plan (Dec 14)',
  render: () => (
    <div style={wide}>
      <AbTestPlan />
    </div>
  ),
};
export const TaggedLinksAndTestWithoutData: Story = {
  name: 'Tagged links and the test without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <CampaignWatchTable data={null} />
      <AbTestPlan data={null} />
    </div>
  ),
};
export const CompetitorWebsitesSummary: Story = {
  name: 'Competitor websites, summary (Dec 14)',
  render: () => (
    <div style={wide}>
      <SiteAuditSummary />
    </div>
  ),
};
export const ImpactAndEffort: Story = {
  name: 'Competitor websites, impact and effort (Dec 14)',
  render: () => (
    <div style={wide}>
      <ImpactEffortChart />
      <AuditPriorityList />
    </div>
  ),
};
export const CompetitorWebsiteCards: Story = {
  name: 'Competitor websites, the two sites we reviewed (Dec 14)',
  render: () => (
    <div style={wide}>
      <RivalCards />
    </div>
  ),
};
export const CompetitorWebsitesSideBySide: Story = {
  name: 'Competitor websites, check by check and speed (Dec 14)',
  render: () => (
    <div style={wide}>
      <WebsiteComparison />
      <SpeedTable />
    </div>
  ),
};
/** The public copy, as the online library shows it: no comparison with named competitors. */
export const CompetitorWebsitesPublicView: Story = {
  name: 'Competitor websites, public copy (Dec 14)',
  render: () => (
    <div style={wide}>
      <SiteAuditSummary data={publicReport} />
      <RivalCards data={publicReport} />
      <WebsiteComparison data={publicReport} />
      <SpeedTable data={publicReport} />
    </div>
  ),
};

export const CompetitorWebsitesWithoutData: Story = {
  name: 'Competitor websites without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <SiteAuditSummary data={null} />
      <ImpactEffortChart data={null} />
    </div>
  ),
};
export const WhatPeopleAskSummary: Story = {
  name: 'What people ask, summary (Dec 14)',
  render: () => (
    <div style={wide}>
      <QuestionSummary />
      <QuestionMethod />
    </div>
  ),
};
export const WhatPeopleAskThemes: Story = {
  name: 'What people ask, topic cards (Dec 14)',
  render: () => (
    <div style={wide}>
      <QuestionThemeCards />
    </div>
  ),
};
export const WhatPeopleAskImpactAndEffort: Story = {
  name: 'What people ask, impact and effort (Dec 14)',
  render: () => (
    <div style={wide}>
      <QuestionImpactEffort />
      <QuestionPriorityList />
    </div>
  ),
};
export const WhatPeopleAskWithoutData: Story = {
  name: 'What people ask without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <QuestionSummary data={null} />
      <QuestionThemeCards data={null} />
      <QuestionImpactEffort data={null} />
    </div>
  ),
};
export const PageTemplateAnswer: Story = {
  name: 'Page template: how are we doing (Dec 14)',
  render: () => (
    <div style={wide}>
      <PageAnswer page="overview" />
    </div>
  ),
};
export const PageTemplateFixFirst: Story = {
  name: 'Page template: focus on these (Dec 14)',
  render: () => (
    <div style={wide}>
      <FixFirst page="overview" />
    </div>
  ),
};
export const PageTemplateSolutions: Story = {
  name: 'Page template: every proposed change (Dec 14)',
  render: () => (
    <div style={wide}>
      <PageSolutions page="overview" />
      <PageFooter page="overview" />
    </div>
  ),
};
/** Dec 14: every channel page opens the same way. Reviews as the example. */
export const PageTemplateChannel: Story = {
  name: 'Page template on a channel page: Reviews (Dec 14)',
  render: () => (
    <div style={wide}>
      <PageAnswer page="reviews" />
      <FixFirst page="reviews" />
    </div>
  ),
};
/** The same top at phone width, as the owner may read it. */
export const PageTemplateChannelPhone: Story = {
  name: 'Page template on a channel page, phone width: Bookings and calls (Dec 14)',
  render: () => (
    <div style={{ maxWidth: 390 }}>
      <PageAnswer page="bookings-and-calls" />
      <FixFirst page="bookings-and-calls" />
    </div>
  ),
};
/** The neutral grey tag for anything that needs the owner’s answer: never shown as approved or done. */
export const PageTemplateNeedsAnswer: Story = {
  name: 'Page template: “Needs your answer” tag (Dec 14)',
  render: () => (
    <div style={wide}>
      <FixFirst page="google-search" />
    </div>
  ),
};
/** “Words on this page”: explains only the technical words the page actually uses. */
export const PageTemplateWords: Story = {
  name: 'Page template: words on this page (Dec 14)',
  render: () => (
    <div style={wide}>
      <PageSolutions page="website-health" />
      <PageFooter page="website-health" />
    </div>
  ),
};
export const PageTemplateWithoutData: Story = {
  name: 'Page template without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <PageAnswer data={null} page="overview" />
      <FixFirst data={null} page="overview" />
      <PageSolutions data={null} page="overview" />
    </div>
  ),
};
export const MapGridWithoutData: Story = {
  name: 'Map grid without the data (Dec 14)',
  render: () => (
    <div style={mapWide}>
      <MapGrids data={null} />
    </div>
  ),
};

const bookWide = { maxWidth: 1040 };

export const BookAndCall: Story = {
  name: 'Book and call clicks (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <BookAndCallSection />
    </div>
  ),
};
export const BookButtonsMap: Story = {
  name: 'Every Book and Call button (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <ButtonMap />
    </div>
  ),
};
export const BookAndCallWithoutData: Story = {
  name: 'Book and call clicks without the data (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <BookAndCallSection data={null} />
    </div>
  ),
};

export const SearchFocus: Story = {
  name: 'Google Search: focus on these (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <FocusOnThese />
    </div>
  ),
};
export const SearchPriorityOrder: Story = {
  name: 'Google Search: every search, in priority order (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <SearchPriorityTable />
    </div>
  ),
};
export const SearchPriorityWithoutData: Story = {
  name: 'Google Search priority without the data (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <FocusOnThese data={null} />
      <SearchPriorityTable data={null} />
    </div>
  ),
};
export const MapPriorityCards: Story = {
  name: 'Google Maps: start with these maps (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <MapPriority />
    </div>
  ),
};
export const MapDemandBars: Story = {
  name: 'Google Maps: how many people search for each (Dec 14)',
  render: () => (
    <div style={wide}>
      <MapDemand />
    </div>
  ),
};
export const MapDemandWithoutData: Story = {
  name: 'Google Maps demand and priority without the data (Dec 14)',
  render: () => (
    <div style={wide}>
      <MapPriority data={null} />
      <MapDemand data={null} />
    </div>
  ),
};

export const ServicePages: Story = {
  name: 'Google Search: service pages (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <ServicePagesBlock />
    </div>
  ),
};
export const VisitFlowChart: Story = {
  name: 'Bookings: how visits flow to a booking (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <VisitFlow />
    </div>
  ),
};
export const ClickSources: Story = {
  name: 'Bookings: where Book and Call taps come from (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <ClickSourcesBlock />
    </div>
  ),
};
export const PageHealth: Story = {
  name: 'Website health: page by page (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <PageHealthBlock />
    </div>
  ),
};
export const RealQuestions: Story = {
  name: 'What people ask: the long questions (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <RealQuestionsBlock />
    </div>
  ),
};
export const DepthWithoutData: Story = {
  name: 'Service pages, visit flow, page health and questions without the data (Dec 14)',
  render: () => (
    <div style={bookWide}>
      <ServicePagesBlock data={null} />
      <VisitFlow data={null} />
      <ClickSourcesBlock data={null} />
      <PageHealthBlock data={null} />
      <RealQuestionsBlock data={null} />
    </div>
  ),
};

/* Brand search for “Meraki” (Dec 15): the section at desktop, tablet and phone widths, and without the data. */
const brandSearch = () => (
  <div style={bookWide}>
    <BrandSearchBlock />
  </div>
);
export const BrandSearch: Story = { name: 'Brand search: “Meraki” (Dec 15)', render: brandSearch };
export const BrandSearchTablet: Story = {
  name: 'Brand search: “Meraki”, tablet (Dec 15)',
  globals: { viewport: { value: 'tablet768', isRotated: false } },
  render: brandSearch,
};
export const BrandSearchMobile: Story = {
  name: 'Brand search: “Meraki”, phone (Dec 15)',
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: brandSearch,
};
export const BrandSearchWithoutData: Story = {
  name: 'Brand search: “Meraki” without the data (Dec 15)',
  render: () => (
    <div style={bookWide}>
      <BrandSearchBlock data={null} />
    </div>
  ),
};

/* Service demand vs visibility (Dec 15): desktop, tablet and phone (each service becomes a card), and without the data. */
const serviceDemand = () => (
  <div style={bookWide}>
    <ServiceDemandBlock />
  </div>
);
export const ServiceDemand: Story = { name: 'Service demand vs visibility (Dec 15)', render: serviceDemand };
export const ServiceDemandTablet: Story = {
  name: 'Service demand vs visibility, tablet (Dec 15)',
  globals: { viewport: { value: 'tablet768', isRotated: false } },
  render: serviceDemand,
};
export const ServiceDemandMobile: Story = {
  name: 'Service demand vs visibility, phone (Dec 15)',
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: serviceDemand,
};
export const ServiceDemandWithoutData: Story = {
  name: 'Service demand vs visibility without the data (Dec 15)',
  render: () => (
    <div style={bookWide}>
      <ServiceDemandBlock data={null} />
    </div>
  ),
};

/* Priority and positioning plan (Dec 15): desktop, tablet and phone, and without the data. */
const priorityPlan = () => (
  <div style={bookWide}>
    <PriorityPlanBlock />
  </div>
);
export const PriorityPlan: Story = { name: 'Priority and positioning plan (Dec 15)', render: priorityPlan };
export const PriorityPlanTablet: Story = {
  name: 'Priority and positioning plan, tablet (Dec 15)',
  globals: { viewport: { value: 'tablet768', isRotated: false } },
  render: priorityPlan,
};
export const PriorityPlanMobile: Story = {
  name: 'Priority and positioning plan, phone (Dec 15)',
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: priorityPlan,
};
export const PriorityPlanWithoutData: Story = {
  name: 'Priority and positioning plan without the data (Dec 15)',
  render: () => (
    <div style={bookWide}>
      <PriorityPlanBlock data={null} />
    </div>
  ),
};

/* Weekly update, Dec 23 (Dec 14–20 vs Dec 7–13): the new blocks, and the map and link blocks that changed. */
const box = (node: ReactNode) => <div style={bookWide}>{node}</div>;
export const WeekInSearchDec23: Story = { name: 'Google Search this week vs last (Dec 23)', render: () => box(<WeekInSearch />) };
export const MeevoBookingsLineDec23: Story = { name: 'Bookings finished in Meevo, own line (Dec 23)', render: () => box(<MeevoBookingsLine />) };
export const LaunchWeekBeforeAfterDec23: Story = {
  name: 'A typical week before launch vs after, website only (Dec 23)',
  render: () => box(<BeforeAfterCards beforeDate="2026-11-19/2026-12-09" />),
};
export const LocaloProfileDec23: Story = { name: 'Google profile checks, Localo (Dec 23)', render: () => box(<LocaloProfileChecks />) };
export const LocaloCompetitorsDec23: Story = { name: 'Nearby competitors’ moves, Localo (Dec 23)', render: () => box(<LocaloCompetitorMoves />) };
export const LocaloMapsLynnfieldDec23: Story = { name: 'Localo maps, Lynnfield (Dec 23)', render: () => box(<MapGrids salon="lynnfield" source="Localo" />) };
export const LocaloMapsNewburyportDec23: Story = { name: 'Localo maps, Newburyport (Dec 23)', render: () => box(<MapGrids salon="newburyport" source="Localo" />) };
export const LocalFalconLatestScanDec14: Story = {
  name: 'Local Falcon maps, latest scan Dec 14 (Dec 23)',
  render: () => box(<MapGrids salon="lynnfield" source="Local Falcon" keyword="nail salon" />),
};
export const GeoCitiesDec23: Story = { name: 'Where website visitors are (Dec 23)', render: () => box(<GeoCities />) };
export const ThisWeeksQuestionsDec23: Story = { name: 'This week’s long questions (Dec 23)', render: () => box(<ThisWeeksQuestions />) };
export const TaggedLinksDec23: Story = { name: 'Tagged links with visits (Dec 23)', render: () => box(<CampaignWatchTable />) };
export const WeeklyBlocksPhoneDec23: Story = {
  name: 'Weekly update blocks, phone (Dec 23)',
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: () => (
    <div>
      <WeekInSearch />
      <MeevoBookingsLine />
      <LocaloProfileChecks />
    </div>
  ),
};
export const WeeklyBlocksWithoutDataDec23: Story = {
  name: 'Weekly update blocks without the data (Dec 23)',
  render: () =>
    box(
      <>
        <WeekInSearch data={null} />
        <MeevoBookingsLine data={null} />
        <LocaloProfileChecks data={null} />
        <GeoCities data={null} />
        <ThisWeeksQuestions data={null} />
      </>,
    ),
};

/* Weekly update, Dec 29 (Dec 21–27 vs Dec 14–20): new wording, the finished bookings as a minimum, no rating on the booking counts, and the date notes. */
export const WeekInSearchDec29: Story = { name: 'Google Search, Christmas week vs the week before (Dec 29)', render: () => box(<WeekInSearch />) };
export const FinishedBookingsDec29: Story = { name: 'Finished online bookings, at least (Dec 29)', render: () => box(<MeevoBookingsLine />) };
export const BeforeAfterCardsDec29: Story = { name: 'Before and after cards, booking counts not rated (Dec 29)', render: () => box(<BeforeAfterCards />) };
export const DateNotesDec29: Story = {
  name: 'Notes on parts that keep an earlier date (Dec 29)',
  render: () =>
    box(
      <>
        {['bookAndCall', 'googleSearch', 'keywords', 'questionThemes', 'competitors', 'mapGridsLocalo', 'mapGridsLocalFalcon', 'servicePages', 'pageHealth'].map((x) => (
          <NotRefreshed key={x} section={x} />
        ))}
      </>,
    ),
};
