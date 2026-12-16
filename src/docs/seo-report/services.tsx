/**
 * Service demand vs visibility (Dec 15, 2026), from the SEO check's serviceDemand file:
 * for each service offered today, how many people in Massachusetts search for it each month and how well we show up,
 * in Google search (Search Console), on the map (Local Falcon) and in the Google profiles' search terms (Localo).
 *
 * Search Console impressions and positions and the monthly search volumes are public; there are no visit, tap or call
 * counts in the file. Local Falcon and Localo stay in separate columns and are never merged. Every sentence goes through scrub().
 */
import { Fragment, useState } from 'react';
import { docs } from '../components';
import { Figure, NoData } from './charts';
import { DataFrom } from './channel';
import { scrub } from './bookcall';
import { Legend, Scroll, StackBar, type Segment } from './brand';
import { report as defaultReport, type ServiceDemand, type ServiceDemandRow, type ServiceVisibility, type SeoReport } from './data';
import s from './report.module.css';
import b from './brand.module.css';
import c from './channel.module.css';
import v from './services.module.css';

type Props = { data?: SeoReport | null };
const useDemand = (data: SeoReport | null | undefined): ServiceDemand | undefined => (data === undefined ? defaultReport : data)?.serviceDemand;

const SALONS = [
  ['lynnfield', 'Lynnfield'],
  ['newburyport', 'Newburyport'],
] as const;
const num = (n: number) => n.toLocaleString('en-US');
const pct = (n: number) => `${n % 1 ? n.toFixed(1) : n}%`;

/** Visibility in a word and an icon; the tint repeats them (grey none, orange weak, blue some, green strong). */
const VIS: Record<ServiceVisibility, { icon: string; word: string; cls: string }> = {
  none: { icon: '○', word: 'None', cls: c.notStarted },
  weak: { icon: '!', word: 'Weak', cls: c.needsWork },
  some: { icon: '◐', word: 'Some', cls: c.measuring },
  strong: { icon: '✓', word: 'Strong', cls: c.onTrack },
};
export function VisibilityChip({ level }: { level: ServiceVisibility }) {
  const x = VIS[level] ?? VIS.none;
  return (
    <span className={`${c.status} ${x.cls}`}>
      <span className={c.statusIcon} aria-hidden="true">
        {x.icon}
      </span>
      <span className={v.srOnly}>Visibility: </span>
      {x.word}
    </span>
  );
}

function Demand({ r }: { r: ServiceDemandRow }) {
  if (r.demandMA == null)
    return (
      <>
        —<span className={v.cellNote}>{scrub(r.demandNote)}</span>
      </>
    );
  return <>{num(r.demandMA)}</>;
}

/** A site path in code type; the home page in words. */
export const PagePath = ({ page }: { page: string }) => (page === '/' ? <>the home page</> : <code>{page}</code>);

function SearchConsoleCell({ r }: { r: ServiceDemandRow }) {
  const sc = r.searchConsole;
  const top = sc.pages[0];
  // Shown fewer than 10 times: an average position would read as good when it is noise.
  if (sc.tooFewToRank)
    return (
      <>
        Shown fewer than 10 times so far
        {top && (
          <span className={v.cellNote}>
            Top page: <PagePath page={top.page} /> ({pct(top.shareOfImpressions)} of times shown)
          </span>
        )}
      </>
    );
  if (sc.averagePosition == null && !top) return <span className={v.cellNote}>Not shown yet</span>;
  return (
    <>
      {sc.averagePosition != null && <>Position {sc.averagePosition.toFixed(1)}</>}
      {top && (
        <span className={v.cellNote}>
          Top page: <PagePath page={top.page} /> ({pct(top.shareOfImpressions)} of times shown)
        </span>
      )}
    </>
  );
}

