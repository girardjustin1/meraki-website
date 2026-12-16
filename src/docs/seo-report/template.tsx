import { useId, useState, type ReactNode } from 'react';
import { docs } from '../components';
import { CHANNEL_PAGES, channelHref } from './channel';
import { NoData } from './charts';
import {
  NEEDS_ANSWER,
  day,
  moving,
  ownerName,
  waitsOnOwner,
  plain,
  report as defaultReport,
  type AuditOpportunity,
  type PageId,
  type PageSolution,
  type PageStat,
  type SeoReport,
} from './data';
import { AuditPriorityList, ImpactEffortChart, showInList } from './siteaudit';
import { WordsOnThisPage } from './words';
import t from './template.module.css';
import s from './report.module.css';

/**
 * The shared SEO Progress page template (Dec 14, 2026), for the owner rather
 * than a marketer: a plain-English answer with 2–4 headline numbers, what
 * changed, why it matters and what we’ll do next, then the fixes to do first
 * and every proposed change on the 80/20 chart. One page’s data comes from
 * pageSolutions[pageId].
 */

type Props = { data?: SeoReport | null; page: PageId };

const SITE = 'https://www.merakispainc.com';
const PAGE_NAMES: Record<string, string> = { overview: 'Overview', ...CHANNEL_PAGES };
const pageHref = (id: string) => (id === 'overview' ? docs('SEO progress/Start here/Overview') : channelHref(id));
const ALSO_IN: Record<string, { name: string; href: string }> = {
  'competitor-websites': { name: 'Competitor websites', href: docs('SEO progress/Market/Competitor websites') },
  'what-people-ask': { name: 'What people ask', href: docs('SEO progress/Google Search (website)/What people ask') },
};

const solution = (data: SeoReport | null | undefined, page: PageId): PageSolution | null => data?.pageSolutions?.[page] ?? null;

/* ------------------------------------------------------------------ */
/* Plain words, with a glossary tip for the few terms left             */
/* ------------------------------------------------------------------ */

const GLOSSARY: Record<string, string> = {
  'times shown': 'How many times the site appeared in someone’s Google results, whether or not they clicked. Google calls these impressions.',
  'searches without our name': 'Searches for a service or a town (“nail salon newburyport”) rather than “Meraki”. These are new guests finding the salon.',
  'map spots in the top 3':
    'We check the Google map from 49 points around each salon. This is the share of those points where the salon shows in Google’s top 3 (the ones people see first).',
  'click rate': 'Out of every 100 times the site was shown in Google, how many people clicked.',
  'AI features': 'Google’s AI answers at the top of the results (AI Overviews and AI Mode). Shown here when they include our site.',
  indexed: 'In Google’s index: Google has read the page and can show it in results.',
  'tap Book': 'Visits where someone tapped a Book button on the site, which opens the salon’s booking page.',
  sitemap: 'The list of pages we hand to Google so it can find every one.',
  'reply rate': 'The share of Google reviews the salon has answered.',
};

/** Jargon in the SEO check’s labels, in plain words. */
const PLAIN_LABEL: [RegExp, string][] = [
  [/^Non-brand times shown/i, 'Times shown in searches without our name'],
  [/^Non-brand clicks/i, 'Clicks from searches without our name'],
  [/Map top-3 share/gi, 'Share of map spots in the top 3'],
  [/top-3 share/gi, 'share of map spots in the top 3'],
  [/^Owner reply rate/i, 'Reply rate'],
];
export const plainLabel = (label: string) => PLAIN_LABEL.reduce((acc, [re, to]) => acc.replace(re, to), label);

/** A term with a tip that opens on hover or keyboard focus. */
export function Term({ term, children }: { term: string; children?: ReactNode }) {
  const id = useId();
  const tip = GLOSSARY[term];
  if (!tip) return <>{children ?? term}</>;
  return (
    <span className={t.term} tabIndex={0} aria-describedby={id}>
      {children ?? term}
      <span className={t.termTip} role="tooltip" id={id}>
        {tip}
      </span>
    </span>
  );
}

/** Put glossary tips on the first glossary term found in a label. */
function WithTerms({ text }: { text: string }) {
  const keys = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
  for (const k of keys) {
    const i = text.toLowerCase().indexOf(k.toLowerCase());
    if (i >= 0)
      return (
        <>
          {text.slice(0, i)}
          <Term term={k}>{text.slice(i, i + k.length)}</Term>
          {text.slice(i + k.length)}
        </>
      );
  }
  return <>{text}</>;
}

