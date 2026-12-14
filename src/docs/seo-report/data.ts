/**
 * The SEO progress report's data.
 *
 * The numbers are not in the repo. They live in one local file,
 * src/data/seo-report.local.json, which git ignores, so the public library on
 * GitHub Pages is built without them and shows placeholders. To refresh it:
 *
 *   npm run seo:report -- <path to storybook_seo_report.json>
 *
 * The SEO check writes that file each week; the script checks its shape and
 * copies it in. Nothing on the report pages is typed by hand.
 *
 * Figures marked private (site visits, clicks to book, phone taps) are shown
 * only as a change (“up 32%”) until it is agreed they can be
 * public. Flip PRIVATE_COUNTS_CLEARED to show the counts themselves.
 */

export const PRIVATE_COUNTS_CLEARED = false;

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

export interface SeoReport {
  asOf: string;
  sources: string;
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
}

/** The local file, if this copy of the library has one. Vite's glob returns nothing when it is missing. */
const local = import.meta.glob<SeoReport>('../../data/seo-report.local.json', {
  eager: true,
  import: 'default',
});

/** The report's data, or null in a build without the local file (the public one). */
export const report: SeoReport | null = Object.values(local)[0] ?? null;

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
