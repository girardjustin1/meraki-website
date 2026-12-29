/**
 * The blocks of the SEO progress report: before → after cards, week-by-week and
 * month-by-month charts, the searches table and the lists. Every block reads
 * the report data (./data.ts) and writes its own one-line summary from it, so a
 * new data file updates the words as well as the charts. In a build with no
 * data file at all each block shows a placeholder instead.
 */
import { useState, type ReactNode } from 'react';
import {
  PRIVATE_COUNTS_CLEARED,
  and,
  changeWords,
  dates,
  day,
  direction,
  fullWeeks,
  monthName,
  num,
  report as defaultReport,
  span,
  tools,
  type BeforeAfter,
  type Direction,
  type Keyword,
  type SeoReport,
  type Week,
} from './data';
import s from './report.module.css';

type Props = { data?: SeoReport | null };
const useData = (data: SeoReport | null | undefined) => (data === undefined ? defaultReport : data);

/** What a block shows in a build without the numbers. */
export function NoData({ what }: { what: string }) {
  return (
    <div className={s.empty}>
      <div>
        <strong>{what}</strong>
        <br />
        No data for this yet. It appears when the next data file is loaded.
      </div>
    </div>
  );
}

export function Figure({ title, takeaway, children, caption }: { title: string; takeaway?: ReactNode; children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className={`${s.root} ${s.figure}`}>
      <h3 className={s.title}>{title}</h3>
      {takeaway && <p className={s.takeaway}>{takeaway}</p>}
      {children}
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}

const arrows: Record<Direction, string> = {
  better: '▲',
  worse: '▼',
  same: '●',
};
const words: Record<Direction, string> = {
  better: 'Better',
  worse: 'Worse',
  same: 'About the same',
};

/** A 1–2–5 rounded top for an axis. */
export function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v));
  return ([1, 2, 2.5, 5, 10].find((m) => m * p >= v) ?? 10) * p;
}

// ——— Before → after ———

/** A note with a number in it that is not a percent, a date or a count of days: kept off a card shown as a change only. */
const hasCount = (note: string) =>
  /\d/.test(
    note
      .replace(/[+−-]?\d+(\.\d+)?%/g, '')
      .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w* \d+/g, '')
      .replace(/\b\d+ days?\b/g, ''),
  );

/** The two booking counts carry no verdict: the new dates include the holiday rush (SEO, Dec 29, 2026). */
const noVerdict = (item: BeforeAfter) => /left for the booking page|clicks to book/i.test(item.metric);

function BeforeAfterCard({ item }: { item: BeforeAfter }) {
  const { before, after } = item;
  if (before === null || after === null) return null;
  const dir = direction(before, after, item.betterWhen);
  const hide = item.private && !PRIVATE_COUNTS_CLEARED;
  const rank = /rank/i.test(item.unit);
  const fmt = (v: number) => (item.unit === '%' ? `${num(v)}%` : rank ? `#${num(v)}` : num(v));
  const unit = item.unit === '%' ? '' : rank ? '' : item.unit;
  return (
    <article className={s.card}>
      <p className={s.cardMetric}>{item.metric}</p>
      {hide ? (
        <div className={s.cardValues}>
          <span className={s.cardAfter}>{changeWords(before, after).replace(/^./, (c) => c.toUpperCase())}</span>
        </div>
      ) : (
        <div className={s.cardValues}>
          <span className={s.cardBefore}>{fmt(before)}</span>
          <span className={s.cardArrow} aria-label="to">
            →
          </span>
          <span className={s.cardAfter}>{fmt(after)}</span>
          {unit && <span className={s.cardUnit}>{unit}</span>}
        </div>
      )}
      {!noVerdict(item) && (
        <span className={`${s.badge} ${s[dir]}`}>
          <span aria-hidden="true">{arrows[dir]}</span>
          {words[dir]}
        </span>
      )}
      <p className={s.cardNote}>
        {dates(item.beforeDate)} → {dates(item.afterDate)}
        {item.note && !(hide && hasCount(item.note)) ? `. ${item.note}` : ''}
      </p>
      {hide && <span className={s.lock}>Shown as a change only, until it is agreed the counts can be public.</span>}
    </article>
  );
}