/* ------------------------------------------------------------------ */
/* Dates                                                               */
/* ------------------------------------------------------------------ */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const md = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number);
  return { m: MONTHS[m - 1], d };
};
/** "2026-11-11/2026-11-24" → "Nov 11–24"; "2026-11-30/2026-12-13" → "Nov 30–Dec 13". */
const range = (r: string) => {
  const [a, b] = r.split('/');
  if (!b) return `${md(a).m} ${md(a).d}`;
  const x = md(a);
  const y = md(b);
  return x.m === y.m ? `${x.m} ${x.d}–${y.d}` : `${x.m} ${x.d}–${y.m} ${y.d}`;
};
/** A stat’s period in words: "Nov 11–24 → Nov 30–Dec 13", "Nov 23 → Dec 14", "Dec 14". */
export const periodWords = (p: string) =>
  p
    .split('→')
    .map((x) => x.trim())
    .filter(Boolean)
    .map(range)
    .join(' → ');

/* ------------------------------------------------------------------ */
/* Headline numbers                                                    */
/* ------------------------------------------------------------------ */

const fmt = (v: string | number) => (typeof v === 'number' ? v.toLocaleString('en-US') : v);
const signed = (n: number) => (n > 0 ? `+${n}%` : n < 0 ? `−${Math.abs(n)}%` : '0%');
const isNumericChange = (c: string) => /^[+−-]?\d/.test(c.trim());

function Trend({ st }: { st: PageStat }) {
  const dir = st.changePct == null ? 0 : Math.sign(st.changePct);
  const arrow = dir > 0 ? '↑' : dir < 0 ? '↓' : '→';
  const tone = st.good === true ? t.good : st.good === false ? t.bad : t.neutral;
  const word = st.good === true ? 'going the right way' : st.good === false ? 'needs attention' : '';
  const change = st.change.replace(/^-(?=\d)/, '−');
  // Show the relative % beside a change in points, so every tile reads the same way.
  const pctToo = st.changePct != null && st.changePct !== 0 && !/%$/.test(change) && isNumericChange(change) ? ` (${signed(st.changePct)})` : '';
  if (!st.change || st.change === 'n/a' || st.change === '0') return null;
  return (
    <span className={`${t.trend} ${tone}`}>
      {isNumericChange(change) && <span aria-hidden="true">{arrow}</span>}
      {change}
      {pctToo}
      {word && <span className={t.srOnly}>, {word}</span>}
    </span>
  );
}

