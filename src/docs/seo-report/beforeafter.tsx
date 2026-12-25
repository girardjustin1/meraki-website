/**
 * "Bookings and calls: before vs after the redesign" (Dec 19, 2026): what visitors did on the old Wix site and what
 * they have done since the new site went live, from src/data/booking-funnel.public.json.
 *
 * That file is copied from the SEO check's weekly pull by `npm run seo:funnel` (never edited by hand); the after window
 * grows each week. The two windows are different lengths, so every comparison is per day. Launch day mixes both sites
 * and is left out of both windows; it shows as a marker. Before is a neutral grey, after the first series blue, and
 * every value is also written out, so nothing depends on color alone.
 */
import type { ReactNode } from 'react';
import { Callout } from '../components';
import data from '../../data/booking-funnel.public.json';
import meevo from '../../data/meevo-bookings.public.json';
import s from './report.module.css';
import b from './beforeafter.module.css';

type Funnel = typeof data;
type Meevo = typeof meevo;
type Salon = Funnel['afterBySalon']['newburyport'] & { bookClickTapsByPage: Record<string, number> };

/* ——— Words and numbers ——— */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-12-11" → "Dec 11". */
export const day = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
};
const span = (w: { start: string; end: string }) => {
  const [a, z] = [day(w.start), day(w.end)];
  return a.slice(0, 3) === z.slice(0, 3) ? `${a} – ${z.slice(4)}` : `${a} – ${z}`;
};
/** The three date chips under the page title, from the data, so they move with each refresh. */
export const windowChips = (d: Funnel = data) => [`Before: ${span(d.windows.before)}`, `Launch: ${day(d.windows.launchDay.date)}`, `After: ${span(d.windows.after)}`, `Updated ${day(d.pulled)}`];
/** Whole numbers from 10 up, one decimal below. */
const perDay = (n: number) => (n >= 10 ? Math.round(n).toLocaleString('en-US') : n.toFixed(1).replace(/\.0$/, ''));
const whole = (n: number) => Math.round(n).toLocaleString('en-US');
const share = (n: number) => `${Math.round(n * 100)}%`;
const change = (before: number, after: number) => {
  const c = Math.round(((after - before) / before) * 100);
  return c === 0 ? 'about the same' : `${c > 0 ? '+' : '−'}${Math.abs(c)}%`;
};

const PAGE_NAMES: Record<string, string> = {
  '/ (home)': 'Home',
  '/': 'Home',
  '/book/': 'The “choose a salon” page (/book/)',
  '/locations/newburyport/': 'Newburyport salon page',
  '/locations/lynnfield/': 'Lynnfield salon page',
  '/services/nails-and-pedicures/': 'Nails and pedicures page',
  '/nails': 'Nails page (old site)',
  '/services': 'Services page (old site)',
  '/contact': 'Contact page (old site)',
  '/about': 'About page (old site)',
  other: 'Other pages',
};
const pageName = (p: string) => PAGE_NAMES[p] ?? p;
const isSalonPage = (p: string) => p.startsWith('/locations/');

const RATE_NAMES: Record<string, string> = { newburyportPage: 'Newburyport salon page', lynnfieldPage: 'Lynnfield salon page', home: 'Home' };

const SALONS = [
  { key: 'newburyport', name: 'Newburyport' },
  { key: 'lynnfield', name: 'Lynnfield' },
] as const;

/* ——— Shared pieces ——— */

