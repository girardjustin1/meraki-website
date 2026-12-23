import { useEffect, useMemo, useRef, useState } from 'react';
import { NoData } from './charts';
import { day, isScan, plain, report as defaultReport, salonName, type GridPoint, type GridScan, type MapGrid, type SeoReport } from './data';
import s from './mapgrid.module.css';

/**
 * Where each salon shows on the Google map, search by search: the rank at
 * each point of a map grid, before and now, drawn over a plain map.
 *
 * Localo and Local Falcon grids are never compared with each other: they
 * track different searches on differently shaped grids. The map tiles are
 * OpenFreeMap's (no key), as on the site's own location maps.
 */

type Salon = 'lynnfield' | 'newburyport';
/** A town proposed as a Google profile service area (report only, not on the site). */
type AreaTown = { rank: number; town: string; milesFromSalon: number; townSearchesPerMonth: number | null; why: string };
type Source = 'Localo' | 'Local Falcon';

const SOURCES: { key: Source; label: string }[] = [
  { key: 'Localo', label: 'Town-name searches (Localo)' },
  { key: 'Local Falcon', label: 'Service searches (Local Falcon)' },
];

/** Town centres used for the labels and the one-line summary. */
const TOWNS: Record<Salon, { name: string; lat: number; lng: number; label?: boolean }[]> = {
  lynnfield: [
    { name: 'Lynnfield', lat: 42.5387, lng: -71.0481 },
    { name: 'Saugus', lat: 42.4648, lng: -71.0101, label: true },
    { name: 'Peabody', lat: 42.5279, lng: -70.9287, label: true },
    { name: 'Lynn', lat: 42.4668, lng: -70.9495, label: true },
    { name: 'Wakefield', lat: 42.5064, lng: -71.0728 },
    { name: 'Danvers', lat: 42.5751, lng: -70.9301 },
    { name: 'Reading', lat: 42.5257, lng: -71.0953 },
    { name: 'Middleton', lat: 42.5951, lng: -71.0162 },
    { name: 'North Reading', lat: 42.5751, lng: -71.0787 },
    { name: 'Melrose', lat: 42.4584, lng: -71.0662 },
    { name: 'Malden', lat: 42.4251, lng: -71.0662 },
    { name: 'Salem', lat: 42.5195, lng: -70.8967 },
    { name: 'Beverly', lat: 42.5584, lng: -70.88 },
    { name: 'Woburn', lat: 42.4793, lng: -71.1523 },
    { name: 'Lowell', lat: 42.6334, lng: -71.3162 },
    { name: 'Lawrence', lat: 42.707, lng: -71.1631 },
    { name: 'Gloucester', lat: 42.6159, lng: -70.662 },
    { name: 'Newton', lat: 42.337, lng: -71.2092 },
  ],
  newburyport: [
    { name: 'Newburyport', lat: 42.8126, lng: -70.8773 },
    { name: 'Amesbury', lat: 42.8584, lng: -70.93, label: true },
    { name: 'Salisbury', lat: 42.8418, lng: -70.8606, label: true },
    { name: 'Haverhill', lat: 42.7762, lng: -71.0773, label: true },
    { name: 'Newbury', lat: 42.7934, lng: -70.8701 },
    { name: 'West Newbury', lat: 42.8015, lng: -70.9895 },
    { name: 'Georgetown', lat: 42.7251, lng: -70.9912 },
    { name: 'Merrimac', lat: 42.8306, lng: -71.0034 },
    { name: 'Groveland', lat: 42.7604, lng: -71.0312 },
    { name: 'Rowley', lat: 42.7165, lng: -70.8787 },
    { name: 'Ipswich', lat: 42.6792, lng: -70.8412 },
    { name: 'Lawrence', lat: 42.707, lng: -71.1631 },
    { name: 'Seabrook, NH', lat: 42.8948, lng: -70.8712 },
    { name: 'Hampton, NH', lat: 42.9376, lng: -70.8389 },
    { name: 'Exeter, NH', lat: 42.9814, lng: -70.9478 },
    { name: 'Plaistow, NH', lat: 42.8365, lng: -71.0948 },
  ],
};

/* ——— Ranks in words ——— */

