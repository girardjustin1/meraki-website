import type { ReactNode } from 'react';
import { docs } from '../components';
import { NoData } from './charts';
import {
  PRIVATE_COUNTS_CLEARED,
  and,
  dates,
  day,
  num,
  ownerName,
  plain,
  report as defaultReport,
  salonName,
  tools,
  type Channel,
  type ChannelMetric,
  type ChannelStatus,
  type SeoReport,
} from './data';
import s from './channel.module.css';

/**
 * The SEO report by channel (Dec 14): one page per thing we track and improve,
 * all from one template, plus the scorecard and the "By tool" view.
 * Every word printed from the data file goes through plain().
 */

type Props = { data?: SeoReport | null };
const useData = (data: SeoReport | null | undefined) => (data === undefined ? defaultReport : data);

/** Channel page titles, in the order of the data file. */
export const CHANNEL_PAGES: Record<string, string> = {
  'google-search': 'Google Search',
  'google-maps': 'Google Maps and profiles',
  reviews: 'Reviews',
  'where-we-show-up': 'Where we show up',
  competitors: 'Competitors',
  'website-health': 'Website health',
  'bookings-and-calls': 'Bookings and calls',
  listings: 'Listings',
  'ai-search': 'AI search',
  'google-ads': 'Google Ads',
};

/** The sidebar group each SEO progress page sits in (Dec 16: grouped by channel). */
export const SEO_PAGE_GROUPS: Record<string, string> = {
  Overview: 'Start here',
  'Priority plan': 'Start here',
  'By tool': 'Start here',
  'Google Search': 'Google Search (website)',
  'Searches to pages': 'Google Search (website)',
  'Brand search': 'Google Search (website)',
  'What people ask': 'Google Search (website)',
  'Website health': 'Google Search (website)',
  'AI search': 'Google Search (website)',
  'Google Maps and profiles': 'Google Maps (local)',
  'Where we show up': 'Google Maps (local)',
  Listings: 'Google Maps (local)',
  Reviews: 'Google Maps (local)',
  'Google profile checklist': 'Google Maps (local)',
  'Google Ads': 'Paid',
  'Service demand': 'Market',
  Competitors: 'Market',
  'Competitor websites': 'Market',
  'Competitor prices': 'Market',
  'Bookings and calls': 'Results',
  'Before vs after the redesign': 'Results',
};

/** Link to an SEO progress page by its title, wherever its group puts it. */
export const seoPageHref = (page: string) => docs(`SEO progress/${SEO_PAGE_GROUPS[page] ?? 'Start here'}/${page}`);

export const channelHref = (id: string) => seoPageHref(CHANNEL_PAGES[id] ?? id);

const STATUS: Record<ChannelStatus, { icon: string; words: string; cls: string }> = {
  'on track': { icon: '✓', words: 'On track', cls: s.onTrack },
  measuring: { icon: '◷', words: 'Measuring', cls: s.measuring },
  'needs work': { icon: '!', words: 'Needs work', cls: s.needsWork },
  'not started': { icon: '○', words: 'Not started', cls: s.notStarted },
};

/** Status in words with an icon; the color only repeats them. */
export function StatusBadge({ status }: { status: ChannelStatus }) {
  const st = STATUS[status] ?? STATUS['not started'];
  return (
    <span className={`${s.status} ${st.cls}`}>
      <span className={s.statusIcon} aria-hidden="true">
        {st.icon}
      </span>
      {st.words}
    </span>
  );
}

/** "Data from: Localo · Search Console". */
export function DataFrom({ sources }: { sources: string[] | string }) {
  const list = (Array.isArray(sources) ? sources : [sources]).filter(Boolean);
  if (!list.length) return null;
  return <span className={s.dataFrom}>Data from: {list.join(' · ')}</span>;
}

const show = (v: ChannelMetric['now']) => (v === null || v === undefined ? '' : typeof v === 'number' ? num(v) : plain(String(v)));
const capital = (t: string) => t.replace(/^./, (c) => c.toUpperCase());

/** One measure: before → now, the change in words, its dates and its source. Private counts show the change only. */
export function MetricCard({ m }: { m: ChannelMetric }) {
  const hide = m.private && !PRIVATE_COUNTS_CLEARED;
  const before = show(m.before);
  const now = show(m.now);
  const change = m.change && m.change !== 'n/a' ? plain(m.change) : '';
  return (
    <article className={s.metric}>
      <p className={s.metricName}>{plain(m.name)}</p>
      {hide ? (
        <p className={s.values}>
          <span className={s.now}>{change ? capital(change) : now ? capital(now) : 'Not yet'}</span>
          <span className={s.lock}>
            <span aria-hidden="true">🔒</span> Shown as a change only
          </span>
        </p>
      ) : (
        <p className={s.values}>
          {before && (
            <>
              <span className={s.before}>{before}</span>
              <span className={s.arrow} aria-label="to">
                →
              </span>
            </>
          )}
          <span className={s.now}>{now || '–'}</span>
          {change && <span className={s.change}>{change}</span>}
        </p>
      )}
      {(m.beforeDate || m.nowDate) && (
        <p className={s.note}>
          {m.beforeDate && dates(m.beforeDate)}
          {m.beforeDate && m.nowDate && ' → '}
          {m.nowDate && dates(m.nowDate)}
        </p>
      )}
      {m.note && <p className={s.note}>{plain(m.note)}</p>}
      <DataFrom sources={m.source} />
    </article>
  );
}

