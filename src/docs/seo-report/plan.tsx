/**
 * Priority and positioning plan (Dec 15, 2026), from the SEO check's priorityPlan file: which services to work on
 * first, each one's angle, and every piece of work with whose yes it needs and when.
 *
 * A plan only: nothing here is approved. Approval tags are neutral outlines, never green. The score is a ranking aid,
 * not a forecast. Searches a month and Search Console positions are public; there are no visit, tap or call counts.
 * Every sentence from the file goes through scrub().
 */
import { Fragment, useState } from 'react';
import { Figure, NoData } from './charts';
import { scrub } from './bookcall';
import { PagePath, VisibilityChip } from './services';
import { report as defaultReport, type PlanRow, type PlanSolution, type PlanSolutionType, type PriorityPlan, type SeoReport } from './data';
import s from './report.module.css';
import b from './brand.module.css';
import v from './services.module.css';
import p from './plan.module.css';

type Props = { data?: SeoReport | null };
const usePlan = (data: SeoReport | null | undefined): PriorityPlan | undefined => (data === undefined ? defaultReport : data)?.priorityPlan;

const num = (n: number) => Math.round(n).toLocaleString('en-US');
/** A factor with at least one decimal, as on the formula list (1.0, 0.8, 1.3). */
const one = (n: number) => (n % 1 ? String(n) : n.toFixed(1));
const pct = (n: number) => `${n % 1 ? n.toFixed(1) : n}%`;
const EFFORT = { S: 'Small', M: 'Medium', L: 'Large' } as const;
const EFFORT_DIVISOR = { S: 1, M: 1.5, L: 2.5 } as const;
const TYPES: PlanSolutionType[] = ['Content', 'On-site', 'Google profile', 'Reviews and photos'];
const TIMINGS = ['Now', 'Next', 'Later'] as const;
const SALONS = [
  ['lynnfield', 'Lynnfield'],
  ['newburyport', 'Newburyport'],
] as const;

/** Approval tags: one outlined, neutral pill per yes. “A; B” is two tags. */
const tagsOf = (approval: string) => approval.split(/;\s*/).filter(Boolean);
function Tags({ list }: { list: string[] }) {
  return (
    <span className={p.tags}>
      {[...new Set(list.flatMap(tagsOf))].map((t) => (
        <span key={t} className={p.tag}>
          {scrub(t)}
        </span>
      ))}
    </span>
  );
}

/** The area a plan row belongs to, from the service demand rows (brows has its own plan key). */
function areaOf(key: string, areas: Map<string, string>) {
  return areas.get(key) ?? (key.startsWith('brow') ? 'brows' : key.startsWith('lash') ? 'lashes' : 'nails');
}

