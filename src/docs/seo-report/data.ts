/**
 * The SEO progress report's data.
 *
 * Two copies of the numbers. The full one, src/data/seo-report.local.json, is
 * git-ignored and stays on this computer. The public one,
 * src/data/seo-report.public.json, is committed: the same report without names,
 * IDs or internal paths (scripts/seo-report-public.mjs; all counts since Justin's
 * Dec 16, 2026 decision), so the library on GitHub Pages shows the real report. A copy with the local file reads that;
 * any other copy reads the public one. To refresh both:
 *
 *   npm run seo:report -- <path to storybook_seo_report.json>
 *
 * The SEO check writes that file each week; the script checks its shape and
 * copies it in. Nothing on the report pages is typed by hand.
 *
 * Figures marked private (site visits, clicks to book, phone taps) were shown
 * only as a change until Dec 16, 2026, when Justin cleared them: the owner reads
 * the published library, so it shows the counts too.
 */

export const PRIVATE_COUNTS_CLEARED = true;

export interface BeforeAfter {
  metric: string;
  before: number | null;
  after: number | null;
  unit: string;
  betterWhen: 'higher' | 'lower';
  /** "YYYY-MM-DD" or "YYYY-MM-DD/YYYY-MM-DD". */
  beforeDate: string;
  afterDate: string;
  note: string | null;
  private: boolean;
}

export interface Week {
  weekStart: string;
  weekEnd: string;
  clicks: number | null;
  impressions: number | null;
  avgPosition: number | null;
  bookClicks: number | null;
  phoneClicks: number | null;
  sessions: number | null;
  note: string | null;
  private_fields: string[];
}

export interface Month {
  month: string;
  start: string;
  end: string;
  days: number;
  clicks: number | null;
  impressions: number | null;
  clicksPerDay: number | null;
  bookClicksPerDay: number | null;
  sessionsPerDay: number | null;
  note: string | null;
  private_fields: string[];
}

export interface Keyword {
  keyword: string;
  salon: string;
  service: string;
  positionBefore: number | null;
  positionNow: number | null;
  impressionsBefore: number | null;
  impressionsNow: number | null;
  beforeDates: string;
  nowDates: string;
  /** Google Search priority (Dec 14): clicks per search and where it sits in the focus list. */
  clicksBefore?: number | null;
  clicksNow?: number | null;
  ctrNow?: number | null;
  /** The same search over a month (Nov 16–Dec 14 scaled to 30 days); missed clicks are worked out from these. */
  impressionsMonth?: number | null;
  clicksMonth?: number | null;
  ctrMonth?: number | null;
  positionMonth?: number | null;
  monthDates?: string;
  priority?: QueryPriority;
}

/** A change that can’t go ahead until the owner answers. Never shown as approved or done. */
export interface WaitingOn {
  status: string;
  what: string;
  who?: string;
  askedOn?: string;
}

/** Where a search sits in the focus list: rank 1 is first; group is a focus-list id, or "ignore". */
export interface QueryPriority {
  rank: number;
  group: string;
  /** Clicks a month we miss against a good click rate for that position. */
  missedClicks: number | null;
  action?: string;
  why?: string;
}

/** One group of searches to focus on, ranked like the 80/20 lists. */
export interface FocusGroup {
  id: string;
  rank: number;
  title: string;
  action: string;
  totalImpressions?: number | null;
  missedClicks?: number | null;
  avgPosition?: number | null;
  owner?: string[];
  evidenceQueries?: string[];
  impact?: number;
  effort?: number;
  quadrant?: string;
  area?: string;
  queryCount?: number;
  inFlight?: { what: string; where: string } | null;
  waitingOn?: WaitingOn | null;
  why?: string;
}

export interface GoogleSearchPriority {
  checkedOn?: string;
  queries?: Keyword[];
  focusList?: FocusGroup[];
  /** Groups we keep an eye on but don’t work on yet; same shape as the focus list. */
  watchList?: FocusGroup[];
  priorityMethod?: string;
  /** Null when the SEO check uses flat targets (targetCtr) instead of a curve: then no curve is shown. */
  goodCtrByPosition?: Record<string, number> | null;
  targetCtr?: { brand: number; nonBrand: number };
  missedClicksPeriod?: string;
  monthDates?: string;
  beforeDates?: string;
  nowDates?: string;
  rowRule?: string;
  periodNote?: string;
  corrections?: string[];
  counts?: { rows?: number; ignored?: number; missedClicksFocus?: number };
  brandChecks?: { note?: string } & Record<string, string | undefined>;
  source?: string;
  chart?: unknown;
}

export interface MapRank {
  salon: string;
  keyword: string;
  points: {
    date: string;
    rank_among_competitors: number | null;
    visibility_0_100: number | null;
  }[];
}

/* ——— Dec 14 layout: channels, tools and map grids ——— */

export type ChannelStatus = 'on track' | 'measuring' | 'needs work' | 'not started';

export interface ChannelMetric {
  name: string;
  /** Numbers or words ("85% (33/39)", "live"); null when there is no before. Private ones are null with rawCountsHidden. */
  before: number | string | null;
  now: number | string | null;
  change: string;
  source: string;
  private: boolean;
  rawCountsHidden?: boolean;
  beforeDate?: string;
  nowDate?: string;
  note?: string | null;
}

