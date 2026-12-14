import { NoData } from './charts';
import { day, plain, report as defaultReport, salonName, type MapRescan, type SeoReport } from './data';
import s from './report.module.css';

/**
 * The like-for-like map re-scan (Dec 14, 2026): the same Local Falcon searches
 * on the same 7×7 grids as the Nov 23 baseline, so the two dates can be read
 * side by side. Never mixed with Localo's maps, which track other searches.
 */

type Row = MapRescan['rows'][number];

/** The verdict in words, with a badge that repeats it (never color alone). */
function Verdict({ row }: { row: Row }) {
  const tone = /^better|more widely/i.test(row.class) ? s.better : /^worse|less widely/i.test(row.class) ? s.worse : s.same;
  const arrow = tone === s.better ? '▲' : tone === s.worse ? '▼' : '●';
  return (
    <span className={`${s.badge} ${tone}`}>
      <span aria-hidden="true">{arrow}</span>
      {/^absent$/i.test(row.class) ? 'Not on the map either time' : row.class}
      {row.change?.withinNoise && !/^absent$/i.test(row.class) ? ' (within the noise)' : ''}
    </span>
  );
}

const points = (n: number) => `${n} ${n === 1 ? 'point' : 'points'}`;
const rank = (n: number | null | undefined) => (n === null || n === undefined ? '–' : `#${(Math.round(n * 10) / 10).toString()}`);

export function MapRescanTable({ data = defaultReport, salon }: { data?: SeoReport | null; salon?: string }) {
  const r = data?.mapRescan;
  if (!r) return <NoData what="The map re-scan" />;
  const salons = salon ? [salon] : [...new Set(r.rows.map((row) => row.salon))];
  return (
    <div className={s.root}>
      {salons.map((sal) => {
        const rows = r.rows.filter((row) => row.salon === sal);
        const sentence = r.perSalon.find((p) => p.salon === sal)?.sentence;
        const demand = rows.some((row) => row.demandMonthlyMA != null);
        return (
          <figure key={sal} id={`map-rescan-${sal}`} className={s.figure}>
            <figcaption>
              <p className={s.title}>
                {salonName(sal)}: {day(r.baselineDate)} vs {day(r.scanDate)}, same searches, same grid
              </p>
              {sentence && <p className={s.takeaway}>{plain(sentence)}</p>}
            </figcaption>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">Search</th>
                  {demand && <th scope="col">Searches a month in Massachusetts</th>}
                  <th scope="col">In the top 3</th>
                  <th scope="col">Shows up at</th>
                  <th scope="col">Average rank where shown</th>
                  <th scope="col">#1 most often</th>
                  <th scope="col">Verdict</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.gridId}>
                    <th scope="row">“{row.keyword}”</th>
                    {demand && (
                      <td>
                        {row.demandMonthlyMA != null ? `≈${row.demandMonthlyMA.toLocaleString('en-US')}` : '–'}
                        {row.demandRank != null && (
                          <span className={s.caption} style={{ display: 'block' }}>
                            {row.demandRank === 1 ? 'most searched' : `#${row.demandRank} of ${new Set(r.rows.map((x) => x.keyword)).size}`}
                          </span>
                        )}
                      </td>
                    )}
                    <td>
                      {row.before.top3Label} → <strong>{row.now?.top3Label ?? '–'}</strong>
                    </td>
                    <td>
                      {row.before.foundIn} → <strong>{row.now?.foundIn ?? '–'}</strong> of 49
                    </td>
                    <td>
                      {rank(row.before.avgRankWhenFound)} → <strong>{rank(row.now?.avgRankWhenFound)}</strong>
                    </td>
                    <td>
                      {row.now?.leader && row.now.leader !== row.before.leader ? (
                        <>
                          {row.before.leader ?? '–'} → <strong>{row.now.leader}</strong>
                        </>
                      ) : (
                        (row.now?.leader ?? row.before.leader ?? '–')
                      )}
                    </td>
                    <td>
                      <Verdict row={row} />
                      {row.pointChanges && row.pointChanges.better + row.pointChanges.worse > 0 && (
                        <span className={s.caption} style={{ display: 'block', marginTop: '0.25rem' }}>
                          Better at {points(row.pointChanges.better)}, worse at {points(row.pointChanges.worse)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={s.caption}>
              Lower rank is better. A move of {r.noiseBandTop3Points} or fewer top-3 points is treated as noise. Data from: {r.source}.
              {demand ? ' Searches a month are for all of Massachusetts (Google Ads search volume); town-level numbers are too small to compare.' : ''}
            </p>
          </figure>
        );
      })}
      <details className={s.details}>
        <summary>Why maps move on their own, and what else changed</summary>
        <p>{plain(r.noise)}</p>
        <ul>
          {r.confounders.map((c) => (
            <li key={c}>{plain(c)}</li>
          ))}
        </ul>
        <p>
          <strong>Next check:</strong> {plain(r.nextCheck)}
        </p>
      </details>
    </div>
  );
}
