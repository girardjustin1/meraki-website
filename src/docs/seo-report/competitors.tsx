import { useState } from 'react';
import { DataFrom } from './channel';
import { Figure, NoData } from './charts';
import { day, num, plain, report as defaultReport, salonName, type CompetitorLinks, type CompetitorRow, type Competitors as CompetitorData, type SeoReport } from './data';
import r from './report.module.css';
import s from './places.module.css';

/**
 * "Who we're up against": per salon, the verdict, the one sentence, top-3 share on three
 * searches (us vs the named rivals), the full table, what they do that we don't, and how to catch up.
 */

type Props = { data?: SeoReport | null };
const competitorsOf = (data: SeoReport | null | undefined): CompetitorData | null => (data === undefined ? defaultReport : data)?.competitors ?? null;

const SEARCHES: { key: keyof CompetitorRow['top3SharePct']; label: string }[] = [
  { key: 'nailSalon', label: 'Nail salon' },
  { key: 'pedicure', label: 'Pedicure' },
  { key: 'gelNails', label: 'Gel nails' },
];

/** Categorical slots 1–3 (validated on white: CVD ΔE ≥ 12.6; values are labeled on every bar). */
const SERIES = ['#257de0', '#f47230', '#00b894'];

const VERDICTS: Record<string, { icon: string; words: string }> = {
  DIRECT: { icon: '⚑', words: 'Direct rivals nearby' },
  INDIRECT: { icon: '◐', words: 'Some overlap' },
  NONE: { icon: '○', words: 'No close rival' },
};

function Verdict({ verdict }: { verdict: string }) {
  const v = VERDICTS[verdict.toUpperCase()] ?? { icon: '•', words: plain(verdict) };
  return (
    <span className={s.verdict}>
      <span aria-hidden="true">{v.icon}</span> {v.words}
    </span>
  );
}

const share = (v: number | null) => (v === null ? 'not found' : `${num(Math.round(v))}%`);
/** Nov 23 → Dec 14 when the re-scan has a value, else the one value. */
const shareThen = (then: number | null, now: number | null | undefined) =>
  now === undefined ? (
    share(then)
  ) : (
    <>
      {share(then)} → <strong>{share(now)}</strong>
    </>
  );

const LINKS: { key: keyof CompetitorLinks; label: string; icon: string }[] = [
  { key: 'website', label: 'Website', icon: '🌐' },
  { key: 'googleMaps', label: 'Google Maps', icon: '📍' },
  { key: 'instagram', label: 'Instagram', icon: '📷' },
  { key: 'facebook', label: 'Facebook', icon: '👥' },
  { key: 'tiktok', label: 'TikTok', icon: '🎵' },
  { key: 'bookingPage', label: 'Booking', icon: '📅' },
];

/** A competitor's own pages, as labeled links. "—" where a page could not be verified. Internal library only. */
export function CompetitorLinkRow({ links }: { links?: CompetitorLinks }) {
  if (!links) return null;
  return (
    <span className={s.links}>
      {LINKS.map(({ key, label, icon }, i) => {
        const href = links[key];
        return (
          <span key={key}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer nofollow">
                <span aria-hidden="true">{icon} </span>
                {label}
              </a>
            ) : (
              <span className={s.linkMissing}>
                {label}: <span aria-label="not verified">—</span>
              </span>
            )}
          </span>
        );
      })}
      {links.confidence && <span className={s.linkNote}>Note: {plain(links.confidence)}</span>}
    </span>
  );
}

type Series = { name: string; values: CompetitorRow['top3SharePct']; us?: boolean };