type Band = 'top3' | 'top10' | 'top20' | 'missing';
const band = (rank: number | null): Band => (rank === null ? 'missing' : rank <= 3 ? 'top3' : rank <= 10 ? 'top10' : 'top20');
const BANDS: { key: Band; label: string; sample: string }[] = [
  { key: 'top3', label: '1–3: top 3', sample: '2' },
  { key: 'top10', label: '4–10', sample: '7' },
  { key: 'top20', label: '11–20', sample: '15' },
  { key: 'missing', label: 'Not in the top 20', sample: '–' },
];
const rankText = (rank: number | null) => (rank === null ? '–' : String(rank));
const tip = (p: GridPoint, from?: { lat: number; lng: number }) =>
  `${p.ourRank === null ? 'Not in the top 20' : `Our rank: ${p.ourRank}`}${p.top1 ? ` · #1 here: ${p.top1}` : ''}${from ? ` · ${round1(miles(p, from))} mi from the salon` : ''}`;
const round1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** Miles between two points (good enough at this scale). */
const miles = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const dLat = (a.lat - b.lat) * 69;
  const dLng = (a.lng - b.lng) * 69 * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  return Math.hypot(dLat, dLng);
};

/** Each grid point goes with its nearest town, if one is within 2.5 miles. */
function byTown(points: GridPoint[], salon: Salon) {
  const groups = new Map<string, GridPoint[]>();
  points.forEach((p) => {
    let best: { name: string; d: number } | null = null;
    for (const t of TOWNS[salon]) {
      const d = miles(p, t);
      if (d < 2.5 && (!best || d < best.d)) best = { name: t.name, d };
    }
    if (best) groups.set(best.name, [...(groups.get(best.name) ?? []), p]);
  });
  return [...groups].map(([town, pts]) => ({ town, points: pts, avg: pts.reduce((sum, p) => sum + (p.ourRank ?? 21), 0) / pts.length }));
}

const mostCommon = (items: (string | null)[]) => {
  const counts = new Map<string, number>();
  items.forEach((i) => i && counts.set(i, (counts.get(i) ?? 0) + 1));
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
};

/** One plain sentence about a scan: where we are strong, where weak, and who leads there. */
export function gridSentence(scan: GridScan, salon: Salon) {
  const pts = scan.points;
  if (!pts.length) return 'No points in this scan.';
  if (pts.every((p) => p.ourRank === null))
    return `We don’t show up in the top 20 anywhere on this map; ${mostCommon(pts.map((p) => p.top1)) ?? 'another salon'} leads on most of it.`;
  if (pts.every((p) => p.ourRank !== null && p.ourRank <= 3)) return 'We’re in the top 3 at every point on this map.';
  const towns = byTown(pts, salon).sort((a, b) => a.avg - b.avg);
  if (towns.length < 2) {
    const share = Math.round((pts.filter((p) => band(p.ourRank) === 'top3').length / pts.length) * 100);
    return `In the top 3 at ${share}% of the points; ${mostCommon(pts.filter((p) => band(p.ourRank) !== 'top3').map((p) => p.top1)) ?? 'other salons'} leads where we don’t.`;
  }
  const best = towns[0];
  const worst = towns[towns.length - 1];
  const where = (avg: number) => (avg >= 20.5 ? 'not in the top 20' : `about #${Math.round(avg)}`);
  const leader = mostCommon(worst.points.filter((p) => p.ourRank !== 1).map((p) => p.top1));
  if (worst.avg <= 3) return `In the top 3 around every nearby town; weakest toward ${worst.town} (${where(worst.avg)}).`;
  return `Strong around ${best.town} (${where(best.avg)}); weak toward ${worst.town} (${where(worst.avg)})${leader ? `, where ${leader} leads` : ''}.`;
}

/* ——— The map ——— */

let maplibre: Promise<typeof import('maplibre-gl')> | null = null;

/** maplibre-gl, its stylesheet and its worker, loaded once and only when a map is shown. */
function loadMaplibre() {
  maplibre ??= Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css?url'), import('maplibre-gl/dist/maplibre-gl-worker.mjs?url')]).then(
    ([mod, css, worker]) => {
      if (!document.querySelector('link[data-maplibre]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = css.default;
        link.dataset.maplibre = '';
        document.head.append(link);
      }
      const lib = (mod as unknown as { default?: typeof mod }).default ?? mod;
      lib.setWorkerUrl(worker.default);
      return lib;
    },
  );
  return maplibre;
}

