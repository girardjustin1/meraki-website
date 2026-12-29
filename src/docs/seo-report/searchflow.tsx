/**
 * "Searches to pages" (Dec 28, 2026): which Google searches bring clicks to which pages, as a flow chart
 * (a Sankey diagram), from src/data/search-pages.public.json (npm run seo:searches; never edited by hand).
 *
 * Two charts. The first shows every click at one scale. General searches are a small part of it, so the second
 * draws only those, larger, with the number on every ribbon. The chart is laid out for the width it gets: names
 * sit beside the bars on a wide screen and above them on a phone, so nothing scrolls sideways. A table lists every
 * ribbon. Taps on Book come from Google Analytics, count visits, and stay in their own table.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import json from '../../data/search-pages.public.json';
import { day } from './beforeafter';
import s from './report.module.css';
import f from './searchflow.module.css';

type Kind = 'general' | 'brand' | 'hidden';
interface Search {
  name: string;
  clicks: number;
  type: Kind;
}
interface Flow extends Omit<typeof json, 'searches' | 'profileClicks' | 'bookTaps'> {
  searches: Search[];
  /** straightFromGoogle: visits that came straight from google.com. The caption leaves its sentence out when the file has none. */
  bookTaps: { window: { from: string; to: string }; rows: { page: string; visits: number; visitsWithBookTap: number; straightFromGoogle?: number }[] };
  /** Clicks through the Google profiles' website links. The caption leaves the sentence out when the file has none. */
  profileClicks?: { page: string; clicks: number }[];
}
const flow = json as Flow;

const KINDS: { kind: Kind; name: string }[] = [
  { kind: 'general', name: 'General searches' },
  { kind: 'brand', name: 'Searches with the Meraki name' },
  { kind: 'hidden', name: 'Search not shown by Google' },
];
const whole = (n: number) => n.toLocaleString('en-US');
const clicks = (n: number) => `${whole(n)} ${n === 1 ? 'click' : 'clicks'}`;
const share = (n: number, of: number) => `${Math.round((n / of) * 100)}%`;
const span = (w: { from: string; to: string }) => {
  const [a, z] = [day(w.from), day(w.to)];
  return a.slice(0, 3) === z.slice(0, 3) ? `${a} – ${z.slice(4)}` : `${a} – ${z}`;
};
const byKind = (list: Search[]) => KINDS.flatMap(({ kind }) => list.filter((x) => x.type === kind).sort((a, b) => b.clicks - a.clicks));

export const searchFlowChips = (d: Flow = flow) => [`${span(d.window)}`, `${d.window.days} days`, `Updated ${day(d.pulled)}`];