function Metrics({ list }: { list: ChannelMetric[] }) {
  return (
    <div className={s.metrics}>
      {list.map((m) => (
        <MetricCard key={m.name} m={m} />
      ))}
    </div>
  );
}

/** The before → now cards of one channel, per salon where the channel has them. */
export function ChannelCards({ channel }: { channel: Channel }) {
  return (
    <>
      {channel.metrics.length > 0 && <Metrics list={channel.metrics} />}
      {channel.perSalon?.map((p) => (
        <section key={p.salon}>
          <h4 className={s.salon}>{salonName(p.salon)}</h4>
          <Metrics list={p.metrics} />
        </section>
      ))}
    </>
  );
}

const findChannel = (r: SeoReport | null, id: string) => r?.channels?.find((c) => c.id === id) ?? null;

/** The top of a channel page: what it is, its status and where its data comes from. */
export function ChannelIntro({ id, data }: Props & { id: string }) {
  const c = findChannel(useData(data), id);
  if (!c) return <NoData what={CHANNEL_PAGES[id] ?? id} />;
  return (
    <div className={s.intro}>
      <p className={s.what}>{plain(c.what)}</p>
      <p className={s.introMeta}>
        <StatusBadge status={c.status} />
        <DataFrom sources={c.dataFrom} />
      </p>
    </div>
  );
}

/** Before → now for one channel. */
export function ChannelMetrics({ id, data }: Props & { id: string }) {
  const c = findChannel(useData(data), id);
  if (!c) return <NoData what="Before and now" />;
  return <ChannelCards channel={c} />;
}

/** Each decision in a channel's needsDecision, which the file joins with semicolons. */
const decisions = (c: Channel) =>
  (c.needsDecision ?? '')
    .split(/;(?![^(]*\))/)
    .map((d) => plain(d.trim()))
    .filter((d) => d && !/^none\.?$/i.test(d));