export interface Channel {
  id: string;
  name: string;
  what: string;
  status: ChannelStatus;
  dataFrom: string[];
  reuses: string[] | null;
  metrics: ChannelMetric[];
  perSalon?: { salon: string; metrics: ChannelMetric[] }[];
  doneSoFar: { date: string; done: string }[];
  next: { action: string; owner: string }[];
  nextCheck: string | null;
  needsDecision: string | null;
}

export interface Tool {
  tool: string;
  measures: string;
  lastPull: string | null;
  cost: string;
  feeds: string[];
  metrics: { channel: string; metric: string }[];
}

export interface GridPoint {
  lat: number;
  lng: number;
  /** null: not in the top 20 at this point. */
  ourRank: number | null;
  top1: string | null;
  /** The point's place in the grid; a "now" point carries its "before" point's i. */
  i?: number;
  top3?: string[];
}

export interface GridScan {
  scanDate: string;
  summary: {
    points: number;
    foundIn: number;
    avgRankWhenFound: number | null;
    avgRankAll: number | null;
    top3SharePct: number;
    top1Leader: string | null;
    top3Count?: number;
    foundLabel?: string;
    top3Label?: string;
    sentence?: string;
  };
  points: GridPoint[];
}

export interface MapGrid {
  keyword: string;
  salon: string;
  source: 'Local Falcon' | 'Localo' | string;
  center: { lat: number; lng: number };
  gridSize: string;
  radiusMi: number;
  before: GridScan;
  /** A scan, or { status: 'pending', note } when no like-for-like re-scan exists yet. */
  now: GridScan | { status: string; note: string };
  id?: string;
  salonPin?: { lat: number; lng: number; label: string };
  /** Before to now, when the two scans match point for point. */
  change?: { top3Count: number; foundIn: number; avgRankWhenFound: number | null; withinNoise?: boolean; top3SharePctPoints?: number };
  pointChanges?: PointChanges;
  plain?: string;
  /** false when the two scans' points don't line up (Localo moved its rings, Dec 23), so no point-by-point tally. */
  matchedPointForPoint?: boolean;
  /** Why before and now can only be compared as shares and averages. */
  comparisonNote?: string;
  /** The scan the page showed as "now" before this update (Dec 23: the Dec 11/13 Localo maps). */
  previousNow?: { scanDate: string; summary: GridScan['summary'] };
  /** The next scheduled scan, free (Localo). */
  nextFreeScan?: string;
}

export interface PointChanges {
  better: number;
  worse: number;
  same: number;
  newlyFound: number;
  lost: number;
  notFoundBoth: number;
  leaderChangedAtPoints: number;
}

export interface RescanSide {
  date: string;
  top3Label: string;
  top3SharePct: number;
  foundIn: number;
  avgRankWhenFound: number | null;
  leader: string | null;
}

/** The like-for-like Local Falcon re-scan: the same five searches on the same grids, two dates. */
export interface MapRescan {
  title: string;
  what: string;
  scanDate: string;
  baselineDate: string;
  source: string;
  /** A move of this many top-3 points or fewer is treated as noise. */
  noiseBandTop3Points: number;
  complete: boolean;
  rows: {
    salon: string;
    keyword: string;
    gridId: string;
    status: string;
    before: RescanSide;
    now: RescanSide | null;
    change: { top3Count: number; foundIn: number; avgRankWhenFound: number | null; withinNoise: boolean } | null;
    pointChanges: PointChanges | null;
    plain: string;
    class: string;
    /** Searches a month in Massachusetts for this search’s family, and its rank (1 = most searched). */
    demandMonthlyMA?: number | null;
    demandRank?: number | null;
  }[];
  perSalon: { salon: string; sentence: string }[];
  noise: string;
  confounders: string[];
  nextCheck: string;
  demand?: MapDemand;
}

/** How many people search for each map keyword in Massachusetts (Dec 14). Search volumes are public. */
export interface MapDemand {
  source: string;
  rule?: string;
  families: { keyword: string; label: string; monthlyMA: number; covers: string; parts: { keywords: string[]; monthly: number }[]; demandRank: number; plain: string }[];
  line: string;
  /** Which maps to work on first. status "waiting on owner" is shown as a neutral “Needs your answer” tag, never as done. */
  mapPriority: { rank: number; salon: string; keyword: string; why: string; status?: string; waitingOn?: string }[];
  mapPriorityNote?: string;
}

export const isScan = (s: MapGrid['now']): s is GridScan => 'points' in s;

export interface CompetitorRow {
  name: string;
  town: string;
  distanceFromUs: string;
  googleRating: number | null;
  googleReviews: number | null;
  top3SharePct: { nailSalon: number | null; pedicure: number | null; gelNails: number | null };
  beatsUs: string | null;
  note: string | null;
  /** Top-3 share on the Dec 14 re-scan of the same grid, when there is one. */
  top3SharePctDec14?: CompetitorRow['top3SharePct'];
  links?: CompetitorLinks;
}

/** A competitor's own pages, checked by hand. null: could not be verified, never guessed. */
export interface CompetitorLinks {
  website: string | null;
  googleMaps: string | null;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  bookingPage: string | null;
  checkedOn: string;
  confidence: string | null;
}

/** A business not in the main table that is worth watching. */
export interface CompetitorWatch {
  name: string;
  town: string;
  googleRating: number | null;
  googleReviews: number | null;
  milesFromSalon?: number | null;
  sentence: string;
  status: string;
  links?: CompetitorLinks;
}

