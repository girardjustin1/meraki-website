// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec14SeoReport.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as SeoChannelsStories from '../../seo-report/SeoChannels.stories';
import * as SeoReportStories from '../../seo-report/SeoReport.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 14 · SEO progress report/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-14-·-seo-progress-report-edits',
  tags: ['in-review'],
} satisfies Meta;

export const BeforeAndAfter = { ...reshow(SeoReportStories, 'BeforeAndAfter'), name: 'Blocks · Before and after (Dec 14)', tags: ['in-review'] };
export const WeeklyClicks = { ...reshow(SeoReportStories, 'WeeklyClicks'), name: 'Blocks · Clicks from Google, week by week (Dec 14)', tags: ['in-review'] };
export const WeeklyShown = { ...reshow(SeoReportStories, 'WeeklyShown'), name: 'Blocks · Times shown on Google, week by week (Dec 14)', tags: ['in-review'] };
export const WeeklyVisitsAndBooking = { ...reshow(SeoReportStories, 'WeeklyVisitsAndBooking'), name: 'Blocks · Visits and clicks to book, week by week (Dec 14)', tags: ['in-review'] };
export const MonthByMonth = { ...reshow(SeoReportStories, 'MonthByMonth'), name: 'Blocks · Month by month (Dec 14)', tags: ['in-review'] };
export const Searches = { ...reshow(SeoReportStories, 'Searches'), name: 'Blocks · Where the site shows on Google, search by search (Dec 14)', tags: ['in-review'] };
export const Maps = { ...reshow(SeoReportStories, 'Maps'), name: 'Blocks · On Google Maps, near each salon (Dec 14)', tags: ['in-review'] };
export const ScorecardStory = { ...reshow(SeoChannelsStories, 'ScorecardStory'), name: 'Channel blocks · Scorecard (Dec 14)', tags: ['in-review'] };
export const ChannelTemplate = { ...reshow(SeoChannelsStories, 'ChannelTemplate'), name: 'Channel blocks · Channel template: Google Maps (Dec 14)', tags: ['in-review'] };
export const MapGridLynnfield = { ...reshow(SeoReportStories, 'MapGridLynnfield'), name: 'Blocks · Map grid, Lynnfield (Dec 14)', tags: ['in-review'] };
export const MapGridNewburyport = { ...reshow(SeoReportStories, 'MapGridNewburyport'), name: 'Blocks · Map grid, Newburyport (Dec 14)', tags: ['in-review'] };
export const MapGridLocalFalcon = { ...reshow(SeoReportStories, 'MapGridLocalFalcon'), name: 'Blocks · Map grid, Local Falcon Nov 23 and Dec 14 (Dec 14)', tags: ['in-review'] };
export const WhereWeShowUp = { ...reshow(SeoChannelsStories, 'WhereWeShowUp'), name: 'Channel blocks · Where we show up: Lynnfield (Dec 14)', tags: ['in-review'] };
export const SearchByTownStory = { ...reshow(SeoChannelsStories, 'SearchByTownStory'), name: 'Channel blocks · Search by town (Dec 14)', tags: ['in-review'] };
export const CompetitorsNewburyport = { ...reshow(SeoChannelsStories, 'CompetitorsNewburyport'), name: 'Channel blocks · Competitors: Newburyport (Dec 14)', tags: ['in-review'] };
export const BookAndCall = { ...reshow(SeoReportStories, 'BookAndCall'), name: 'Blocks · Book and call clicks (Dec 14)', tags: ['in-review'] };
export const BookButtonsMap = { ...reshow(SeoReportStories, 'BookButtonsMap'), name: 'Blocks · Every Book and Call button (Dec 14)', tags: ['in-review'] };
export const MapRescan = { ...reshow(SeoReportStories, 'MapRescan'), name: 'Blocks · Map re-scan, Nov 23 vs Dec 14 (Dec 14)', tags: ['in-review'] };
export const MapGridRescanLeader = { ...reshow(SeoReportStories, 'MapGridRescanLeader'), name: 'Blocks · Map grid, re-scan with #1 ringed (Dec 14)', tags: ['in-review'] };
export const TaggedLinks = { ...reshow(SeoReportStories, 'TaggedLinks'), name: 'Blocks · Tagged links, first seen (Dec 14)', tags: ['in-review'] };
export const ServicesTestPlan = { ...reshow(SeoReportStories, 'ServicesTestPlan'), name: 'Blocks · The /services/ A/B test plan (Dec 14)', tags: ['in-review'] };
export const TaggedLinksAndTestWithoutData = { ...reshow(SeoReportStories, 'TaggedLinksAndTestWithoutData'), name: 'Blocks · Tagged links and the test without the data (Dec 14)', tags: ['in-review'] };
export const ImpactAndEffort = { ...reshow(SeoReportStories, 'ImpactAndEffort'), name: 'Blocks · Competitor websites, impact and effort (Dec 14)', tags: ['in-review'] };
export const CompetitorWebsiteCards = { ...reshow(SeoReportStories, 'CompetitorWebsiteCards'), name: 'Blocks · Competitor websites, the two sites we reviewed (Dec 14)', tags: ['in-review'] };
export const CompetitorWebsitesSideBySide = { ...reshow(SeoReportStories, 'CompetitorWebsitesSideBySide'), name: 'Blocks · Competitor websites, check by check and speed (Dec 14)', tags: ['in-review'] };
export const MapGridServiceAreas = { ...reshow(SeoReportStories, 'MapGridServiceAreas'), name: 'Blocks · Map grid with the proposed service areas, Newburyport (Dec 14)', tags: ['in-review'] };
export const WhatPeopleAskThemes = { ...reshow(SeoReportStories, 'WhatPeopleAskThemes'), name: 'Blocks · What people ask, topic cards (Dec 14)', tags: ['in-review'] };
export const WhatPeopleAskImpactAndEffort = { ...reshow(SeoReportStories, 'WhatPeopleAskImpactAndEffort'), name: 'Blocks · What people ask, impact and effort (Dec 14)', tags: ['in-review'] };
export const PageTemplateAnswer = { ...reshow(SeoReportStories, 'PageTemplateAnswer'), name: 'Blocks · Page template: how are we doing (Dec 14)', tags: ['in-review'] };
export const PageTemplateFixFirst = { ...reshow(SeoReportStories, 'PageTemplateFixFirst'), name: 'Blocks · Page template: focus on these (Dec 14)', tags: ['in-review'] };
export const PageTemplateSolutions = { ...reshow(SeoReportStories, 'PageTemplateSolutions'), name: 'Blocks · Page template: every proposed change (Dec 14)', tags: ['in-review'] };
export const SearchFocus = { ...reshow(SeoReportStories, 'SearchFocus'), name: 'Blocks · Google Search: focus on these (Dec 14)', tags: ['in-review'] };
export const SearchPriorityOrder = { ...reshow(SeoReportStories, 'SearchPriorityOrder'), name: 'Blocks · Google Search: every search, in priority order (Dec 14)', tags: ['in-review'] };
export const MapPriorityCards = { ...reshow(SeoReportStories, 'MapPriorityCards'), name: 'Blocks · Google Maps: start with these maps (Dec 14)', tags: ['in-review'] };
export const MapDemandBars = { ...reshow(SeoReportStories, 'MapDemandBars'), name: 'Blocks · Google Maps: how many people search for each (Dec 14)', tags: ['in-review'] };
export const PageTemplateChannel = { ...reshow(SeoReportStories, 'PageTemplateChannel'), name: 'Blocks · Page template on a channel page: Reviews (Dec 14)', tags: ['in-review'] };
export const PageTemplateChannelPhone = { ...reshow(SeoReportStories, 'PageTemplateChannelPhone'), name: 'Blocks · Page template on a channel page, phone width: Bookings and calls (Dec 14)', tags: ['in-review'] };
export const PageTemplateWords = { ...reshow(SeoReportStories, 'PageTemplateWords'), name: 'Blocks · Page template: words on this page (Dec 14)', tags: ['in-review'] };
export const CompetitorWebsitesPublicView = { ...reshow(SeoReportStories, 'CompetitorWebsitesPublicView'), name: 'Blocks · Competitor websites, public copy (Dec 14)', tags: ['in-review'] };
export const ServicePages = { ...reshow(SeoReportStories, 'ServicePages'), name: 'Blocks · Google Search: service pages (Dec 14)', tags: ['in-review'] };
export const VisitFlowChart = { ...reshow(SeoReportStories, 'VisitFlowChart'), name: 'Blocks · Bookings: how visits flow to a booking (Dec 14)', tags: ['in-review'] };
export const ClickSources = { ...reshow(SeoReportStories, 'ClickSources'), name: 'Blocks · Bookings: where Book and Call taps come from (Dec 14)', tags: ['in-review'] };
export const PageHealth = { ...reshow(SeoReportStories, 'PageHealth'), name: 'Blocks · Website health: page by page (Dec 14)', tags: ['in-review'] };
export const RealQuestions = { ...reshow(SeoReportStories, 'RealQuestions'), name: 'Blocks · What people ask: the long questions (Dec 14)', tags: ['in-review'] };
export const DepthWithoutData = { ...reshow(SeoReportStories, 'DepthWithoutData'), name: 'Blocks · Service pages, visit flow, page health and questions without the data (Dec 14)', tags: ['in-review'] };
export const BrandSearch = { ...reshow(SeoReportStories, 'BrandSearch'), name: 'Blocks · Brand search: “Meraki” (Dec 15)', tags: ['in-review'] };
export const BrandSearchTablet = { ...reshow(SeoReportStories, 'BrandSearchTablet'), name: 'Blocks · Brand search: “Meraki”, tablet (Dec 15)', tags: ['in-review'] };
export const BrandSearchMobile = { ...reshow(SeoReportStories, 'BrandSearchMobile'), name: 'Blocks · Brand search: “Meraki”, phone (Dec 15)', tags: ['in-review'] };
export const BrandSearchWithoutData = { ...reshow(SeoReportStories, 'BrandSearchWithoutData'), name: 'Blocks · Brand search: “Meraki” without the data (Dec 15)', tags: ['in-review'] };
export const ServiceDemand = { ...reshow(SeoReportStories, 'ServiceDemand'), name: 'Blocks · Service demand vs visibility (Dec 15)', tags: ['in-review'] };
export const ServiceDemandTablet = { ...reshow(SeoReportStories, 'ServiceDemandTablet'), name: 'Blocks · Service demand vs visibility, tablet (Dec 15)', tags: ['in-review'] };
export const ServiceDemandMobile = { ...reshow(SeoReportStories, 'ServiceDemandMobile'), name: 'Blocks · Service demand vs visibility, phone (Dec 15)', tags: ['in-review'] };
export const ServiceDemandWithoutData = { ...reshow(SeoReportStories, 'ServiceDemandWithoutData'), name: 'Blocks · Service demand vs visibility without the data (Dec 15)', tags: ['in-review'] };
export const PriorityPlan = { ...reshow(SeoReportStories, 'PriorityPlan'), name: 'Blocks · Priority and positioning plan (Dec 15)', tags: ['in-review'] };
export const PriorityPlanTablet = { ...reshow(SeoReportStories, 'PriorityPlanTablet'), name: 'Blocks · Priority and positioning plan, tablet (Dec 15)', tags: ['in-review'] };
export const PriorityPlanMobile = { ...reshow(SeoReportStories, 'PriorityPlanMobile'), name: 'Blocks · Priority and positioning plan, phone (Dec 15)', tags: ['in-review'] };
export const PriorityPlanWithoutData = { ...reshow(SeoReportStories, 'PriorityPlanWithoutData'), name: 'Blocks · Priority and positioning plan without the data (Dec 15)', tags: ['in-review'] };
export const WithoutData = { ...reshow(SeoReportStories, 'WithoutData'), name: 'Blocks · Without the data: the published library (Dec 14)', tags: ['in-review'] };