function GridMap({ grid, scan, title, leader, areas }: { grid: MapGrid; scan: GridScan; title: string; leader?: string | null; areas?: AreaTown[] }) {
  const el = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    let map: import('maplibre-gl').Map | undefined;
    let resize: ResizeObserver | undefined;
    let cancelled = false;
    loadMaplibre()
      .then((lib) => {
        if (cancelled) return;
        map = new lib.Map({
          container: node,
          style: 'https://tiles.openfreemap.org/styles/positron',
          center: [grid.center.lng, grid.center.lat],
          zoom: 10,
          cooperativeGestures: true,
          attributionControl: { compact: false },
        });
        const bounds = new lib.LngLatBounds();
        scan.points.forEach((p) => bounds.extend([p.lng, p.lat]));
        bounds.extend([grid.center.lng, grid.center.lat]);
        // The named neighbouring towns are always in view, so the map shows which way is which.
        const towns = TOWNS[grid.salon as Salon] ?? [];
        towns.filter((t) => t.label).forEach((t) => bounds.extend([t.lng, t.lat]));
        const m = map;
        const fit = () => {
          m.resize();
          m.fitBounds(bounds, { padding: 34, duration: 0 });
        };
        // Fit again whenever the frame changes size (the stylesheet arriving, a narrow screen, the panel opening).
        resize = new ResizeObserver(fit);
        resize.observe(node);
        fit();
        // The map's own place names are hidden; the towns are labelled below, once each, in one style.
        m.on('load', () => ['label_other', 'label_village', 'label_town', 'label_city'].forEach((id) => m.getLayer(id) && m.setLayoutProperty(id, 'visibility', 'none')));
        const width = node.clientWidth;
        // Labels only where they fit inside the frame, not cut by its edge.
        const inside = (lng: number, lat: number, margin: number) => {
          const at = m.project([lng, lat]);
          return at.x > margin && at.x < width - margin && at.y > 14 && at.y < node.clientHeight - 24;
        };

        // Town names first, so the rank circles sit above them.
        towns.forEach((t) => {
          if (!inside(t.lng, t.lat, 36)) return;
          const area = areas?.find((a) => a.town === t.name);
          const label = document.createElement('span');
          label.className = area ? `${s.town} ${s.areaTown}` : s.town;
          label.textContent = area ? `${area.rank} · ${t.name}` : t.name;
          label.setAttribute('aria-hidden', 'true');
          new lib.Marker({ element: label, anchor: 'center' }).setLngLat([t.lng, t.lat]).addTo(m);
        });

        // One Tab stop per map; the arrow keys then move to the nearest point in that direction.
        const dots: HTMLButtonElement[] = [];
        const step = (from: number, key: string) => {
          const a = m.project([scan.points[from].lng, scan.points[from].lat]);
          let best = -1;
          let bestScore = Infinity;
          scan.points.forEach((q, j) => {
            if (j === from) return;
            const b = m.project([q.lng, q.lat]);
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const [along, across] = key === 'ArrowRight' ? [dx, dy] : key === 'ArrowLeft' ? [-dx, dy] : key === 'ArrowDown' ? [dy, dx] : [-dy, dx];
            if (along < 4 || Math.abs(across) > along * 1.5) return;
            const score = along + Math.abs(across) * 2;
            if (score < bestScore) {
              bestScore = score;
              best = j;
            }
          });
          return best;
        };
        const moveTo = (from: number, to: number) => {
          if (to < 0 || to === from) return;
          dots[from].tabIndex = -1;
          dots[to].tabIndex = 0;
          dots[to].focus();
        };
        scan.points.forEach((p, i) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.tabIndex = i === 0 ? 0 : -1;
          dot.addEventListener('keydown', (e) => {
            if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) moveTo(i, step(i, e.key));
            else if (e.key === 'Home') moveTo(i, 0);
            else if (e.key === 'End') moveTo(i, scan.points.length - 1);
            else return;
            // Keep the map from panning as well.
            e.preventDefault();
            e.stopPropagation();
          });
          dots.push(dot);
          dot.className = `${s.point} ${s[band(p.ourRank)]} ${leader && p.top1 === leader ? s.led : ''}`;
          dot.setAttribute('aria-label', `Point ${i + 1}: ${tip(p, grid.center)}`);
          const num = document.createElement('span');
          num.textContent = rankText(p.ourRank);
          num.setAttribute('aria-hidden', 'true');
          const bubble = document.createElement('span');
          // Near an edge the tip opens inward, so the frame does not cut it off.
          const at = m.project([p.lng, p.lat]);
          bubble.className = [s.tip, at.x < 120 ? s.tipLeft : at.x > width - 120 ? s.tipRight : '', at.y < 60 ? s.tipBelow : ''].join(' ');
          bubble.textContent = tip(p, grid.center);
          bubble.setAttribute('aria-hidden', 'true');
          dot.append(num, bubble);
          new lib.Marker({ element: dot, anchor: 'center' }).setLngLat([p.lng, p.lat]).addTo(m);
        });

        const pin = document.createElement('span');
        pin.className = s.salon;
        pin.innerHTML = `<span class="${s.salonDot}"></span><span class="${s.salonLabel}"></span>`;
        pin.querySelector(`.${s.salonLabel}`)!.textContent = `Meraki Spa ${salonName(grid.salon)}`;
        pin.setAttribute('aria-hidden', 'true');
        new lib.Marker({ element: pin, anchor: 'center' }).setLngLat([grid.center.lng, grid.center.lat]).addTo(map);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      resize?.disconnect();
      map?.remove();
    };
  }, [grid, scan, leader, areas]);

  return (
    <div className={s.mapWrap}>
      <div ref={el} className={s.map} role="group" aria-label={`${title}. Tab to the points, then use the arrow keys to move between them.`} />
      {failed && <p className={s.mapFailed}>The map could not load. The points are listed below.</p>}
    </div>
  );
}