export interface Competitors {
  title: string;
  source: string;
  salons: {
    salon: string;
    verdict: string;
    directCompetitors: string[];
    sentence: string;
    us: {
      name: string;
      googleRating: number | null;
      googleReviews: number | null;
      top3SharePct: CompetitorRow['top3SharePct'];
      top3SharePctDec14?: CompetitorRow['top3SharePct'];
    };
    table: CompetitorRow[];
    whatTheyDoThatWeDont: string[];
    catchUp: string[];
    rescanDec14?: {
      scanDate?: string;
      leaderBefore: string | null;
      leaderNow: string | null;
      leaderChanged: boolean;
      sentence: string;
      strongInTop3NotInTable: { name: string; top3Spots: number; of: number; vsMeraki: string | number }[];
    };
    watch?: CompetitorWatch[];
  }[];
  recentPositionsNote: string | null;
  needsPaidPull: string | null;
  caveats: string[];
}

export interface WhereWeShowUp {
  title: string;
  windows: { then: string; now: string; townTotals: string };
  salons: {
    salon: string;
    townKeywords: { query: string; positionThen: number | null; positionNow: number | null; change: number | null; impressionsThen: number | null; impressionsNow: number | null }[];
    townKeywordsMissing: string[];
    mapGrid: { keyword: string; source: string; rank: number | null; visibility: number | null; strong: string; weak: string; sentence: string }[];
    localFalconBaselineNov23: { keyword: string; avgRankWhereFound: number | null; top3SharePct: number | null; foundPointsOf49: number | null }[];
    gaps: { town: string; evidence: string; nextStep: string }[];
  }[];
  stepsForEveryGap: string[];
  searchByTown: { town: string; clicks: number; impressions: number; note?: string | null }[];
  nearMe: { window: string; clicks: number; impressions: number; top: { query: string; clicks: number; impressions: number; position: number }[]; note: string };
  demandByTown: { source: string; rows: { town: string; searchesPerMonth: number }[] };
  caveats: string[];
}

export interface BookAndCall {
  window: string;
  privacyNote: string;
  ratesPer100Sessions: { mobile: { book: number; call: number }; desktop: { book: number; call: number }; note: string };
  deviceShare: { bookTapsMobilePct: number; callTapsMobilePct: number; sessionsMobilePct: number };
  salonShare: { newburyportPct: number; lynnfieldPct: number };
  funnel: { window: string; steps: { step: string; pctOfVisits: number }[]; note: string };
  entryPagesToBook: { source: string; rows: { page: string; sharePct: number; note?: string }[] };
  callStartPages: { source: string; rows: { page: string; sharePct: number; note?: string }[] };
  explain: { newburyportVsLynnfield: string; phoneTapsLow: string };
  nextStep: string;
}

export interface Conversions {
  pctChange: { metric: string; change: string; compare: string }[];
  bySalon: { newburyportShareOfBookTaps: string; lynnfieldShareOfBookTaps: string; window: string; note: string };
  byChannel: Record<string, string>;
  reconciliation: { verdict: string };
  likelyCause: string;
  nextStep: string;
  caveats: string[];
}

/** One tagged (UTM) link we expect to bring visitors, and when Google Analytics first showed it. */
export interface CampaignLink {
  id: string;
  label: string;
  utm: { source: string; medium: string; campaign: string; content?: string[] };
  linksTo: string;
  owner: string;
  /** A task-board reference: never shown. */
  card?: string;
  status: 'seen' | 'not seen yet' | 'planned' | string;
  firstSeen: string | null;
  lastSeen: string | null;
  daysSeen: number;
  contentSeen: string[];
  setUp?: string;
  expectedFrom?: string;
  note?: string;
  /** Visits that carried this tag in the window (Dec 23 on). */
  sessions?: number | null;
  /** Something to check about this link, e.g. a tag part missing. */
  flag?: string;
}

export interface CampaignWatch {
  what: string;
  source: string;
  window: string;
  dataThrough: string;
  retrieved?: string;
  checkCadence: string;
  expected: CampaignLink[];
  otherCampaignsSeen?: { campaign: string; firstSeen: string; note?: string }[];
  summary?: { seen: number; notSeenYet: number; planned: number; total: number };
  /** How the tags are named, e.g. Google posts. */
  utmConvention?: string;
}

/** The /services/ A/B test: the plan now, a weekly readout once it is live. */
export interface AbTest {
  id: string;
  title: string;
  owner: string;
  status: 'planned' | 'live' | 'done' | string;
  question: string;
  variants: Record<string, string>;
  assignment: string;
  baseline?: Record<string, { window: string; rate: number; unit: string; source?: string; note?: string }>;
  metrics: {
    primary: { name: string; definition: string; why: string };
    secondary: { name: string; why: string }[];
    guardrails: { name: string; rule: string; threshold?: number }[];
  };
  sample?: {
    method: string;
    primary?: { from: number; to: number; perVersion: number; note?: string };
    landingOnly?: { from: number; to: number; perVersion: number; note?: string };
    traffic?: string;
    duration?: string;
  };
  stoppingRule: string[];
  decisionRule: string[];
  tracking?: {
    parameter: string;
    customDimension?: { required: boolean; why: string; settings?: Record<string, string>; whoDoesIt?: string; registered?: boolean; registeredCheckedOn?: string; status?: string };
    consentNote?: string;
    seoNote?: string;
  };
  cadence?: string;
  readout?: {
    verdict?: string;
    mixedSessionsPct?: number;
    mixedThresholdPct?: number;
    mixedTripped?: boolean;
    mixedAction?: string;
    [key: string]: unknown;
  };
}

