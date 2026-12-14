/**
 * The deeper sections of the SEO report (Dec 14, 2026), from the SEO check's data file:
 * - ServicePagesBlock (servicePages): every service page, and whether Google shows it and people click it.
 * - ClickSourcesBlock (clickSources): the page people were on before the booking page, and where Call taps happen.
 * - VisitFlow (sankey): how visits move from where they came from, to the first page, to a booking step.
 * - PageHealthBlock (pageHealth): which pages work and which need help, speed, indexing and what to do next.
 * - RealQuestionsBlock (realQuestions): the long questions people type into Google before they find us.
 *
 * Shares and rates only. The public data file holds no counts of visits, taps or calls; Search Console
 * figures (times shown, clicks, positions) are public. Every sentence from the file goes through scrub().
 */
import { useMemo, useState, type ReactNode } from 'react';
import { Figure, NoData } from './charts';
import { scrub } from './bookcall';
import { report as defaultReport, type FlowLink, type FlowNode, type SeoReport, type ServicePageRow, type ServicePageStatus } from './data';
import s from './report.module.css';
import d from './depth.module.css';

type Props = { data?: SeoReport | null };
const useData = (data: SeoReport | null | undefined) => (data === undefined ? defaultReport : data);

const SITE = 'https://www.merakispainc.com';
const pct = (n: number | null | undefined, digits = 0) => (n == null ? '–' : `${n.toFixed(digits)}%`);
const num = (n: number | null | undefined, digits = 0) => (n == null ? '–' : n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits }));
/** "2026-12-11/2026-12-13" → "Dec 11–13". */
const windowText = (w?: string) => {
  const m = w?.match(/^(\d{4})-(\d{2})-(\d{2})\/(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return w ?? '';
  const month = (x: string) => new Date(`2026-${x}-15T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
  return m[2] === m[5] ? `${month(m[2])} ${+m[3]}–${+m[6]}` : `${month(m[2])} ${+m[3]} – ${month(m[5])} ${+m[6]}`;
};
/** Sentences written for the team, not the owner. */
const forTheTeam = (sentence: string) => /\bDesign may\b|\bvariant\b/i.test(sentence);
const ownerText = (text?: string | null) =>
  scrub(text)
    .replace(/\s*\(gbp-[a-z-]+\)/g, '')
    .replace(/\bthe source_button custom dimension\b/g, 'a Google Analytics setting that records which button was tapped')
    .replace(/\bcustom dimension\b/g, 'Google Analytics setting')
    .split(/(?<=[.!?])\s+(?=[A-Z“"])/)
    .filter((x) => !forTheTeam(x))
    .join(' ');
/** Links a single site path; anything else (“Homepage and both salon pages”) stays plain text. */
const pageLink = (path: string, label?: ReactNode) =>
  /^\/\S*$/.test(path) ? (
    <a href={SITE + path} target="_blank" rel="noopener noreferrer">
      {label ?? path}
    </a>
  ) : (
    <>{label ?? path}</>
  );

/** One labelled share bar. */
function ShareBars({ rows, label }: { rows: [string, number][]; label: string }) {
  const max = Math.max(...rows.map(([, v]) => v), 1);
  return (
    <ul className={d.bars} aria-label={label}>
      {rows.map(([name, v]) => (
        <li key={name}>
          <span className={d.barLabel}>{name}</span>
          <span className={d.barTrack} aria-hidden="true">
            <span className={d.barFill} style={{ width: `${(v / max) * 100}%` }} />
          </span>
          <span className={d.barValue}>{pct(v)}</span>
        </li>
      ))}
    </ul>
  );
}

/* ——— D1. Service pages ——— */

const STATUS_ORDER: ServicePageStatus[] = ['Getting visits', 'Shown but not clicked', 'Not found yet'];
const STATUS_CLASS: Record<ServicePageStatus, string> = { 'Getting visits': d.good, 'Shown but not clicked': d.warn, 'Not found yet': d.none };

export function ServicePagesBlock({ data }: Props) {
  const sp = useData(data)?.servicePages;
  const [show, setShow] = useState<ServicePageStatus | 'all'>('all');
  if (!sp) return <NoData what="Service pages" />;
  const byPath = new Map(sp.pages.map((p) => [p.path, p]));
  const rows = sp.pages
    .filter((p) => show === 'all' || p.status === show)
    .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || (b.gsc?.impressions ?? 0) - (a.gsc?.impressions ?? 0));
  const [lead, ...more] = (sp.takeaways ?? []).map(ownerText).filter(Boolean);
  return (
    <div className={`${s.root} ${d.root}`}>
      <Figure title={`Service pages in Google, ${windowText(sp.window)}`} takeaway={lead}>
        <div className={s.cards}>
          {STATUS_ORDER.map((k) => (
            <div key={k} className={s.card}>
              <span className={s.cardMetric}>
                <span className={`${d.dot} ${STATUS_CLASS[k]}`} aria-hidden="true" /> {k}
              </span>
              <strong style={{ fontSize: '1.6rem' }}>{sp.statusCounts?.[k] ?? sp.pages.filter((p) => p.status === k).length}</strong>
              <span className={s.cardNote}>{scrub(sp.statusRules?.[k])}</span>
            </div>
          ))}
        </div>
        {more.length > 0 && (
          <ul className={d.notes}>
            {more.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </Figure>

      {sp.top3ToImprove?.length ? (
        <Figure title="Three service pages to improve first">
          <ol className={d.steps}>
            {sp.top3ToImprove.map((t) => (
              <li key={t.path}>
                <strong>{pageLink(t.path, byPath.get(t.path)?.name ?? t.path)}</strong>
                <p>{ownerText(t.why)}</p>
                <p>
                  <strong>What to do:</strong> {ownerText(t.do)}
                </p>
                <p className={d.meta}>
                  Who: {scrub(t.owner)}
                  {t.measure ? ` · How we’ll know: ${ownerText(t.measure)}` : ''}
                </p>
              </li>
            ))}
          </ol>
        </Figure>
      ) : null}

      <details className={s.details}>
        <summary>All {sp.pages.length} service pages</summary>
        <div className={d.filters} role="group" aria-label="Show service pages">
          {(['all', ...STATUS_ORDER] as const).map((k) => (
            <button key={k} type="button" aria-pressed={show === k} className={d.filter} onClick={() => setShow(k)}>
              {k === 'all' ? 'All' : k}
            </button>
          ))}
        </div>
        <div className={d.scroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Page</th>
                <th scope="col">Status</th>
                <th scope="col">Times shown</th>
                <th scope="col">Clicks</th>
                <th scope="col">Average position</th>
                <th scope="col">Sends people to booking</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p: ServicePageRow) => (
                <tr key={p.path}>
                  <th scope="row">
                    {pageLink(p.path, p.name)}
                    {p.note ? <span className={d.rowNote}>{ownerText(p.note)}</span> : null}
                  </th>
                  <td>
                    <span className={`${d.dot} ${STATUS_CLASS[p.status]}`} aria-hidden="true" /> {p.status}
                  </td>
                  <td>{num(p.gsc?.impressions)}</td>
                  <td>{num(p.gsc?.clicks)}</td>
                  <td>{p.gsc?.impressions ? num(p.gsc.position, 1) : '–'}</td>
                  <td>{p.toBook?.sentToBook ? 'Yes' : 'Not yet'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.caption}>
          Times shown, clicks and positions are from Search Console, {windowText(sp.window)}. “Sends people to booking” means at least one visit went from the page to the booking
          page.
        </p>
      </details>
    </div>
  );
}

/* ——— D2. Where Book and Call taps come from ——— */

export function ClickSourcesBlock({ data }: Props) {
  const cs = useData(data)?.clickSources;
  if (!cs) return <NoData what="Where Book and Call taps come from" />;
  const sorted = (o: Record<string, { share: number }>) =>
    Object.entries(o)
      .map(([k, v]) => [k, v.share] as [string, number])
      .sort((a, b) => b[1] - a[1]);
  const takeaways = (cs.takeaways ?? []).map(ownerText).filter(Boolean);
  // The data file's note names a Google Analytics setting; the owner only needs what it will show.
  const soon = cs.comingSoon
    ? /source_button|custom dimension/i.test(cs.comingSoon)
      ? 'One more Google Analytics setting will show exactly which button was tapped, and make the service-page share exact instead of estimated from the page before.'
      : ownerText(cs.comingSoon)
    : '';
  return (
    <div className={`${s.root} ${d.root}`}>
      <Figure title={`The page before the booking page, ${windowText(cs.window)}`} takeaway={takeaways[0]} caption={ownerText(cs.book.what)}>
        <ShareBars rows={sorted(cs.book.totals)} label="Share of visits to the booking page, by the page before it" />
        {takeaways.length > 1 && (
          <ul className={d.notes}>
            {takeaways.slice(1, 3).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </Figure>
      <Figure title={`Where Call taps happen, ${windowText(cs.window)}`} takeaway={takeaways[3]} caption={ownerText(cs.calls.what)}>
        <ShareBars rows={sorted(cs.calls.totals)} label="Share of Call taps, by page" />
      </Figure>
      {soon && <p className={d.meta}>Coming next: {soon.charAt(0).toLowerCase() + soon.slice(1)}</p>}
      {cs.caveats?.length ? (
        <details className={s.details}>
          <summary>How to read these</summary>
          <ul className={d.notes}>
            {cs.caveats.map((c) => (
              <li key={c}>{ownerText(c)}</li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

/* ——— D3. The visit flow (a Sankey diagram) ——— */

const W = 960;
const H = 470;
const NODE_W = 12;
const PAD = { top: 26, right: 230, bottom: 12, left: 8 };
const GAP = 10;
const STAGES = ['Where they came from', 'First page', 'Next step', 'Salon chosen'];
const shortLabel = (label: string) => label.replace(/\s*\(.*\)$/, '').replace(/^Left the booking page without choosing$/, 'Left without choosing');
/** Links are colored by what they lead to: booking (blue), a call (orange), leaving (grey); flows into a first page stay neutral. */
const linkTone = (target: string) =>
  target === 'st_book' || target === 'bk_lf' || target === 'bk_nb'
    ? d.toBook
    : target === 'st_call'
      ? d.toCall
      : target === 'st_left' || target === 'bk_left'
        ? d.toLeft
        : d.toPage;

type Placed = FlowNode & { x: number; y: number; h: number; value: number };

function layout(nodes: FlowNode[], links: FlowLink[]) {
  const stages = [...new Set(nodes.map((n) => n.stage))].sort((a, b) => a - b);
  const value = (id: string) =>
    Math.max(
      links.filter((l) => l.target === id).reduce((t, l) => t + l.value, 0),
      links.filter((l) => l.source === id).reduce((t, l) => t + l.value, 0),
    );
  const columns = stages.map((st) => nodes.filter((n) => n.stage === st));
  const innerH = H - PAD.top - PAD.bottom;
  const k = Math.min(
    ...columns.map(
      (col) =>
        (innerH - GAP * (col.length - 1)) /
        Math.max(
          col.reduce((t, n) => t + value(n.id), 0),
          1,
        ),
    ),
  );
  const colX = (i: number) => PAD.left + (i * (W - PAD.left - PAD.right - NODE_W)) / Math.max(stages.length - 1, 1);
  const placed = new Map<string, Placed>();
  columns.forEach((col, i) => {
    let y = PAD.top;
    col.forEach((n) => {
      const h = Math.max(value(n.id) * k, 1);
      placed.set(n.id, { ...n, x: colX(i), y, h, value: value(n.id) });
      y += h + GAP;
    });
  });
  // Stack each node's links in the order of the nodes they connect to, so bands don't cross at the node.
  const outY = new Map<string, number>();
  const inY = new Map<string, number>();
  const ordered = [...links].sort((a, b) => placed.get(a.source)!.y - placed.get(b.source)!.y || placed.get(a.target)!.y - placed.get(b.target)!.y);
  const bands = ordered
    .filter((l) => placed.has(l.source) && placed.has(l.target))
    .sort((a, b) => placed.get(a.target)!.y - placed.get(b.target)!.y)
    .map((l) => {
      const src = placed.get(l.source)!;
      const tgt = placed.get(l.target)!;
      const w = Math.max(l.value * k, 0.75);
      const y0 = (outY.get(l.source) ?? src.y) + w / 2;
      outY.set(l.source, (outY.get(l.source) ?? src.y) + w);
      return { l, src, tgt, w, y0 };
    })
    .sort((a, b) => a.src.y - b.src.y)
    .map((b) => {
      const y1 = (inY.get(b.l.target) ?? b.tgt.y) + b.w / 2;
      inY.set(b.l.target, (inY.get(b.l.target) ?? b.tgt.y) + b.w);
      return { ...b, y1 };
    });
  return { placed: [...placed.values()], bands, stages, colX };
}

export function VisitFlow({ data }: Props) {
  const flow = useData(data)?.sankey;
  const full = flow?.variants?.fullDays;
  const [view, setView] = useState<'full' | 'launch'>('full');
  const chosen = view === 'full' && full ? full : flow;
  const shape = useMemo(() => (chosen ? layout(chosen.nodes, chosen.links) : null), [chosen]);
  if (!flow || !chosen || !shape) return <NoData what="How visits flow to a booking" />;
  const label = (id: string) => shortLabel(chosen.nodes.find((n) => n.id === id)?.label ?? id);
  const total = (stage: number) => shape.placed.filter((n) => n.stage === stage).reduce((t, n) => t + n.value, 0);
  const bookShare = shape.placed.find((n) => n.id === 'st_book')?.value ?? 0;
  const callShare = shape.placed.find((n) => n.id === 'st_call')?.value ?? 0;
  const caveat = ownerText(flow.caveat);
  return (
    <div className={`${s.root} ${d.root}`}>
      <Figure
        title={`How visits flow to a booking, ${windowText(chosen.window)}`}
        takeaway={`About ${Math.round(bookShare)}% of visits reach the booking page and about ${Math.round(callShare)}% end in a tap to call. The rest leave without a booking step.`}
        caption={
          <>
            Each band’s width is its share of all visits in these days. Blue leads to the booking page, orange to a call, grey to leaving.
            {view === 'launch' && caveat ? ` ${caveat}` : ''}
          </>
        }
      >
        {full && (
          <div className={d.filters} role="group" aria-label="Which days">
            <button type="button" className={d.filter} aria-pressed={view === 'full'} onClick={() => setView('full')}>
              Full days on the new site ({windowText(full.window)})
            </button>
            <button type="button" className={d.filter} aria-pressed={view === 'launch'} onClick={() => setView('launch')}>
              Since launch ({windowText(flow.window)})
            </button>
          </div>
        )}
        <p className={d.swipeHint}>Swipe sideways to see the whole flow.</p>
        <div className={d.scroll}>
          <svg
            className={d.flow}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Visit flow, ${windowText(chosen.window)}: about ${Math.round(bookShare)}% of visits reach the booking page and ${Math.round(callShare)}% tap to call. The table below lists every band.`}
          >
            {shape.stages.map((st, i) => (
              <text key={st} className={d.stage} x={shape.colX(i)} y={14}>
                {STAGES[i] ?? `Step ${st}`}
              </text>
            ))}
            {shape.bands.map(({ l, src, tgt, w, y0, y1 }) => {
              const x0 = src.x + NODE_W;
              const x1 = tgt.x;
              const mid = (x0 + x1) / 2;
              return (
                <path key={`${l.source}-${l.target}`} className={`${d.band} ${linkTone(l.target)}`} d={`M${x0},${y0} C${mid},${y0} ${mid},${y1} ${x1},${y1}`} strokeWidth={w}>
                  <title>{`${label(l.source)} → ${label(l.target)}: ${pct(l.value, 1)} of visits`}</title>
                </path>
              );
            })}
            {shape.placed.map((n) => (
              <g key={n.id}>
                <rect className={d.node} x={n.x} y={n.y} width={NODE_W} height={n.h} rx={2}>
                  <title>{`${n.label}: ${pct(n.value, 1)} of visits`}</title>
                </rect>
                {n.value >= 1.5 && (
                  <text className={d.nodeLabel} x={n.x + NODE_W + 6} y={n.y + n.h / 2} dominantBaseline="middle">
                    {shortLabel(n.label)} <tspan className={d.nodeValue}>{pct(n.value)}</tspan>
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>
        <details className={s.details}>
          <summary>The flow as a table</summary>
          <div className={d.scroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">From</th>
                  <th scope="col">To</th>
                  <th scope="col">Share of all visits</th>
                </tr>
              </thead>
              <tbody>
                {[...chosen.links]
                  .sort((a, b) => (chosen.nodes.find((n) => n.id === a.source)?.stage ?? 0) - (chosen.nodes.find((n) => n.id === b.source)?.stage ?? 0) || b.value - a.value)
                  .map((l) => (
                    <tr key={`${l.source}-${l.target}`}>
                      <td>{chosen.nodes.find((n) => n.id === l.source)?.label}</td>
                      <td>{chosen.nodes.find((n) => n.id === l.target)?.label}</td>
                      <td>{pct(l.value, 1)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <p className={s.caption}>
            Small bands under 1.5% have no label on the chart; they are all here. Stage totals: {shape.stages.map((st, i) => `${STAGES[i]} ${pct(total(st))}`).join(', ')}.
          </p>
        </details>
      </Figure>
    </div>
  );
}

/* ——— E1. Page health ——— */

export function PageHealthBlock({ data }: Props) {
  const ph = useData(data)?.pageHealth;
  if (!ph) return <NoData what="Page health" />;
  const cwv = ph.technical?.coreWebVitals;
  const home = cwv?.field?.home;
  const lab = Object.entries(cwv?.lab ?? {});
  const main = ph.landingPages.filter((p) => p.page.startsWith('/') && (p.sessionShare ?? 0) >= 1);
  const ms = (v: unknown) => (typeof v === 'number' ? `${(v / 1000).toFixed(1)} s` : '–');
  // real: false marks brand sitelinks that need no action.
  const ctr = (ph.ctrOpportunities?.pages ?? []).filter((p) => p.real !== false);
  const skipped = (ph.ctrOpportunities?.pages.length ?? 0) - ctr.length;
  const answered = (status?: string) => !!status && /^answered\b/i.test(status);
  return (
    <div className={`${s.root} ${d.root}`}>
      <Figure title={`The site at a glance, ${windowText(ph.window)}`} caption={ownerText(ph.whyThisWindow)}>
        <div className={s.cards}>
          {home && (
            <div className={s.card}>
              <span className={s.cardMetric}>Speed for real visitors (home page)</span>
              <strong style={{ fontSize: '1.6rem' }}>{scrub(String(home.verdict ?? ''))}</strong>
              <span className={s.cardNote}>Main content shows in {ms(home.LCP_p75_ms)} for most visitors. Under 2.5 s is good.</span>
            </div>
          )}
          {ph.siteWide?.engagementRate != null && (
            <div className={s.card}>
              <span className={s.cardMetric}>Visits that engage</span>
              <strong style={{ fontSize: '1.6rem' }}>{pct(ph.siteWide.engagementRate)}</strong>
              <span className={s.cardNote}>Stayed 10 seconds or more, saw a second page, or tapped Book or Call.</span>
            </div>
          )}
          {ph.siteWide?.device?.mobile != null && (
            <div className={s.card}>
              <span className={s.cardMetric}>Visits on a phone</span>
              <strong style={{ fontSize: '1.6rem' }}>{pct(ph.siteWide.device.mobile)}</strong>
              <span className={s.cardNote}>
                Desktop {pct(ph.siteWide.device.desktop)}, tablet {pct(ph.siteWide.device.tablet)}.
              </span>
            </div>
          )}
          {ph.siteWide?.newVsReturning?.new != null && (
            <div className={s.card}>
              <span className={s.cardMetric}>New visitors</span>
              <strong style={{ fontSize: '1.6rem' }}>{pct(ph.siteWide.newVsReturning.new)}</strong>
              <span className={s.cardNote}>Returning {pct(ph.siteWide.newVsReturning.returning)}; the rest can’t be told apart.</span>
            </div>
          )}
        </div>
      </Figure>

      <Figure
        title="Where visits start, and what happens next"
        caption="Only pages where at least 1% of visits start. Search position is the page’s average in Google over the same days."
      >
        <div className={d.scroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">First page</th>
                <th scope="col">Share of visits</th>
                <th scope="col">Left quickly</th>
                <th scope="col">Time spent</th>
                <th scope="col">Reached booking</th>
                <th scope="col">Tapped to call</th>
                <th scope="col">Search position</th>
              </tr>
            </thead>
            <tbody>
              {main.map((p) => (
                <tr key={p.page}>
                  <th scope="row">{pageLink(p.page)}</th>
                  <td>{pct(p.sessionShare, 1)}</td>
                  <td>{pct(p.bounceRate)}</td>
                  <td>{p.avgEngagedSeconds == null ? '–' : `${Math.round(p.avgEngagedSeconds)} s`}</td>
                  <td>{pct(p.bookPageReachRate)}</td>
                  <td>{pct(p.callRate, 1)}</td>
                  <td>{p.gsc?.impressions ? num(p.gsc.position, 1) : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Figure>

      {ph.worstPerformers?.length ? (
        <Figure title="Pages that need help">
          <ul className={d.steps}>
            {ph.worstPerformers.map((w) => (
              <li key={w.page}>
                <strong>{pageLink(w.page)}</strong>
                {w.bounceRate != null && <span className={d.meta}> · {pct(w.bounceRate)} left quickly</span>}
                <p>{ownerText(w.explain)}</p>
              </li>
            ))}
          </ul>
        </Figure>
      ) : null}

      {ctr.length ? (
        <Figure
          title="Shown in Google, rarely clicked"
          takeaway={ownerText(ph.ctrOpportunities?.what)}
          caption={skipped ? `Left out: ${skipped} brand sitelink ${skipped === 1 ? 'row' : 'rows'}, where the salon result rightly gets the click.` : undefined}
        >
          <div className={d.scroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">Page</th>
                  <th scope="col">Times shown</th>
                  <th scope="col">Clicks</th>
                  <th scope="col">Position</th>
                  <th scope="col">What to do</th>
                </tr>
              </thead>
              <tbody>
                {ctr.map((p) => (
                  <tr key={p.page}>
                    <th scope="row">{pageLink(p.page)}</th>
                    <td>{num(p.impressions)}</td>
                    <td>{num(p.clicks)}</td>
                    <td>{num(p.position, 1)}</td>
                    <td>
                      {ownerText(p.action)}
                      <span className={d.rowNote}>Who: {scrub(p.owner)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Figure>
      ) : null}

      {lab.length > 0 && (
        <Figure
          title="Speed test, page by page"
          takeaway={ownerText(cwv?.takeaway)}
          caption={`Google’s PageSpeed test on a phone, scored out of 100. A lab test, so it can differ from real visits. ${ownerText(typeof home?.note === 'string' ? home.note : '')}`.trim()}
        >
          <ul className={d.speed}>
            {lab.map(([page, r]) => (
              <li key={page}>
                <span>{pageLink(page)}</span>
                <strong>{r.score}</strong>
                <span className={d.meta}>{r.LCP ? `main content in ${r.LCP}` : ''}</span>
              </li>
            ))}
          </ul>
        </Figure>
      )}

      {ph.technical?.indexing && (
        <Figure title="Is Google reading the new pages?">
          <p>{ownerText(ph.technical.indexing.newPages)}</p>
          {ph.technical.indexing.notIndexedYet?.map((n) => (
            <p key={n.url}>
              <strong>{pageLink(n.url)}</strong>: {ownerText(n.state)}. {ownerText(n.action)}
            </p>
          ))}
        </Figure>
      )}

      {ph.optimizeNext?.length ? (
        <Figure title="What to do next, in order">
          <ol className={d.steps}>
            {ph.optimizeNext.map((o) => (
              <li key={o.rank}>
                {/* The first sentence is the step; the rest is the team's working detail. */}
                <strong>{ownerText(o.do).split(/(?<=[.!?])\s+(?=[A-Z])/)[0]}</strong>
                <p>{ownerText(o.effect)}</p>
                <p className={d.meta}>
                  Who: {ownerText(o.owner)} · Check: {ownerText(o.check)}
                </p>
              </li>
            ))}
          </ol>
        </Figure>
      ) : null}

      {ph.questions?.length ? (
        <details className={s.details}>
          <summary>Questions the numbers can and can’t answer ({ph.questions.length})</summary>
          <dl className={d.qa}>
            {ph.questions.map((q) => (
              <div key={q.q}>
                <dt>
                  {q.q} <span className={`${d.pill} ${answered(q.status) ? d.good : d.none}`}>{scrub(q.status).replace(/^./, (c) => c.toUpperCase())}</span>
                </dt>
                <dd>
                  {ownerText(q.answer)}
                  {q.need ? ` What would answer it: ${ownerText(q.need)}` : ''}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      ) : null}

      {ph.definitions && (
        <details className={s.details}>
          <summary>What the columns mean</summary>
          <dl className={d.qa}>
            {[
              ['Left quickly', ph.definitions.bounceRate],
              ['Time spent', ph.definitions.avgEngagedSeconds],
              ['Reached booking', ph.definitions.bookPageReachRate],
              ['Tapped to call', ph.definitions.callRate],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{scrub(v)}</dd>
                </div>
              ))}
          </dl>
        </details>
      )}
    </div>
  );
}

/* ——— E2. Real questions ——— */

export function RealQuestionsBlock({ data }: Props) {
  const rq = useData(data)?.realQuestions;
  if (!rq) return <NoData what="Real questions" />;
  const long = rq.lists?.eightPlusWords ?? [];
  const asked = rq.lists?.questionWords ?? [];
  const credit = rq.method?.credit?.replace(/,?\s*saved in.*$/i, '').replace(/\s*\(@[^)]+\)/g, '');
  return (
    <div className={`${s.root} ${d.root}`}>
      <Figure
        title="The questions people type before they find us"
        takeaway={ownerText(rq.headline)}
        caption={rq.method?.dateRange ? `Search Console, ${windowText(rq.method.dateRange.replace(' to ', '/'))}.` : undefined}
      >
        {rq.counts && (
          <div className={s.cards}>
            <div className={s.card}>
              <span className={s.cardMetric}>Different searches</span>
              <strong style={{ fontSize: '1.6rem' }}>{num(rq.counts.distinctQueries)}</strong>
              <span className={s.cardNote}>That showed the site at least once.</span>
            </div>
            <div className={s.card}>
              <span className={s.cardMetric}>8 words or more</span>
              <strong style={{ fontSize: '1.6rem' }}>{num(rq.counts.eightPlusWords)}</strong>
              <span className={s.cardNote}>Long searches are usually full questions.</span>
            </div>
            <div className={s.card}>
              <span className={s.cardMetric}>Start with a question word</span>
              <strong style={{ fontSize: '1.6rem' }}>{num(rq.counts.questionWordQueries)}</strong>
              <span className={s.cardNote}>How, what, when, can, do…</span>
            </div>
          </div>
        )}
        <ol className={d.steps}>
          {rq.themes.map((t) => (
            <li key={t.id}>
              <strong>{t.title}</strong>
              <span className={d.meta}>
                {' '}
                · {t.queryCount} {t.queryCount === 1 ? 'search' : 'searches'}, shown {num(t.impressions)} times
              </span>
              <p>{ownerText(t.plainSummary)}</p>
              {t.status && (
                <p className={d.meta}>
                  Where it stands: {ownerText(t.status)}
                  {t.pageToAnswer ? <> · Answered on {pageLink(t.pageToAnswer)}</> : null}
                </p>
              )}
            </li>
          ))}
        </ol>
      </Figure>
      {(long.length > 0 || asked.length > 0) && (
        <details className={s.details}>
          <summary>The searches, word for word ({long.length + asked.length})</summary>
          {[
            ['8 words or more', long],
            ['Starting with a question word', asked],
          ].map(([title, list]) =>
            (list as typeof long).length ? (
              <div key={title as string} className={d.scroll}>
                <table className={s.table}>
                  <caption className={d.tableTitle}>{title as string}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Search</th>
                      <th scope="col">Times shown</th>
                      <th scope="col">Clicks</th>
                      <th scope="col">Our page that showed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(list as typeof long).map((r) => (
                      <tr key={r.query}>
                        <th scope="row">{r.query}</th>
                        <td>{num(r.impressions)}</td>
                        <td>{num(r.clicks)}</td>
                        <td>{r.bestPage ? pageLink(r.bestPage) : '–'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null,
          )}
        </details>
      )}
      {rq.notForUs?.length ? (
        <details className={s.details}>
          <summary>Searches we leave alone ({rq.notForUs.length})</summary>
          <ul className={d.notes}>
            {rq.notForUs.map((n) => (
              <li key={n.query}>
                “{n.query}”: {ownerText(n.why)}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
      <details className={s.details}>
        <summary>How this list is made</summary>
        <p>{ownerText(rq.method?.idea)}</p>
        {credit && <p className={d.meta}>{scrub(credit)}</p>}
        <ul className={d.notes}>
          {(rq.caveats ?? []).map((c) => (
            <li key={c}>{ownerText(c)}</li>
          ))}
        </ul>
        {rq.measure && <p className={d.meta}>How we’ll know: {ownerText(rq.measure)}</p>}
      </details>
    </div>
  );
}