function Figure({ title, takeaway, children, caption }: { title: string; takeaway?: ReactNode; children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className={`${s.root} ${s.figure}`}>
      <h3 className={s.title}>{title}</h3>
      {takeaway && <p className={s.takeaway}>{takeaway}</p>}
      {children}
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}

function Numbers({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <details className={s.details}>
      <summary>See the numbers</summary>
      <table className={s.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {c}
                  </th>
                ) : (
                  <td key={j}>{c}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/** Before and after, in words beside the swatches: color never carries the meaning alone. */
export function BeforeAfterKey({ d = data }: { d?: Pick<Funnel, 'windows'> | Pick<Meevo, 'windows'> }) {
  return (
    <ul className={b.key} aria-label="Key">
      <li>
        <span className={`${b.swatch} ${b.before}`} aria-hidden="true" />
        Before: old site, {span(d.windows.before)} ({d.windows.before.days} days)
      </li>
      <li>
        <span className={`${b.swatch} ${b.after}`} aria-hidden="true" />
        After: new site, {span(d.windows.after)} ({d.windows.after.days} days)
      </li>
    </ul>
  );
}

/** One horizontal bar: a label, the bar on its own track, the value in text ink. */
function Bar({
  label,
  value,
  max,
  text,
  tone = 'after',
  strong,
}: {
  label: ReactNode;
  value: number;
  max: number;
  text: ReactNode;
  tone?: 'before' | 'after' | 'muted';
  strong?: boolean;
}) {
  return (
    <li className={b.row} title={typeof label === 'string' ? `${label}: ${typeof text === 'string' ? text : value}` : undefined}>
      <span className={`${b.label} ${strong ? b.strong : ''}`}>{label}</span>
      <span className={b.track}>
        <span className={`${b.fill} ${b[tone]}`} style={{ width: `${Math.max((value / max) * 100, value > 0 ? 0.8 : 0)}%` }} />
      </span>
      <span className={b.value}>{text}</span>
    </li>
  );
}

/* ——— 1. The two windows ——— */

/** The two windows to scale, with launch day as a marker between them. */
export function BeforeAfterWindows({ d = data }: { d?: Funnel }) {
  const { before, after, launchDay } = d.windows;
  const total = before.days + 1 + after.days;
  return (
    <div className={`${s.root} ${b.windows}`}>
      <div
        className={b.timeline}
        role="img"
        aria-label={`Before: ${span(before)}, ${before.days} days. Launch day ${day(launchDay.date)}, left out. After: ${span(after)}, ${after.days} days.`}
      >
        <span className={`${b.segment} ${b.before}`} style={{ flexGrow: before.days }} />
        <span className={b.launch} style={{ flexGrow: 1 }} />
        <span className={`${b.segment} ${b.after}`} style={{ flexGrow: after.days }} />
      </div>
      <div className={b.timeLabels} aria-hidden="true">
        <span style={{ flexGrow: before.days }}>
          <strong>Before</strong> · old site
          <br />
          {span(before)} · {before.days} days
        </span>
        <span className={b.launchLabel} style={{ flexBasis: `${(1 / total) * 100}%` }}>
          <strong>{day(launchDay.date)}</strong>
          <br />
          launch
        </span>
        <span style={{ flexGrow: after.days }} className={b.afterLabel}>
          <strong>After</strong> · new site
          <br />
          {span(after)} · {after.days} days
        </span>
      </div>
      <p className={s.caption}>
        Launch day, {day(launchDay.date)}, mixes the old and new sites, so it is left out of both. The two windows are different lengths, so every comparison on this page is per
        day.
      </p>
    </div>
  );
}

/* ——— 2. Scorecard ——— */

type Tile = { label: string; before: ReactNode; after: ReactNode; change?: string; bars?: [number, number]; note?: ReactNode };

/** Before → after tiles, each with its change, two short bars and a note. */
function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className={b.tiles}>
      {tiles.map((t) => (
        <li key={t.label} className={b.tile}>
          <span className={b.tileLabel}>{t.label}, per day</span>
          <span className={b.tileValues}>
            <span className={b.tileBefore}>{t.before}</span>
            <span className={b.arrow} aria-label="to">
              →
            </span>
            <strong className={b.tileAfter}>{t.after}</strong>
            {t.change && <span className={b.change}>{t.change}</span>}
          </span>
          {t.bars && (
            <span className={b.mini} aria-hidden="true">
              <span className={`${b.miniBar} ${b.before}`} style={{ width: `${(t.bars[0] / Math.max(...t.bars)) * 100}%` }} />
              <span className={`${b.miniBar} ${b.after}`} style={{ width: `${(t.bars[1] / Math.max(...t.bars)) * 100}%` }} />
            </span>
          )}
          {t.note && <span className={b.tileNote}>{t.note}</span>}
        </li>
      ))}
    </ul>
  );
}

export function BeforeAfterScorecard({ d = data }: { d?: Funnel }) {
  const v = d.siteTraffic.sessions;
  const c = d.googleSearch.clicks;
  const i = d.googleSearch.impressions;
  const bk = d.bookingIntent;
  const ph = d.phoneTaps.after;
  const tiles: Tile[] = [
    {
      label: 'Visits to the website',
      before: perDay(v.perDayBefore),
      after: perDay(v.perDayAfter),
      change: change(v.perDayBefore, v.perDayAfter),
      bars: [v.perDayBefore, v.perDayAfter],
    },
    {
      label: 'Clicks from Google Search',
      before: perDay(c.perDayBefore),
      after: perDay(c.perDayAfter),
      change: change(c.perDayBefore, c.perDayAfter),
      bars: [c.perDayBefore, c.perDayAfter],
    },
    {
      label: 'Times the site showed in Google Search',
      before: perDay(i.perDayBefore),
      after: perDay(i.perDayAfter),
      change: change(i.perDayBefore, i.perDayAfter),
      bars: [i.perDayBefore, i.perDayAfter],
    },
    {
      // Dec 19, 2026: the like-for-like count is the headline (the old site only counted clicks out to Meevo).
      label: 'Visits that tapped Book',
      before: perDay(bk.before.perDay),
      after: perDay(bk.afterSameMethodAsBefore.perDay),
      change: change(bk.before.perDay, bk.afterSameMethodAsBefore.perDay),
      bars: [bk.before.perDay, bk.afterSameMethodAsBefore.perDay],
      note: (
        <>
          Counted the same way as the old site (clicks out to Meevo): {share(bk.before.shareOfSessions)} of visits before, {share(bk.afterSameMethodAsBefore.shareOfSessions)} now.
          The new site’s own count makes {perDay(bk.after.perDay)} a day ({change(bk.before.perDay, bk.after.perDay)}). It also catches visits the 8-second countdown sends on to
          Meevo, which the old count can miss, so the difference comes from the fuller count.
        </>
      ),
    },
    {
      label: 'Visits that tapped Call',
      before: <span className={b.notTracked}>not tracked</span>,
      after: perDay(ph.sessions / d.windows.after.days),
      note: (
        <>
          {whole(ph.sessions)} visits in {d.windows.after.days} days, {whole(ph.taps)} taps in all. The old site didn’t count phone taps, so there is nothing to compare with.
        </>
      ),
    },
  ];
  return (
    <div className={s.root}>
      <BeforeAfterKey d={d} />
      <Tiles tiles={tiles} />
      <p className={s.caption}>
        Data from Google Analytics (visits, Book and Call taps) and Search Console (clicks, times shown). {d.googleSearch.note ? `${d.googleSearch.note.replace(/^Settled through (.*?)\.?$/, 'Search Console’s numbers are final through $1').replace(/\.$/, '')}.` : ''}
      </p>
    </div>
  );
}

/* ——— 2b. Online bookings in Meevo (Dec 19, 2026) ——— */

const MEEVO_ROWS = [
  { key: 'lynnfield', name: 'Lynnfield' },
  { key: 'newburyport', name: 'Newburyport' },
  { key: 'both', name: 'Both salons' },
] as const;
const pct = (n: number) => {
  const c = Math.round(n * 100);
  return c === 0 ? 'about the same' : `${c > 0 ? '+' : '−'}${Math.abs(c)}%`;
};
/** A change as a verb: "rose 14%", "fell 2%". */
const moved = (n: number) => {
  const c = Math.round(n * 100);
  return c === 0 ? 'held steady' : `${c > 0 ? 'rose' : 'fell'} ${Math.abs(c)}%`;
};
/** Two changes side by side in words: within 3 points reads as "about the same as". */
const against = (now: number, then: number) => {
  const gap = Math.round(now * 100) - Math.round(then * 100);
  return Math.abs(gap) <= 3 ? 'about the same as' : gap > 0 ? 'more than' : 'less than';
};

/**
 * Appointments booked online, from Meevo’s own report: the bookings themselves, not taps on the site.
 * Counts and per-day change, with the same dates in 2025 beside them; revenue only as a change.
 */
export function MeevoBookings({ m = meevo }: { m?: Meevo }) {
  const w = m.windows;
  const both = m.salons.both;
  const lyn = m.salons.lynnfield;
  const tiles: Tile[] = MEEVO_ROWS.map(({ key, name }) => {
    const { thisYear: t, lastYear: l } = m.salons[key];
    const before = t.before.appointments / w.before.days;
    const after = t.after.appointments / w.after.days;
    return {
      label: `${name}: appointments booked online`,
      before: perDay(before),
      after: perDay(after),
      change: pct(t.appointmentsChange),
      bars: [before, after],
      note: (
        <>
          Same dates in 2025: {pct(l.appointmentsChange)}. New clients: {whole(t.before.newClients)} in {w.before.days} days, then {whole(t.after.newClients)} in {w.after.days}{' '}
          days. Revenue from online bookings: {pct(t.revenueChange)} a day ({pct(l.revenueChange)} in 2025).
        </>
      ),
    };
  });
  return (
    <Figure
      title="Appointments booked online, from Meevo"
      takeaway={
        <>
          Across both salons, online bookings {moved(both.thisYear.appointmentsChange)} a day, {against(both.thisYear.appointmentsChange, both.lastYear.appointmentsChange)} over
          the same dates last year ({pct(both.lastYear.appointmentsChange)}), so most of the rise is the holiday season. Lynnfield {moved(lyn.thisYear.appointmentsChange)},{' '}
          {against(lyn.thisYear.appointmentsChange, lyn.lastYear.appointmentsChange)} its {pct(lyn.lastYear.appointmentsChange)} last year.
        </>
      }
      caption={
        <>
          From Meevo’s online booking report, pulled {day(m.pulled)}.{' '}
          {w.after.end === data.windows.after.end
            ? 'Same windows as the rest of this page.'
            : `This section covers ${span(w.after)} after launch, while the rest of the page runs to ${day(data.windows.after.end)}.`}{' '}
          Launch day, {day(w.launchDay)}, is left out. {m.notes.join(' ')}
        </>
      }
    >
      <BeforeAfterKey d={m} />
      <Tiles tiles={tiles} />
      <Numbers
        head={['', `Before (${w.before.days} days)`, `After (${w.after.days} days)`, 'Change a day', 'Same dates 2025']}
        rows={MEEVO_ROWS.flatMap(({ key, name }) => {
          const { thisYear: t, lastYear: l } = m.salons[key];
          return [
            [`${name}: online appointments`, whole(t.before.appointments), whole(t.after.appointments), pct(t.appointmentsChange), pct(l.appointmentsChange)],
            [`${name}: new clients`, whole(t.before.newClients), whole(t.after.newClients), pct(t.newClientsChange), pct(l.newClientsChange)],
            [`${name}: revenue from online bookings`, '—', '—', pct(t.revenueChange), pct(l.revenueChange)],
          ];
        })}
      />
    </Figure>
  );
}

/* ——— 3. Each salon, after ——— */

function SalonSteps({ name, salon, max }: { name: string; salon: Salon; max: number }) {
  const outcomes = [
    { key: 'continue', label: 'Tapped Continue', n: salon.handoffContinue, cls: b.s1 },
    { key: 'auto', label: 'Went on by itself after 8 seconds', n: salon.handoffAutoAfter8s, cls: b.s2 },
    { key: 'stayed', label: 'Stayed on the site', n: salon.handoffStayed, cls: b.s3 },
  ];
  const outcomeTotal = outcomes.reduce((t, o) => t + o.n, 0);
  return (
    <section className={b.salon} aria-label={name}>
      <h4 className={b.salonName}>{name}</h4>
      <ol className={b.bars}>
        <Bar label="Saw the salon page" value={salon.locationPageSessions} max={max} text={whole(salon.locationPageSessions)} />
        <Bar label="Saw the “you’re going to Meevo” screen" value={salon.handoffScreenShown} max={max} text={whole(salon.handoffScreenShown)} />
        <Bar label="Went on to Meevo (Book tap)" value={salon.bookClickSessions} max={max} text={whole(salon.bookClickSessions)} strong />
        <Bar label="Tapped Call" value={salon.phoneClickSessions} max={max} text={whole(salon.phoneClickSessions)} />
      </ol>
      <p className={b.sub}>On the “you’re going to Meevo” screen:</p>
      <div className={b.stack} role="img" aria-label={outcomes.map((o) => `${o.label}: ${o.n}`).join('; ')}>
        {outcomes.map((o) => (
          <span key={o.key} className={`${b.stackPart} ${o.cls}`} style={{ flexGrow: o.n }} />
        ))}
      </div>
      <ul className={b.stackKey}>
        {outcomes.map((o) => (
          <li key={o.key}>
            <span className={`${b.swatch} ${o.cls}`} aria-hidden="true" />
            {o.label}: <strong>{whole(o.n)}</strong> ({Math.round((o.n / outcomeTotal) * 100)}%)
          </li>
        ))}
      </ul>
      <p className={b.sub}>Where the Book taps happened ({whole(salon.bookClickTaps)} taps):</p>
      <ol className={b.bars}>
        {Object.entries(salon.bookClickTapsByPage)
          .sort((x, y) => y[1] - x[1])
          .map(([page, n]) => (
            <Bar key={page} label={pageName(page)} value={n} max={salon.bookClickTaps} text={whole(n)} />
          ))}
      </ol>
    </section>
  );
}

export function SalonFunnels({ d = data }: { d?: Funnel }) {
  const salons = SALONS.map((x) => ({ ...x, data: d.afterBySalon[x.key] as Salon }));
  const max = Math.max(...salons.flatMap((x) => [x.data.locationPageSessions, x.data.handoffScreenShown, x.data.bookClickSessions]));
  const [big, small] = [...salons].sort((x, y) => y.data.bookClickSessions - x.data.bookClickSessions);
  const ratio = big.data.bookClickSessions / small.data.bookClickSessions;
  return (
    <Figure
      title={`Each salon on the new site, ${span(d.windows.after)}`}
      takeaway={
        <>
          {big.name} gets about {ratio.toFixed(1).replace(/\.0$/, '')} times as many visits that go on to book as {small.name}. Almost everyone who sees the “you’re going to Meevo”
          screen goes on to Meevo.
        </>
      }
      caption={
        <>
          Counts are visits, over {d.windows.after.days} days; both salons share one scale. More visits see the Meevo screen than the salon page, because it also opens from the
          “choose a salon” page and from service pages. The old site didn’t record which salon a Book tap was for, so there is no before for each salon: see below.
        </>
      }
    >
      <div className={b.salons}>
        {salons.map((x) => (
          <SalonSteps key={x.key} name={x.name} salon={x.data} max={max} />
        ))}
      </div>
      <Numbers
        head={['Visits', ...salons.map((x) => x.name)]}
        rows={[
          ['Saw the salon page', ...salons.map((x) => whole(x.data.locationPageSessions))],
          ['Landed first on the salon page', ...salons.map((x) => whole(x.data.landedOnLocationPage))],
          ['Saw the “you’re going to Meevo” screen', ...salons.map((x) => whole(x.data.handoffScreenShown))],
          ['  Tapped Continue', ...salons.map((x) => whole(x.data.handoffContinue))],
          ['  Went on by itself after 8 seconds', ...salons.map((x) => whole(x.data.handoffAutoAfter8s))],
          ['  Stayed on the site', ...salons.map((x) => whole(x.data.handoffStayed))],
          ['Went on to Meevo (visits)', ...salons.map((x) => whole(x.data.bookClickSessions))],
          ['Book taps', ...salons.map((x) => whole(x.data.bookClickTaps))],
          ['Tapped Call (visits)', ...salons.map((x) => whole(x.data.phoneClickSessions))],
          ['Call taps', ...salons.map((x) => whole(x.data.phoneClickTaps))],
        ]}
      />
    </Figure>
  );
}

/* ——— 4. First page → Book ——— */

export function EntryToBook({ d = data }: { d?: Funnel }) {
  const rates = Object.entries(d.afterFunnel.landingToBookRate as Record<string, number>).sort((x, y) => y[1] - x[1]);
  const lowest = rates[rates.length - 1];
  const salonRates = rates.filter(([k]) => k !== 'home').map(([, r]) => share(r));
  const bookPage = d.afterFunnel.bookPageToMeevoSessions / d.afterFunnel.bookPageSessions;
  return (
    <Figure
      title="How often a visit goes on to book, by the first page it saw"
      takeaway={
        <>
          Visits that start on a salon page go on to book {[...new Set([salonRates[salonRates.length - 1], salonRates[0]])].join(' to ')} of the time. Visits that start on {lowest[0] === 'home' ? 'the home page' : `the ${RATE_NAMES[lowest[0]] ?? lowest[0]}`} do so{' '}
          {share(lowest[1])} of the time: that is where people drop off.
        </>
      }
      caption={
        <>
          New site, {span(d.windows.after)}. Once a visit reaches the “choose a salon” page, {whole(d.afterFunnel.bookPageToMeevoSessions)} of{' '}
          {whole(d.afterFunnel.bookPageSessions)} ({share(bookPage)}) go on to Meevo.
        </>
      }
    >
      <ol className={b.bars}>
        {rates.map(([k, r]) => (
          <Bar key={k} label={RATE_NAMES[k] ?? k} value={r} max={1} text={share(r)} />
        ))}
        <Bar label="The “choose a salon” page (/book/) → Meevo" value={bookPage} max={1} text={share(bookPage)} />
      </ol>
    </Figure>
  );
}

/* ——— 5. Where visitors land ——— */

function LandingList({ title, rows, total, tone }: { title: string; rows: { page: string; sessions: number }[]; total: number; tone: 'before' | 'after' }) {
  return (
    <section className={b.landing}>
      <h4 className={b.salonName}>{title}</h4>
      <ol className={b.bars}>
        {rows.map((r) => (
          <Bar key={r.page} label={pageName(r.page)} value={r.sessions / total} max={1} text={share(r.sessions / total)} tone={tone} strong={isSalonPage(r.page)} />
        ))}
      </ol>
    </section>
  );
}

export function LandingBeforeAfter({ d = data }: { d?: Funnel }) {
  const t = d.siteTraffic;
  const homeBefore = t.topLandingBefore.find((r) => r.page.startsWith('/ '))?.sessions ?? 0;
  const homeAfter = t.topLandingAfter.find((r) => r.page.startsWith('/ '))?.sessions ?? 0;
  const salonAfter = t.topLandingAfter.filter((r) => isSalonPage(r.page)).reduce((n, r) => n + r.sessions, 0);
  return (
    <Figure
      title="The first page a visit sees"
      takeaway={
        <>
          Before, {share(homeBefore / t.sessions.before)} of visits started on the home page. Now {share(homeAfter / t.sessions.after)} do, and the two salon pages are 2nd and 3rd
          ({share(salonAfter / t.sessions.after)} together): they are where the Website buttons on the Google profiles point.
        </>
      }
      caption="Share of all visits in each window, top five first pages. Salon pages are in bold."
    >
      <div className={b.salons}>
        <LandingList title={`Before · ${span(d.windows.before)}`} rows={t.topLandingBefore} total={t.sessions.before} tone="before" />
        <LandingList title={`After · ${span(d.windows.after)}`} rows={t.topLandingAfter} total={t.sessions.after} tone="after" />
      </div>
      <Numbers
        head={['First page', 'Visits', 'Share of visits']}
        rows={[
          ...t.topLandingBefore.map((r) => [`Before: ${pageName(r.page)}`, whole(r.sessions), share(r.sessions / t.sessions.before)]),
          ...t.topLandingAfter.map((r) => [`After: ${pageName(r.page)}`, whole(r.sessions), share(r.sessions / t.sessions.after)]),
        ]}
      />
    </Figure>
  );
}

/* ——— 6. Channels ——— */

const CHANNEL_NAMES: Record<string, string> = {
  'Organic Search': 'Google and other search engines',
  Direct: 'Typed in, bookmarks and apps (Direct)',
  Unassigned: 'Not known (Unassigned)',
  'AI Assistant': 'AI assistants (ChatGPT and others)',
  'Organic Social': 'Social media',
  Referral: 'Links on other websites',
};

export function ChannelsBeforeAfter({ d = data }: { d?: Funnel }) {
  const rows = Object.entries(d.siteTraffic.byChannel as Record<string, { before: number; after: number }>).map(([k, v]) => ({
    key: k,
    name: CHANNEL_NAMES[k] ?? k,
    before: v.before / d.windows.before.days,
    after: v.after / d.windows.after.days,
  }));
  const max = Math.max(...rows.flatMap((r) => [r.before, r.after]));
  const search = rows.find((r) => r.key === 'Organic Search');
  return (
    <Figure
      title="Where visits come from, per day"
      takeaway={
        search ? (
          <>
            Visits from search went from {perDay(search.before)} to {perDay(search.after)} a day ({change(search.before, search.after)}). Direct visits look flat, but the old site
            counted some return visits from Meevo twice, so its number was too high.
          </>
        ) : undefined
      }
      caption="Visits per day in each window, as Google Analytics groups them. The smaller channels are a visit or two a day, so their changes are noise for now."
    >
      <BeforeAfterKey d={d} />
      <div className={b.channels}>
        {rows.map((r) => (
          <section key={r.key} className={b.channel} aria-label={r.name}>
            <span className={b.channelName}>{r.name}</span>
            <ol className={b.bars}>
              <Bar label="Before" value={r.before} max={max} text={perDay(r.before)} tone="before" />
              <Bar label="After" value={r.after} max={max} text={perDay(r.after)} tone="after" />
            </ol>
          </section>
        ))}
      </div>
      <Numbers
        head={['Where visits come from', 'Before, visits', 'Before, per day', 'After, visits', 'After, per day']}
        rows={Object.entries(d.siteTraffic.byChannel as Record<string, { before: number; after: number }>).map(([k, v]) => [
          CHANNEL_NAMES[k] ?? k,
          whole(v.before),
          perDay(v.before / d.windows.before.days),
          whole(v.after),
          perDay(v.after / d.windows.after.days),
        ])}
      />
    </Figure>
  );
}

/* ——— 7. What this can’t tell us yet ——— */

/** Sentences from the file in the page’s own style: curly quotes, no internal shorthand. */
const words = (t: string) =>
  t
    .replace(/\(API pending\)/, '(that link is still being set up)')
    .replace(/(^|[\s(])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s(])"/g, '$1“')
    .replace(/"/g, '”');

export function CantTellYet({ d = data }: { d?: Funnel }) {
  return (
    <Callout tone="caution" title="What this can’t tell us yet">
      <ul className={b.caveats}>
        <li>
          <strong>No “before” for each salon.</strong> {words(d.afterBySalon.bySalonBeforeNote)}. So the salon numbers above start on {day(d.windows.after.start)}.
        </li>
        {d.caveats.map((c) => (
          <li key={c}>{words(c)}</li>
        ))}
        <li>Launch day, {day(d.windows.launchDay.date)}, is left out of both windows: it mixes the old and new sites.</li>
      </ul>
    </Callout>
  );
}

/** The whole page body, for the story. */
export function BookingBeforeAfter({ d = data }: { d?: Funnel }) {
  return (
    <div>
      <BeforeAfterWindows d={d} />
      <BeforeAfterScorecard d={d} />
      <MeevoBookings />
      <SalonFunnels d={d} />
      <EntryToBook d={d} />
      <LandingBeforeAfter d={d} />
      <ChannelsBeforeAfter d={d} />
      <CantTellYet d={d} />
    </div>
  );
}