/** Competitor websites vs ours (Dec 14, 2026): an 80/20 list of changes to our site. */
export type AuditArea = 'content' | 'site' | 'seo' | 'gbp' | 'ads';
export type Quadrant = 'quick win' | 'big bet' | 'fill-in' | 'skip';
type SharesBySearch = { nailSalon: number; pedicure: number; gelNails: number };

export interface AuditOpportunity {
  rank: number;
  id: string;
  title: string;
  area: AuditArea;
  whatToChange: string;
  beatsOrMatches?: { beats: string[]; matches: string[] };
  impact: number;
  effort: number;
  quadrant: Quadrant;
  evidence?: { url: string; saw: string }[];
  owner: string[];
  inFlight: { what: string; where: string } | null;
  why?: string;
  measure?: string;
  copyRoute?: string;
  /** Why it is skipped whatever its scores (a judgment call). */
  skipReason?: string;
  /** Question themes only: the kind of answer, where it goes, its themes and the facts it waits on. */
  action?: string;
  targetUrl?: string;
  themeIds?: string[];
  needsFacts?: string[];
  /** Per-page solutions only: the page that owns the item, the full list it also sits in, and (overview top picks) the original id. */
  homePage?: string;
  alsoIn?: 'competitor-websites' | 'what-people-ask' | null;
  refId?: string;
}

/** The chart, list and counts both 80/20 pages share. */
export interface OpportunitySet {
  checkedOn: string;
  opportunities: AuditOpportunity[];
  chart: CompetitorSiteAudit['chart'];
  counts?: { total?: number; new: number; inFlight: number; needsYourAnswer?: number; byQuadrant: Record<Quadrant, number> };
}

/** One headline number on a page. Private counts have no value, only their change. */
export interface PageStat {
  label: string;
  value: string | number | null;
  change: string;
  changePct: number | null;
  good: boolean | null;
  source: string;
  period: string;
  /** Words after the value, e.g. “per day”. */
  unit?: string;
  privateValueHidden?: boolean;
}

/** One page's plain-English answer and its proposed solutions, ranked by impact and effort. */
export interface PageSolution extends OpportunitySet {
  headline: string;
  whatChanged?: string;
  whyItMatters?: string;
  next?: string;
  stats: PageStat[];
}

export type PageId =
  | 'overview'
  | 'google-search'
  | 'google-maps'
  | 'ai-search'
  | 'reviews'
  | 'listings'
  | 'google-ads'
  | 'website-health'
  | 'bookings-and-calls'
  | 'where-we-show-up'
  | 'competitors';

export type AnswerStatus = 'none' | 'partial' | 'good';

export interface QuestionTheme {
  id: string;
  rank: number;
  title: string;
  question: string;
  salons: string[];
  demand: {
    level: 'high' | 'medium' | 'low';
    searchVolumeMonthly: number | null;
    /** The same wordings across the US (0 or null when there is no figure). */
    searchVolumeMonthlyUS?: number | null;
    searchVolumeNote?: string;
    volumeKeywordCount?: number;
    topKeywords?: { keyword: string; volume: number }[];
    searchConsole?: { queries: number; impressions: number; clicks: number; range: string };
    trend?: { direction: 'up' | 'flat' | 'down' | 'new' | 'none'; impressionsNov13to27?: number; impressionsNov28toDec12?: number };
    guestReviewMentions?: number | null;
  };
  examples: string[];
  gscPosition?: number | null;
  landingPages?: string[];
  answerStatus: AnswerStatus;
  answerUrl: string | null;
  alsoAnsweredOn?: string[];
  inLlmsTxt?: boolean;
  gap?: string;
  helpsAI?: boolean;
  aiWhy?: string;
  opportunityIds?: string[];
}

export interface QuestionThemes extends OpportunitySet {
  title: string;
  what: string;
  method: string[];
  headline: string;
  themes: QuestionTheme[];
  counts?: OpportunitySet['counts'] & {
    themes?: number;
    opportunities?: number;
    byAnswerStatus?: Record<AnswerStatus, number>;
    /** The quick wins alone (Dec 14), so the quick-wins card matches the list under it. */
    quickWins?: { total: number; inFlight: number; needsYourAnswer?: number };
  };
  topQuickWins?: { rank: number; id: string; title: string; quadrant: Quadrant; impact: number; effort: number; note?: string }[];
  topQuickWinsNote?: string;
  dataForSeoProposal?: { status: string; wouldChangeRanking?: boolean; why?: string; estTotalUsd?: number };
  rules: string[];
  notForUs?: string[];
  nextCheck: string;
}

export interface AuditSpeedScores {
  performance: number;
  accessibility: number;
  seo: number;
  lcp: string;
  cls: string;
  tbt: string;
}

