/**
 * The weekly update's own blocks (Dec 23, 2026 on): this week vs last week in Google Search, online bookings
 * finished in Meevo (its own line, never added to Book taps), where visitors are by city, Localo's Google
 * profile audit and nearby competitors' moves, this week's long questions, and a note on sections the
 * update did not refresh. Every block reads the report data (./data.ts); nothing here is typed by hand.
 */
import type { ReactNode } from 'react';
import { Figure, NoData } from './charts';
import { changeWords, dates, day, num, plain, report as defaultReport, salonName, type Pair, type SeoReport } from './data';
import s from './report.module.css';
import w from './weekly.module.css';

type Props = { data?: SeoReport | null };
const useData = (data: SeoReport | null | undefined) => (data === undefined ? defaultReport : data);

/** "486 → 566", with the change in words when both are counts. */
function PairCell({ pair, unit = '', change = true }: { pair: Pair; unit?: string; change?: boolean }) {
  const [a, b] = pair;
  return (
    <>
      {num(a)}
      {unit} → <strong>{num(b)}</strong>
      {unit}
      {change && a > 0 && <span className={w.sub}>{changeWords(a, b)}</span>}
    </>
  );
}

const brandUp = (rows: { clicks: Pair }[]) => rows.filter((q) => q.clicks[1] > q.clicks[0]).length;

const DEVICE: Record<string, string> = { mobile: 'Phones', desktop: 'Computers', tablet: 'Tablets' };

/* ——— Google Search: this week vs last week ——— */