function MapCell({ r }: { r: ServiceDemandRow }) {
  const m = r.localFalconMap;
  if (!m) return <span className={v.cellNote}>No scan</span>;
  return (
    <ul className={v.perSalon}>
      {SALONS.filter(([k]) => m[k]).map(([k, name]) => (
        <li key={k}>
          {name}: <strong>{pct(m[k]!.top3Pct)}</strong>
        </li>
      ))}
    </ul>
  );
}

function ProfileCell({ r }: { r: ServiceDemandRow }) {
  const g = r.googleProfileTerms;
  if (!g) return <span className={v.cellNote}>Not in the top 20</span>;
  return (
    <ul className={v.perSalon}>
      {SALONS.filter(([k]) => g[k]).map(([k, name]) => (
        <li key={k}>
          {/* A toggle, so the words open with a tap or the keyboard, not only on hover. */}
          <details className={v.terms}>
            <summary>
              {name}: <strong>{pct(g[k]!.shareOfTop20)}</strong> of top searches
            </summary>
            <ul>
              {g[k]!.terms.map((t) => (
                <li key={t}>“{t}”</li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ul>
  );
}

/** The service's own note, plus any search where two of our pages compete. */
function RowNote({ r }: { r: ServiceDemandRow }) {
  return (
    <>
      <span className={v.cellNote}>{scrub(r.note)}</span>
      {r.cannibalization.map((x) => (
        <span key={x.query} className={v.cellNote}>
          Two of our pages compete for “{x.query}”:{' '}
          {x.pages.map((p, i) => (
            <Fragment key={p}>
              {i ? ' and ' : ''}
              <code>{p}</code>
            </Fragment>
          ))}
          .
        </span>
      ))}
    </>
  );
}

/** Service demand vs visibility: the whole section, top to bottom. */
export function ServiceDemandBlock({ data }: Props) {
  const sd = useDemand(data);
  const [area, setArea] = useState<string>('all');
  if (!sd) return <NoData what="Service demand vs visibility" />;
  const w = sd.window;
  const areas = [...new Set(sd.services.map((r) => r.area))];
  const rows = [...sd.services].filter((r) => area === 'all' || r.area === area).sort((x, y) => (y.demandMA ?? -1) - (x.demandMA ?? -1));
  const hub: Segment[] = [
    { label: 'Overview pages (all services, and nails and pedicures)', value: sd.bookAndCallByPage.hubSharePct, tone: 'ours' },
    { label: 'Single-service pages', value: Math.max(0, 100 - sd.bookAndCallByPage.hubSharePct), tone: 'rest' },
  ];

  return (
    <div className={`${s.root} ${b.root} ${v.root}`}>
      {/* 1. The question, how to read it and the dates. */}
      <div className={b.intro}>
        <p className={b.question}>{scrub(sd.question)}</p>
        <p className={b.text}>{scrub(sd.howToRead)}</p>
        <dl className={b.when}>
          {(
            [
              ['Searches a month', w.demand],
              ['Google search', w.searchConsole],
              ['Maps', w.maps],
              ['Google profiles', w.googleProfiles],
              ['Book and Call', w.bookAndCall],
            ] as const
          )
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{scrub(value)}</dd>
              </div>
            ))}
        </dl>
        <DataFrom sources={sd.sources} />
      </div>

      {/* 2. The biggest gaps; the work order lives in the priority plan. */}
      <Figure
        title="Biggest gaps by search demand"
        takeaway={
          <>
            The most searched services where we show up least. The work order is in the <a href={docs('SEO progress/Start here/Priority plan')}>priority plan</a>.
          </>
        }
      >
        <ol className={v.cards}>
          {[...sd.doTheseFirst]
            .sort((x, y) => x.rank - y.rank)
            .map((d) => (
              <li key={d.rank} className={b.salon}>
                <p className={v.rank}>{String(d.rank).padStart(2, '0')}</p>
                <h4>{scrub(d.services)}</h4>
                <p>{scrub(d.why)}</p>
                <p>
                  <strong>What to do:</strong> {scrub(d.fix)}
                </p>
                <p className={b.meta}>
                  <strong>The page that should rank:</strong> {scrub(d.owner)}
                </p>
                <p className={b.meta}>
                  <strong>Where to check:</strong> {scrub(d.checkIn)}
                </p>
              </li>
            ))}
        </ol>
      </Figure>

      {/* 3. Every service, by demand. */}
      <Figure
        title="Every service we offer, by how many people search for it"
        takeaway="Searches a month in Massachusetts, next to how well we show up today."
        caption={
          <>
            Position: where we sit in Google’s results on average, 1 is the top ({scrub(w.searchConsole)}). Map: the share of points on the Local Falcon map where we are in the top
            3 ({scrub(w.maps)}). Google profile: the share of each profile’s top 20 search terms that are about the service, from Localo ({scrub(w.googleProfiles)}); point at it
            for the words. The map and profile figures come from different tools and are never added together.
          </>
        }
      >
        <div className={v.filters} role="group" aria-label="Show services">
          {['all', ...areas].map((a) => (
            <button key={a} type="button" className={v.filter} aria-pressed={area === a} onClick={() => setArea(a)}>
              {a === 'all' ? 'All' : a.replace(/^./, (ch) => ch.toUpperCase())}
            </button>
          ))}
        </div>

        <div className={v.tableView}>
          <Scroll>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Searches a month</th>
                  <th scope="col">How well we show up</th>
                  <th scope="col">Google search</th>
                  <th scope="col">Map, top 3 (Local Falcon)</th>
                  <th scope="col">Google profile searches (Localo)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.key}>
                    <th scope="row">
                      {scrub(r.service)}
                      <RowNote r={r} />
                    </th>
                    <td>
                      <Demand r={r} />
                    </td>
                    <td>
                      <VisibilityChip level={r.visibility} />
                    </td>
                    <td>
                      <SearchConsoleCell r={r} />
                    </td>
                    <td>
                      <MapCell r={r} />
                    </td>
                    <td>
                      <ProfileCell r={r} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Scroll>
        </div>

        {/* On a phone, each row is a card. */}
        <ul className={v.cardView}>
          {rows.map((r) => (
            <li key={r.key} className={b.salon}>
              <header className={b.salonHead}>
                <h4>{scrub(r.service)}</h4>
                <VisibilityChip level={r.visibility} />
              </header>
              <dl className={v.facts}>
                <div>
                  <dt>Searches a month</dt>
                  <dd>
                    <Demand r={r} />
                  </dd>
                </div>
                <div>
                  <dt>Google search</dt>
                  <dd>
                    <SearchConsoleCell r={r} />
                  </dd>
                </div>
                <div>
                  <dt>Map, top 3 (Local Falcon)</dt>
                  <dd>
                    <MapCell r={r} />
                  </dd>
                </div>
                <div>
                  <dt>Google profile searches (Localo)</dt>
                  <dd>
                    <ProfileCell r={r} />
                  </dd>
                </div>
              </dl>
              <RowNote r={r} />
            </li>
          ))}
        </ul>
      </Figure>

      {/* 4. Book and Call by page. */}
      <Figure title="Where Book and Call happen on service pages" takeaway={scrub(sd.bookAndCallByPage.explain)} caption={w.bookAndCall ? scrub(w.bookAndCall) : undefined}>
        <StackBar parts={hub} label="Book and Call clicks on service pages" />
        <Legend parts={hub} />
      </Figure>

      {/* 5. Next and caveats. */}
      <Figure title="Next">
        <ol className={b.list}>
          {sd.next.map((n) => (
            <li key={n}>{scrub(n)}</li>
          ))}
        </ol>
      </Figure>

      <details className={s.details}>
        <summary>What these numbers can’t tell us ({sd.caveats.length})</summary>
        <ul className={b.list}>
          {sd.caveats.map((x) => (
            <li key={x}>{scrub(x)}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