export interface CompetitorSiteAudit {
  /** Set in the public copy: no comparison with named competitors, only what their sites offer and our own facts. */
  publicView?: boolean;
  title: string;
  what: string;
  checkedOn: string;
  method: string[];
  headline: string;
  mapContext?: { text: string; lynnfieldTop3SharePct?: Record<string, { nov23: SharesBySearch; dec14: SharesBySearch }>; source: string };
  competitors: {
    id: string;
    name: string;
    site: string;
    where: string;
    platform: string;
    bookingTool: string;
    mapShareLynnfield?: { nov23: SharesBySearch; dec14: SharesBySearch };
    /** Absent in the public copy (no map ranking against named competitors). */
    whyTheyRank?: string;
    doesWell: string[];
    doesBadly: string[];
  }[];
  merakiStrengths: string[];
  lessonsFromTheirMistakes: string[];
  /** The public copy keeps our own column only (area, check, meraki). */
  comparison: { area: AuditArea; check: string; meraki: string; elysian?: string; miniluxe?: string; leader?: string }[];
  speed: { source: string; caveat: string; rows: { site: string; page: string; url: string; mobile: AuditSpeedScores; desktop: AuditSpeedScores }[] };
  opportunities: AuditOpportunity[];
  counts?: { total: number; new: number; inFlight: number; needsYourAnswer?: number; byQuadrant: Record<Quadrant, number> };
  topQuickWins?: { rank: number; id: string; title: string; quadrant: Quadrant; impact: number; effort: number; note?: string }[];
  topQuickWinsNote?: string;
  chart: {
    x: { key: string; label: string; min: number; max: number };
    y: { key: string; label: string; min: number; max: number };
    dividers: { x: number; y: number };
    quadrants: { topLeft: Quadrant; topRight: Quadrant; bottomLeft: Quadrant; bottomRight: Quadrant };
    points: { id: string; label: string; x: number; y: number; quadrant: Quadrant; area: AuditArea; inFlight: boolean; judgment?: boolean }[];
    note?: string;
  };
  rules: string[];
  evidence?: string;
  nextCheck: string;
}

/** One group of searches in the brand search section: shares, rates and positions only. */
export interface BrandSearchGroup {
  label: string;
  shareOfAllSearchClicks: number;
  clickThroughRate: number;
  averagePosition: number;
  mobileShareOfImpressions: number;
  clickThroughRateMobile?: number | null;
  clickThroughRateDesktop?: number | null;
  positionBefore: number | null;
  positionAfter: number | null;
  clickThroughRateBefore: number | null;
  clickThroughRateAfter: number | null;
  dailyClicksChangeAfterMovePct?: number | null;
}

export interface BrandLanding {
  page: string;
  share: number;
}

/**
 * Brand search for “Meraki” (Dec 15, 2026): how much of our search is people who already know the name, and
 * whether each salon wins its own name. From the SEO check's own file (npm run seo:section -- brandSearch <file>).
 */
export interface BrandSearch {
  title: string;
  asOf: string;
  window: { searchConsole: string; beforeMove?: string; afterMove?: string; googleProfiles?: string; bookAndCall?: string };
  sources: string[];
  question: string;
  headline: string;
  brandVsNonBrand: { brandShareOfClicks: number; nonBrandShareOfClicks: number; explain: string };
  groups: BrandSearchGroup[];
  topQueries: { query: string; clickThroughRate: number; averagePosition: number; shareOfBrandClicks: number }[];
  salonOwnsItsName: {
    salon: string;
    searches: string;
    averagePosition: number;
    landingBefore: BrandLanding[];
    landingAfter: BrandLanding[];
    verdict: ChannelStatus;
    note: string;
  }[];
  googleProfiles?: {
    source: string;
    salons: { salon: string; brandShare: number; discoveryShare: number; otherSalonNamesShare: number; note: string }[];
    mapsNote?: string;
  };
  bookAndCall?: {
    shareFromGoogleProfileLinks: number;
    estimatedBrandShare: number;
    explain: string;
    lynnfieldShareOfProfileWebsiteVisits?: number;
    lynnfieldNote?: string;
  };
  findings: { finding: string; why: string; checkIn: string }[];
  next: string[];
  caveats: string[];
}

/** One salon's Local Falcon map scan for a service keyword. */
export interface ServiceMapScan {
  scanDate: string;
  shownAtPct: number;
  top3Pct: number;
  averageRank: number;
}

export type ServiceVisibility = 'none' | 'weak' | 'some' | 'strong';

export interface ServiceDemandRow {
  key: string;
  service: string;
  area: string;
  /** Monthly Google searches in Massachusetts (main keyword and its “near me” version); null when not pulled. */
  demandMA: number | null;
  demandNote: string | null;
  demandTownSearches?: number | null;
  /** Search Console figures are public. */
  searchConsole: {
    impressions: number;
    clicks: number;
    averagePosition: number | null;
    /** Shown fewer than 10 times: no position is given, because it would be noise. */
    tooFewToRank?: boolean;
    pages: { page: string; shareOfImpressions: number }[];
  };
  cannibalization: { query: string; pages: string[] }[];
  localFalconMap: Partial<Record<'lynnfield' | 'newburyport', ServiceMapScan>> | null;
  googleProfileTerms: Partial<Record<'lynnfield' | 'newburyport', { terms: string[]; shareOfTop20: number }>> | null;
  visibility: ServiceVisibility;
  ownerPage: string;
  ownerGoogleProfileEntry: string;
  note: string;
}

/**
 * Service demand vs visibility (Dec 15, 2026): for each service offered today, how many people search for it and
 * how well we show up. From the SEO check's own file (npm run seo:section -- serviceDemand <file>).
 */
export interface ServiceDemand {
  title: string;
  asOf: string;
  question: string;
  window: { demand?: string; searchConsole: string; maps?: string; googleProfiles?: string; bookAndCall?: string };
  sources: string[];
  howToRead: string;
  services: ServiceDemandRow[];
  bookAndCallByPage: { explain: string; hubSharePct: number };
  doTheseFirst: { rank: number; services: string; why: string; fix: string; owner: string; checkIn: string }[];
  next: string[];
  caveats: string[];
}

