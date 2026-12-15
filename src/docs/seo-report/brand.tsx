/**
 * Brand search for “Meraki” (Dec 15, 2026), from the SEO check's brandSearch file:
 * how much of our Google search is people who already know the name, whether each salon wins its own name,
 * how the Google profiles are found, and what that means for Book and Call.
 *
 * Shares, click rates and positions only: the file holds no counts. Every sentence goes through scrub().
 * Local Falcon map data stays in its own section (Google Maps and profiles); it is not mixed in here.
 */
import type { ReactNode } from 'react';
import { Figure, NoData } from './charts';
import { DataFrom, StatusBadge } from './channel';
import { scrub } from './bookcall';
import { report as defaultReport, type BrandLanding, type BrandSearch, type SeoReport } from './data';
import s from './report.module.css';
import b from './brand.module.css';

type Props = { data?: SeoReport | null };
const useBrand = (data: SeoReport | null | undefined): BrandSearch | undefined => (data === undefined ? defaultReport : data)?.brandSearch;

const pct = (n: number | null | undefined, digits = 0) => (n == null ? '–' : `${n.toFixed(digits)}%`);
const pos = (n: number | null | undefined) => (n == null ? '–' : n.toFixed(1));
/** Lower is better for a position, higher for a click rate; the words carry the meaning, the arrow repeats it. */
function Change({ before, after, lowerIsBetter, unit = '' }: { before: number | null; after: number | null; lowerIsBetter?: boolean; unit?: string }) {
  if (before == null || after == null) return <>–</>;
  const fmt = (n: number) => (unit === '%' ? pct(n, 1) : pos(n));
  const diff = after - before;
  const same = Math.abs(diff) < (unit === '%' ? 1 : 0.2);
  const better = lowerIsBetter ? diff < 0 : diff > 0;
  const word = same ? 'about the same' : better ? 'better' : 'worse';
  return (
    <span className={b.change}>
      {fmt(before)} → {fmt(after)}{' '}
      <span className={same ? b.same : better ? b.better : b.worse}>
        <span aria-hidden="true">{same ? '●' : better ? '▲' : '▼'}</span> {word}
      </span>
    </span>
  );
}

export type Segment = { label: string; value: number; tone: 'ours' | 'other' | 'rest' | 'home' };

/** A 100% bar with a 2px gap between parts, a value inside each wide part and a legend underneath. */
export function StackBar({ parts, label }: { parts: Segment[]; label: string }) {
  const shown = parts.filter((p) => p.value > 0);
  return (
    <div className={b.stackWrap}>
      <div className={b.stack} role="img" aria-label={`${label}: ${shown.map((p) => `${p.label} ${pct(p.value, p.value % 1 ? 1 : 0)}`).join(', ')}`}>
        {shown.map((p) => (
          <span key={p.label} className={`${b.seg} ${b[p.tone]}`} style={{ flexGrow: p.value }} title={`${p.label}: ${pct(p.value, p.value % 1 ? 1 : 0)}`} />
        ))}
      </div>
    </div>
  );
}

const share = (n: number) => pct(n, n % 1 ? 1 : 0);

export function Legend({ parts, keysOnly }: { parts: Segment[]; keysOnly?: boolean }) {
  return (
    <ul className={b.legend}>
      {parts.map((p) => (
        <li key={p.label}>
          <span className={`${b.swatch} ${b[p.tone]}`} aria-hidden="true" />
          {p.label}
          {!keysOnly && <strong> {share(p.value)}</strong>}
        </li>
      ))}
    </ul>
  );
}

/** Every part's value in words under a bar, so the small parts are readable too. */
function Values({ parts }: { parts: Segment[] }) {
  return (
    <p className={b.values} aria-hidden="true">
      {parts.map((p) => `${p.label} ${share(p.value)}`).join(' · ')}
    </p>
  );
}