/* ——— One side: before or now ——— */

function Side({ grid, scan, which, leader, areas }: { grid: MapGrid; scan: GridScan; which: 'Before' | 'Now'; leader?: string | null; areas?: AreaTown[] }) {
  const sum = scan.summary;
  const title = `${which}: “${grid.keyword}” near ${salonName(grid.salon)}, ${grid.source}, ${day(scan.scanDate)}`;
  return (
    <figure className={s.side}>
      <figcaption className={s.sideHead}>
        <strong>{which}</strong> · {grid.source}, {day(scan.scanDate)}
      </figcaption>
      <dl className={s.stats}>
        <div>
          <dt>Average rank where found</dt>
          <dd>
            {sum.avgRankWhenFound === null ? '–' : `#${round1(sum.avgRankWhenFound)}`}
            <span>
              found in {sum.foundIn} of {sum.points} points
            </span>
          </dd>
        </div>
        <div>
          <dt>In the top 3</dt>
          <dd>
            {Math.round(sum.top3SharePct)}%<span>of the points</span>
          </dd>
        </div>
      </dl>
      <p className={s.visuallyHidden}>
        {title}. {gridSentence(scan, grid.salon as Salon)}
      </p>
      <GridMap grid={grid} scan={scan} title={title} leader={leader} areas={areas} />
      {leader && (
        <p className={s.ledNote}>
          {leader} is #1 at {scan.points.filter((p) => p.top1 === leader).length} of {scan.points.length} points (ringed).
        </p>
      )}
      <p className={s.dataFrom}>Data from: {grid.source}</p>
      <details className={s.points}>
        <summary>See the points</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Point</th>
              <th scope="col">Our rank</th>
              <th scope="col">#1 there</th>
              <th scope="col">Miles from the salon</th>
            </tr>
          </thead>
          <tbody>
            {scan.points.map((p, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{p.ourRank === null ? 'Not in the top 20' : p.ourRank}</td>
                <td>{p.top1 ?? '–'}</td>
                <td>{round1(miles(p, grid.center))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

/** The businesses that are #1 at the most points of a scan, most first. */
function topLeaders(points: GridPoint[], max = 4) {
  const counts = new Map<string, number>();
  points.forEach((p) => p.top1 && counts.set(p.top1, (counts.get(p.top1) ?? 0) + 1));
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([name, n]) => ({ name, points: n }));
}

/** "2026-11-29" inside a sentence → "Nov 29". */
const isoDays = (text: string) => plain(text).replace(/\b(\d{4}-\d{2}-\d{2})\b/g, (m) => day(m));

/** How fresh each tool's maps are: Localo per salon, Local Falcon's latest scan. Never one line for both tools. */
function LatestScan({ meta, source, salon, grid }: { meta: SeoReport['mapGridsMeta']; source: Source; salon: Salon; grid?: MapGrid }) {
  if (source === 'Local Falcon') {
    const lf = meta?.localFalconLatest;
    if (!lf) return null;
    return <p className={s.footnote}>Local Falcon: latest scan {day(lf.date)}. No new scan since.</p>;
  }
  const lo = meta?.localoLatest?.[salon];
  if (!lo) return null;
  return (
    <p className={s.footnote}>
      Localo maps for {salonName(salon)}: latest {day(lo)}
      {grid?.previousNow ? `; the update before showed ${day(grid.previousNow.scanDate)}` : ''}
      {grid?.nextFreeScan ? `. Next map ${day(grid.nextFreeScan)}` : ''}.
    </p>
  );
}

/** Before to now for one grid, in words: the change, whether it is within the noise, and point by point. */
function ChangeLine({ grid }: { grid: MapGrid }) {
  const pc = grid.pointChanges;
  const noise = grid.change?.withinNoise;
  const unmatched = grid.matchedPointForPoint === false && grid.comparisonNote;
  if (!grid.plain && !pc && !unmatched) return null;
  return (
    <p className={s.changeLine}>
      {grid.plain && <span>{plain(grid.plain)} </span>}
      {unmatched && <span>{isoDays(grid.comparisonNote!)} </span>}
      {noise !== undefined && <span className={noise ? s.noiseTag : s.realTag}>{noise ? 'Within the noise' : 'More than the noise'}</span>}
      {pc && (
        <span className={s.pointTally}>
          Point by point: better at {pc.better}, worse at {pc.worse}, the same at {pc.same}
          {pc.newlyFound ? `, newly found at ${pc.newlyFound}` : ''}
          {pc.lost ? `, lost at ${pc.lost}` : ''}.
        </span>
      )}
    </p>
  );
}

/* ——— The block ——— */

export function MapGrids({
  data = defaultReport,
  salon: initialSalon = 'lynnfield',
  source: initialSource = 'Localo',
  keyword,
  showServiceAreas = false,
}: {
  data?: SeoReport | null;
  salon?: Salon;
  source?: Source;
  keyword?: string;
  /** Start with the proposed service-area towns marked. */
  showServiceAreas?: boolean;
}) {
  const grids = data?.mapGrids ?? [];
  const [salon, setSalon] = useState<Salon>(initialSalon);
  const [source, setSource] = useState<Source>(initialSource);
  const options = useMemo(() => grids.filter((g) => g.salon === salon && g.source === source), [grids, salon, source]);
  const [picked, setPicked] = useState<string | undefined>(keyword);
  const grid = options.find((g) => g.keyword === picked) ?? options[0];
  const [leader, setLeader] = useState<string | null>(null);
  const [showAreas, setShowAreas] = useState(showServiceAreas);

  if (!data || !grids.length) return <NoData what="Map grids near each salon" />;

  const now = grid && isScan(grid.now) ? grid.now : null;
  const latest = now ?? grid?.before;
  const leaders = latest ? topLeaders(latest.points) : [];
  const shownLeader = leader && leaders.some((l) => l.name === leader) ? leader : null;
  const meta = data.mapGridsMeta;
  const areaTowns = (data.serviceAreas?.salons?.[salon] ?? []) as AreaTown[];
  const areas = showAreas && areaTowns.length ? areaTowns : undefined;

  return (
    <section className={s.root} aria-label="Map grids near each salon">
      <div className={s.controls}>
        <div className={s.group} role="group" aria-label="Salon">
          {(['lynnfield', 'newburyport'] as Salon[]).map((k) => (
            <button key={k} type="button" className={s.toggle} aria-pressed={salon === k} onClick={() => setSalon(k)}>
              {salonName(k)}
            </button>
          ))}
        </div>
        <div className={s.group} role="group" aria-label="Which maps">
          {SOURCES.map((o) => (
            <button key={o.key} type="button" className={s.toggle} aria-pressed={source === o.key} onClick={() => setSource(o.key)}>
              {o.label}
            </button>
          ))}
        </div>
        {options.length > 0 && (
          <div className={s.chips} role="group" aria-label="Search">
            {options.map((g) => (
              <button key={g.keyword} type="button" className={s.chip} aria-pressed={g === grid} onClick={() => setPicked(g.keyword)}>
                “{g.keyword}”
              </button>
            ))}
          </div>
        )}
      </div>

      <LatestScan meta={meta} source={source} salon={salon} grid={grid} />

      {!grid ? (
        <p className={s.none}>
          No {source} maps for {salonName(salon)} in this data.
        </p>
      ) : (
        <>
          <p className={s.sentence}>
            <strong>
              “{grid.keyword}” near {salonName(salon)}:
            </strong>{' '}
            {gridSentence(latest!, salon)}
            {now && (
              <span className={s.change}>
                {' '}
                Top 3 at {Math.round(grid.before.summary.top3SharePct)}% of points on {day(grid.before.scanDate)}, {Math.round(now.summary.top3SharePct)}% on {day(now.scanDate)}.
              </span>
            )}
          </p>
          {now && <ChangeLine grid={grid} />}
          <ul className={`sb-unstyled ${s.legend}`} aria-label="Key">
            {BANDS.map((b) => (
              <li key={b.key}>
                <span className={`${s.point} ${s[b.key]} ${s.static}`} aria-hidden="true">
                  <span>{b.sample}</span>
                </span>
                {b.label}
              </li>
            ))}
          </ul>
          {leaders.length > 0 && (
            <div className={s.chips} role="group" aria-label="Who is #1">
              <span className={s.chipsLabel}>Ring the points where #1 is:</span>
              <button type="button" className={s.chip} aria-pressed={!shownLeader} onClick={() => setLeader(null)}>
                Nobody
              </button>
              {leaders.map((l) => (
                <button key={l.name} type="button" className={s.chip} aria-pressed={shownLeader === l.name} onClick={() => setLeader(l.name)}>
                  {l.name} ({l.points})
                </button>
              ))}
            </div>
          )}
          {areaTowns.length > 0 && (
            <div className={s.chips} role="group" aria-label="Service areas">
              <button type="button" className={s.chip} aria-pressed={showAreas} onClick={() => setShowAreas((v) => !v)}>
                {showAreas ? '✓ ' : ''}Show the proposed service areas
              </button>
              {showAreas && <span className={s.chipsLabel}>Numbered in order. Towns outside the map’s frame are in the list below.</span>}
            </div>
          )}
          <div className={s.sides}>
            <Side grid={grid} scan={grid.before} which="Before" leader={shownLeader} areas={areas} />
            {now ? (
              <Side grid={grid} scan={now} which="Now" leader={shownLeader} areas={areas} />
            ) : (
              <div className={s.pending}>
                <p className={s.pendingTitle}>No re-scan yet</p>
                {'note' in grid.now && <p>{plain(grid.now.note)}</p>}
                {meta?.freshScanCost && <p className={s.pendingCost}>{plain(meta.freshScanCost)}</p>}
              </div>
            )}
          </div>
        </>
      )}
      {areaTowns.length > 0 && <ServiceAreaList data={data} salon={salon} />}
      {meta?.note && <p className={s.footnote}>{plain(meta.note)}</p>}
      <p className={s.footnote}>
        A dash (–) means we’re not in the top 20 at that point. Tap or point at a circle to see who is #1 there, or tab to a map and move between its points with the arrow keys.
      </p>
    </section>
  );
}

/** The towns proposed as each Google profile's service area, in order (report only: they are not on the site). */
export function ServiceAreaList({ data = defaultReport, salon }: { data?: SeoReport | null; salon: Salon }) {
  const sa = data?.serviceAreas;
  const towns = (sa?.salons?.[salon] ?? []) as AreaTown[];
  if (!sa || !towns.length) return null;
  return (
    <details className={s.points} open>
      <summary>
        Service areas proposed for the {salonName(salon)} Google profile ({towns.length} towns{sa.status ? `, ${plain(sa.status)}` : ''})
      </summary>
      <p className={s.footnote}>{plain(sa.what)}</p>
      <table>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Town</th>
            <th scope="col">Miles from the salon</th>
            <th scope="col">Town searches a month</th>
            <th scope="col">Why</th>
          </tr>
        </thead>
        <tbody>
          {towns.map((t) => (
            <tr key={t.town}>
              <td>{t.rank}</td>
              <th scope="row">{t.town}</th>
              <td>{round1(t.milesFromSalon)}</td>
              <td>{t.townSearchesPerMonth === null ? '–' : t.townSearchesPerMonth.toLocaleString('en-US')}</td>
              <td>{plain(t.why)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {sa.expectation && <p className={s.footnote}>{plain(sa.expectation)}</p>}
      <p className={s.footnote}>Data from: {plain(sa.evidence)}</p>
    </details>
  );
}
