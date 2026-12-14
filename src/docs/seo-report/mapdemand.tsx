import { NoData } from './charts';
import { NEEDS_ANSWER, plain, report as defaultReport, salonName, type SeoReport } from './data';
import m from './mapdemand.module.css';
import p from './searchpriority.module.css';
import t from './template.module.css';
import s from './report.module.css';

/**
 * Google Maps, in the new page layout (Dec 14, 2026): which maps to work on
 * first, and how many people in Massachusetts search for each map keyword.
 * Search volumes are public numbers. “Needs your answer” is a neutral tag,
 * never shown as approved or done. Local Falcon grids only, never mixed with
 * Localo’s.
 */

type Props = { data?: SeoReport | null };

const n = (v: number) => v.toLocaleString('en-US');
const WAITING = /waiting on (the )?owner|needs your answer/i;

/** “Start with these maps”: the map priority, in the same card style as “Focus on these”. */
export function MapPriority({ data = defaultReport }: Props) {
  const r = data?.mapRescan;
  const d = r?.demand;
  if (!data) return <NoData what="The map priority" />;
  if (!d?.mapPriority?.length)
    return (
      <div className={`${s.root} ${t.root}`}>
        <p className={p.pending}>Which maps to work on first arrives with the next data file from the SEO check.</p>
      </div>
    );
  const list = [...d.mapPriority].sort((a, b) => a.rank - b.rank);
  return (
    <div className={`${s.root} ${t.root}`}>
      <ol className={`sb-unstyled ${p.cards}`}>
        {list.map((x, i) => {
          const row = r?.rows.find((y) => y.salon === x.salon && y.keyword === x.keyword);
          const fam = d.families.find((f) => f.keyword === x.keyword);
          const waiting = x.status && WAITING.test(x.status);
          return (
            <li key={`${x.salon}|${x.keyword}`} className={p.card}>
              <span className={t.ordinal} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className={p.cardBody}>
                <p className={p.cardTitle}>
                  <span className={t.srOnly}>{i + 1}. </span>
                  <a href={`#map-rescan-${x.salon}`} className={p.cardLink}>
                    {salonName(x.salon)}: “{x.keyword}”
                  </a>
                </p>
                <p className={p.cardAction}>{plain(x.why)}</p>
                <p className={p.cardMeta}>
                  {row?.now && (
                    <strong className={m.top3}>
                      Top 3 at {row.before.top3Label.replace(/ of \d+$/, '')} → {row.now.top3Label} spots
                    </strong>
                  )}
                  {fam && <span className={`${p.badge} ${m.wrap}`}>≈{n(fam.monthlyMA)} searches a month in Massachusetts</span>}
                  {waiting && (
                    <span className={`${t.tag} ${t.tagWait}`} title={x.waitingOn ? plain(x.waitingOn) : undefined}>
                      {NEEDS_ANSWER}
                    </span>
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      {d.mapPriorityNote && <p className={s.caption}>{plain(d.mapPriorityNote)}</p>}
    </div>
  );
}

/** How many people search for each map keyword: one bar per keyword family, Massachusetts, a month. */
export function MapDemand({ data = defaultReport }: Props) {
  const d = data?.mapRescan?.demand;
  if (!data) return <NoData what="How many people search for each" />;
  if (!d?.families?.length) return <p className={p.pending}>How many people search for each map keyword arrives with the next data file from the SEO check.</p>;
  const fams = [...d.families].sort((a, b) => a.demandRank - b.demandRank);
  const max = Math.max(...fams.map((f) => f.monthlyMA));
  return (
    <div className={s.root}>
      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>Searches a month in Massachusetts, by map keyword</p>
          <p className={s.takeaway}>{plain(d.line)}</p>
        </figcaption>
        <ul className={`sb-unstyled ${m.bars}`} aria-label="Searches a month in Massachusetts">
          {fams.map((f) => (
            <li key={f.keyword} className={m.bar} title={`${f.label}: about ${n(f.monthlyMA)} searches a month (${plain(f.covers)})`}>
              <span className={m.label}>{f.label}</span>
              <span className={m.track} aria-hidden="true">
                <span className={m.fill} style={{ width: `${Math.max(0.6, (f.monthlyMA / max) * 100)}%` }} />
              </span>
              <span className={m.value}>≈{n(f.monthlyMA)}</span>
            </li>
          ))}
        </ul>
        <p className={s.caption}>
          Searches a month across Massachusetts. Town-level numbers are too small to compare: they bottom out at 10 and can’t tell gel, lashes and HydraFacial apart. Data from:{' '}
          {plain(d.source)}
        </p>
        <details className={s.details}>
          <summary>See the numbers</summary>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Map keyword</th>
                <th scope="col">Searches it counts</th>
                <th scope="col">A month in Massachusetts</th>
              </tr>
            </thead>
            <tbody>
              {fams.flatMap((f) =>
                f.parts.map((part, i) => (
                  <tr key={`${f.keyword}|${part.keywords.join('|')}`}>
                    {i === 0 ? (
                      <th scope="row" rowSpan={f.parts.length}>
                        {f.label}
                        <span className={m.total}>≈{n(f.monthlyMA)} in all</span>
                      </th>
                    ) : null}
                    <td>{part.keywords.map((k) => `“${k}”`).join(' / ')}</td>
                    <td className={m.num}>{n(part.monthly)}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
          {d.rule && <p className={s.caption}>{plain(d.rule)}</p>}
        </details>
      </figure>
    </div>
  );
}

/** The two together, for the Google Maps page. */
export function MapDemandAndPriority({ data = defaultReport }: Props) {
  return (
    <>
      <MapPriority data={data} />
      <MapDemand data={data} />
    </>
  );
}