/** Where brand clicks land: the salon's own page, the home page, anything else. */
function landingParts(rows: BrandLanding[], salon: string): Segment[] {
  const salonPage = rows.filter((r) => r.page.startsWith('/locations/')).reduce((a, r) => a + r.share, 0);
  const home = rows.filter((r) => r.page === '/').reduce((a, r) => a + r.share, 0);
  const rest = Math.max(0, Math.round((100 - salonPage - home) * 10) / 10);
  return [
    { label: `${salon} page`, value: salonPage, tone: 'ours' },
    { label: 'Home page', value: home, tone: 'home' },
    { label: 'Other pages', value: rest, tone: 'rest' },
  ];
}

/** A table that scrolls sideways on a phone, with a hint that it does. */
export function Scroll({ children }: { children: ReactNode }) {
  return (
    <>
      <p className={b.swipeHint}>Swipe sideways to see the whole table.</p>
      <div className={b.scroll}>{children}</div>
    </>
  );
}

/** Brand search for “Meraki”: the whole section, top to bottom. */
export function BrandSearchBlock({ data }: Props) {
  const bs = useBrand(data);
  if (!bs) return <NoData what="Brand search for “Meraki”" />;
  const w = bs.window;
  const split: Segment[] = [
    { label: 'Searches with our name', value: bs.brandVsNonBrand.brandShareOfClicks, tone: 'ours' },
    { label: 'Everything else (non-brand)', value: bs.brandVsNonBrand.nonBrandShareOfClicks, tone: 'other' },
  ];
  const queries = [...bs.topQueries].sort((x, y) => y.shareOfBrandClicks - x.shareOfBrandClicks);
  const before = w.beforeMove ? `Before: ${w.beforeMove}` : 'Before';
  const after = w.afterMove ? `After: ${w.afterMove}` : 'After';

  return (
    <div className={`${s.root} ${b.root}`}>
      {/* 1. The question, the answer and the dates. */}
      <div className={b.intro}>
        <p className={b.question}>{scrub(bs.question)}</p>
        <p className={b.headline}>{scrub(bs.headline)}</p>
        <dl className={b.when}>
          <div>
            <dt>Google search</dt>
            <dd>{scrub(w.searchConsole)}</dd>
          </div>
          {w.beforeMove && w.afterMove && (
            <div>
              <dt>Before and after the site move</dt>
              <dd>
                {scrub(w.beforeMove)} · {scrub(w.afterMove)}
              </dd>
            </div>
          )}
          {w.googleProfiles && (
            <div>
              <dt>Google profiles</dt>
              <dd>{scrub(w.googleProfiles)}</dd>
            </div>
          )}
          {w.bookAndCall && (
            <div>
              <dt>Book and Call</dt>
              <dd>{scrub(w.bookAndCall)}</dd>
            </div>
          )}
        </dl>
        <DataFrom sources={bs.sources} />
      </div>

      {/* 2. Brand vs non-brand. */}
      <Figure
        title="Clicks from Google search: our name or not"
        takeaway={`${pct(bs.brandVsNonBrand.brandShareOfClicks)} of search clicks come from searches with our name; ${pct(bs.brandVsNonBrand.nonBrandShareOfClicks)} from everything else.`}
        caption={scrub(bs.brandVsNonBrand.explain)}
      >
        <StackBar parts={split} label="Clicks from Google search" />
        <Legend parts={split} />
      </Figure>

      {/* 3. The groups of brand searches. */}
      <Figure
        title="The searches with our name, in groups"
        takeaway="Searches with “meraki” and a service or a town bring most of our brand clicks. When people search for other businesses named Meraki, we sit far down the results."
        caption={`${before}. ${after}. Positions: 1 is the top of Google’s results.`}
      >
        <Scroll>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Searches</th>
                <th scope="col">Share of all search clicks</th>
                <th scope="col">Click rate</th>
                <th scope="col">Average position</th>
                <th scope="col">Shown on a phone</th>
                <th scope="col">Position, before → after</th>
                <th scope="col">Click rate, before → after</th>
              </tr>
            </thead>
            <tbody>
              {bs.groups.map((g) => (
                <tr key={g.label} className={g.shareOfAllSearchClicks === 0 ? b.muted : undefined}>
                  <th scope="row">
                    {scrub(g.label)}
                    {g.shareOfAllSearchClicks === 0 && <span className={b.rowNote}>The name is shared: these searches are about other businesses.</span>}
                  </th>
                  <td>{pct(g.shareOfAllSearchClicks, 1)}</td>
                  <td>{pct(g.clickThroughRate, 1)}</td>
                  <td>{pos(g.averagePosition)}</td>
                  <td>{pct(g.mobileShareOfImpressions)}</td>
                  <td>
                    <Change before={g.positionBefore} after={g.positionAfter} lowerIsBetter />
                  </td>
                  <td>
                    <Change before={g.clickThroughRateBefore} after={g.clickThroughRateAfter} unit="%" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
        {bs.groups.some((g) => g.clickThroughRateMobile != null) && (
          <details className={s.details}>
            <summary>Click rate on a phone and on a computer</summary>
            <Scroll>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th scope="col">Searches</th>
                    <th scope="col">On a phone</th>
                    <th scope="col">On a computer</th>
                  </tr>
                </thead>
                <tbody>
                  {bs.groups.map((g) => (
                    <tr key={g.label}>
                      <th scope="row">{scrub(g.label)}</th>
                      <td>{pct(g.clickThroughRateMobile, 1)}</td>
                      <td>{pct(g.clickThroughRateDesktop, 1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Scroll>
          </details>
        )}
      </Figure>

      {/* 4. The top brand searches. */}
      <Figure
        title="The top searches with our name"
        takeaway="Most searches with a town in them find us first, but not yet “meraki lynnfield”. “meraki spa” and “meraki nails” aren’t first yet either."
        caption={`${scrub(w.searchConsole)}. Share of brand clicks: out of every 100 clicks from searches with our name. Position under 1.5: we are usually the first result.`}
      >
        <Scroll>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Search</th>
                <th scope="col">Share of brand clicks</th>
                <th scope="col">Click rate</th>
                <th scope="col">Average position</th>
              </tr>
            </thead>
            <tbody>
              {queries.map((q) => (
                <tr key={q.query}>
                  <th scope="row">“{q.query}”</th>
                  <td>{pct(q.shareOfBrandClicks, 1)}</td>
                  <td>{pct(q.clickThroughRate, 1)}</td>
                  <td>
                    {pos(q.averagePosition)}
                    {q.averagePosition < 1.5 && ' '}
                    {q.averagePosition < 1.5 && (
                      <span className={b.first}>
                        <span aria-hidden="true">✓</span> usually first
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      </Figure>

      {/* 5. Does each salon own its name? */}
      <Figure title="Does each salon own its name?" caption={`Where clicks land. ${before}. ${after}.`}>
        <div className={b.salons}>
          {bs.salonOwnsItsName.map((x) => {
            const pb = landingParts(x.landingBefore, x.salon);
            const pa = landingParts(x.landingAfter, x.salon);
            return (
              <article key={x.salon} className={b.salon}>
                <header className={b.salonHead}>
                  <h4>{x.salon}</h4>
                  <StatusBadge status={x.verdict} />
                </header>
                <p className={b.meta}>Searches: {scrub(x.searches)}</p>
                <p className={b.bigLine}>
                  <strong>{pos(x.averagePosition)}</strong> average position
                </p>
                <p className={b.barTitle}>Where clicks landed before Dec 10</p>
                <StackBar parts={pb} label={`${x.salon}, where clicks landed before Dec 10`} />
                <Values parts={pb} />
                <p className={b.barTitle}>Since Dec 10</p>
                <StackBar parts={pa} label={`${x.salon}, where clicks landed since Dec 10`} />
                <Values parts={pa} />
                <Legend parts={pa} keysOnly />
                <p>{scrub(x.note)}</p>
              </article>
            );
          })}
        </div>
      </Figure>

      {/* 6. How people find each Google profile (Localo). */}
      {bs.googleProfiles && (
        <Figure
          title="How people find each Google profile"
          takeaway="Most of the top searches for both profiles use our name. Newburyport gets more searches from people looking for a service in town."
          caption={
            <>
              {scrub(bs.googleProfiles.source)} {w.googleProfiles ? `${scrub(w.googleProfiles)}.` : ''} {scrub(bs.googleProfiles.mapsNote)}
            </>
          }
        >
          <div className={b.salons}>
            {bs.googleProfiles.salons.map((x) => {
              const parts: Segment[] = [
                { label: 'Our name', value: x.brandShare, tone: 'ours' },
                { label: 'A service or a town', value: x.discoveryShare, tone: 'other' },
                { label: 'Other salons’ names', value: x.otherSalonNamesShare, tone: 'rest' },
              ];
              return (
                <article key={x.salon} className={b.salon}>
                  <h4>{x.salon}</h4>
                  <StackBar parts={parts} label={`${x.salon} Google profile, top searches`} />
                  <Legend parts={parts} />
                  <p>{scrub(x.note)}</p>
                </article>
              );
            })}
          </div>
        </Figure>
      )}

      {/* 7. Book and Call: an estimate. */}
      {bs.bookAndCall && (
        <Figure
          title="Book and Call taps from search: how many began with our name"
          takeaway={
            <>
              <span className={b.estimate}>Estimate</span> About {pct(bs.bookAndCall.estimatedBrandShare)} of search visits that tapped Book or Call likely started with a search
              for our name.
            </>
          }
          caption={w.bookAndCall ? scrub(w.bookAndCall) : undefined}
        >
          <div className={s.cards}>
            <div className={s.card}>
              <span className={s.cardMetric}>Came through the Google profile links</span>
              <strong className={b.big}>{pct(bs.bookAndCall.shareFromGoogleProfileLinks)}</strong>
              <span className={s.cardNote}>Of search visits that tapped Book or Call.</span>
            </div>
            <div className={s.card}>
              <span className={s.cardMetric}>Started with a search for our name</span>
              <strong className={b.big}>about {pct(bs.bookAndCall.estimatedBrandShare)}</strong>
              <span className={s.cardNote}>An estimate, not a measure.</span>
            </div>
            {bs.bookAndCall.lynnfieldShareOfProfileWebsiteVisits != null && (
              <div className={s.card}>
                <span className={s.cardMetric}>Profile website visits from Lynnfield</span>
                <strong className={b.big}>{pct(bs.bookAndCall.lynnfieldShareOfProfileWebsiteVisits)}</strong>
                <span className={s.cardNote}>Of website visits from the two Google profiles.</span>
              </div>
            )}
          </div>
          <p className={b.text}>{scrub(bs.bookAndCall.explain)}</p>
          {bs.bookAndCall.lynnfieldNote && <p className={b.text}>{scrub(bs.bookAndCall.lynnfieldNote)}</p>}
        </Figure>
      )}

      {/* 8. Findings, next and caveats. */}
      <Figure title="What we found">
        <Scroll>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Finding</th>
                <th scope="col">Why it matters</th>
                <th scope="col">Where to check</th>
              </tr>
            </thead>
            <tbody>
              {bs.findings.map((f) => (
                <tr key={f.finding}>
                  <th scope="row">{scrub(f.finding)}</th>
                  <td>{scrub(f.why)}</td>
                  <td className={b.meta}>{scrub(f.checkIn)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      </Figure>

      <Figure title="Next">
        <ol className={b.list}>
          {bs.next.map((n) => (
            <li key={n}>{scrub(n)}</li>
          ))}
        </ol>
      </Figure>

      <details className={s.details}>
        <summary>What these numbers can’t tell us ({bs.caveats.length})</summary>
        <ul className={b.list}>
          {bs.caveats.map((c) => (
            <li key={c}>{scrub(c)}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
