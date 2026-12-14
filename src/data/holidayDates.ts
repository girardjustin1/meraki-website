/**
 * Holiday dates for the salons' special hours in the schema (the owner, Dec 9, 2026).
 * Each holiday is a rule, and the schema lists its next date on or after the day the site is built,
 * so the special hours never go stale between rebuilds.
 */

export type HolidayRule = 'christmas-eve' | 'christmas-day' | 'new-years-eve' | 'new-years-day' | 'easter-sunday' | 'thanksgiving';

export interface HolidayHours {
  rule: HolidayRule;
  /** As the visible sentence names it, so the guard can check the two agree. */
  name: string;
  /** 24-hour times. Both absent: closed all day. */
  opens?: string;
  closes?: string;
}

export interface HolidayDate extends HolidayHours {
  /** YYYY-MM-DD. */
  date: string;
}

const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

/** Easter Sunday (Gregorian), by the anonymous algorithm: [month, day]. */
function easter(y: number): [number, number] {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  return [Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1];
}

/** The fourth Thursday of November. */
function thanksgiving(y: number): [number, number] {
  const firstWeekday = new Date(Date.UTC(y, 10, 1)).getUTCDay();
  return [11, 1 + ((4 - firstWeekday + 7) % 7) + 21];
}

function dateIn(rule: HolidayRule, y: number): string {
  switch (rule) {
    case 'christmas-eve':
      return iso(y, 12, 24);
    case 'christmas-day':
      return iso(y, 12, 25);
    case 'new-years-eve':
      return iso(y, 12, 31);
    case 'new-years-day':
      return iso(y, 1, 1);
    case 'easter-sunday':
      return iso(y, ...easter(y));
    case 'thanksgiving':
      return iso(y, ...thanksgiving(y));
  }
}

/** Today in Massachusetts, as YYYY-MM-DD. */
export const todayInMassachusetts = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);

/** The weekday of a YYYY-MM-DD date, 0 = Sunday. */
export const weekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

/** Each holiday's next date on or after `from` (YYYY-MM-DD), in date order. */
export function nextHolidayDates(days: HolidayHours[], from: string): HolidayDate[] {
  const year = Number(from.slice(0, 4));
  return days
    .map((h) => {
      const date = [year, year + 1].map((y) => dateIn(h.rule, y)).find((d) => d >= from)!;
      return { ...h, date };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
