/**
 * Today's hours on the Instagram link page (/links/). The site is built only when something changes, so
 * the day is worked out in the browser, in Massachusetts time. Holidays use the same rules as the schema.
 * Without JavaScript, or when anything cannot be read, the line stays hidden: the page still lists the hours.
 */
import { nextHolidayDates, todayInMassachusetts, weekday, type HolidayHours } from '../data/holidayDates';

export interface TodayData {
  /** Regular hours by weekday, Sunday first, as shown: "9:30 AM to 7 PM". */
  week: (string | null)[];
  holidays: HolidayHours[];
  open: string;
  closed: string;
}

/** "09:30" as "9:30 AM", "17:00" as "5 PM". */
const clock = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
};

export function todayLine({ week, holidays, open, closed }: TodayData, today = todayInMassachusetts()): { text: string; holiday: boolean } | null {
  const holiday = nextHolidayDates(holidays, today).find((h) => h.date === today);
  if (holiday && !(holiday.opens && holiday.closes)) return { text: closed, holiday: true };
  const hours = holiday ? `${clock(holiday.opens!)} to ${clock(holiday.closes!)}` : week[weekday(today)];
  return hours ? { text: open.replace('{hours}', hours), holiday: !!holiday } : null;
}

export function showToday(root: ParentNode = document) {
  const el = root.querySelector<HTMLElement>('[data-today]');
  if (!el) return;
  try {
    const today = todayInMassachusetts();
    const line = todayLine(JSON.parse(el.dataset.today!), today);
    if (!line) return;
    el.textContent = line.text;
    el.hidden = false;
    // Today's row in the hours list. Not on a holiday: its hours are in the sentence under the list.
    if (!line.holiday) root.querySelectorAll<HTMLElement>('[data-days]').forEach((row) => row.toggleAttribute('data-now', row.dataset.days!.includes(String(weekday(today)))));
  } catch {
    // Leave the line out.
  }
}
