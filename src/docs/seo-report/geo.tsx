import { useState } from 'react';
import { DataFrom } from './channel';
import { Figure, NoData } from './charts';
import { dates, num, plain, report as defaultReport, salonName, type SeoReport, type WhereWeShowUp } from './data';
import r from './report.module.css';
import s from './places.module.css';

/**
 * "Where we show up": which nearby towns see each salon in Google, and the gaps.
 * One sentence per visual; positions (lower is better) are public, counts follow the data file.
 */

type Props = { data?: SeoReport | null };
const whereOf = (data: SeoReport | null | undefined): WhereWeShowUp | null => (data === undefined ? defaultReport : data)?.whereWeShowUp ?? null;
const salonOf = (w: WhereWeShowUp, salon: string) => w.salons.find((x) => x.salon === salon) ?? null;

export interface Bar {
  label: string;
  value: number;
  /** What the end of the bar says, e.g. "1,435 shown · 579 clicks". */
  text: string;
  note?: string | null;
}

/** Sorted horizontal bars, one series, a value at the end of each bar and the row's note on hover or focus. */
export function HBars({ rows, unit }: { rows: Bar[]; unit: string }) {
  const [active, setActive] = useState<number | null>(null);
  const sorted = [...rows].sort((a, b) => b.value - a.value);
  const max = Math.max(...sorted.map((x) => x.value), 1);
  const hovered = active === null ? null : sorted[active];
  return (
    <div className={s.hbars} onMouseLeave={() => setActive(null)}>
      <p className={s.readout} aria-live="polite">
        {hovered ? (
          <>
            <strong>{hovered.label}:</strong> {hovered.text}
            {hovered.note ? ` · ${plain(hovered.note)}` : ''}
          </>
        ) : (
          <span className={s.hint}>Point at a bar for its note. Bars show {unit}.</span>
        )}
      </p>
      <ol className="sb-unstyled">
        {sorted.map((x, i) => (
          <li
            key={x.label}
            className={`${s.hrow} ${active === i ? s.hrowActive : ''}`}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          >
            <span className={s.hlabel}>{x.label}</span>
            <span className={s.htrack}>
              <span className={s.hbar} style={{ width: `max(3px, calc((100% - 8.5rem) * ${x.value / max}))` }} />
              <span className={s.hvalue}>{x.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const position = (p: number | null) => (p === null ? 'not shown' : `#${num(Math.round(p * 10) / 10)}`);

/** Lower is better: a positive change is an improvement. */
function Move({ change }: { change: number | null }) {
  if (change === null) return <span className={s.same}>–</span>;
  const c = Math.round(change * 10) / 10;
  if (Math.abs(c) < 0.3) return <span className={s.same}>● About the same</span>;
  return c > 0 ? <span className={s.better}>▲ {num(c)} better</span> : <span className={s.worse}>▼ {num(-c)} worse</span>;
}

/** Search positions for searches that name the salon's town: then vs now. */
export function TownPositions({ data, salon }: Props & { salon: string }) {
  const w = whereOf(data);
  const x = w && salonOf(w, salon);
  if (!w || !x) return <NoData what={`${salonName(salon)}: town searches`} />;
  const rows = x.townKeywords;
  const top3 = rows.filter((k) => k.positionNow !== null && k.positionNow <= 3).length;
  return (
    <Figure
      title={`${salonName(salon)}: searches that name the town`}
      takeaway={`${top3} of ${rows.length} searches that name ${salonName(salon)} show us in the top 3 on Google Search.`}
      caption={
        <>
          Average position, {dates(w.windows.then)} vs {dates(w.windows.now)}. Lower is better; #1 is the top. <DataFrom sources="Search Console" />
        </>
      }
    >
      <table className={r.table}>
        <thead>
          <tr>
            <th scope="col">Search</th>
            <th scope="col">Then</th>
            <th scope="col">Now</th>
            <th scope="col">Change</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((k) => (
            <tr key={k.query}>
              <th scope="row">{k.query}</th>
              <td>{position(k.positionThen)}</td>
              <td>
                <strong>{position(k.positionNow)}</strong>
              </td>
              <td>
                <Move change={k.change} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {x.townKeywordsMissing.length > 0 && (
        <p className={s.missing}>
          <strong>Not showing yet:</strong> {x.townKeywordsMissing.map(plain).join('; ')}.
        </p>
      )}
    </Figure>
  );
}

/** The map-grid read of each salon: where we're strong, where we're weak, in one sentence each. */
export function MapGridSummary({ data, salon }: Props & { salon: string }) {
  const w = whereOf(data);
  const x = w && salonOf(w, salon);
  if (!w || !x) return <NoData what={`${salonName(salon)}: map results`} />;
  return (
    <div className={s.gridCards}>
      {x.mapGrid.map((g) => (
        <article key={g.keyword + g.source} className={s.gridCard}>
          <h4 className={s.gridKeyword}>“{g.keyword}”</h4>
          <p className={s.gridSentence}>{plain(g.sentence)}</p>
          <dl className={s.gridFacts}>
            <dt>
              <span aria-hidden="true">✓</span> Strong
            </dt>
            <dd>{plain(g.strong)}</dd>
            <dt>
              <span aria-hidden="true">!</span> Weak
            </dt>
            <dd>{plain(g.weak)}</dd>
          </dl>
          <p className={s.gridMeta}>
            {g.rank !== null && <span>Rank at the salon: #{g.rank}</span>}
            {g.visibility !== null && <span>Visibility: {g.visibility}%</span>}
          </p>
          <DataFrom sources={g.source} />
        </article>
      ))}
    </div>
  );
}

/** Times shown in Google Search by the town in the search. */
export function SearchByTown({ data }: Props) {
  const w = whereOf(data);
  if (!w?.searchByTown?.length) return <NoData what="Search by town" />;
  const rows = w.searchByTown;
  const top = [...rows].sort((a, b) => b.impressions - a.impressions);
  return (
    <Figure
      title="Search by town"
      takeaway={`${top[0].town} and ${top[1].town} get most of the searches; the towns next door are still small.`}
      caption={
        <>
          Times shown in Google Search for searches that name each town, {dates(w.windows.townTotals)}. Includes searches for the Meraki name. <DataFrom sources="Search Console" />
        </>
      }
    >
      <HBars unit="times shown" rows={rows.map((x) => ({ label: x.town, value: x.impressions, text: `${num(x.impressions)} shown · ${num(x.clicks)} clicks`, note: x.note }))} />
      <details className={r.details}>
        <summary>See the numbers</summary>
        <table className={r.table}>
          <thead>
            <tr>
              <th scope="col">Town</th>
              <th scope="col">Times shown</th>
              <th scope="col">Clicks</th>
              <th scope="col">Note</th>
            </tr>
          </thead>
          <tbody>
            {top.map((x) => (
              <tr key={x.town}>
                <th scope="row">{x.town}</th>
                <td>{num(x.impressions)}</td>
                <td>{num(x.clicks)}</td>
                <td>{plain(x.note)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </Figure>
  );
}

/** How many people search for a nail salon by town name each month. */
export function DemandByTown({ data }: Props) {
  const w = whereOf(data);
  const rows = w?.demandByTown?.rows ?? [];
  if (!w || !rows.length) return <NoData what="Searches by town" />;
  const top = [...rows].sort((a, b) => b.searchesPerMonth - a.searchesPerMonth)[0];
  return (
    <Figure
      title="How many people search by town"
      takeaway={`${top.town} has the most searches each month, so it’s worth the most to win.`}
      caption={
        <>
          {plain(w.demandByTown.source)} <DataFrom sources="DataForSEO" />
        </>
      }
    >
      <HBars unit="searches a month" rows={rows.map((x) => ({ label: x.town, value: x.searchesPerMonth, text: `${num(x.searchesPerMonth)} a month` }))} />
    </Figure>
  );
}

/** "Near me" searches: we can't tell which salon's area they came from. */
export function NearMe({ data }: Props) {
  const w = whereOf(data);
  const n = w?.nearMe;
  if (!n) return <NoData what="Near me searches" />;
  return (
    <Figure
      title="“Near me” searches"
      takeaway={`Google showed us ${num(n.impressions)} times for “near me” searches; ${num(n.clicks)} people clicked.`}
      caption={
        <>
          {dates(n.window)}. {plain(n.note)} <DataFrom sources="Search Console" />
        </>
      }
    >
      <table className={r.table}>
        <thead>
          <tr>
            <th scope="col">Search</th>
            <th scope="col">Times shown</th>
            <th scope="col">Clicks</th>
            <th scope="col">Position</th>
          </tr>
        </thead>
        <tbody>
          {n.top.map((q) => (
            <tr key={q.query}>
              <th scope="row">{q.query}</th>
              <td>{num(q.impressions)}</td>
              <td>{num(q.clicks)}</td>
              <td>{position(q.position)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
}

/** The towns we're missing near one salon, the evidence and the next step for each. */
export function TownGaps({ data, salon }: Props & { salon: string }) {
  const w = whereOf(data);
  const x = w && salonOf(w, salon);
  if (!w || !x) return <NoData what={`${salonName(salon)}: gaps`} />;
  return (
    <ol className={`sb-unstyled ${s.gaps}`}>
      {x.gaps.map((g) => (
        <li key={g.town} className={s.gap}>
          <h4 className={s.gapTown}>{g.town}</h4>
          <p>
            <span className={s.gapLabel}>What we see</span> {plain(g.evidence)}
          </p>
          <p>
            <span className={s.gapLabel}>Next step</span> {plain(g.nextStep)}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** The three steps that apply to every gap. */
export function StepsForEveryGap({ data }: Props) {
  const w = whereOf(data);
  if (!w?.stepsForEveryGap?.length) return <NoData what="Steps for every gap" />;
  return (
    <ol className={s.steps}>
      {w.stepsForEveryGap.map((t) => (
        <li key={t}>{plain(t)}</li>
      ))}
    </ol>
  );
}

/** What to keep in mind when reading this page. */
export function WhereCaveats({ data }: Props) {
  const w = whereOf(data);
  if (!w?.caveats?.length) return null;
  return (
    <ul className={s.caveats}>
      {w.caveats.map((t) => (
        <li key={t}>{plain(t)}</li>
      ))}
    </ul>
  );
}
