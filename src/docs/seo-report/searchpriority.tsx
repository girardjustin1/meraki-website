import { useState } from 'react';
import { NoData } from './charts';
import { NEEDS_ANSWER, day, moving, num, ownerName, waitsOnOwner, plain, report as defaultReport, type FocusGroup, type Keyword, type SeoReport } from './data';
import { periodWords } from './template';
import p from './searchpriority.module.css';
import t from './template.module.css';
import s from './report.module.css';

/**
 * Google Search, search by search, in priority order (Dec 14, 2026): the five
 * groups of searches to focus on and the ones we’re watching, then every
 * search grouped under them, sortable by priority, times shown, clicks or
 * position. Searches not worth chasing (rival names, spam) sit folded at the
 * bottom. “Needs your answer” is a neutral badge: never shown as approved or done.
 */

type Props = { data?: SeoReport | null };
type SortKey = 'priority' | 'impressions' | 'clicks' | 'position';

const IGNORE = 'ignore';
/** Brand searches mix in other businesses called Meraki, so their missed clicks are an upper bound. */
const UPPER_BOUND = new Set(['brand-defense']);
const DEFAULT_METHOD = 'Each search’s priority is how often it is shown multiplied by the gap between our click rate and a good click rate for that search.';
const salon = (x: string) => (/lynn/i.test(x) ? 'Lynnfield' : /newbury/i.test(x) ? 'Newburyport' : 'Both');
const n = (v: number) => v.toLocaleString('en-US');
/** “Justin, the owner”: names after the first keep their own capitals, “The owner” doesn’t. */
const who = (list: string[]) => list.map((o, i) => (i ? ownerName(o).replace(/^The /, 'the ') : ownerName(o))).join(', ');
const clicksWord = (v: number) => (v === 1 ? 'click' : 'clicks');

/** A month’s figures where the SEO check sends them, else the latest two weeks. */
const shown = (k: Keyword) => k.impressionsMonth ?? k.impressionsNow ?? null;
const clicks = (k: Keyword) => k.clicksMonth ?? k.clicksNow ?? null;
const rate = (k: Keyword) => k.ctrMonth ?? k.ctrNow ?? null;

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'priority', label: 'Priority' },
  { key: 'impressions', label: 'Times shown' },
  { key: 'clicks', label: 'Clicks' },
  { key: 'position', label: 'Position' },
];

function sorter(key: SortKey) {
  const last = Number.POSITIVE_INFINITY;
  return (a: Keyword, b: Keyword) => {
    if (key === 'priority') return (a.priority?.rank ?? last) - (b.priority?.rank ?? last);
    if (key === 'impressions') return (shown(b) ?? -1) - (shown(a) ?? -1);
    if (key === 'clicks') return (clicks(b) ?? -1) - (clicks(a) ?? -1);
    return (a.positionNow ?? last) - (b.positionNow ?? last);
  };
}

/** Position now, with the move since before in words: lower is better. */
function Position({ k }: { k: Keyword }) {
  if (k.positionNow == null) return <>Not shown now</>;
  const d = k.positionBefore == null ? null : Math.round((k.positionBefore - k.positionNow) * 10) / 10;
  return (
    <>
      {num(k.positionNow)}
      {d == null ? (
        <span className={p.moveNew}> new</span>
      ) : Math.abs(d) >= 0.5 ? (
        <span className={d > 0 ? p.moveUp : p.moveDown}>
          {' '}
          <span aria-hidden="true">{d > 0 ? '↑' : '↓'}</span>
          <span className={t.srOnly}>{d > 0 ? 'up' : 'down'}</span> {num(Math.abs(d))}
        </span>
      ) : null}
    </>
  );
}

/** The tags a group can carry: already in flight, or waiting on the owner (neutral, never “done”). */
function GroupTags({ f }: { f: FocusGroup }) {
  if (!f.inFlight && !f.waitingOn) return null;
  return (
    <>
      {moving(f.inFlight) && <span className={`${t.tag} ${t.tagFlight}`}>↻ Already in flight</span>}
      {!f.waitingOn && waitsOnOwner(f.inFlight) && (
        <span className={`${t.tag} ${t.tagWait}`} title={plain(f.inFlight!.what)}>
          {NEEDS_ANSWER}
        </span>
      )}
      {f.waitingOn && (
        <span className={`${t.tag} ${t.tagWait}`} title={`${plain(f.waitingOn.what)}${f.waitingOn.askedOn ? ` (asked ${day(f.waitingOn.askedOn)})` : ''}`}>
          {NEEDS_ANSWER}
        </span>
      )}
    </>
  );
}

/** “≈18 clicks a month we’re missing”, or “up to ≈N” for brand searches. */
function Missed({ f }: { f: FocusGroup }) {
  if (f.missedClicks == null) return null;
  const v = Math.round(f.missedClicks);
  return (
    <strong className={p.missed}>
      {UPPER_BOUND.has(f.id) ? 'Up to ' : ''}≈{n(v)} {clicksWord(v)} a month we’re missing
    </strong>
  );
}