export type PlanSolutionType = 'Content' | 'On-site' | 'Google profile' | 'Reviews and photos';

/** One piece of work in the priority plan, with who does it and whose yes it needs. */
export interface PlanSolution {
  type: PlanSolutionType;
  what: string;
  effort: 'S' | 'M' | 'L';
  /** “Justin’s OK”, “The owner’s OK”, “Justin’s yes (profile change)”, “Real photos”…; several are joined with “; ”. */
  approval: string;
  /** “Now”, “Next”, “Later”, or a mix such as “Now or Next”. */
  timing: string;
  who: string;
}

export interface PlanRow {
  key: string;
  /** null for the services whose search volume is still pending. */
  rank: number | null;
  theme: string;
  salons: string;
  demandMA: number | null;
  demandPending: boolean;
  whereWeStand: {
    visibility: ServiceVisibility;
    position: number | null;
    tooFewToRank: boolean;
    topPage: { page: string; shareOfImpressions: number } | null;
    mapTop3: Partial<Record<'lynnfield' | 'newburyport', number>> | null;
  };
  gap: string;
  ownerPage: string;
  angle: string;
  solutions: PlanSolution[];
  effort: 'S' | 'M' | 'L';
  season: string;
  dependsOn: string[];
  timing: string;
  /** A ranking aid, not a forecast: searches × room × closeness × value × reach ÷ effort. */
  score: number | null;
  factors: { room: number; closeness: number; value: number; reach: number; effort: number };
}

/**
 * The priority and positioning plan (Dec 15, 2026): which services to work on first, each one's angle, and what
 * has to happen, with whose yes. From the SEO check's own file (npm run seo:section -- priorityPlan <file>).
 */
export interface PriorityPlan {
  title: string;
  asOf: string;
  question: string;
  status: string;
  howScored: { plain: string; factors: { name: string; detail: string }[] };
  approvals: { justinOk: string; ownerOk: string; profile: string };
  timing: Record<'Now' | 'Next' | 'Later', string>;
  rows: PlanRow[];
  siteWide: PlanSolution[];
  top5: { rank: number; theme: string; firstStep: string }[];
  caveats: string[];
}

export interface SeoReport {
  asOf: string;
  /** A list of tools since Dec 14 (a sentence before). */
  sources: Tool[] | string;
  baseline: { label: string; date: string };
  beforeAfter: BeforeAfter[];
  weekly: Week[];
  monthly: Month[];
  keywords: Keyword[];
  mapRanks: MapRank[];
  closeToPage1: string[];
  milestones: { date: string; label: string }[];
  next: string[];
  caveats: string[];
  channels?: Channel[];
  mapGrids?: MapGrid[];
  mapGridsMeta?: {
    note: string;
    ourRank: string;
    summaryFields: string;
    freshScanCost: string;
    headline: string[];
    /** The newest Localo maps per salon (Dec 23 on). */
    localoLatest?: { lynnfield: string; newburyport: string; note?: string };
    /** The newest Local Falcon scan (no new scan since Dec 14). */
    localFalconLatest?: { date: string; note?: string };
  };
  competitors?: Competitors;
  whereWeShowUp?: WhereWeShowUp;
  bookAndCall?: BookAndCall;
  conversions?: Conversions;
  mapRescan?: MapRescan;
  campaignWatch?: CampaignWatch;
  abTest?: AbTest;
  competitorSiteAudit?: CompetitorSiteAudit;
  questionThemes?: QuestionThemes;
  googleSearch?: GoogleSearchPriority;
  pageSolutions?: Partial<Record<PageId, PageSolution>> & { _meta?: unknown };
  servicePages?: ServicePages;
  clickSources?: ClickSources;
  sankey?: VisitFlow;
  pageHealth?: PageHealth;
  realQuestions?: RealQuestions;
  /** Online bookings finished in Meevo (Dec 19 on). Its own line: never added to Book taps. */
  meevoBookings?: MeevoBookingsLine;
  /** Search Console, this week vs last week. */
  weekReport?: WeekReport;
  /** Where website visitors are, by city (website only). */
  geo?: GeoCities;
  /** Localo's Google profile audit and nearby competitors' moves. */
  localoProfile?: LocaloProfile;
  /** Sections the latest update did not refresh, with the window they still show. */
  staleSections?: Record<string, string>;
  brandSearch?: BrandSearch;
  serviceDemand?: ServiceDemand;
  priorityPlan?: PriorityPlan;
  /** Towns proposed as each Google profile's service area (report only). */
  serviceAreas?: {
    what: string;
    evidence: string;
    expectation?: string;
    measure?: string;
    status?: string;
    salons: Record<string, { rank: number; town: string; milesFromSalon: number; townSearchesPerMonth: number | null; why: string }[]>;
  };
}

/** The local file, if this copy of the library has one, then the public copy. Vite's glob returns nothing for a missing file. */
const local = import.meta.glob<SeoReport>('../../data/seo-report.local.json', {
  eager: true,
  import: 'default',
});
const shared = import.meta.glob<SeoReport>('../../data/seo-report.public.json', {
  eager: true,
  import: 'default',
});

/** The report's data: the local file when there is one, else the public copy; null if neither exists. */
export const report: SeoReport | null = Object.values(local)[0] ?? Object.values(shared)[0] ?? null;

/** The public copy alone, as the online library shows it (for the stories that preview it). */
export const publicReport: SeoReport | null = Object.values(shared)[0] ?? null;

