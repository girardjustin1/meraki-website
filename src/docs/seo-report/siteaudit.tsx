import { useMemo, useState, type KeyboardEvent } from 'react';
import { NoData } from './charts';
import {
  NEEDS_ANSWER,
  day,
  moving,
  ownerName,
  waitsOnOwner,
  plain,
  report as defaultReport,
  type AuditArea,
  type AuditOpportunity,
  type CompetitorSiteAudit,
  type OpportunitySet,
  type Quadrant,
  type SeoReport,
} from './data';
import { AnswerTop } from './answertop';
import a from './siteaudit.module.css';
import s from './report.module.css';

/**
 * Competitor websites vs ours (Dec 14, 2026): what two rivals' sites do well
 * and badly, and one 80/20 list of changes to OUR site, drawn as impact vs
 * effort. Competitor links are for this internal library only: nofollow, and
 * never linked from the public site.
 */

type Props = { data?: SeoReport | null };

/**
 * The 80/20 chart and list take any set of opportunities: competitor websites
 * (the default), the question themes, or one page's proposed solutions.
 * `prefix` keeps list item ids apart when two sets share a page.
 */
type SetProps = Props & { set?: OpportunitySet | null; prefix?: string; title?: string; caption?: string };
const pickSet = (data: SeoReport | null | undefined, set: OpportunitySet | null | undefined): OpportunitySet | null =>
  set !== undefined ? set : (data?.competitorSiteAudit ?? null);
const SITE = 'https://www.merakispainc.com';

const AREA: Record<AuditArea, { name: string; color: string }> = {
  content: { name: 'Content', color: 'var(--area-content)' },
  site: { name: 'Site and booking', color: 'var(--area-site)' },
  seo: { name: 'SEO', color: 'var(--area-seo)' },
  gbp: { name: 'Google profile', color: 'var(--area-gbp)' },
  ads: { name: 'Google Ads', color: 'var(--area-ads)' },
};

const QUADRANTS: { key: Quadrant; plural: string; hint: string }[] = [
  { key: 'quick win', plural: 'Quick wins', hint: 'More impact, less effort: do these first.' },
  { key: 'big bet', plural: 'Big bets', hint: 'More impact, more effort: plan them.' },
  { key: 'fill-in', plural: 'Fill-ins', hint: 'Less impact, little effort: do them when there’s a gap.' },
  { key: 'skip', plural: 'Skip for now', hint: 'Little to gain for now.' },
];
const quadrantName = (q: Quadrant) =>
  QUADRANTS.find((x) => x.key === q)
    ?.plural.replace(/s$/, '')
    .replace('Skip for now', 'Skip') ?? q;

const owners = (list: string[]) => list.map(ownerName).join(', ');
const pct = (n: number) => `${Math.round(n)}%`;
const RIVAL_LINK = { target: '_blank', rel: 'noopener noreferrer nofollow' } as const;

function AreaChip({ area }: { area: AuditArea }) {
  return (
    <span className={a.chip}>
      <span className={a.chipDot} style={{ background: AREA[area].color }} aria-hidden="true" />
      {AREA[area].name}
    </span>
  );
}

/** One line on in-flight work; work parked on the owner's answer says so instead. */
function InFlightLine({ f }: { f: NonNullable<AuditOpportunity['inFlight']> }) {
  return waitsOnOwner(f) ? (
    <p>
      <strong>{NEEDS_ANSWER}:</strong> {plain(f.what)}
    </p>
  ) : (
    <p>
      <strong>Already in flight:</strong> {plain(f.what)} ({plain(f.where)})
    </p>
  );
}

function InFlightChip({ item }: { item: AuditOpportunity }) {
  if (!item.inFlight) return null;
  if (waitsOnOwner(item.inFlight)) return <span className={`${a.chip} ${a.waitChip}`}>{NEEDS_ANSWER}</span>;
  return (
    <span className={`${a.chip} ${a.inFlight}`}>
      <span aria-hidden="true">↻</span>
      Already in flight
    </span>
  );
}