/** What we've done (dated), what's next with who owns it, the next check, and any decision waiting. */
export function ChannelProgress({ id, data }: Props & { id: string }) {
  const c = findChannel(useData(data), id);
  if (!c) return <NoData what="Done and next" />;
  const waiting = decisions(c);
  return (
    <div className={s.progress}>
      {waiting.length > 0 && (
        <aside className={s.waiting}>
          <p className={s.waitingTitle}>
            <span aria-hidden="true">⏳</span> Waiting on a decision
          </p>
          <ul className="sb-unstyled">
            {waiting.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </aside>
      )}
      <div className={s.columns}>
        <section>
          <h4>What we’ve done</h4>
          <ol className={`sb-unstyled ${s.timeline}`}>
            {c.doneSoFar.map((d) => (
              <li key={d.date + d.done}>
                <span className={s.date}>{dates(d.date)}</span> {plain(d.done)}
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h4>What’s next</h4>
          <ul className={`sb-unstyled ${s.next}`}>
            {c.next.map((n) => (
              <li key={n.action}>
                {plain(n.action)} <span className={s.owner}>{ownerName(n.owner)}</span>
              </li>
            ))}
          </ul>
          {c.nextCheck && (
            <p className={s.note}>
              Next check: {day(c.nextCheck)}, {c.nextCheck.slice(0, 4)}.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

/** The first measure with a change worth showing on the scorecard. */
function headline(c: Channel): { text: string; locked: boolean } | null {
  const all = [...c.metrics, ...(c.perSalon ?? []).flatMap((p) => p.metrics.map((m) => ({ ...m, name: `${salonName(p.salon)}: ${m.name}` })))];
  const m = all.find((x) => x.change && x.change !== 'n/a' && x.change !== '0') ?? all.find((x) => x.now !== null && x.now !== undefined);
  if (!m) return null;
  const locked = m.private && !PRIVATE_COUNTS_CLEARED;
  const value = m.change && m.change !== 'n/a' ? plain(m.change) : show(m.now);
  return { text: `${plain(m.name)}: ${value}`, locked };
}

/** One tile per channel: name, what it is, status, the headline change and a link to its page. */
export function Scorecard({ data }: Props) {
  const r = useData(data);
  if (!r?.channels?.length) return <NoData what="Scorecard" />;
  const count = (st: ChannelStatus) => r.channels!.filter((c) => c.status === st).length;
  return (
    <div>
      <p className={s.lead}>
        <strong>
          {count('on track')} of {r.channels.length} channels are on track,{count('measuring') ? ` ${count('measuring')} ${count('measuring') === 1 ? 'is' : 'are'} being measured after a change,` : ''}{' '}
          {count('needs work')} need work and {count('not started')}{' '}
          {count('not started') === 1 ? 'hasn’t' : 'haven’t'} started.
        </strong>
      </p>
      <ul className={`sb-unstyled ${s.tiles}`}>
        {r.channels.map((c) => {
          const h = headline(c);
          return (
            <li key={c.id} className={s.tile}>
              <div className={s.tileHead}>
                <a className={s.tileName} href={channelHref(c.id)} target="_top">
                  {CHANNEL_PAGES[c.id] ?? plain(c.name)}
                </a>
                <StatusBadge status={c.status} />
              </div>
              <p className={s.tileWhat}>{plain(c.what)}</p>
              {h && (
                <p className={s.tileHeadline}>
                  {h.locked && <span aria-label="Shown as a change only">🔒 </span>}
                  {h.text}
                </p>
              )}
              <DataFrom sources={c.dataFrom} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Every decision waiting, from every channel, in one list. */
export function DecisionsWaiting({ data }: Props) {
  const r = useData(data);
  if (!r?.channels?.length) return <NoData what="Decisions waiting" />;
  const rows = r.channels.flatMap((c) => decisions(c).map((d) => ({ c, d })));
  if (!rows.length) return <p>Nothing is waiting on a decision this week.</p>;
  return (
    <ul className={`sb-unstyled ${s.decisions}`}>
      {rows.map(({ c, d }) => (
        <li key={c.id + d}>
          <span aria-hidden="true">⏳</span> {d}{' '}
          <a href={channelHref(c.id)} target="_top">
            {CHANNEL_PAGES[c.id]}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** "2026-12-14 (reading the Nov 23 scans)" → "Dec 14, 2026 (reading the Nov 23 scans)"; words stay words. */
const pulled = (v: string | null) => {
  if (!v) return 'not yet';
  const m = v.match(/^(\d{4})-\d{2}-\d{2}/);
  return m ? `${day(m[0])}, ${m[1]}${plain(v.slice(10))}` : capital(plain(v));
};

/** One card per tool: what it tells us, when it was last read, free or paid, and the channels it feeds. */
export function ByTool({ data }: Props) {
  const r = useData(data);
  const list = r ? tools(r) : [];
  if (!list.length) return <NoData what="By tool" />;
  const paid = list.filter((t) => /paid|credit/i.test(t.cost)).map((t) => t.tool);
  return (
    <div>
      <p className={s.lead}>
        <strong>
          {list.length} tools feed this report. {paid.length ? `${and(paid)} ${paid.length === 1 ? 'costs' : 'cost'} money or credits; the rest are free.` : 'All are free.'}
        </strong>
      </p>
      <div className={s.toolCards}>
        {list.map((t) => (
          <article key={t.tool} className={s.tool}>
            <h4 className={s.toolName}>{t.tool}</h4>
            <p className={s.toolMeasures}>{plain(t.measures)}</p>
            <p className={s.introMeta}>
              <span className={s.dataFrom}>Last updated: {pulled(t.lastPull)}</span>
              <span className={`${s.dataFrom} ${/free/i.test(t.cost) ? '' : s.paid}`}>{capital(plain(t.cost))}</span>
            </p>
            <p className={s.feeds}>
              Feeds:{' '}
              {t.feeds
                .filter((id) => CHANNEL_PAGES[id] || id === 'mapGrids')
                .map((id, i) => (
                  <span key={id}>
                    {i > 0 && ', '}
                    <a href={channelHref(id === 'mapGrids' ? 'google-maps' : id)} target="_top">
                      {id === 'mapGrids' ? 'Map grids' : CHANNEL_PAGES[id]}
                    </a>
                  </span>
                ))}
            </p>
            {t.metrics.length > 0 && (
              <details className={s.details}>
                <summary>
                  {t.metrics.length} {t.metrics.length === 1 ? 'measure' : 'measures'}
                </summary>
                <ul>
                  {t.metrics.map((m, i) => (
                    <li key={i}>
                      {plain(m.metric)} <span className={s.note}>({CHANNEL_PAGES[m.channel] ?? m.channel})</span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

/** Wrapper used on every channel page, so the pieces share spacing. */
export function ChannelSection({ children }: { children: ReactNode }) {
  return <div className={s.root}>{children}</div>;
}