// ——— Formatting, in the site's plain style ———

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const parts = (iso: string) => iso.split('-').map(Number) as [number, number, number];

/** "2026-12-07" → "Dec 7". */
export const day = (iso: string) => {
  const [, m, d] = parts(iso);
  return `${MONTHS[m - 1]} ${d}`;
};

/** "2026-12-07" + "2026-12-13" → "Dec 7–13"; across months → "Nov 30–Dec 6". */
export const span = (start: string, end: string) => {
  const [, m1] = parts(start);
  const [, m2, d2] = parts(end);
  return m1 === m2 ? `${day(start)}–${d2}` : `${day(start)}–${day(end)}`;
};

/** A "start/end" or single date as words. */
export const dates = (value: string) => {
  const [a, b] = value.split('/');
  return b ? span(a, b) : day(a);
};

/** "2026-11" → "November". */
export const monthName = (ym: string) => FULL_MONTHS[Number(ym.split('-')[1]) - 1];

/** Thousands with commas; up to one decimal when the value has one. */
export const num = (n: number) =>
  n.toLocaleString('en-US', {
    maximumFractionDigits: Number.isInteger(n) ? 0 : 1,
  });

/** Percent change from a to b, rounded. */
export const pct = (a: number, b: number) => Math.round(((b - a) / a) * 100);

export type Direction = 'better' | 'worse' | 'same';

/** Better, worse or the same, for a metric where higher (or lower) is better. Within 1% is the same. */
export function direction(before: number, after: number, betterWhen: 'higher' | 'lower'): Direction {
  const change = before === 0 ? after - before : (after - before) / Math.abs(before);
  if (Math.abs(change) < 0.01) return 'same';
  const up = after > before;
  return up === (betterWhen === 'higher') ? 'better' : 'worse';
}

/** "up 32%", "down 11%", "no change". */
export const changeWords = (before: number, after: number) => {
  const p = pct(before, after);
  return p === 0 ? 'no change' : `${p > 0 ? 'up' : 'down'} ${Math.abs(p)}%`;
};

/** Full weeks only: a week the source marks as partial is left out of week-by-week charts. */
export const fullWeeks = (weeks: Week[]) => weeks.filter((w) => !/^partial/i.test(w.note ?? ''));

/** The tools, whatever shape the file uses. */
export const tools = (r: SeoReport): Tool[] => (Array.isArray(r.sources) ? r.sources : []);

/** "Search Console, GA4 and Localo". */
export const and = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

const SALONS: Record<string, string> = { lynnfield: 'Lynnfield', newburyport: 'Newburyport' };
export const salonName = (slug: string) => SALONS[slug] ?? slug;

/**
 * Text from the data file, made fit for these pages. Before PRIVATE_COUNTS_CLEARED (Dec 16, 2026) it also took
 * raw counts in brackets (visits, taps) out. Names (the owner, task cards, note tools, session names) are scrubbed when the
 * file is imported (scripts/seo-report-public.mjs, scrubNames), so the pages never carry them.
 */