function audit(data: SeoReport | null | undefined): CompetitorSiteAudit | null {
  return data?.competitorSiteAudit ?? null;
}

/** Scroll the priority list to an item and mark it for a moment. */
export function showInList(prefix: string, id: string) {
  const el = document.getElementById(`${prefix}-item-${id}`);
  if (!el) return;
  // The full list can sit in a closed “See the full list” box: open it first.
  const box = el.closest('details');
  if (box && !box.open) box.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add(a.highlight);
  window.setTimeout(() => el.classList.remove(a.highlight), 2000);
}

/* ------------------------------------------------------------------ */
/* Summary                                                             */
/* ------------------------------------------------------------------ */

export function SiteAuditSummary({ data = defaultReport }: Props) {
  const au = audit(data);
  if (!au) return <NoData what="Competitor websites" />;
  const c = au.counts;
  const shares = au.mapContext?.lynnfieldTop3SharePct;
  const names: Record<string, string> = { meraki: 'Meraki Spa Lynnfield (us)', elysian: 'Elysian Nail Bar', miniluxe: 'MiniLuxe Lynnfield' };
  return (
    <div className={`${s.root} ${a.root}`}>
      <AnswerTop name="Competitor websites" headline={au.headline} checkedOn={au.checkedOn} from="the public pages of each site" />
      <p>{plain(au.what)}</p>
      {c && (
        <div className={s.cards}>
          <div className={s.card}>
            <span className={s.cardMetric}>Changes found</span>
            <strong style={{ fontSize: '1.6rem' }}>{c.total}</strong>
            <span className={s.cardNote}>{QUADRANTS.map((q) => `${c.byQuadrant[q.key] ?? 0} ${q.plural.toLowerCase().replace('skip for now', 'to skip')}`).join(', ')}</span>
          </div>
          <div className={s.card}>
            <span className={s.cardMetric}>Already in flight</span>
            <strong style={{ fontSize: '1.6rem' }}>{c.inFlight}</strong>
            <span className={s.cardNote}>
              Started elsewhere, so tagged here rather than counted as new work. {c.new} are new.
              {c.needsYourAnswer ? ` ${c.needsYourAnswer} more ${c.needsYourAnswer === 1 ? 'waits' : 'wait'} on one answer from you (the grey “${NEEDS_ANSWER}” tag).` : ''}
            </span>
          </div>
        </div>
      )}
      {au.mapContext && (
        <div className={a.note}>
          <strong>A better website doesn’t win the map on its own.</strong> {plain(au.mapContext.text)}
          {shares && (
            <div className={a.scroll}>
              <table className={s.table}>
                <caption className={a.srOnly}>Share of the Lynnfield map where each salon is in the top 3, Nov 23 and Dec 14</caption>
                <thead>
                  <tr>
                    <th scope="col">Lynnfield map, top 3</th>
                    <th scope="col">Nail salon</th>
                    <th scope="col">Pedicure</th>
                    <th scope="col">Gel nails</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(shares).map(([id, v]) => (
                    <tr key={id}>
                      <th scope="row">{names[id] ?? id}</th>
                      {(['nailSalon', 'pedicure', 'gelNails'] as const).map((k) => (
                        <td key={k}>
                          {pct(v.nov23[k])} → <strong>{pct(v.dec14[k])}</strong>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className={s.caption}>Nov 23 → Dec 14, share of the 49 map points where each is in the top 3. Data from: {au.mapContext.source}.</p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Impact vs effort                                                    */
/* ------------------------------------------------------------------ */

const W = 720;
const H = 520;
const M = { left: 64, right: 16, top: 16, bottom: 58 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;
const DOT = 12;

export function ImpactEffortChart({ data = defaultReport, set, prefix = 'audit', title, caption }: SetProps) {
  const au = pickSet(data, set);
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const points = useMemo(() => {
    if (!au) return [];
    const { x, y } = au.chart;
    const sx = (v: number) => M.left + ((v - x.min) / (x.max - x.min)) * PW;
    const sy = (v: number) => M.top + ((y.max - v) / (y.max - y.min)) * PH;
    const byId = new Map(au.opportunities.map((o) => [o.id, o]));
    const withRank = au.chart.points
      .map((p) => ({ ...p, item: byId.get(p.id) }))
      .filter((p) => p.item)
      .sort((p, q) => p.item!.rank - q.item!.rank);
    // Same scores sit on one spot: spread them on a small circle so each can be seen and clicked.
    const groups = new Map<string, typeof withRank>();
    withRank.forEach((p) => groups.set(`${p.x},${p.y}`, [...(groups.get(`${p.x},${p.y}`) ?? []), p]));
    return withRank.map((p) => {
      const g = groups.get(`${p.x},${p.y}`)!;
      const n = g.length;
      const i = g.indexOf(p);
      const r = n === 1 ? 0 : n === 2 ? 14 : n <= 4 ? 19 : 23;
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return { ...p, inFlight: !!p.inFlight && !waitsOnOwner(p.item!.inFlight), item: p.item!, px: sx(p.x) + r * Math.cos(angle), py: sy(p.y) + r * Math.sin(angle) };
    });
  }, [au]);

  if (!au) return <NoData what="Impact and effort" />;
  const { x, y, dividers, quadrants } = au.chart;
  const sx = (v: number) => M.left + ((v - x.min) / (x.max - x.min)) * PW;
  const sy = (v: number) => M.top + ((y.max - v) / (y.max - y.min)) * PH;
  const dx = sx(dividers.x);
  const dy = sy(dividers.y);
  const ticks = [1, 2, 3, 4, 5];
  const tip = points.find((p) => p.id === hover);
  const chosen = points.find((p) => p.id === selected)?.item;
  const label = (q: Quadrant) => QUADRANTS.find((x) => x.key === q)?.plural ?? q;

  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelected(id);
    }
    if (e.key === 'Escape') setSelected(null);
  };

  return (
    <div className={`${s.root} ${a.root}`}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>{title ?? 'Each change to our site, by impact and effort'}</p>
          <p className={s.takeaway}>
            {`${au.opportunities.filter((o) => o.quadrant === 'quick win').length} of the ${au.opportunities.length} are quick wins: more impact for little effort. `}
            Point at a circle for the change, or click it (or tab to it and press Enter) for the detail.
          </p>
        </figcaption>
        <div className={a.legend}>
          {(Object.keys(AREA) as AuditArea[])
            .filter((k) => points.some((p) => p.area === k))
            .map((k) => (
              <span key={k}>
                <span className={a.swatch} style={{ background: AREA[k].color }} aria-hidden="true" />
                {AREA[k].name}
              </span>
            ))}
          <span>
            <span className={a.swatchHollow} aria-hidden="true" />
            Hollow: already in flight
          </span>
          {points.some((p) => p.judgment) && (
            <span>
              <span className={a.swatchJudgment} aria-hidden="true" />
              Dashed ring: placed in its group by judgment, not by its scores
            </span>
          )}
          <span>The number is the item’s place in the list below.</span>
        </div>
        <div className={a.chartWrap}>
          <svg className={a.chart} viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`Impact against effort for ${points.length} changes`}>
            <rect className={a.quadrantFillWin} x={M.left} y={M.top} width={dx - M.left} height={dy - M.top} />
            <rect className={a.quadrantFill} x={dx} y={M.top} width={M.left + PW - dx} height={dy - M.top} />
            <rect className={a.quadrantFill} x={M.left} y={dy} width={dx - M.left} height={M.top + PH - dy} />
            <rect className={a.quadrantFill} x={dx} y={dy} width={M.left + PW - dx} height={M.top + PH - dy} />
            <line className={a.divider} x1={dx} x2={dx} y1={M.top} y2={M.top + PH} />
            <line className={a.divider} x1={M.left} x2={M.left + PW} y1={dy} y2={dy} />
            <line className={a.axisLine} x1={M.left} x2={M.left + PW} y1={M.top + PH} y2={M.top + PH} />
            <line className={a.axisLine} x1={M.left} x2={M.left} y1={M.top} y2={M.top + PH} />
            <text className={a.quadrantLabel} x={M.left + 10} y={M.top + 22}>
              {label(quadrants.topLeft)}
            </text>
            <text className={a.quadrantLabel} x={M.left + PW - 10} y={M.top + 22} textAnchor="end">
              {label(quadrants.topRight)}
            </text>
            <text className={a.quadrantLabel} x={M.left + 10} y={M.top + PH - 12}>
              {label(quadrants.bottomLeft)}
            </text>
            <text className={a.quadrantLabel} x={M.left + PW - 10} y={M.top + PH - 12} textAnchor="end">
              {label(quadrants.bottomRight)}
            </text>
            {ticks.map((t) => (
              <g key={t}>
                <text className={a.axisText} x={sx(t)} y={M.top + PH + 18} textAnchor="middle">
                  {t}
                </text>
                <text className={a.axisText} x={M.left - 10} y={sy(t) + 4} textAnchor="end">
                  {t}
                </text>
              </g>
            ))}
            <text className={a.axisTitle} x={M.left + PW / 2} y={H - 10} textAnchor="middle">
              {x.label} →
            </text>
            <text className={a.axisTitle} transform={`translate(16 ${M.top + PH / 2}) rotate(-90)`} textAnchor="middle">
              {y.label} →
            </text>
            {points.map((p) => (
              <g
                key={p.id}
                className={`${a.point} ${p.inFlight ? a.hollow : ''} ${selected === p.id ? a.selected : ''}`}
                transform={`translate(${p.px} ${p.py})`}
                tabIndex={0}
                role="button"
                aria-pressed={selected === p.id}
                aria-label={`${p.item.rank}. ${p.item.title}. ${quadrantName(p.item.quadrant)}, ${AREA[p.area].name}, impact ${p.y} of 5, effort ${p.x} of 5${p.inFlight ? ', already in flight' : ''}${p.judgment ? ', grouped by judgment' : ''}.`}
                onMouseEnter={() => setHover(p.id)}
                onMouseLeave={() => setHover((h) => (h === p.id ? null : h))}
                onFocus={() => setHover(p.id)}
                onBlur={() => setHover((h) => (h === p.id ? null : h))}
                onClick={() => setSelected(p.id)}
                onKeyDown={(e) => onKey(e, p.id)}
              >
                <circle className={a.hit} r={DOT + 6} />
                <circle className={a.ring} r={DOT + 4} />
                {p.judgment && <circle className={a.judgment} r={DOT + 5} />}
                <circle className={a.dot} r={DOT} style={p.inFlight ? { stroke: AREA[p.area].color } : { fill: AREA[p.area].color }} />
                <text textAnchor="middle" dy="0.35em">
                  {p.item.rank}
                </text>
              </g>
            ))}
          </svg>
          {tip && (
            <div className={a.tip} style={{ left: `${(tip.px / W) * 100}%`, top: `${(tip.py / H) * 100}%` }} role="tooltip">
              <strong>
                {tip.item.rank}. {tip.item.title}
              </strong>
              {quadrantName(tip.item.quadrant)} · {AREA[tip.area].name} · impact {tip.y}, effort {tip.x}
              {tip.inFlight ? ' · already in flight' : ''}
            </div>
          )}
        </div>
        {chosen && (
          <div className={a.detail} onKeyDown={(e) => e.key === 'Escape' && setSelected(null)} aria-live="polite">
            <button type="button" className={a.closeBtn} onClick={() => setSelected(null)}>
              Close ✕
            </button>
            <h4>
              {chosen.rank}. {chosen.title}
            </h4>
            <span className={a.chips}>
              <span className={a.chip}>{quadrantName(chosen.quadrant)}</span>
              <AreaChip area={chosen.area} />
              <InFlightChip item={chosen} />
              <span className={a.chip}>
                Impact {chosen.impact} of 5 · effort {chosen.effort} of 5
              </span>
            </span>
            <p>{plain(chosen.whatToChange)}</p>
            {chosen.inFlight && <InFlightLine f={chosen.inFlight} />}
            <p>
              <strong>Who:</strong> {owners(chosen.owner)}
            </p>
            {chosen.skipReason && (
              <p>
                <strong>Why skip, whatever the scores:</strong> {plain(chosen.skipReason)}
              </p>
            )}
            {chosen.why && (
              <p>
                <strong>Why:</strong> {plain(chosen.why)}
              </p>
            )}
            <button type="button" className={a.closeBtn} style={{ float: 'none', padding: 0, textDecoration: 'underline' }} onClick={() => showInList(prefix, chosen.id)}>
              See it in the list, with how we’ll measure it and what we saw →
            </button>
          </div>
        )}
        <details className={s.details}>
          <summary>The chart as a table</summary>
          <div className={a.scroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Change</th>
                  <th scope="col">Area</th>
                  <th scope="col">Impact (1–5)</th>
                  <th scope="col">Effort (1–5)</th>
                  <th scope="col">Group</th>
                  <th scope="col">Already in flight</th>
                </tr>
              </thead>
              <tbody>
                {points.map((p) => (
                  <tr key={p.id}>
                    <td>{p.item.rank}</td>
                    <th scope="row">{p.item.title}</th>
                    <td>{AREA[p.area].name}</td>
                    <td>{p.y}</td>
                    <td>{p.x}</td>
                    <td>{quadrantName(p.item.quadrant)}</td>
                    <td>{p.inFlight ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <p className={s.caption}>
          {caption ?? 'Scores 1 to 5 from the SEO check’s review of both rivals’ sites and ours'}, {day(au.checkedOn)}. Circles with the same scores are spread slightly so each can
          be seen; the dashed lines sit at 2.5.
        </p>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Priority list                                                       */
/* ------------------------------------------------------------------ */

/** An evidence source: a page of ours, a rival's page (nofollow), or a plain source label. */
function Source({ url }: { url: string }) {
  if (url.startsWith('/'))
    return (
      <a className={a.link} href={SITE + url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>
    );
  if (/^https?:\/\//.test(url))
    return (
      <a className={a.link} href={url} {...RIVAL_LINK}>
        {url.replace(/^https?:\/\/(www\.)?/, '')}
      </a>
    );
  return <span>{plain(url)}</span>;
}

export function AuditPriorityList({ data = defaultReport, set, prefix = 'audit' }: SetProps) {
  const au = pickSet(data, set);
  const themeName = (id: string) => data?.questionThemes?.themes.find((t) => t.id === id)?.title ?? id;
  if (!au) return <NoData what="The priority list" />;
  return (
    <div className={`${s.root} ${a.root}`}>
      {QUADRANTS.map((q) => {
        const items = au.opportunities.filter((o) => o.quadrant === q.key).sort((x, y) => x.rank - y.rank);
        if (!items.length) return null;
        const flying = items.filter((o) => moving(o.inFlight)).length;
        const waiting = items.filter((o) => waitsOnOwner(o.inFlight)).length;
        return (
          <section key={q.key} className={a.group}>
            <h4>
              {q.plural} ({items.length})
            </h4>
            <p className={a.groupNote}>
              {q.hint}
              {flying ? ` ${flying} already in flight.` : ''}
              {waiting ? ` ${waiting} ${waiting === 1 ? 'needs' : 'need'} your answer.` : ''}
            </p>
            <ol className={a.items}>
              {items.map((o) => (
                <li key={o.id} id={`${prefix}-item-${o.id}`} className={a.item}>
                  <span className={a.rank} aria-hidden="true">
                    {o.rank}
                  </span>
                  <div className={a.itemBody}>
                    <p className={a.itemTitle}>
                      <span className={a.srOnly}>{o.rank}. </span>
                      {o.title}{' '}
                      <span className={a.chips}>
                        <AreaChip area={o.area} />
                        {o.action && <span className={a.chip}>{o.action.charAt(0).toUpperCase() + o.action.slice(1)}</span>}
                        <InFlightChip item={o} />
                      </span>
                    </p>
                    <p>{plain(o.whatToChange)}</p>
                    {o.targetUrl && (
                      <p className={a.meta}>
                        Goes on: <Source url={o.targetUrl} />
                        {o.themeIds?.length ? ` · Answers: ${o.themeIds.map(themeName).join(', ')}` : ''}
                      </p>
                    )}
                    {o.needsFacts?.length ? (
                      <div className={a.needs}>
                        <strong>Needs your answer first:</strong>
                        <ul>
                          {o.needsFacts.map((f) => (
                            <li key={f}>{plain(f)}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {o.skipReason && (
                      <p>
                        <strong>Why skip, whatever the scores:</strong> {plain(o.skipReason)}
                      </p>
                    )}
                    {o.inFlight && <InFlightLine f={o.inFlight} />}
                    <p className={a.meta}>
                      Who: {owners(o.owner)} · Impact {o.impact} of 5 · Effort {o.effort} of 5
                      {o.beatsOrMatches?.beats.length ? ` · Puts us ahead of ${o.beatsOrMatches.beats.join(' and ')}` : ''}
                      {o.beatsOrMatches?.matches.length ? ` · Catches up with ${o.beatsOrMatches.matches.join(' and ')}` : ''}
                    </p>
                    {(o.why || o.measure || o.evidence?.length) && (
                      <details className={s.details}>
                        <summary>Why, how we’ll know, and what we saw</summary>
                        {o.why && (
                          <p>
                            <strong>Why:</strong> {plain(o.why)}
                          </p>
                        )}
                        {o.measure && (
                          <p>
                            <strong>How we’ll know:</strong> {plain(o.measure)}
                          </p>
                        )}
                        {o.evidence?.length ? (
                          <ul>
                            {o.evidence.map((e) => (
                              <li key={e.url + e.saw}>
                                <Source url={e.url} />: {plain(e.saw)}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        {o.copyRoute && <p className={a.meta}>{plain(o.copyRoute)}</p>}
                      </details>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Rival cards                                                         */
/* ------------------------------------------------------------------ */

function Scores({ au, match }: { au: CompetitorSiteAudit; match: string }) {
  const rows = au.speed.rows.filter((r) => r.site.toLowerCase().startsWith(match));
  if (!rows.length) return null;
  return (
    <>
      <h5>Speed (PageSpeed Insights, out of 100)</h5>
      <div className={a.scores}>
        <span className={a.scoresHead}>Page</span>
        <span className={a.scoresHead}>Phone</span>
        <span className={a.scoresHead}>Computer</span>
        {rows.map((r) => (
          <Row key={r.page} r={r} />
        ))}
      </div>
    </>
  );
}
const Row = ({ r }: { r: CompetitorSiteAudit['speed']['rows'][number] }) => (
  <>
    <span>{r.page}</span>
    <span>{r.mobile.performance}</span>
    <span>{r.desktop.performance}</span>
  </>
);

function shareLine(v: { nov23: Record<string, number>; dec14: Record<string, number> }) {
  return `nail salon ${pct(v.nov23.nailSalon)} → ${pct(v.dec14.nailSalon)}, pedicure ${pct(v.nov23.pedicure)} → ${pct(v.dec14.pedicure)}, gel nails ${pct(v.nov23.gelNails)} → ${pct(v.dec14.gelNails)}`;
}

export function RivalCards({ data = defaultReport }: Props) {
  const au = audit(data);
  if (!au) return <NoData what="What each site does well and badly" />;
  const ours = au.mapContext?.lynnfieldTop3SharePct?.meraki;
  // Public copy: what each site offers and our own facts, no ranking against them.
  const pub = !!au.publicView;
  return (
    <div className={`${s.root} ${a.root}`}>
      <div className={a.cards}>
        <article className={`${a.card} ${a.cardUs}`}>
          <h4>Meraki Spa (us)</h4>
          <a className={a.link} href="https://www.merakispainc.com/" target="_blank" rel="noopener noreferrer">
            merakispainc.com
          </a>
          {ours && <p className={a.meta}>Lynnfield map, top 3: {shareLine(ours)}</p>}
          <Scores au={au} match="meraki" />
          <h5>{pub ? 'What our site has' : 'Where we’re ahead'}</h5>
          <ul>
            {au.merakiStrengths.map((t) => (
              <li key={t}>{plain(t)}</li>
            ))}
          </ul>
        </article>
        {au.competitors.map((c) => (
          <article key={c.id} className={a.card}>
            <h4>{c.name}</h4>
            <a className={a.link} href={c.site} {...RIVAL_LINK}>
              {c.site.replace(/^https?:\/\/(www\.)?/, '')}
            </a>
            <p className={a.meta}>
              {plain(c.where)}. {plain(c.platform)}. Booking: {plain(c.bookingTool)}.
            </p>
            {c.mapShareLynnfield && <p className={a.meta}>Lynnfield map, top 3: {shareLine(c.mapShareLynnfield)}</p>}
            {c.whyTheyRank && (
              <p>
                <strong>Why they rank:</strong> {plain(c.whyTheyRank)}
              </p>
            )}
            <Scores au={au} match={c.id} />
            <h5>{pub ? 'What their site offers' : 'Does well'}</h5>
            <ul>
              {c.doesWell.map((t) => (
                <li key={t}>{plain(t)}</li>
              ))}
            </ul>
            {c.doesBadly.length > 0 && (
              <>
                <h5>Does badly</h5>
                <ul>
                  {c.doesBadly.map((t) => (
                    <li key={t}>{plain(t)}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </div>
      {au.lessonsFromTheirMistakes.length > 0 && (
        <div className={a.note}>
          <strong>{pub ? 'Lessons for our site' : 'What their mistakes teach us'}</strong>
          <ul>
            {au.lessonsFromTheirMistakes.map((t) => (
              <li key={t}>{plain(t)}</li>
            ))}
          </ul>
        </div>
      )}
      <p className={s.caption}>
        Links to rivals’ sites are for this library only and are never linked from merakispainc.com.
        {au.speed.rows.some((r) => !/meraki/i.test(r.site)) ? ` Speed: ${plain(au.speed.source)}. ${plain(au.speed.caveat)}` : ''}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Side by side                                                        */
/* ------------------------------------------------------------------ */

const LEADER: Record<string, { words: string; tone: 'better' | 'worse' | 'same'; icon: string }> = {
  meraki: { words: 'Us', tone: 'better', icon: '▲' },
  elysian: { words: 'Elysian', tone: 'worse', icon: '▼' },
  miniluxe: { words: 'MiniLuxe', tone: 'worse', icon: '▼' },
  competitors: { words: 'Both rivals', tone: 'worse', icon: '▼' },
  tie: { words: 'Even', tone: 'same', icon: '●' },
  none: { words: 'Nobody yet', tone: 'same', icon: '○' },
};

export function WebsiteComparison({ data = defaultReport }: Props) {
  const au = audit(data);
  if (!au) return <NoData what="Side by side" />;
  const areas: AuditArea[] = ['content', 'site', 'seo'];
  // Public copy keeps our own column only: no scoring against named competitors.
  if (!au.comparison.some((r) => r.leader)) return <OurChecks au={au} areas={areas} />;
  return (
    <div className={`${s.root} ${a.root}`}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>Side by side: {au.comparison.length} checks</p>
          <p className={s.takeaway}>
            We’re ahead on {au.comparison.filter((r) => r.leader === 'meraki').length}, even on {au.comparison.filter((r) => r.leader === 'tie').length}, behind on{' '}
            {au.comparison.filter((r) => !['meraki', 'tie', 'none'].includes(r.leader ?? 'none')).length}, and nobody does {au.comparison.filter((r) => r.leader === 'none').length}{' '}
            yet.
          </p>
        </figcaption>
        <div className={a.scroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">What we checked</th>
                <th scope="col">Us</th>
                <th scope="col">Elysian Nail Bar</th>
                <th scope="col">MiniLuxe</th>
                <th scope="col">Ahead</th>
              </tr>
            </thead>
            {areas.map((area) => (
              <tbody key={area}>
                <tr>
                  <th scope="colgroup" colSpan={5} style={{ paddingTop: '0.9rem', color: 'var(--ink)' }}>
                    <AreaChip area={area} />
                  </th>
                </tr>
                {au.comparison
                  .filter((r) => r.area === area)
                  .map((r) => {
                    const l = LEADER[r.leader ?? 'none'] ?? { words: r.leader, tone: 'same' as const, icon: '●' };
                    return (
                      <tr key={r.check}>
                        <th scope="row">{r.check}</th>
                        <td>{plain(r.meraki)}</td>
                        <td>{plain(r.elysian)}</td>
                        <td>{plain(r.miniluxe)}</td>
                        <td>
                          <span className={`${s.badge} ${s[l.tone]}`} style={{ whiteSpace: 'nowrap' }}>
                            <span aria-hidden="true">{l.icon}</span>
                            {l.words}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            ))}
          </table>
        </div>
        <p className={s.caption}>Checked {day(au.checkedOn)} from the public pages of each site.</p>
      </figure>
    </div>
  );
}

function OurChecks({ au, areas }: { au: CompetitorSiteAudit; areas: AuditArea[] }) {
  return (
    <div className={`${s.root} ${a.root}`}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>Our site, check by check: {au.comparison.length} checks</p>
        </figcaption>
        <div className={a.scroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">What we checked</th>
                <th scope="col">Our site</th>
              </tr>
            </thead>
            {areas.map((area) => (
              <tbody key={area}>
                <tr>
                  <th scope="colgroup" colSpan={2} style={{ paddingTop: '0.9rem', color: 'var(--ink)' }}>
                    <AreaChip area={area} />
                  </th>
                </tr>
                {au.comparison
                  .filter((r) => r.area === area)
                  .map((r) => (
                    <tr key={r.check}>
                      <th scope="row">{r.check}</th>
                      <td>{plain(r.meraki)}</td>
                    </tr>
                  ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className={s.caption}>Checked {day(au.checkedOn)} from the public pages of our site.</p>
      </figure>
    </div>
  );
}

export function SpeedTable({ data = defaultReport }: Props) {
  const au = audit(data);
  if (!au) return <NoData what="Speed" />;
  return (
    <div className={`${s.root} ${a.root}`}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>{au.speed.rows.every((r) => /meraki/i.test(r.site)) ? 'Our site’s speed and basics' : 'Speed and basics'}, by page (out of 100)</p>
        </figcaption>
        <div className={a.scroll}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Site and page</th>
                <th scope="col">Phone speed</th>
                <th scope="col">Phone accessibility</th>
                <th scope="col">Phone SEO</th>
                <th scope="col">Main content shown (phone)</th>
                <th scope="col">Computer speed</th>
              </tr>
            </thead>
            <tbody>
              {au.speed.rows.map((r) => (
                <tr key={r.url}>
                  <th scope="row">
                    {r.site}, {r.page}
                  </th>
                  <td>{r.mobile.performance}</td>
                  <td>{r.mobile.accessibility}</td>
                  <td>{r.mobile.seo}</td>
                  <td>{r.mobile.lcp}</td>
                  <td>{r.desktop.performance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.caption}>
          Data from: {plain(au.speed.source)}. {plain(au.speed.caveat)}
        </p>
      </figure>
    </div>
  );
}

/** How the check was done, its rules and the next one. */
export function SiteAuditMethod({ data = defaultReport }: Props) {
  const au = audit(data);
  if (!au) return null;
  return (
    <div className={`${s.root} ${a.root}`}>
      <details className={s.details}>
        <summary>How this was checked</summary>
        <ul>
          {au.method.map((m) => (
            <li key={m}>{plain(m)}</li>
          ))}
        </ul>
      </details>
      <h4>Rules for using it</h4>
      <ul>
        {au.rules.map((r) => (
          <li key={r}>{plain(r)}</li>
        ))}
      </ul>
      <p>
        <strong>Next check:</strong> {plain(au.nextCheck)}
      </p>
    </div>
  );
}