function WhereWeStand({ r }: { r: PlanRow }) {
  const w = r.whereWeStand;
  const map = w.mapTop3;
  return (
    <dl className={v.facts}>
      <div>
        <dt>How well we show up</dt>
        <dd>
          <VisibilityChip level={w.visibility} />
        </dd>
      </div>
      <div>
        <dt>Google search</dt>
        <dd>
          {/* Shown fewer than 10 times: an average position would read as good when it is noise. */}
          {w.tooFewToRank ? 'Shown fewer than 10 times so far' : w.position != null ? `Position ${w.position.toFixed(1)}` : 'Not shown yet'}
          {w.topPage && (
            <span className={v.cellNote}>
              Top page: <PagePath page={w.topPage.page} /> ({pct(w.topPage.shareOfImpressions)} of times shown)
            </span>
          )}
        </dd>
      </div>
      <div>
        <dt>Map, top 3 (Local Falcon)</dt>
        <dd>
          {map && SALONS.some(([k]) => map[k] != null) ? (
            <ul className={v.perSalon}>
              {SALONS.filter(([k]) => map[k] != null).map(([k, name]) => (
                <li key={k}>
                  {name}: <strong>{pct(map[k]!)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <span className={v.cellNote}>No scan</span>
          )}
        </dd>
      </div>
    </dl>
  );
}

/** One piece of work: what, then effort, timing and who, then whose yes it needs. */
function Solution({ x }: { x: PlanSolution }) {
  return (
    <li>
      <span>{scrub(x.what)}</span>
      <span className={p.solMeta}>
        {EFFORT[x.effort]} · {scrub(x.timing)} · {scrub(x.who)}
      </span>
      <Tags list={[x.approval]} />
    </li>
  );
}

function SolutionsByType({ list, total }: { list: PlanSolution[]; total: number }) {
  return (
    <>
      {list.length < total && (
        <p className={p.filtered}>
          Showing {list.length} of {total} pieces of work for this filter.
        </p>
      )}
      {TYPES.filter((t) => list.some((x) => x.type === t)).map((t) => (
        <Fragment key={t}>
          <h5 className={p.typeHead}>{t}</h5>
          <ul className={p.solutions}>
            {list
              .filter((x) => x.type === t)
              .map((x) => (
                <Solution key={x.what} x={x} />
              ))}
          </ul>
        </Fragment>
      ))}
    </>
  );
}

/** The score, then how it is worked out (a ranking aid, not a forecast). */
function Score({ r }: { r: PlanRow }) {
  const f = r.factors;
  return (
    <details className={p.score}>
      <summary>How this score is worked out</summary>
      <p>
        {r.demandMA == null ? 'Searches a month: pending' : `${num(r.demandMA)} searches a month`} × room to grow {one(f.room)} × close to page 1 {one(f.closeness)} × booking value{' '}
        {one(f.value)} × salons {one(f.reach)} ÷ effort {f.effort} ({EFFORT[r.effort].toLowerCase()})
        {r.score != null ? <> = {num(r.score)}</> : <>: no score until the searches a month come in</>}.
      </p>
    </details>
  );
}

function Row({ r, shown }: { r: PlanRow; shown: PlanSolution[] }) {
  return (
    <li className={p.row}>
      <details>
        <summary className={p.rowHead}>
          <span className={p.rank} aria-label={r.rank != null ? `Rank ${r.rank}` : 'Not ranked yet'}>
            {r.rank != null ? String(r.rank).padStart(2, '0') : '–'}
          </span>
          <span className={p.theme}>
            <strong>{scrub(r.theme)}</strong>
            <span className={p.salons}>{scrub(r.salons)}</span>
          </span>
          <span className={p.fact}>
            <span className={p.label}>Searches a month</span>
            {r.demandMA == null ? 'pending' : num(r.demandMA)}
          </span>
          <span className={p.fact}>
            <span className={p.label}>Score</span>
            {r.score == null ? 'No score yet' : num(r.score)}
          </span>
          <span className={p.fact}>
            <span className={p.label}>Visibility</span>
            <VisibilityChip level={r.whereWeStand.visibility} />
          </span>
          <span className={p.fact}>
            <span className={p.label}>Effort</span>
            {EFFORT[r.effort]}
          </span>
          <span className={p.fact}>
            <span className={p.label}>When</span>
            {scrub(r.timing)}
          </span>
          <span className={`${p.fact} ${p.needs}`}>
            <span className={p.label}>Needs</span>
            <Tags list={r.dependsOn} />
          </span>
        </summary>

        <div className={p.body}>
          <div className={p.cols}>
            <section>
              <h5 className={p.typeHead}>Where we stand</h5>
              <WhereWeStand r={r} />
            </section>
            <section>
              <dl className={v.facts}>
                <div>
                  <dt>The gap</dt>
                  <dd>{scrub(r.gap)}</dd>
                </div>
                <div>
                  <dt>The page that should rank</dt>
                  <dd>
                    <PagePath page={r.ownerPage} />
                  </dd>
                </div>
                <div>
                  <dt>Angle</dt>
                  <dd>{scrub(r.angle)}</dd>
                </div>
                <div>
                  <dt>Season</dt>
                  <dd>{scrub(r.season)}</dd>
                </div>
              </dl>
            </section>
          </div>
          <SolutionsByType list={shown} total={r.solutions.length} />
          <Score r={r} />
        </div>
      </details>
    </li>
  );
}

function FilterRow<T extends string>({ label, options, value, onChange, name }: { label: string; options: T[]; value: T; onChange: (x: T) => void; name: (x: T) => string }) {
  return (
    <div className={v.filters} role="group" aria-label={label}>
      <span className={p.filterLabel} aria-hidden="true">
        {label}
      </span>
      {options.map((o) => (
        <button key={o} type="button" className={v.filter} aria-pressed={value === o} onClick={() => onChange(o)}>
          {name(o)}
        </button>
      ))}
    </div>
  );
}

/** Priority and positioning plan: the whole section, top to bottom. */
export function PriorityPlanBlock({ data }: Props) {
  const plan = usePlan(data);
  const services = (data === undefined ? defaultReport : data)?.serviceDemand?.services ?? [];
  const [when, setWhen] = useState<'all' | (typeof TIMINGS)[number]>('all');
  const [type, setType] = useState<'all' | PlanSolutionType>('all');
  const [area, setArea] = useState<string>('all');
  if (!plan) return <NoData what="Priority and positioning plan" />;

  const areaMap = new Map(services.map((x) => [x.key, x.area]));
  const areas = [...new Set(plan.rows.map((r) => areaOf(r.key, areaMap)))];
  const matches = (x: PlanSolution) => (when === 'all' || x.timing.includes(when)) && (type === 'all' || x.type === type);
  const rows = [...plan.rows]
    .sort((x, y) => (x.rank ?? Infinity) - (y.rank ?? Infinity))
    .filter((r) => area === 'all' || areaOf(r.key, areaMap) === area)
    .map((r) => ({ r, shown: r.solutions.filter(matches) }))
    .filter(({ shown }) => shown.length > 0);
  const ranked = plan.rows.filter((r) => r.rank != null).length;
  const pending = plan.rows.length - ranked;

  return (
    <div className={`${s.root} ${b.root} ${v.root} ${p.root}`}>
      {/* 1. The question, the status and the date. */}
      <div className={b.intro}>
        <p className={b.question}>{scrub(plan.question)}</p>
        <p className={p.status}>{scrub(plan.status)}</p>
        <dl className={b.when}>
          <div>
            <dt>As of</dt>
            <dd>{new Date(`${plan.asOf}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</dd>
          </div>
          <div>
            <dt>Services in the plan</dt>
            <dd>
              {ranked} ranked{pending ? `, ${pending} waiting for searches a month` : ''}
            </dd>
          </div>
        </dl>
      </div>

      {/* 2. How the order is worked out. */}
      <Figure title="How the order is worked out" takeaway={scrub(plan.howScored.plain)}>
        <dl className={p.factors}>
          {plan.howScored.factors.map((f) => (
            <div key={f.name}>
              <dt>{scrub(f.name)}</dt>
              <dd>{scrub(f.detail)}</dd>
            </div>
          ))}
        </dl>
      </Figure>

      {/* 3. The first five. */}
      <Figure title="The first five" takeaway="The first step for each of the five highest scores.">
        <ol className={v.cards}>
          {[...plan.top5]
            .sort((x, y) => x.rank - y.rank)
            .map((t) => (
              <li key={t.rank} className={b.salon}>
                <p className={v.rank}>{String(t.rank).padStart(2, '0')}</p>
                <h4>{scrub(t.theme)}</h4>
                <p>{scrub(t.firstStep)}</p>
              </li>
            ))}
        </ol>
      </Figure>

      {/* 4. Whose yes, and when. */}
      <Figure title="Whose yes each piece of work needs, and when" takeaway="Every piece of work carries a tag for the yes it needs. Nothing here is approved yet.">
        <div className={p.legend}>
          <dl className={p.factors}>
            {(
              [
                ['Justin’s OK', plan.approvals.justinOk],
                ['The owner’s OK', plan.approvals.ownerOk],
                ['Justin’s yes (profile change)', plan.approvals.profile],
              ] as const
            ).map(([tag, text]) => (
              <div key={tag}>
                <dt>
                  <Tags list={[tag]} />
                </dt>
                <dd>{scrub(text)}</dd>
              </div>
            ))}
          </dl>
          <dl className={p.factors}>
            {TIMINGS.map((t) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{scrub(plan.timing[t])}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Figure>

      {/* 5. Every service, in order. */}
      <Figure
        title="Every service, in order"
        takeaway="Highest score first. Open a service for where we stand, its angle and each piece of work."
        caption="The score ranks the work; it is not a forecast of bookings. The filters pick pieces of work: a service shows when any of its work matches."
      >
        <div className={p.filterBox}>
          <FilterRow label="When" options={['all', ...TIMINGS]} value={when} onChange={setWhen} name={(x) => (x === 'all' ? 'All' : x)} />
          <FilterRow label="Kind of work" options={['all', ...TYPES]} value={type} onChange={setType} name={(x) => (x === 'all' ? 'All' : x)} />
          <FilterRow label="Area" options={['all', ...areas]} value={area} onChange={setArea} name={(x) => (x === 'all' ? 'All' : x.replace(/^./, (ch) => ch.toUpperCase()))} />
        </div>
        <p className={p.count} aria-live="polite">
          {rows.length} of {plan.rows.length} services
        </p>
        {rows.length ? (
          <ol className={p.rows}>
            {rows.map(({ r, shown }) => (
              <Row key={r.key} r={r} shown={shown} />
            ))}
          </ol>
        ) : (
          <p className={p.filtered}>No work matches these filters.</p>
        )}
      </Figure>

      {/* 6. Across the site. */}
      <Figure title="Across the site and both profiles" takeaway="Work that helps every service, not one.">
        <SolutionsByType list={plan.siteWide} total={plan.siteWide.length} />
      </Figure>

      <details className={s.details}>
        <summary>What this plan can’t tell us ({plan.caveats.length})</summary>
        <ul className={b.list}>
          {plan.caveats.map((x) => (
            <li key={x}>{scrub(x)}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