/** All the before → after cards, or only those whose "before" window is `beforeDate` (e.g. the pre-launch weekly average). */
export function BeforeAfterCards({ data, beforeDate }: Props & { beforeDate?: string }) {
  const r = useData(data);
  if (!r) return <NoData what="Before and after" />;
  const shown = r.beforeAfter.filter((b) => b.before !== null && b.after !== null && (!beforeDate || b.beforeDate === beforeDate));
  if (!shown.length) return <NoData what="Before and after" />;
  const judged = shown.filter((b) => !noVerdict(b));
  const bookings = shown.length - judged.length;
  const tally = (d: Direction) => judged.filter((b) => direction(b.before!, b.after!, b.betterWhen) === d).length;
  return (
    <div className={s.root}>
      <p className={s.takeaway}>
        <strong>
          {tally('better')} of {judged.length} measures are better than before, {tally('same')} are about the same and {tally('worse')} {tally('worse') === 1 ? 'is' : 'are'} worse.
        </strong>
        {bookings > 0 && ` The booking ${bookings === 1 ? 'count isn’t' : 'counts aren’t'} rated, because the new dates include the holiday rush.`}
      </p>
      <div className={s.cards}>
        {shown.map((item) => (
          <BeforeAfterCard key={item.metric} item={item} />
        ))}
      </div>
    </div>
  );
}

// ——— Week by week: bars ———

type WeekField = 'clicks' | 'impressions';