export function StatTiles({ data = defaultReport, page }: Props) {
  const ps = solution(data, page);
  if (!ps?.stats?.length) return null;
  return (
    <ul className={`sb-unstyled ${t.tiles}`}>
      {ps.stats.slice(0, 4).map((st) => {
        const hidden = st.privateValueHidden || st.value == null;
        return (
          <li key={st.label} className={t.tile}>
            <span className={t.tileLabel}>
              <WithTerms text={plainLabel(st.label)} />
            </span>
            <span className={t.tileValue}>{hidden ? (st.changePct != null ? signed(st.changePct) : st.change) : fmt(st.value as string | number)}</span>
            {hidden ? (
              <span className={t.tileNote}>
                <span aria-hidden="true">🔒</span> Count kept private; this is the change.
              </span>
            ) : (
              <Trend st={st} />
            )}
            <span className={t.tileFoot}>
              {periodWords(st.period)} · {st.source}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* The answer, and the story under it                                  */
/* ------------------------------------------------------------------ */

export function PageAnswer({ data = defaultReport, page }: Props) {
  const ps = solution(data, page);
  if (!ps) return <NoData what="How we’re doing" />;
  const good = ps.stats.filter((x) => x.good === true).length;
  const bad = ps.stats.filter((x) => x.good === false).length;
  const sources = [...new Set(ps.stats.map((x) => x.source))];
  return (
    <div className={`${s.root} ${t.root}`}>
      <p className={t.crumb}>
        SEO progress · {PAGE_NAMES[page] ?? page} · {day(ps.checkedOn)}
      </p>
      <p className={t.headline}>{plain(ps.headline)}</p>
      <p className={t.meta}>
        Checked {day(ps.checkedOn)} · from {sources.join(', ')}
      </p>
      {good + bad > 0 && (
        <p className={t.dots}>
          {good > 0 && (
            <span>
              <span className={`${t.dot} ${t.dotGood}`} aria-hidden="true" />
              {good} going the right way
            </span>
          )}
          {bad > 0 && (
            <span>
              <span className={`${t.dot} ${t.dotBad}`} aria-hidden="true" />
              {bad} {bad === 1 ? 'needs' : 'need'} attention
            </span>
          )}
        </p>
      )}
      <StatTiles data={data} page={page} />
      {(ps.whatChanged || ps.whyItMatters || ps.next) && (
        <div className={t.story}>
          {ps.whatChanged && (
            <section>
              <h4>What changed</h4>
              <p>{plain(ps.whatChanged)}</p>
            </section>
          )}
          {ps.whyItMatters && (
            <section>
              <h4>Why it matters</h4>
              <p>{plain(ps.whyItMatters)}</p>
            </section>
          )}
          {ps.next && (
            <section>
              <h4>What we’ll do next</h4>
              <p>{plain(ps.next)}</p>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fix first                                                           */
/* ------------------------------------------------------------------ */

const IMPACT = (n: number) => (n >= 5 ? 'Very high impact' : n >= 4 ? 'High impact' : n >= 3 ? 'Medium impact' : 'Low impact');
const EFFORT = (n: number) => (n <= 1 ? 'Quick: about an hour' : n <= 2 ? 'Small job' : n <= 3 ? 'Medium job' : n <= 4 ? 'Large job' : 'Big job: weeks');
const firstSentence = (x: string) => {
  const m = plain(x).match(/^.+?[.!?](?=\s|$)/);
  return m ? m[0] : plain(x);
};
const owners = (list: string[]) => list.map(ownerName).join(', ');
/** Grey tag: the item needs facts from the owner, or its in-flight work is parked on her answer. */
const needsAnswer = (o: AuditOpportunity) => !!o.needsFacts?.length || waitsOnOwner(o.inFlight);
const answerNeeded = (o: AuditOpportunity) => [...(o.needsFacts ?? []), ...(waitsOnOwner(o.inFlight) && o.inFlight ? [o.inFlight.what] : [])].map(plain).join(' ');

/** A plain-text ticket for the task board, from one item. */
export function ticketText(o: AuditOpportunity) {
  const lines = [
    o.title,
    '',
    `What to change: ${plain(o.whatToChange)}`,
    o.targetUrl ? `Where: ${SITE}${o.targetUrl}` : '',
    o.why ? `Why: ${plain(o.why)}` : '',
    o.measure ? `How we’ll know: ${plain(o.measure)}` : '',
    o.needsFacts?.length ? `Needs from the owner first: ${o.needsFacts.map(plain).join(' ')}` : '',
    `Who: ${owners(o.owner)}`,
    `Impact ${o.impact} of 5 · effort ${o.effort} of 5`,
    o.inFlight ? (waitsOnOwner(o.inFlight) ? `${NEEDS_ANSWER}: ${plain(o.inFlight.what)}` : `Already in flight: ${plain(o.inFlight.what)} (${plain(o.inFlight.where)})`) : '',
  ];
  return lines.filter((l, i) => l || i === 1).join('\n');
}

function CopyTicket({ item }: { item: AuditOpportunity }) {
  const [done, setDone] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ticketText(item));
      setDone('copied');
    } catch {
      setDone('failed');
    }
    window.setTimeout(() => setDone('idle'), 2500);
  };
  return (
    <button type="button" className={t.btn} onClick={copy}>
      {done === 'copied' ? 'Copied ✓' : done === 'failed' ? 'Couldn’t copy' : 'Copy as a ticket'}
    </button>
  );
}

export function FixFirst({ data = defaultReport, page, max = 5 }: Props & { max?: number }) {
  const ps = solution(data, page);
  if (!ps?.opportunities?.length) return <NoData what="Focus on these" />;
  const order = { 'quick win': 0, 'big bet': 1, 'fill-in': 2, skip: 3 } as const;
  const items = [...ps.opportunities].filter((o) => o.quadrant !== 'skip').sort((a, b) => order[a.quadrant] - order[b.quadrant] || a.rank - b.rank);
  const shown = items.slice(0, max);
  const more = ps.opportunities.length - shown.length;
  return (
    <div className={`${s.root} ${t.root}`}>
      <p className={t.fixLead}>{shown.length === 1 ? 'One fix' : `${shown.length} fixes`} to do first: the most impact for the least effort.</p>
      <ol className={`sb-unstyled ${t.fixes}`}>
        {shown.map((o, i) => {
          const elsewhere = o.homePage && o.homePage !== page ? o.homePage : null;
          return (
            <li key={o.id} className={t.fix}>
              <span className={t.ordinal} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className={t.fixBody}>
                <p className={t.fixTitle}>
                  <span className={t.srOnly}>{i + 1}. </span>
                  {o.title}
                </p>
                <p className={t.fixHow}>{firstSentence(o.whatToChange)}</p>
                <p className={t.fixTags}>
                  {moving(o.inFlight) && <span className={`${t.tag} ${t.tagFlight}`}>↻ Already in flight</span>}
                  {needsAnswer(o) ? (
                    <span className={`${t.tag} ${t.tagWait}`} title={answerNeeded(o)}>
                      {NEEDS_ANSWER}
                    </span>
                  ) : null}
                </p>
                <p className={t.fixActions}>
                  <CopyTicket item={o} />
                  <button type="button" className={t.linkBtn} onClick={() => showInList(page, o.id)}>
                    Why, and how we’ll know
                  </button>
                  {elsewhere && (
                    <a className={t.linkBtn} href={pageHref(elsewhere)}>
                      More on {PAGE_NAMES[elsewhere] ?? elsewhere} →
                    </a>
                  )}
                  {o.alsoIn && ALSO_IN[o.alsoIn] && (
                    <a className={t.linkBtn} href={ALSO_IN[o.alsoIn].href}>
                      Full detail on {ALSO_IN[o.alsoIn].name} →
                    </a>
                  )}
                </p>
              </div>
              <div className={t.fixSide}>
                <span className={`${t.impact} ${o.impact >= 4 ? t.impactHigh : ''}`}>{IMPACT(o.impact)}</span>
                <span>
                  {EFFORT(o.effort)} · {owners(o.owner)}
                </span>
                {o.targetUrl && (
                  <a className={t.scope} href={SITE + o.targetUrl} target="_blank" rel="noopener noreferrer">
                    {o.targetUrl}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {(more > 0 || shown.some(needsAnswer)) && (
        <p className={s.caption}>
          {shown.some(needsAnswer) ? `A grey “${NEEDS_ANSWER}” tag means we need one answer from you before we can start. ` : ''}
          {more > 0 ? `${more} more ${more === 1 ? 'change is' : 'changes are'} on the chart and in the full list below.` : ''}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Every proposed change: the 80/20 chart, with the full list folded   */
/* ------------------------------------------------------------------ */

export function PageSolutions({ data = defaultReport, page }: Props) {
  const ps = solution(data, page);
  if (!ps?.opportunities?.length) return <NoData what="Proposed changes" />;
  return (
    <>
      <ImpactEffortChart
        data={data}
        set={ps}
        prefix={page}
        title={`Every proposed change ${page === 'overview' ? 'across the channels' : 'for this channel'}, by impact and effort`}
        caption="Scores 1 to 5 from the SEO check"
      />
      <details className={`${s.details} ${t.fullList}`}>
        <summary>The full list, with why, how we’ll know and what we saw ({ps.opportunities.length})</summary>
        <AuditPriorityList data={data} set={ps} prefix={page} />
      </details>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Quiet footer                                                        */
/* ------------------------------------------------------------------ */

export function PageFooter({ data = defaultReport, page }: Props) {
  const ps = solution(data, page);
  if (!ps) return null;
  const sources = [...new Set(ps.stats.map((x) => x.source))];
  return (
    <>
      {/* The overview has its own table of words. */}
      {page !== 'overview' && <WordsOnThisPage />}
      <div className={`${s.root} ${t.root}`}>
        <p className={t.footer}>
          Numbers from {sources.join(', ')}, checked {day(ps.checkedOn)}. Counts marked 🔒 are kept private and shown only as a change. Proposed changes are scored by the SEO
          check; new wording goes from the copywriter to the SEO check to Design, and you confirm the facts first.
        </p>
      </div>
    </>
  );
}
