/**
 * Today's hours on the Instagram link page (/links/). The site is built only when something changes, so
 * the day is worked out in the browser, in Massachusetts time. Holidays use the same rules as the schema.
 * Without JavaScript, or when anything cannot be read, the line stays hidden: the page still lists the hours.
 */
import { nextHolidayDates, todayInMassachusetts, weekday, type HolidayHours } from '../data/holidayDates';

/** A day one salon is closed, or keeps other hours, outside the holiday rules. */
export interface OneOffDay {
  /** YYYY-MM-DD. */
  date: string;
  /** 24-hour times. Both absent: closed all day. */
  opens?: string;
  closes?: string;
}

export interface TodaySalon {
  name: string;
  /** Regular hours by weekday, Sunday first, as shown: "9:30 AM to 7 PM". */
  week: (string | null)[];
  holidays: HolidayHours[];
  oneOff: OneOffDay[];
}

export interface TodayData {
  salons: TodaySalon[];
  /** Both open, the same hours: `{hours}`. */
  open: string;
  /** Both closed. */
  closed: string;
  /** One closed: `{closed}` and `{open}` are the salons, `{hours}` the open one's. Null leaves the line out. */
  oneClosed: string | null;
}

/** "09:30" as "9:30 AM", "17:00" as "5 PM". */
const clock = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
};

/** One salon's hours on a day: null when closed. `regular` when they are the weekday's usual hours. */
function hoursOn({ week, holidays, oneOff }: TodaySalon, today: string): { hours: string | null; regular: boolean } {
  const special = oneOff.find((d) => d.date === today) ?? nextHolidayDates(holidays, today).find((h) => h.date === today);
  if (!special) return { hours: week[weekday(today)], regular: true };
  return { hours: special.opens && special.closes ? `${clock(special.opens)} to ${clock(special.closes)}` : null, regular: false };
}

/** The line for a day, or null for none: when the salons' hours differ in a way there is no wording for, it says nothing. */
export function todayLine({ salons, open, closed, oneClosed }: TodayData, today = todayInMassachusetts()): { text: string | null; regular: boolean } {
  const days = salons.map((salon) => ({ name: salon.name, ...hoursOn(salon, today) }));
  const regular = days.every((d) => d.regular);
  if (days.every((d) => d.hours === days[0].hours)) return { text: days[0].hours ? open.replace('{hours}', days[0].hours) : closed, regular };
  const shut = days.filter((d) => !d.hours);
  const other = days.filter((d) => d.hours);
  if (!oneClosed || shut.length !== 1 || other.length !== 1) return { text: null, regular };
  return { text: oneClosed.replace('{closed}', shut[0].name).replace('{open}', other[0].name).replace('{hours}', other[0].hours!), regular };
}

export function showToday(root: ParentNode = document) {
  const el = root.querySelector<HTMLElement>('[data-today]');
  if (!el) return;
  try {
    const today = todayInMassachusetts();
    const line = todayLine(JSON.parse(el.dataset.today!), today);
    if (line.text) {
      el.textContent = line.text;
      el.hidden = false;
    }
    // Today's row in the hours list, on a day when both salons keep it. Holiday hours are in the sentence under the list.
    if (line.regular) root.querySelectorAll<HTMLElement>('[data-days]').forEach((row) => row.toggleAttribute('data-now', row.dataset.days!.includes(String(weekday(today)))));
  } catch {
    // Leave the line out.
  }
}