/* ------------------------------------------------------------------ */
/* Focus on these                                                      */
/* ------------------------------------------------------------------ */

export function FocusOnThese({ data = defaultReport }: Props) {
  const gs = data?.googleSearch;
  const list = [...(gs?.focusList ?? [])].sort((a, b) => a.rank - b.rank);
  const watch = [...(gs?.watchList ?? [])].sort((a, b) => a.rank - b.rank);
  if (!data) return <NoData what="Focus on these" />;
  if (!list.length)
    return (
      <div className={`${s.root} ${t.root}`}>
        <p className={p.pending}>The five groups of searches to focus on arrive with the next data file from the SEO check.</p>
      </div>
    );
  const period = gs?.monthDates ? periodWords(gs.monthDates) : null;
  return (
    <div className={`${s.root} ${t.root}`}>
      <ol className={`sb-unstyled ${p.cards}`}>
        {list.map((f, i) => (
          <li key={f.id} className={p.card}>
            <span className={t.ordinal} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className={p.cardBody}>
              <p className={p.cardTitle}>
                <span className={t.srOnly}>{i + 1}. </span>
                <a href={`#search-group-${f.id}`} className={p.cardLink}>
                  {f.title}
                </a>
              </p>
              <p className={p.cardAction}>{plain(f.action)}</p>
              <p className={p.cardMeta}>
                <Missed f={f} />
                {f.avgPosition != null && <span className={p.badge}>Average position {num(f.avgPosition)}</span>}
                <GroupTags f={f} />
              </p>
              {UPPER_BOUND.has(f.id) && f.missedClicks != null && <p className={p.cardNote}>An upper bound: many other businesses are called Meraki.</p>}
              {f.inFlight && (
                <p className={p.cardNote}>
                  {waitsOnOwner(f.inFlight) ? `${NEEDS_ANSWER}: ` : 'In flight: '}
                  {plain(f.inFlight.what)}
                  {f.inFlight.where && !waitsOnOwner(f.inFlight) ? ` (${plain(f.inFlight.where).toLowerCase()})` : ''}.
                </p>
              )}
              {f.owner?.length ? <p className={p.cardWho}>Who: {who(f.owner)}</p> : null}
            </div>
          </li>
        ))}
      </ol>
      {watch.length > 0 && (
        <div className={p.watch}>
          <p className={p.watchTitle}>Also watching, not working on yet</p>
          <ul className="sb-unstyled">
            {watch.map((f) => (
              <li key={f.id}>
                <a href={`#search-group-${f.id}`} className={p.cardLink}>
                  {f.title}
                </a>
                {f.missedClicks != null ? ` · ≈${n(Math.round(f.missedClicks))} ${clicksWord(Math.round(f.missedClicks))} a month` : ''}
                {f.action ? <span className={p.watchAction}> {plain(f.action)}</span> : null} <GroupTags f={f} />
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className={s.caption}>
        {period
          ? `Missed clicks are a month’s worth: ${period}, scaled to 30 days. `
          : gs?.missedClicksPeriod
            ? `Missed clicks are a month’s worth, worked out from ${plain(gs.missedClicksPeriod)}. `
            : ''}
        {gs?.periodNote ? plain(gs.periodNote) : ''}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Every search, grouped and sortable                                  */
/* ------------------------------------------------------------------ */

function Rows({ rows, month }: { rows: Keyword[]; month: boolean }) {
  const showClicks = rows.some((k) => clicks(k) != null);
  const showRate = rows.some((k) => rate(k) != null);
  const showMissed = rows.some((k) => k.priority?.missedClicks != null);
  const showAction = rows.some((k) => k.priority?.action);
  const per = month ? ' a month' : '';
  return (
    <div className={p.scroll}>
      <table className={`${s.table} ${p.table}`}>
        <thead>
          <tr>
            <th scope="col">Search</th>
            <th scope="col">Salon</th>
            <th scope="col">Position now</th>
            <th scope="col">Times shown{per}</th>
            {showClicks && <th scope="col">Clicks{per}</th>}
            {showRate && <th scope="col">Click rate</th>}
            {showMissed && <th scope="col">Missed a month</th>}
            {showAction && <th scope="col">What to do</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((k) => {
            const sh = shown(k);
            const cl = clicks(k);
            const r = rate(k);
            return (
              <tr key={`${k.salon}|${k.keyword}`}>
                <th scope="row" className={p.searchCell}>
                  {k.keyword}
                </th>
                <td>{salon(k.salon)}</td>
                <td className={p.numCell}>
                  <Position k={k} />
                </td>
                <td className={p.numCell}>{sh != null ? n(sh) : '—'}</td>
                {showClicks && <td className={p.numCell}>{cl != null ? n(cl) : '—'}</td>}
                {showRate && <td className={p.numCell}>{r != null ? `${num(r)}%` : '—'}</td>}
                {showMissed && <td className={p.numCell}>{k.priority?.missedClicks != null ? `≈${n(Math.round(k.priority.missedClicks))}` : '—'}</td>}
                {showAction && <td className={p.actionCell}>{k.priority?.action ? plain(k.priority.action) : ''}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function SearchPriorityTable({ data = defaultReport }: Props) {
  const gs = data?.googleSearch;
  const rows = (gs?.queries?.length ? gs.queries : data?.keywords) ?? [];
  const hasPriority = rows.some((k) => k.priority);
  const [sort, setSort] = useState<SortKey>(hasPriority ? 'priority' : 'impressions');
  if (!data || !rows.length) return <NoData what="Every search, in priority order" />;
  const month = rows.some((k) => k.impressionsMonth != null);
  const by = sorter(sort);
  const focus = [...(gs?.focusList ?? [])].sort((a, b) => a.rank - b.rank);
  const watch = [...(gs?.watchList ?? [])].sort((a, b) => a.rank - b.rank);
  const known = [...focus, ...watch];

  // Groups in focus order, then the ones we’re watching, then any other group, then “not worth chasing” last.
  const groupIds = hasPriority ? [...new Set(rows.map((k) => k.priority?.group ?? 'other'))] : [];
  const ordered = [
    ...known.map((f) => f.id).filter((id) => groupIds.includes(id)),
    ...groupIds.filter((id) => id !== IGNORE && !known.some((f) => f.id === id)),
    ...(groupIds.includes(IGNORE) ? [IGNORE] : []),
  ];
  const group = (id: string) => known.find((f) => f.id === id);
  const title = (id: string) => (id === IGNORE ? 'Not worth chasing' : (group(id)?.title ?? (id === 'other' ? 'Everything else' : id)));
  const missed = (list: Keyword[]) => list.reduce((acc, k) => acc + (k.priority?.missedClicks ?? 0), 0);

  return (
    <div className={`${s.root} ${t.root}`}>
      <div className={p.toolbar}>
        <span id="search-sort-label" className={p.toolbarLabel}>
          Sort by
        </span>
        <div className={p.toggles} role="group" aria-labelledby="search-sort-label">
          {SORTS.map((o) => (
            <button
              key={o.key}
              type="button"
              aria-pressed={sort === o.key}
              disabled={(o.key === 'priority' && !hasPriority) || (o.key === 'clicks' && !rows.some((k) => clicks(k) != null))}
              onClick={() => setSort(o.key)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      {hasPriority ? (
        ordered.map((id) => {
          const list = rows.filter((k) => (k.priority?.group ?? 'other') === id).sort(by);
          const m = Math.round(missed(list));
          const g = group(id);
          const watching = watch.some((f) => f.id === id);
          return (
            <details key={id} id={`search-group-${id}`} className={`${p.group} ${id === IGNORE ? p.ignore : ''}`} open={id !== IGNORE}>
              <summary>
                <span className={p.groupTitle}>{title(id)}</span>
                <span className={p.groupMeta}>
                  {watching ? 'Watching · ' : ''}
                  {list.length} {list.length === 1 ? 'search' : 'searches'}
                  {id !== IGNORE && m > 0 ? ` · ${UPPER_BOUND.has(id) ? 'up to ' : ''}≈${n(m)} ${clicksWord(m)} a month missing` : ''}
                  {id === IGNORE ? ' · rival salons’ names and spam, left alone on purpose' : ''}
                </span>
                {g && <GroupTags f={g} />}
              </summary>
              <Rows rows={list} month={month} />
            </details>
          );
        })
      ) : (
        <>
          <p className={p.pending}>The priority order arrives with the next data file. Until then, searches are sorted by how often they were shown.</p>
          <Rows rows={[...rows].sort(by)} month={month} />
        </>
      )}
      <p className={p.method}>
        <strong>How priority is worked out.</strong> {plain(gs?.priorityMethod ?? DEFAULT_METHOD)}
        {gs?.goodCtrByPosition ? (
          <>
            {' '}
            A good click rate here is{' '}
            {Object.entries(gs.goodCtrByPosition)
              .slice(0, 5)
              .map(([pos, pct]) => `${pct}% at position ${pos}`)
              .join(', ')}
            , and lower further down.
          </>
        ) : null}
        {gs?.rowRule ? ` The table lists ${plain(gs.rowRule).replace(/^Searches/, 'searches')}` : ''}
        {gs?.checkedOn ? ` Checked ${day(gs.checkedOn)}.` : ''}
      </p>
      {gs?.corrections?.length ? (
        <details className={p.corrections}>
          <summary>What changed from the first proposal</summary>
          <ul>
            {gs.corrections.map((c) => (
              <li key={c}>{plain(c)}</li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

/** The two together, for the Google Search page. */
export function SearchPriority({ data = defaultReport }: Props) {
  return (
    <>
      <FocusOnThese data={data} />
      <SearchPriorityTable data={data} />
    </>
  );
}

export type { FocusGroup };