export function WeeklyBars({ data, field, title, unit }: Props & { field: WeekField; title: string; unit: string }) {
  const r = useData(data);
  const [hover, setHover] = useState<number | null>(null);
  if (!r) return <NoData what={title} />;
  const weeks = fullWeeks(r.weekly).filter((w) => w[field] !== null);
  if (weeks.length < 2) return <NoData what={title} />;
  const values = weeks.map((w) => w[field] as number);
  const last = values.length - 1;
  const best = values.indexOf(Math.max(...values));
  const top = niceMax(Math.max(...values));
  const W = 640;
  const H = 250;
  const m = { l: 48, r: 12, t: 26, b: 46 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const band = pw / weeks.length;
  const bw = Math.min(64, band * 0.62);
  const y = (v: number) => m.t + ph - (v / top) * ph;
  const x = (i: number) => m.l + band * i + band / 2;
  const changeWeeks = weeks.map((w) => r.milestones.filter((ms) => ms.date >= w.weekStart && ms.date <= w.weekEnd));
  const lastWeek = weeks[last];
  const takeaway = (
    <strong>
      {span(lastWeek.weekStart, lastWeek.weekEnd)}: {num(values[last])} {unit}, {changeWords(values[last - 1], values[last])} on the week before
      {best === last ? ', the best week so far' : ''}.
    </strong>
  );
  const marked = weeks.map((w, i) => [w, changeWeeks[i]] as const).filter(([, ms]) => ms.length);
  return (
    <Figure
      title={title}
      takeaway={takeaway}
      caption={
        <>
          Full weeks, Monday to Sunday.
          {r.weekly.length > weeks.length ? ' A week that was only partly recorded is left out.' : ''}
          {marked.length ? ' ● marks a week with a change to the site or the Google profiles; see “What changed, and when”.' : ''}
        </>
      }
    >
      <div style={{ position: 'relative' }}>
        <svg className={s.svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}, by week`}>
          {[0, top / 2, top].map((t) => (
            <g key={t}>
              <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke={t === 0 ? 'var(--axis)' : 'var(--grid)'} strokeWidth={1} />
              <text className={s.axisText} x={m.l - 8} y={y(t) + 4} textAnchor="end">
                {num(t)}
              </text>
            </g>
          ))}
          {weeks.map((w, i) => {
            const v = values[i];
            const h = Math.max(0, y(0) - y(v));
            const bx = x(i) - bw / 2;
            const r4 = Math.min(4, h);
            return (
              <g key={w.weekStart}>
                <path
                  d={`M${bx},${y(0)} V${y(v) + r4} Q${bx},${y(v)} ${bx + r4},${y(v)} H${bx + bw - r4} Q${bx + bw},${y(v)} ${bx + bw},${y(v) + r4} V${y(0)} Z`}
                  fill="var(--series-1)"
                  opacity={hover === null || hover === i ? 1 : 0.55}
                />
                {(i === last || i === best) && (
                  <text className={s.valueText} x={x(i)} y={y(v) - 7} textAnchor="middle">
                    {num(v)}
                  </text>
                )}
                <text className={s.axisText} x={x(i)} y={H - m.b + 18} textAnchor="middle">
                  {span(w.weekStart, w.weekEnd)}
                </text>
                {changeWeeks[i].length > 0 && (
                  <text className={s.axisText} x={x(i)} y={H - m.b + 34} textAnchor="middle">
                    ●
                  </text>
                )}
                <rect x={m.l + band * i} y={m.t} width={band} height={ph} fill="transparent" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <div
            className={`${s.tooltip} ${y(values[hover]) < H * 0.45 ? s.below : ''}`}
            style={{
              left: `${(x(hover) / W) * 100}%`,
              top: `${(y(values[hover]) / H) * 100}%`,
            }}
          >
            <strong>{span(weeks[hover].weekStart, weeks[hover].weekEnd)}</strong>
            {num(values[hover])} {unit}
            {hover > 0 && <div>{changeWords(values[hover - 1], values[hover])} on the week before</div>}
            {weeks[hover].note && <div>{weeks[hover].note}</div>}
          </div>
        )}
      </div>
      <WeekTable weeks={weeks} columns={[[unit.replace(/^./, (c) => c.toUpperCase()), (w) => (w[field] === null ? '—' : num(w[field] as number))]]} />
    </Figure>
  );
}

function WeekTable({ weeks, columns }: { weeks: Week[]; columns: [string, (w: Week) => string][] }) {
  return (
    <details className={s.details}>
      <summary>See the numbers</summary>
      <table className={s.table}>
        <thead>
          <tr>
            <th>Week</th>
            {columns.map(([name]) => (
              <th key={name}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w.weekStart}>
              <td>{span(w.weekStart, w.weekEnd)}</td>
              {columns.map(([name, cell]) => (
                <td key={name}>{cell(w)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

// ——— Week by week: visits and clicks to book, as a change ———

const indexSeries = [
  { key: 'sessions', name: 'Visits to the site', color: 'var(--series-1)' },
  { key: 'bookClicks', name: 'Clicks to book', color: 'var(--series-2)' },
] as const;

export function WeeklyVisits({ data }: Props) {
  const r = useData(data);
  const [hover, setHover] = useState<number | null>(null);
  const title = 'Visits and clicks to book, week by week';
  if (!r) return <NoData what={title} />;
  const weeks = fullWeeks(r.weekly).filter((w) => w.sessions !== null && w.bookClicks !== null);
  if (weeks.length < 2) return <NoData what={title} />;
  const base = weeks[0];
  const idx = (w: Week, k: 'sessions' | 'bookClicks') => ((w[k] as number) / (base[k] as number)) * 100;
  const all = weeks.flatMap((w) => indexSeries.map((sr) => idx(w, sr.key)));
  const lo = Math.min(80, Math.floor(Math.min(...all) / 10) * 10);
  const hi = Math.max(120, Math.ceil(Math.max(...all) / 10) * 10);
  const W = 640;
  const H = 260;
  const m = { l: 44, r: 150, t: 18, b: 40 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const x = (i: number) => m.l + (pw * i) / (weeks.length - 1);
  const y = (v: number) => m.t + ph - ((v - lo) / (hi - lo)) * ph;
  const ticks = [lo, 100, hi].filter((t, i, a) => a.indexOf(t) === i);
  const lastW = weeks[weeks.length - 1];
  const say = (k: 'sessions' | 'bookClicks') =>
    changeWords(base[k] as number, lastW[k] as number) + (PRIVATE_COUNTS_CLEARED ? ` (${num(base[k] as number)} → ${num(lastW[k] as number)} a week)` : '');
  const baseName = span(base.weekStart, base.weekEnd);
  /* Clicks to book show as counts, never as a percentage: the later weeks include the holiday rush (SEO, Dec 29, 2026). */
  return (
    <Figure
      title={title}
      takeaway={
        <strong>
          In {span(lastW.weekStart, lastW.weekEnd)}, visits were {say('sessions')} compared with {baseName}. Clicks to book went from {num(base.bookClicks as number)} to {num(lastW.bookClicks as number)} a week.
        </strong>
      }
      caption={
        <>
          Shown as a change, so the two lines share one scale: 100 is the week of {baseName}, so 130 means 30% more.
          {PRIVATE_COUNTS_CLEARED ? ' Point at a week for its counts.' : ' The counts themselves stay private until it is agreed they can be public.'} Clicks to book count
          every guest who left for the booking page, without gift card links.
        </>
      }
    >
      <ul className={`sb-unstyled ${s.legend}`}>
        {indexSeries.map((sr) => (
          <li key={sr.key}>
            <span className={s.key} style={{ background: sr.color }} />
            {sr.name}
          </li>
        ))}
      </ul>
      <div style={{ position: 'relative' }}>
        <svg className={s.svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}, as a change from ${baseName}`}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke={t === 100 ? 'var(--axis)' : 'var(--grid)'} strokeWidth={1} strokeDasharray={t === 100 ? '4 3' : undefined} />
              <text className={s.axisText} x={m.l - 8} y={y(t) + 4} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {weeks.map((w, i) => (
            <text key={w.weekStart} className={s.axisText} x={x(i)} y={H - m.b + 20} textAnchor="middle">
              {span(w.weekStart, w.weekEnd)}
            </text>
          ))}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={m.t} y2={m.t + ph} stroke="var(--axis)" strokeWidth={1} />}
          {indexSeries.map((sr) => {
            const pts = weeks.map((w, i) => [x(i), y(idx(w, sr.key))] as const);
            const end = pts[pts.length - 1];
            const endValue = idx(lastW, sr.key);
            return (
              <g key={sr.key}>
                <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={sr.color} strokeWidth={2} strokeLinejoin="round" />
                {pts.map(([px, py], i) => (
                  <circle key={i} cx={px} cy={py} r={hover === i ? 5.5 : 4} fill={sr.color} stroke="var(--surface)" strokeWidth={2} />
                ))}
                <text className={s.labelText} x={end[0] + 10} y={end[1] + 4}>
                  {sr.key === 'bookClicks'
                    ? `${sr.name}: ${num(lastW.bookClicks as number)}`
                    : `${sr.name.replace(' to the site', '')} ${endValue >= 100 ? '+' : '−'}${Math.abs(Math.round(endValue - 100))}%`}
                </text>
              </g>
            );
          })}
          {weeks.map((w, i) => (
            <rect
              key={w.weekStart}
              x={x(i) - pw / (weeks.length - 1) / 2}
              y={m.t}
              width={pw / (weeks.length - 1)}
              height={ph}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
        </svg>
        {hover !== null && (
          <div
            className={`${s.tooltip} ${s.below}`}
            style={{
              left: `${(x(hover) / W) * 100}%`,
              top: `${(m.t / H) * 100}%`,
            }}
          >
            <strong>{span(weeks[hover].weekStart, weeks[hover].weekEnd)}</strong>
            {indexSeries.map((sr) => (
              <div key={sr.key}>
                {sr.name}: {Math.round(idx(weeks[hover], sr.key))}
                {PRIVATE_COUNTS_CLEARED ? ` (${num(weeks[hover][sr.key] as number)})` : ''}
              </div>
            ))}
          </div>
        )}
      </div>
      <WeekTable
        weeks={weeks}
        columns={indexSeries.map((sr) => [`${sr.name} (100 = ${baseName})`, (w: Week) => String(Math.round(idx(w, sr.key)))] as [string, (w: Week) => string])}
      />
    </Figure>
  );
}

// ——— Month by month ———

const monthMeasures = [
  { key: 'clicksPerDay', name: 'Clicks from Google', private: false },
  { key: 'sessionsPerDay', name: 'Visits to the site', private: true },
  { key: 'bookClicksPerDay', name: 'Clicks to book', private: true },
] as const;

export function MonthTiles({ data }: Props) {
  const r = useData(data);
  const title = 'Month by month, per day';
  if (!r) return <NoData what={title} />;
  if (r.monthly.length < 2) return <NoData what={title} />;
  const [prev, cur] = r.monthly.slice(-2);
  const clicks = monthMeasures[0];
  const a = prev[clicks.key];
  const b = cur[clicks.key];
  return (
    <Figure
      title={title}
      takeaway={
        a !== null && b !== null ? (
          <strong>
            So far in {monthName(cur.month)}, Google sends {num(b)} clicks a day, {changeWords(a, b)} on {monthName(prev.month)}.
          </strong>
        ) : undefined
      }
      caption={
        <>
          Per day, because both months are partial: {monthName(prev.month)} has {prev.days} days of data and {monthName(cur.month)} {cur.days} so far.
        </>
      }
    >
      <div className={s.cards} style={{ margin: '0.5rem 0 0' }}>
        {monthMeasures.map((mm) => {
          const before = prev[mm.key];
          const after = cur[mm.key];
          if (before === null || after === null) return null;
          const hide = mm.private && !PRIVATE_COUNTS_CLEARED;
          const dir = direction(before, after, 'higher');
          return (
            <article key={mm.key} className={s.card}>
              <p className={s.cardMetric}>{mm.name}, per day</p>
              <div className={s.cardValues}>
                {hide ? (
                  <span className={s.cardAfter}>{changeWords(before, after).replace(/^./, (c) => c.toUpperCase())}</span>
                ) : (
                  <>
                    <span className={s.cardBefore}>{num(before)}</span>
                    <span className={s.cardArrow} aria-label="to">
                      →
                    </span>
                    <span className={s.cardAfter}>{num(after)}</span>
                  </>
                )}
              </div>
              {/* No verdict or percentage for clicks to book: December includes the holiday rush (SEO, Dec 29, 2026). */}
              {mm.key !== 'bookClicksPerDay' && (
                <span className={`${s.badge} ${s[dir]}`}>
                  <span aria-hidden="true">{arrows[dir]}</span>
                  {hide ? words[dir] : `${words[dir]}, ${changeWords(before, after)}`}
                </span>
              )}
              <p className={s.cardNote}>
                {monthName(prev.month)} → {monthName(cur.month)} to {day(cur.end)}
              </p>
            </article>
          );
        })}
      </div>
    </Figure>
  );
}

// ——— Searches: where the site shows on Google ———

const SAME = 0.5;
const moved = (k: Keyword) => (k.positionBefore === null || k.positionNow === null ? null : k.positionBefore - k.positionNow);
const salonName = (salon: string) => (/lynn/i.test(salon) ? 'Lynnfield' : /newbury/i.test(salon) ? 'Newburyport' : 'Both salons');

export function KeywordPositions({ data }: Props) {
  const r = useData(data);
  const [hover, setHover] = useState<string | null>(null);
  const title = 'Where the site shows on Google, search by search';
  if (!r) return <NoData what={title} />;
  const ks = r.keywords.filter((k) => k.positionBefore !== null || k.positionNow !== null);
  if (!ks.length) return <NoData what={title} />;
  const up = ks.filter((k) => (moved(k) ?? 0) >= SAME);
  const down = ks.filter((k) => (moved(k) ?? 0) <= -SAME);
  const fresh = ks.filter((k) => k.positionBefore === null);
  const bestGain = [...up].sort((a, b) => (moved(b) ?? 0) - (moved(a) ?? 0))[0];
  const groups = ['Newburyport', 'Lynnfield', 'Both salons'].map((g) => [g, ks.filter((k) => salonName(k.salon) === g)] as const).filter(([, list]) => list.length);
  const MAX = 22;
  const W = 760;
  const rowH = 26;
  const headH = 30;
  const m = { l: 250, r: 110, t: 34 };
  const pw = W - m.l - m.r;
  const xp = (pos: number) => m.l + ((Math.min(pos, MAX) - 1) / (MAX - 1)) * pw;
  let cursor = m.t;
  const layout = groups.map(([g, list]) => {
    const top = cursor;
    cursor += headH + list.length * rowH;
    return { g, list, top };
  });
  const H = cursor + 10;
  const sample = ks[0];
  return (
    <Figure
      title={title}
      takeaway={
        <strong>
          Of {ks.length} searches, {up.length} moved up, {down.length} moved down and {fresh.length} are new
          {bestGain ? `. The biggest gain is “${bestGain.keyword}”, from ${num(bestGain.positionBefore!)} to ${num(bestGain.positionNow!)}` : ''}.
        </strong>
      }
      caption={
        <>
          Position 1 is the top result; 1 to 10 is the first page of Google. Each line runs from before ({dates(sample.beforeDates)}) to now ({dates(sample.nowDates)}). Positions
          are averages, so a search seen only a few times can swing; hover a line to see how often it was shown. Lower than {MAX} is drawn at {MAX}.
        </>
      }
    >
      <ul className={`sb-unstyled ${s.legend}`}>
        <li>
          <span
            className={s.keyDot}
            style={{
              border: '2px solid var(--ink-2)',
              background: 'var(--surface)',
            }}
          />
          Before
        </li>
        <li>
          <span className={s.keyDot} style={{ background: 'var(--series-1)' }} />
          Now
        </li>
        <li>
          <span
            className={s.keyDot}
            style={{
              background: 'var(--page1)',
              border: '1px solid #b9d8bb',
              borderRadius: 2,
            }}
          />
          First page of Google
        </li>
      </ul>
      <div style={{ position: 'relative' }}>
        <svg className={s.svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
          <rect x={m.l} y={m.t - 8} width={xp(10.5) - m.l} height={H - m.t} fill="var(--page1)" />
          {[1, 5, 10, 15, 20].map((t) => (
            <g key={t}>
              <line x1={xp(t)} x2={xp(t)} y1={m.t - 8} y2={H - 4} stroke="var(--grid)" strokeWidth={1} />
              <text className={s.axisText} x={xp(t)} y={m.t - 14} textAnchor="middle">
                {t}
              </text>
            </g>
          ))}
          <text className={s.axisText} x={m.l - 8} y={m.t - 14} textAnchor="end">
            Position
          </text>
          {layout.map(({ g, list, top }) => (
            <g key={g}>
              <text className={s.valueText} x={0} y={top + 19}>
                {g}
              </text>
              {list.map((k, i) => {
                const cy = top + headH + i * rowH + rowH / 2;
                const d = moved(k);
                const id = `${k.salon}|${k.keyword}`;
                const dir: Direction | 'new' | 'gone' =
                  k.positionBefore === null ? 'new' : k.positionNow === null ? 'gone' : d! >= SAME ? 'better' : d! <= -SAME ? 'worse' : 'same';
                const tag =
                  dir === 'new' ? 'New' : dir === 'gone' ? 'Not shown now' : dir === 'same' ? 'About the same' : `${arrows[dir]} ${num(Math.abs(Math.round(d! * 10) / 10))}`;
                return (
                  <g key={id} opacity={hover === null || hover === id ? 1 : 0.45}>
                    <text className={s.labelText} x={m.l - 12} y={cy + 4} textAnchor="end">
                      {k.keyword}
                    </text>
                    {k.positionBefore !== null && k.positionNow !== null && (
                      <line x1={xp(k.positionBefore)} x2={xp(k.positionNow)} y1={cy} y2={cy} stroke="var(--axis)" strokeWidth={2} />
                    )}
                    {k.positionBefore !== null && <circle cx={xp(k.positionBefore)} cy={cy} r={5} fill="var(--surface)" stroke="var(--ink-2)" strokeWidth={2} />}
                    {k.positionNow !== null && <circle cx={xp(k.positionNow)} cy={cy} r={5.5} fill="var(--series-1)" stroke="var(--surface)" strokeWidth={2} />}
                    <text
                      className={s.labelText}
                      x={W - m.r + 12}
                      y={cy + 4}
                      style={{
                        fill: dir === 'better' ? 'var(--good)' : dir === 'worse' ? 'var(--bad)' : 'var(--ink-2)',
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </text>
                    <rect x={0} y={cy - rowH / 2} width={W} height={rowH} fill="transparent" onMouseEnter={() => setHover(id)} onMouseLeave={() => setHover(null)} />
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
        {hover !== null &&
          (() => {
            const k = ks.find((kk) => `${kk.salon}|${kk.keyword}` === hover)!;
            const where = layout.find((l) => l.list.includes(k))!;
            const cy = where.top + headH + where.list.indexOf(k) * rowH;
            return (
              <div
                className={s.tooltip}
                style={{
                  left: `${((m.l + pw / 2) / W) * 100}%`,
                  top: `${(cy / H) * 100}%`,
                }}
              >
                <strong>“{k.keyword}”</strong>
                Before: {k.positionBefore === null ? 'not shown' : `position ${num(k.positionBefore)}, shown ${num(k.impressionsBefore ?? 0)} times`}
                <br />
                Now: {k.positionNow === null ? 'not shown' : `position ${num(k.positionNow)}, shown ${num(k.impressionsNow ?? 0)} times`}
              </div>
            );
          })()}
      </div>
      <details className={s.details}>
        <summary>See the numbers</summary>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Search</th>
              <th>Salon</th>
              <th>Before</th>
              <th>Now</th>
              <th>Times shown, now</th>
            </tr>
          </thead>
          <tbody>
            {ks.map((k) => (
              <tr key={`${k.salon}|${k.keyword}`}>
                <td>{k.keyword}</td>
                <td>{salonName(k.salon)}</td>
                <td>{k.positionBefore === null ? 'Not shown' : num(k.positionBefore)}</td>
                <td>{k.positionNow === null ? 'Not shown' : num(k.positionNow)}</td>
                <td>{k.impressionsNow === null ? '—' : num(k.impressionsNow)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </Figure>
  );
}

// ——— Google Maps, near each salon ———

export function MapRanks({ data }: Props) {
  const r = useData(data);
  const title = 'On Google Maps, near each salon';
  if (!r) return <NoData what={title} />;
  const rows = r.mapRanks
    .map((mr) => {
      const pts = mr.points.filter((p) => p.rank_among_competitors !== null);
      return { mr, first: pts[0], last: pts[pts.length - 1] };
    })
    .filter((row) => row.first && row.last && row.first !== row.last);
  if (!rows.length) return <NoData what={title} />;
  const dirOf = (a: number, b: number) => direction(a, b, 'lower');
  const better = rows.filter((row) => dirOf(row.first.rank_among_competitors!, row.last.rank_among_competitors!) === 'better');
  const bySalon = (name: string) => rows.filter((row) => salonName(row.mr.salon) === name);
  const nb = bySalon('Newburyport');
  const nbBetter = nb.filter((row) => better.includes(row));
  return (
    <Figure
      title={title}
      takeaway={
        <strong>
          {better.length} of {rows.length} map searches moved up
          {nb.length ? `, including ${nbBetter.length} of ${nb.length} for Newburyport` : ''}.
        </strong>
      }
      caption="Rank is the salon’s place among the nearby salons Google Maps shows for that search; 1 is first. Map coverage runs from 0 to 100, where 100 means in the top 3 everywhere on the map around the salon. Measured weekly."
    >
      <table className={s.table}>
        <thead>
          <tr>
            <th>Salon</th>
            <th>Search</th>
            <th>Rank, first → latest</th>
            <th>Map coverage</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ mr, first, last }) => {
            const dir = dirOf(first.rank_among_competitors!, last.rank_among_competitors!);
            return (
              <tr key={`${mr.salon}|${mr.keyword}`}>
                <td>{salonName(mr.salon)}</td>
                <td>{mr.keyword}</td>
                <td>
                  #{first.rank_among_competitors} ({day(first.date)}) → <strong>#{last.rank_among_competitors}</strong> ({day(last.date)})
                </td>
                <td>
                  {first.visibility_0_100 ?? '—'} → {last.visibility_0_100 ?? '—'}
                </td>
                <td>
                  <span className={`${s.badge} ${s[dir]}`}>
                    <span aria-hidden="true">{arrows[dir]}</span>
                    {words[dir]}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Figure>
  );
}

// ——— Lists ———

export function AsOf({ data }: Props) {
  const r = useData(data);
  if (!r) return <p className={`${s.root} ${s.asOf}`}>No data in this copy of the library. See “How this page is updated” below.</p>;
  return (
    <p className={`${s.root} ${s.asOf}`}>
      Data as of {day(r.asOf)}, {r.asOf.slice(0, 4)}, from {typeof r.sources === 'string' ? r.sources : and(tools(r).map((t) => t.tool))}. “Before”: {r.baseline.label.replace(/^./, (c) => c.toLowerCase())}.
    </p>
  );
}

export function NextSteps({ data }: Props) {
  const r = useData(data);
  if (!r) return <NoData what="What’s next" />;
  return (
    <ol className={`${s.root} ${s.list}`}>
      {r.next.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ol>
  );
}

export function Caveats({ data }: Props) {
  const r = useData(data);
  if (!r) return <NoData what="What the numbers can’t show yet" />;
  return (
    <ul className={`${s.root} ${s.list}`}>
      {r.caveats.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}

export function CloseToPage1({ data }: Props) {
  const r = useData(data);
  if (!r) return <NoData what="Close to the first page" />;
  return (
    <ul className={`sb-unstyled ${s.root} ${s.chips}`}>
      {r.closeToPage1.map((k) => (
        <li key={k}>{k}</li>
      ))}
    </ul>
  );
}

export function Milestones({ data }: Props) {
  const r = useData(data);
  if (!r) return <NoData what="What changed, and when" />;
  return (
    <table className={`${s.root} ${s.table}`}>
      <tbody>
        {r.milestones.map((ms) => (
          <tr key={`${ms.date}|${ms.label}`}>
            <td style={{ whiteSpace: 'nowrap' }}>{day(ms.date)}</td>
            <td>{ms.label}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