/** Grouped bars: one group per search, one bar per business, share of map points where it's in the top 3. */
function GroupedBars({ series }: { series: Series[] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div onMouseLeave={() => setActive(null)}>
      <ul className={r.legend}>
        {series.map((x, i) => (
          <li key={x.name}>
            <span className={r.key} style={{ background: SERIES[i] }} aria-hidden="true" />
            {x.us ? <strong>{x.name} (us)</strong> : x.name}
          </li>
        ))}
      </ul>
      <p className={s.readout} aria-live="polite">
        {active ?? <span className={s.hint}>Point at a bar for its value. 100% means top 3 everywhere on the map.</span>}
      </p>
      <div className={s.groups}>
        {SEARCHES.map((q) => (
          <div key={q.key} className={s.group} role="group" aria-label={q.label}>
            <p className={s.groupLabel}>{q.label}</p>
            {series.map((x, i) => {
              const v = x.values[q.key];
              const text = `${x.name}, ${q.label.toLowerCase()}: top 3 at ${share(v)} of map points`;
              return (
                <div
                  key={x.name}
                  className={`${s.hrow} ${s.grow}`}
                  tabIndex={0}
                  onMouseEnter={() => setActive(text)}
                  onFocus={() => setActive(text)}
                  onBlur={() => setActive(null)}
                  aria-label={text}
                >
                  <span className={s.htrack}>
                    <span className={s.hbar} style={{ width: `max(3px, calc((100% - 13rem) * ${(v ?? 0) / 100}))`, background: SERIES[i] }} />
                    <span className={s.hvalue}>
                      {share(v)} <span className={x.us ? s.usTag : s.hint}>{x.us ? 'us' : x.name}</span>
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Everything for one salon. */
export function SalonCompetitors({ data, salon }: Props & { salon: string }) {
  const c = competitorsOf(data);
  const x = c?.salons.find((y) => y.salon === salon);
  if (!c || !x) return <NoData what={`${salonName(salon)}: competitors`} />;
  const rivals = x.directCompetitors.map((n) => x.table.find((t) => t.name === n)).filter((t): t is CompetitorRow => !!t);
  const series: Series[] = [{ name: x.us.name || 'Meraki', values: x.us.top3SharePct, us: true }, ...rivals.slice(0, 2).map((t) => ({ name: t.name, values: t.top3SharePct }))];
  const scanDate = c.caveats.find((t) => /Nov 23/.test(t)) ? 'Nov 23' : null;
  return (
    <section className={s.salonBlock}>
      <div className={s.salonHead}>
        <h3 className={s.salonName}>{salonName(salon)}</h3>
        <Verdict verdict={x.verdict} />
      </div>
      <blockquote className={s.pull}>{plain(x.sentence)}</blockquote>
      {x.rescanDec14 && (
        <div className={s.rescan}>
          <p>
            <strong>Map re-scan, {day(x.rescanDec14.scanDate ?? '2026-12-14')}:</strong> {plain(x.rescanDec14.sentence)}
          </p>
          {x.rescanDec14.strongInTop3NotInTable.length > 0 && (
            <p>
              Also strong now, though not in the table below:{' '}
              {x.rescanDec14.strongInTop3NotInTable.map((t) => `${t.name}, top 3 at ${t.top3Spots} of ${t.of} spots`).join('; ')}.
            </p>
          )}
        </div>
      )}
      <Figure
        title={`${salonName(salon)}: how often each salon is in the map’s top 3`}
        takeaway={
          rivals.length
            ? `${rivals[0].name} is in the top 3 more often than us on ${SEARCHES.filter((q) => (rivals[0].top3SharePct[q.key] ?? 0) > (x.us.top3SharePct[q.key] ?? 0)).length} of 3 searches.`
            : undefined
        }
        caption={
          <>
            Share of points on a 7 × 7 map grid around the salon where each business shows in the top 3{scanDate ? `, scanned ${scanDate}` : ''}{x.us.top3SharePctDec14 ? '; in the table, Nov 23 → Dec 14 on the same grid' : ''}.{' '}
            <DataFrom sources={/localo/i.test(c.source) ? ['Local Falcon', 'Localo'] : 'Local Falcon'} />
          </>
        }
      >
        <GroupedBars series={series} />
        <table className={`${r.table} ${s.compTable}`}>
          <thead>
            <tr>
              <th scope="col">Salon</th>
              <th scope="col">Where</th>
              <th scope="col">Google rating</th>
              {SEARCHES.map((q) => (
                <th key={q.key} scope="col">
                  Top 3: {q.label.toLowerCase()}
                </th>
              ))}
              <th scope="col">Where they beat us</th>
            </tr>
          </thead>
          <tbody>
            <tr className={s.usRow}>
              <th scope="row">{x.us.name || 'Meraki'} (us)</th>
              <td>–</td>
              <td>{x.us.googleRating !== null ? `${x.us.googleRating} (${num(x.us.googleReviews ?? 0)} reviews)` : '–'}</td>
              {SEARCHES.map((q) => (
                <td key={q.key}>{shareThen(x.us.top3SharePct[q.key], x.us.top3SharePctDec14?.[q.key])}</td>
              ))}
              <td>–</td>
            </tr>
            {x.table.map((t) => (
              <tr key={t.name}>
                <th scope="row">
                  {t.name}
                  {x.directCompetitors.includes(t.name) && <span className={s.directTag}> ⚑ direct</span>}
                  <CompetitorLinkRow links={t.links} />
                </th>
                <td>
                  {plain(t.town)}, {t.distanceFromUs}
                </td>
                <td>{t.googleRating !== null ? `${t.googleRating} (${num(t.googleReviews ?? 0)} reviews)` : '–'}</td>
                {SEARCHES.map((q) => (
                  <td key={q.key}>{shareThen(t.top3SharePct[q.key], t.top3SharePctDec14?.[q.key])}</td>
                ))}
                <td>{plain(t.beatsUs ?? t.note) || '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Figure>
      {x.watch && x.watch.length > 0 && (
        <section className={s.watch}>
          <h4>Watching</h4>
          <ul>
            {x.watch.map((w) => (
              <li key={w.name}>
                <strong>{w.name}</strong>, {plain(w.town)}
                {w.googleRating !== null && ` · Google ${w.googleRating}★ (${num(w.googleReviews ?? 0)} reviews)`}
                <br />
                {plain(w.sentence)}
                <br />
                <CompetitorLinkRow links={w.links} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className={s.twoCol}>
        <section>
          <h4>What they do that we don’t</h4>
          <ul>
            {x.whatTheyDoThatWeDont.map((t) => (
              <li key={t}>{plain(t)}</li>
            ))}
          </ul>
        </section>
        <section>
          <h4>How we catch up</h4>
          <ul>
            {x.catchUp.map((t) => (
              <li key={t}>{plain(t)}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

/** Since the profile fixes, what's waiting on a paid re-scan, and what to keep in mind. */
export function CompetitorNotes({ data, asOf }: Props & { asOf?: string }) {
  const c = competitorsOf(data);
  if (!c) return <NoData what="Competitor notes" />;
  return (
    <div className={s.notes}>
      {c.recentPositionsNote && (
        <p className={s.since}>
          <strong>Since the Dec 11 profile fixes:</strong> {plain(c.recentPositionsNote.replace(/^Since the Dec 11 profile fixes,\s*/i, '').replace(/^./, (m) => m.toUpperCase()))}
        </p>
      )}
      {c.needsPaidPull && (
        <aside className={s.waitingNote}>
          <strong>
            <span aria-hidden="true">⏳</span> Waiting on a decision
          </strong>{' '}
          {plain(c.needsPaidPull)}
        </aside>
      )}
      <ul className={s.caveats}>
        {c.caveats.map((t) => (
          <li key={t}>{plain(t)}</li>
        ))}
      </ul>
      {asOf && <p className={s.hint}>Checked {day(asOf)}.</p>}
    </div>
  );
}