export function WeekInSearch({ data }: Props) {
  const r = useData(data);
  const wr = r?.weekReport;
  if (!wr) return <NoData what="This week in Google Search" />;
  const [, now] = wr.window.split('/');
  const label = `${dates(wr.window)} vs ${dates(wr.compareTo)}`;
  const t = wr.totals;
  return (
    <div className={w.stack}>
      <Figure
        title={`Google Search, ${label}`}
        takeaway={
          <strong>
            {num(t.clicks[1])} clicks, {changeWords(t.clicks[0], t.clicks[1])} on the week before. The site was shown {num(t.impressions[1])} times,{' '}
            {changeWords(t.impressions[0], t.impressions[1])}.
          </strong>
        }
        caption={`${wr.source}. Both weeks are settled (data through ${day(now)}).`}
      >
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">
                {dates(wr.compareTo)} → {dates(wr.window)}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Clicks</th>
              <td>
                <PairCell pair={t.clicks} />
              </td>
            </tr>
            <tr>
              <th scope="row">Times shown</th>
              <td>
                <PairCell pair={t.impressions} />
              </td>
            </tr>
            <tr>
              <th scope="row">Share of showings that got a click</th>
              <td>
                <PairCell pair={t.clickRatePct} unit="%" change={false} />
                <span className={w.sub}>
                  Lower because Meraki was shown more often for general searches, mostly further down the page on computers, and fewer people searched for it by name in Christmas
                  week.
                </span>
              </td>
            </tr>
            {wr.byDevice.map((d) => (
              <tr key={d.device}>
                <th scope="row">{DEVICE[d.device] ?? d.device}: clicks</th>
                <td>
                  <PairCell pair={d.clicks} />
                  {d.avgPosition && (
                    <span className={w.sub}>
                      Average position {num(d.avgPosition[0])} → {num(d.avgPosition[1])} (lower is better)
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Figure>

      {wr.brandSearches.length > 0 && (
        <Figure
          title="Searches for Meraki by name"
          takeaway={
            <strong>
              {brandUp(wr.brandSearches)} of {wr.brandSearches.length} searches for Meraki by name got more clicks than the week before.
            </strong>
          }
        >
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Search</th>
                <th scope="col">Clicks</th>
                {wr.brandSearches.some((q) => q.avgPosition) && <th scope="col">Average position</th>}
              </tr>
            </thead>
            <tbody>
              {wr.brandSearches.map((q) => (
                <tr key={q.query}>
                  <th scope="row">
                    “{q.query}”{q.note && <span className={w.tag}>{q.note}</span>}
                  </th>
                  <td>
                    <PairCell pair={q.clicks} change={false} />
                  </td>
                  {wr.brandSearches.some((x) => x.avgPosition) && <td>{q.avgPosition ? `${num(q.avgPosition[0])} → ${num(q.avgPosition[1])}` : '–'}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </Figure>
      )}

      {wr.watch.length > 0 && (
        <Figure title="To watch">
          <ul className={w.list}>
            {wr.watch.map((q) => (
              <li key={q.query}>
                <strong>“{q.query}”</strong>: clicks {num(q.clicks[0])} → {num(q.clicks[1])}
                {q.impressions && `, shown ${num(q.impressions[0])} → ${num(q.impressions[1])} times`}
                {q.avgPosition && `, average position ${num(q.avgPosition[0])} → ${num(q.avgPosition[1])}`}. {plain(q.note)}
              </li>
            ))}
          </ul>
        </Figure>
      )}

      {wr.profileLinkShift && (
        <Figure
          title="Clicks through the Google profile links"
          takeaway={<strong>{plain(wr.profileLinkShift.what)}</strong>}
          caption={`${wr.source}, ${dates(wr.compareTo)} → ${dates(wr.window)}.`}
        >
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Address shown in Google</th>
                <th scope="col">Clicks</th>
                <th scope="col">Times shown</th>
              </tr>
            </thead>
            <tbody>
              {wr.profileLinkShift.pages.map((p) => (
                <tr key={p.page}>
                  <th scope="row" className={w.page}>
                    {p.page}
                  </th>
                  <td>
                    {p.clicks ? (
                      <PairCell pair={p.clicks} change={false} />
                    ) : p.clicksChange !== undefined ? (
                      `${p.clicksChange > 0 ? '+' : '−'}${num(Math.abs(p.clicksChange))} (now 0)`
                    ) : (
                      '–'
                    )}
                  </td>
                  <td>{p.impressions ? `${num(p.impressions[0])} → ${num(p.impressions[1])}` : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Figure>
      )}
    </div>
  );
}

/* ——— Online bookings finished in Meevo ——— */

export function MeevoBookingsLine({ data }: Props) {
  const r = useData(data);
  const m = r?.meevoBookings;
  if (!m) return <NoData what="Online bookings finished in Meevo" />;
  const total = m.daily.reduce((a, d) => a + d.bookings, 0);
  const max = Math.max(...m.daily.map((d) => d.bookings), 1);
  return (
    <Figure
      title={m.title}
      takeaway={
        <strong>
          At least {num(total)} bookings finished online, {dates(`${m.from}/${m.dataThrough}`)}. Tracking starts {day(m.from)}. Counted on their own, never added to Book taps.
        </strong>
      }
      caption={`${m.source}. Retrieved ${day(m.retrieved)}.`}
    >
      <p className={w.lead}>{plain(m.what)}</p>
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Bookings finished</th>
          </tr>
        </thead>
        <tbody>
          {m.daily.map((d) => (
            <tr key={d.date}>
              <th scope="row">{day(d.date)}</th>
              <td>
                <span className={w.barRow}>
                  <span className={w.track} aria-hidden="true">
                    <span className={w.bar} style={{ width: `${(d.bookings / max) * 100}%` }} />
                  </span>
                  <span>{num(d.bookings)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {m.sessions && (
        <p className={w.lead}>
          Visits to the booking site, {dates(m.sessions.window)}: {num(m.sessions.total)}, of which {num(m.sessions.fromWebsite)} came from the website, {num(m.sessions.direct)}{' '}
          direct and {num(m.sessions.googleOrganic)} from Google Search.
        </p>
      )}
      <ul className={w.list}>
        {m.caveats.map((c) => (
          <li key={c}>{plain(c)}</li>
        ))}
      </ul>
    </Figure>
  );
}

/* ——— Where visitors are, by city ——— */

export function GeoCities({ data }: Props) {
  const r = useData(data);
  const g = r?.geo;
  if (!g || !g.rows.length) return <NoData what="Where website visitors are" />;
  const real = g.rows.filter((x) => !x.flag);
  return (
    <Figure
      title={`${g.title}, ${dates(g.window)}`}
      takeaway={
        <strong>
          Of the cities that are likely real nearby visitors, {real[0]?.city} sent the most visits ({num(real[0]?.sessions ?? 0)}). Rows marked “check” are probably not nearby
          customers.
        </strong>
      }
      caption={`${g.source}. Website only.`}
    >
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">City</th>
            <th scope="col">Visits</th>
            <th scope="col">Key actions (book, call, directions)</th>
            <th scope="col">Note</th>
          </tr>
        </thead>
        <tbody>
          {g.rows.map((x) => (
            <tr key={x.city} className={x.flag ? w.flagged : undefined}>
              <th scope="row">{x.city}</th>
              <td>{num(x.sessions)}</td>
              <td>{num(x.keyEvents)}</td>
              <td>{x.flag ? <span className={w.tag}>Check: {plain(x.flag)}</span> : '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className={w.list}>
        {g.caveats.map((c) => (
          <li key={c}>{plain(c)}</li>
        ))}
      </ul>
    </Figure>
  );
}

/* ——— Localo: Google profile checks ——— */

const STATUS: Record<string, { icon: string; words: string; cls: string }> = {
  ok: { icon: '✓', words: 'Fine', cls: w.ok },
  warning: { icon: '!', words: 'Could be better', cls: w.warn },
  error: { icon: '✕', words: 'Needs work', cls: w.bad },
};

export function LocaloProfileChecks({ data }: Props) {
  const r = useData(data);
  const p = r?.localoProfile;
  if (!p) return <NoData what="Google profile checks (Localo)" />;
  return (
    <div className={w.stack}>
      <div className={w.sides}>
        {p.salons.map((x) => (
          <Figure
            key={x.salon}
            title={`${salonName(x.salon)}: ${x.score}%`}
            takeaway={
              <strong>
                Localo’s profile score, {day(x.auditDate)}: {x.score}%, up from {x.baseline.score}% on {day(x.baseline.date)}.
              </strong>
            }
          >
            <table className={s.table}>
              <tbody>
                {x.checks.map((c) => {
                  const st = STATUS[c.status] ?? { icon: '•', words: c.status, cls: '' };
                  return (
                    <tr key={c.check}>
                      <th scope="row">{c.check}</th>
                      <td>{c.value}</td>
                      <td>
                        <span className={`${w.status} ${st.cls}`}>
                          <span aria-hidden="true">{st.icon}</span> {st.words}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Figure>
        ))}
      </div>
      <p className={w.lead}>
        {p.source}, retrieved {day(p.retrieved)}. {plain(p.ignored)}
      </p>
    </div>
  );
}

export function LocaloCompetitorMoves({ data }: Props) {
  const r = useData(data);
  const a = r?.localoProfile?.competitorActivity;
  if (!a) return <NoData what="Nearby competitors’ moves (Localo)" />;
  const caption = `Localo, ${plain(a.window).replace(/\d{4}-\d{2}-\d{2}/g, (d) => day(d))}. ${plain(a.note)}`;
  const list = (rows: { name: string; rank: string; change?: string }[]): ReactNode => (
    <table className={s.table}>
      <thead>
        <tr>
          <th scope="col">Business</th>
          <th scope="col">Rank (old → new)</th>
          <th scope="col">What changed</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((x) => (
          <tr key={x.name}>
            <th scope="row">{x.name}</th>
            <td>{x.rank}</td>
            <td>{x.change ?? '–'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <div className={w.sides}>
      <Figure title="Near Lynnfield" caption={caption}>
        {list(a.lynnfield)}
      </Figure>
      <Figure title="Near Newburyport" caption={caption}>
        {list(a.newburyport)}
      </Figure>
    </div>
  );
}

/* ——— This week's long questions ——— */

export function ThisWeeksQuestions({ data }: Props) {
  const r = useData(data);
  const q = r?.realQuestions?.thisWeek;
  if (!q) return <NoData what="This week’s long questions" />;
  return (
    <Figure
      title={`Long questions, ${dates(q.window)}`}
      takeaway={
        <strong>
          {num(q.distinctQueries)} different searches showed the site this week; {num(q.eightPlusWordsCount)} of them were 8 words or longer.
        </strong>
      }
      caption={plain(q.note)}
    >
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">Question</th>
            <th scope="col">Times shown</th>
            <th scope="col">Clicks</th>
            <th scope="col">Our page that shows</th>
          </tr>
        </thead>
        <tbody>
          {q.eightPlusWords.map((x) => (
            <tr key={x.query}>
              <th scope="row">“{x.query}”</th>
              <td>{num(x.impressions)}</td>
              <td>{num(x.clicks)}</td>
              <td className={w.page}>
                {x.bestPage ?? '–'}
                {x.bestPagePosition != null && <span className={w.sub}>position {num(x.bestPagePosition)}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
}

/* ——— Sections the latest update did not refresh ——— */

const SECTION_WORDS: Record<string, string> = {
  servicePages: 'Service pages',
  clickSources: 'Where Book and Call taps come from',
  sankey: 'How visits flow to a booking',
  pageHealth: 'Page health',
  bookAndCall: 'Book and Call taps in launch week',
  googleSearch: 'Search priorities',
  keywords: 'Search keywords',
  questionThemes: 'Question themes',
  competitors: 'Competitors',
  mapGridsLocalo: 'Localo map grids',
  mapGridsLocalFalcon: 'Local Falcon map grids',
};

/** A one-line note above a block that still shows an older window. */
export function NotRefreshed({ data, section }: Props & { section: string }) {
  const r = useData(data);
  const win = r?.staleSections?.[section];
  if (!win || !r) return null;
  const [from, to] = win.split('/');
  return (
    <p className={w.stale}>
      <span aria-hidden="true">⏸</span> {SECTION_WORDS[section] ?? section}: still {from === to ? day(from) : dates(win)}. Not refreshed in the {day(r.asOf)} update.
    </p>
  );
}