export const plain = (text: string | null | undefined) => {
  if (!text) return '';
  let t = text;
  if (!PRIVATE_COUNTS_CLEARED) {
    t = t
      .replace(/\s*\((\d[\d,]*\s*(vs|of|taps?)\b[^)]*)\)/gi, '')
      .replace(/\s*\(\d[\d,]*\s+taps?[^)]*\)/gi, '')
      .replace(/\b\d[\d,]* of its \d[\d,]*\b/gi, 'most');
    // Traffic per day is a visit count too: drop the sentence that states it.
    t = t
      .split(/(?<=[.!?])\s+(?=[A-Z“"])/)
      .filter((sentence) => !/\b\d[\d,.]*\s+(sessions? (a|per) (day|week)|users)\b/i.test(sentence))
      .join(' ')
      .trim();
  }
  return t.replace(/^the owner/, 'The owner');
};

/** The owner reads these pages: anything waiting on her answer carries this neutral grey tag, never shown as approved or done. */
export const NEEDS_ANSWER = 'Needs your answer';

/** Work the SEO data lists as in flight, but parked on the owner's answer ("where": "needs your answer"). It shows the grey tag, not "Already in flight". */
export const waitsOnOwner = (f?: { where?: string } | null) => !!f?.where && /needs your answers?/i.test(f.where);
/** Work that is moving now: in flight and not parked on the owner. */
export const moving = (f?: { where?: string } | null) => !!f && !waitsOnOwner(f);

/** Owners, as the pages name them. */
export const ownerName = (owner: string) => (/owner/i.test(owner) ? 'The owner' : owner === 'SEO' ? 'SEO check' : owner);

/* ——— D/E sections (Dec 14): service pages, click sources, the visit flow, page health, real questions ——— */

export type ServicePageStatus = 'Getting visits' | 'Shown but not clicked' | 'Not found yet';
export interface ServicePageRow {
  path: string;
  name: string;
  category: string;
  type: string;
  salons?: string[];
  ga4?: { visited?: boolean; userShare?: number | null };
  gsc?: { impressions: number; clicks: number; gbpImpressions?: number; position?: number | null; ctr?: number | null };
  toBook?: { sentToBook?: boolean };
  status: ServicePageStatus;
  note?: string | null;
}
export interface ServicePages {
  title: string;
  window: string;
  sources?: string[];
  statusRules?: Partial<Record<ServicePageStatus, string>>;
  statusCounts?: Partial<Record<ServicePageStatus, number>>;
  pages: ServicePageRow[];
  top3ToImprove?: { path: string; why: string; do: string; owner: string; measure?: string }[];
  takeaways?: string[];
  measure?: unknown;
}

export interface ShareGroups {
  what?: string;
  totals: Record<string, { share: number }>;
  daily?: { date: string; groups: Record<string, { share: number }> }[];
}
export interface ClickSources {
  title: string;
  window: string;
  book: ShareGroups & { salonPageDetail?: Record<string, number> };
  calls: ShareGroups & { byPage?: Record<string, number> };
  takeaways?: string[];
  comingSoon?: string;
  caveats?: string[];
}

export interface FlowNode {
  id: string;
  label: string;
  stage: number;
}
export interface FlowLink {
  source: string;
  target: string;
  value: number;
  share?: number;
}
export interface VisitFlow {
  nodes: FlowNode[];
  links: FlowLink[];
  label?: string;
  window?: string;
  valueIs?: string;
  caveat?: string;
  method?: string[];
  variants?: { fullDays?: { nodes: FlowNode[]; links: FlowLink[]; label?: string; window?: string; valueIs?: string } };
}

export interface LandingPageHealth {
  page: string;
  sessionShare?: number;
  bounceRate?: number | null;
  avgEngagedSeconds?: number | null;
  bookPageReachRate?: number | null;
  bookClickRate?: number | null;
  callRate?: number | null;
  gsc?: { impressions: number; clicks: number; position?: number | null; ctr?: number | null } | null;
  explain?: string;
}
export interface PageHealth {
  title: string;
  window: string;
  whyThisWindow?: string;
  definitions?: Record<string, string>;
  siteWide?: { newVsReturning?: Record<string, number>; device?: Record<string, number>; engagementRate?: number };
  landingPages: LandingPageHealth[];
  worstPerformers?: { page: string; bounceRate?: number; bookPageReachRate?: number; explain: string }[];
  measurementNote?: string;
  /** real: false marks brand sitelinks that need no action. position is missing on combined rows. */
  ctrOpportunities?: { what?: string; pages: { page: string; impressions: number; clicks: number; position?: number; action: string; owner: string; real?: boolean }[] };
  technical?: {
    coreWebVitals?: { source?: string; field?: { home?: Record<string, number | string> }; lab?: Record<string, Record<string, string | number>>; takeaway?: string };
    indexing?: { source?: string; newPages?: string; notIndexedYet?: { url: string; state: string; action: string }[] };
  };
  questions?: { q: string; answer: string; status: string; need?: string }[];
  optimizeNext?: { rank: number; do: string; owner: string; effect: string; check: string }[];
}

export interface RealQuestionRow {
  query: string;
  words: number;
  impressions: number;
  clicks: number;
  avgPosition?: number | null;
  bestPage?: string | null;
  bestPagePosition?: number | null;
}
export interface RealQuestions {
  title: string;
  headline: string;
  method?: { name?: string; idea?: string; dateRange?: string; credit?: string };
  counts?: { distinctQueries: number; eightPlusWords: number; questionWordQueries: number; sixToSevenWords?: number };
  themes: { id: string; title: string; plainSummary: string; queryCount: number; impressions: number; clicks: number; pageToAnswer?: string | null; action?: string; owner?: string; status?: string }[];
  notForUs?: { query: string; why: string }[];
  lists?: { eightPlusWords?: RealQuestionRow[]; questionWords?: RealQuestionRow[]; sixToSevenWords?: RealQuestionRow[] };
  caveats?: string[];
  measure?: string;
  /** The latest week on its own (Dec 23 on). */
  thisWeek?: { window: string; distinctQueries: number; eightPlusWordsCount: number; eightPlusWords: RealQuestionRow[]; note?: string };
}

/** A pair of numbers: [the week before, this week]. */
export type Pair = [number, number];

export interface WeekReport {
  window: string;
  compareTo: string;
  source: string;
  totals: { clicks: Pair; impressions: Pair; clickRatePct: Pair };
  byDevice: { device: string; clicks: Pair; impressions: Pair; avgPosition?: Pair }[];
  brandSearches: { query: string; clicks: Pair; avgPosition?: Pair; note?: string }[];
  watch: { query: string; clicks: Pair; impressions?: Pair; avgPosition?: Pair; note?: string }[];
  profileLinkShift?: { what: string; pages: { page: string; clicks?: Pair; clicksChange?: number; impressions?: Pair }[] };
  note?: string;
}

export interface MeevoBookingsLine {
  title: string;
  what: string;
  source: string;
  from: string;
  dataThrough: string;
  retrieved: string;
  daily: { date: string; bookings: number }[];
  totals: Record<string, number>;
  sessions?: { window: string; total: number; fromWebsite: number; direct: number; googleOrganic: number };
  caveats: string[];
}

export interface GeoCities {
  title: string;
  window: string;
  source: string;
  rows: { city: string; sessions: number; keyEvents: number; flag?: string }[];
  caveats: string[];
}

export interface LocaloProfile {
  title: string;
  source: string;
  retrieved: string;
  salons: {
    salon: string;
    score: number;
    auditDate: string;
    baseline: { score: number; date: string };
    checks: { check: string; value: string; status: 'ok' | 'warning' | 'error' | string }[];
  }[];
  ignored?: string;
  competitorActivity?: {
    window: string;
    note?: string;
    lynnfield: { name: string; rank: string; change?: string }[];
    newburyport: { name: string; rank: string; change?: string }[];
  };
}