function Figure({ title, takeaway, children, caption }: { title: string; takeaway?: ReactNode; children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className={`${s.root} ${s.figure} ${f.root}`}>
      <h3 className={s.title}>{title}</h3>
      {takeaway && <p className={s.takeaway}>{takeaway}</p>}
      {children}
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}

/* ——— The layout ——— */

const BAR = 12;
const LINE = 15;
/** Below this width the names go above the bars. */
const COMPACT = 640;

/** Breaks a name into lines of about `max` characters, at spaces. */
const wrap = (text: string, max: number) =>
  text.split(' ').reduce<string[]>((lines, word) => {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);

interface Node {
  name: string;
  clicks: number;
  y: number;
  h: number;
  lines: string[];
  kind?: Kind;
}

function layout(searches: Search[], pages: { name: string; clicks: number }[], links: Flow['links'], width: number, scale: number) {
  const compact = width < COMPACT;
  const maxChars = compact ? Math.floor((width * 0.5) / 6.6) : 30;
  const x0 = compact ? 0 : 236;
  const x1 = width - BAR - (compact ? 0 : 176);
  const grouped = new Set(searches.map((x) => x.type)).size > 1;

  /* On a phone each name takes its own lines above the bar; on a wide screen a small bar still needs a line of room. */
  const place = (nodes: Node[], heading: (n: Node, i: number) => boolean) => {
    let y = 0;
    nodes.forEach((n, i) => {
      if (heading(n, i)) y += i ? LINE * 2.4 : LINE * 1.6;
      const label = n.lines.length * LINE;
      const slack = compact ? 0 : Math.max(0, label - n.h) / 2;
      n.y = y + (compact ? label + 4 : slack);
      y = n.y + n.h + slack + (compact ? 12 : 10);
    });
    return y;
  };
  const left: Node[] = searches.map((x) => ({ name: x.name, clicks: x.clicks, kind: x.type, y: 0, h: x.clicks * scale, lines: wrap(`${x.name} ${whole(x.clicks)}`, maxChars) }));
  const right: Node[] = pages.map((x) => ({ name: x.name, clicks: x.clicks, y: 0, h: x.clicks * scale, lines: wrap(`${x.name} ${whole(x.clicks)}`, compact ? 17 : 24) }));
  const headed = (n: Node, i: number) => grouped && n.kind !== 'hidden' && (i === 0 || left[i - 1].kind !== n.kind);
  const leftEnd = place(left, (n, i) => headed(n, i) || (grouped && n.kind === 'hidden' && i > 0));
  const rightEnd = place(right, () => false);
  const height = Math.ceil(Math.max(leftEnd, rightEnd));
  const spare = Math.max(0, leftEnd - rightEnd);
  /* The page side is shorter: share the spare room between its bars. */
  const each = right.length > 1 ? Math.min(spare / (right.length + 1), 60) : spare / 2;
  right.forEach((n, i) => (n.y += each * (i + 1)));

  const outAt = new Map(left.map((n) => [n.name, n.y]));
  const inAt = new Map(right.map((n) => [n.name, n.y]));
  const order = (list: Node[], name: string) => list.findIndex((n) => n.name === name);
  const sorted = [...links].sort((a, b) => order(left, a.from) - order(left, b.from) || order(right, a.to) - order(right, b.to));
  const start = x0 + BAR;
  const ribbons = sorted.map((l) => {
    const h = l.clicks * scale;
    const [a, b] = [outAt.get(l.from) ?? 0, inAt.get(l.to) ?? 0];
    outAt.set(l.from, a + h);
    inAt.set(l.to, b + h);
    /* A one-click ribbon is thinner than a pixel on the full chart: draw at least one so it can be seen. */
    const t = Math.max(h, 1);
    const mid = (start + x1) / 2;
    return {
      ...l,
      kind: left[order(left, l.from)].kind as Kind,
      h,
      labelY: a + h / 2,
      d: `M${start},${a} C${mid},${a} ${mid},${b} ${x1},${b} L${x1},${b + t} C${mid},${b + t} ${mid},${a + t} ${start},${a + t} Z`,
    };
  });
  return { compact, x0, x1, start, height, left, right, ribbons, headed };
}

/** The chart at the width it is given. `labelFrom`: the thinnest ribbon, in pixels, that carries its number. */
function FlowChart({ data, kinds, scale, labelFrom, label }: { data: Flow; kinds: Kind[]; scale: number; labelFrom: number; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const watch = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const shape = useMemo(() => {
    if (!width) return null;
    const searches = byKind(data.searches).filter((x) => kinds.includes(x.type));
    const links = data.links.filter((l) => searches.some((x) => x.name === l.from));
    const pages = data.pages
      .map((p) => ({ name: p.name, clicks: links.filter((l) => l.to === p.name).reduce((t, l) => t + l.clicks, 0) }))
      .filter((p) => p.clicks > 0)
      .sort((a, b) => b.clicks - a.clicks);
    return layout(searches, pages, links, width, scale);
  }, [data, kinds, scale, width]);

  const text = (n: Node, side: 'left' | 'right') => {
    if (!shape) return null;
    const { compact, x0, x1 } = shape;
    const x = side === 'left' ? (compact ? x0 : x0 - 8) : compact ? x1 + BAR : x1 + BAR + 8;
    const anchor = (side === 'left') === compact ? 'start' : 'end';
    const top = compact ? n.y - 6 - (n.lines.length - 1) * LINE : n.y + n.h / 2 - ((n.lines.length - 1) * LINE) / 2 + 4.5;
    const count = whole(n.clicks);
    return (
      <text className={f.name} textAnchor={anchor}>
        {n.lines.map((line, i) => {
          const last = i === n.lines.length - 1;
          const words = last ? line.slice(0, line.length - count.length) : line;
          return (
            <tspan key={i} x={x} y={top + i * LINE}>
              {words}
              {last && <tspan className={f.count}>{count}</tspan>}
            </tspan>
          );
        })}
      </text>
    );
  };

  return (
    <div ref={box} className={f.box}>
      {shape && (
        <svg className={f.svg} width={width} height={shape.height} viewBox={`0 0 ${width} ${shape.height}`} role="img" aria-label={label}>
          {/* The small general ribbons are drawn last, so the big ones never cover them. */}
          {[...shape.ribbons].reverse().map((r) => (
            <path key={`${r.from}-${r.to}`} className={`${f.ribbon} ${f[r.kind]}`} d={r.d}>
              <title>{`${r.from} → ${r.to}: ${clicks(r.clicks)}`}</title>
            </path>
          ))}
          {shape.ribbons
            .filter((r) => r.h >= labelFrom)
            .map((r) => (
              <text key={`${r.from}-${r.to}`} className={f.onRibbon} x={shape.start + 6} y={r.labelY + 4}>
                {whole(r.clicks)}
              </text>
            ))}
          {shape.left.map((n, i) => (
            <g key={n.name}>
              {shape.headed(n, i) && (
                <text
                  className={f.group}
                  x={shape.compact ? 0 : shape.x0 + BAR}
                  y={(shape.compact ? n.y - n.lines.length * LINE : n.y - Math.max(0, n.lines.length * LINE - n.h) / 2) - 8}
                  textAnchor={shape.compact ? 'start' : 'end'}
                >
                  {KINDS.find((k) => k.kind === n.kind)?.name}
                </text>
              )}
              <rect className={`${f.bar} ${f[n.kind as Kind]}`} x={shape.x0} y={n.y} width={BAR} height={n.h} />
              {text(n, 'left')}
            </g>
          ))}
          {shape.right.map((n) => (
            <g key={n.name}>
              <rect className={f.page} x={shape.x1} y={n.y} width={BAR} height={Math.max(n.h, 1.5)} />
              {text(n, 'right')}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

/* ——— The page’s blocks ——— */

const ALL: Kind[] = ['general', 'brand', 'hidden'];
const GENERAL: Kind[] = ['general'];

export function SearchesToPages({ d = flow }: { d?: Flow }) {
  const t = d.totals;
  const profile = (d.profileClicks ?? []).reduce((n, r) => n + r.clicks, 0);
  const salonPages = d.pages.filter((p) => d.profileClicks?.some((r) => r.page === p.name)).reduce((n, p) => n + p.clicks, 0);
  const amount: Record<Kind, number> = { general: t.general, brand: t.brand, hidden: t.searchHidden };
  return (
    <Figure
      title={`Every click from Google Search, ${span(d.window)}`}
      takeaway={
        <>
          Google shows the search behind {whole(t.searchShown)} clicks. {whole(t.brand)} of them ({share(t.brand, t.searchShown)}) used the Meraki name or a misspelling of it, and{' '}
          {whole(t.general)} were general searches.
        </>
      }
      caption={
        <>
          {profile > 0 && (
            <>
              Most clicks to the two salon pages came through the website links on the Google profiles: {whole(profile)} of {whole(salonPages)}.{' '}
            </>
          )}
          The wider the ribbon, the more clicks. The thinnest are drawn one pixel wide so they can be seen; every number is in the table below. From Google Search Console, pulled{' '}
          {day(d.pulled)}.
        </>
      }
    >
      <ul className={f.key} aria-label="Key">
        {KINDS.map(({ kind, name }) => (
          <li key={kind}>
            <span className={`${f.swatch} ${f[kind]}`} aria-hidden="true" />
            {name}: {whole(amount[kind])}
          </li>
        ))}
      </ul>
      <FlowChart
        data={d}
        kinds={ALL}
        scale={0.62}
        labelFrom={14}
        label={`Flow chart of ${whole(t.clicksCountedByPage)} clicks from Google searches to pages: ${whole(t.brand)} from searches with the Meraki name, ${whole(t.general)} from general searches and ${whole(t.searchHidden)} where Google doesn’t show the search. The table on this page lists every link.`}
      />
    </Figure>
  );
}

export function GeneralSearchesToPages({ d = flow }: { d?: Flow }) {
  const t = d.totals;
  const top = d.pages
    .map((p) => ({ name: p.name, n: d.links.filter((l) => l.to === p.name && d.searches.find((x) => x.name === l.from)?.type === 'general').reduce((a, l) => a + l.clicks, 0) }))
    .sort((a, b) => b.n - a.n)[0];
  return (
    <Figure
      title={`A closer look: the ${whole(t.general)} clicks from general searches`}
      takeaway={
        <>
          These searches didn’t include the Meraki name. {whole(top.n)} of the {whole(t.general)} clicks went to the {top.name}.
        </>
      }
      caption="The same clicks as the orange ribbons above, drawn larger. Don’t compare ribbon widths between the two charts."
    >
      <FlowChart
        data={d}
        kinds={GENERAL}
        scale={9.5}
        labelFrom={0}
        label={`Flow chart of the ${whole(t.general)} clicks from general searches to pages. The table on this page lists every link.`}
      />
    </Figure>
  );
}

/** Visits and taps on Book, by first page. Another tool and another count, so never joined to the ribbons. */
export function BookTapsByFirstPage({ d = flow }: { d?: Flow }) {
  const b = d.bookTaps;
  /* The home page shows the gap between visits and clicks best. The sentence goes if the file lacks any of its numbers. */
  const home = b.rows.find((r) => r.page === 'Home page');
  const homeClicks = d.pages.find((p) => p.name === 'Home page')?.clicks;
  return (
    <Figure
      title={`Visits credited to Google that tapped Book, ${span(b.window)}`}
      takeaway="Counted by the first page of the visit. Search Console doesn’t show which search led to a booking, so these numbers can’t be joined to the charts above."
      caption={
        <>
          From Google Analytics, through {day(b.window.to)}. It counts visits, not clicks, so its numbers don’t match the charts. When a guest who first found Meraki on Google
          comes back on their own, Analytics still credits Google.{' '}
          {home?.straightFromGoogle !== undefined && homeClicks !== undefined && (
            <>
              That’s why the home page shows {whole(home.visits)} visits here and {whole(homeClicks)} clicks above: {whole(home.straightFromGoogle)} of the {whole(home.visits)} are
              recorded as coming straight from Google.{' '}
            </>
          )}
          A tap on Book means the guest went on to the booking site, not that they finished booking. Not every page is listed.
        </>
      }
    >
      <table className={`${s.table} ${f.table}`}>
        <thead>
          <tr>
            <th scope="col">First page</th>
            <th scope="col">Visits</th>
            <th scope="col">Tapped Book</th>
          </tr>
        </thead>
        <tbody>
          {b.rows.map((r) => (
            <tr key={r.page}>
              <th scope="row">{r.page}</th>
              <td>{whole(r.visits)}</td>
              <td>
                {whole(r.visitsWithBookTap)} ({share(r.visitsWithBookTap, r.visits)})
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
}

/** Every ribbon of the first chart, search by search. */
export function SearchPageTable({ d = flow }: { d?: Flow }) {
  return (
    <Figure title="Every search and page, in numbers" caption={`All ${d.links.length} links in the first chart, ${span(d.window)}.`}>
      <table className={`${s.table} ${f.table} ${f.links}`}>
        <thead>
          <tr>
            <th scope="col">Search, and the page it led to</th>
            <th scope="col">Clicks</th>
          </tr>
        </thead>
        {KINDS.map(({ kind, name }) => {
          const list = byKind(d.searches).filter((x) => x.type === kind);
          return list.map((x, i) => (
            <tbody key={x.name}>
              {i === 0 && list.length > 1 && (
                <tr className={f.kindRow}>
                  <th scope="colgroup">{name}</th>
                  <td>{whole(list.reduce((n, y) => n + y.clicks, 0))}</td>
                </tr>
              )}
              <tr className={f.search}>
                <th scope="rowgroup">
                  <span className={`${f.swatch} ${f[kind]}`} aria-hidden="true" />
                  {x.name}
                </th>
                <td>{whole(x.clicks)}</td>
              </tr>
              {d.links
                .filter((l) => l.from === x.name)
                .sort((p, q) => q.clicks - p.clicks)
                .map((l) => (
                  <tr key={l.to} className={f.to}>
                    <th scope="row">{l.to}</th>
                    <td>{whole(l.clicks)}</td>
                  </tr>
                ))}
            </tbody>
          ));
        })}
      </table>
    </Figure>
  );
}

/** What the numbers can and can’t say. */
export function SearchFlowNotes({ d = flow }: { d?: Flow }) {
  const t = d.totals;
  return (
    <ul className={`${s.root} ${f.notes}`}>
      <li>
        <strong>{whole(t.searchHidden)} clicks have no search.</strong> Google hides rare searches for privacy.
      </li>
      <li>
        <strong>The site’s own total is {whole(t.siteClicks)} clicks.</strong> The links add up to {whole(t.clicksCountedByPage)}, because Google can count one search for two
        pages.
      </li>
      <li>
        <strong>“Old page addresses”</strong> are links from before the launch that Google still shows, such as /nails and /blog. They lead to the new pages.
      </li>
      <li>
        <strong>Close spellings are combined.</strong> “meraki newburyport” includes “meraki newburyport ma”.
      </li>
      <li>
        <strong>Bookings:</strong> Search Console doesn’t show which search led to a booking.
      </li>
    </ul>
  );
}
