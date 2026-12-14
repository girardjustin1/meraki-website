import { useState } from 'react';
import { NoData } from './charts';
import { NEEDS_ANSWER, day, moving, plain, waitsOnOwner, report as defaultReport, type AnswerStatus, type QuestionTheme, type QuestionThemes, type SeoReport } from './data';
import { AuditPriorityList, ImpactEffortChart, showInList } from './siteaudit';
import { AnswerTop } from './answertop';
import q from './questions.module.css';
import s from './report.module.css';

/**
 * What people ask (Dec 14, 2026): the questions people search and raise in
 * reviews, grouped into themes, each checked against what our site already
 * answers, plus one 80/20 list of answers to add. Uses the competitor-website
 * chart and list with the question set.
 */

type Props = { data?: SeoReport | null };

export const QUESTIONS_PREFIX = 'questions';
const SITE = 'https://www.merakispainc.com';
const themes = (data: SeoReport | null | undefined): QuestionThemes | null => data?.questionThemes ?? null;
const n = (v: number) => v.toLocaleString('en-US');

const ANSWER: Record<AnswerStatus, { icon: string; label: string; short: string; className: string }> = {
  good: { icon: '✓', label: 'Answered well', short: 'Well', className: q.good },
  partial: { icon: '◐', label: 'Partly answered', short: 'Partly', className: q.partial },
  none: { icon: '○', label: 'Not answered yet', short: 'Not yet', className: q.none },
};
const ORDER: AnswerStatus[] = ['good', 'partial', 'none'];

const DEMAND: Record<QuestionTheme['demand']['level'], { dots: string; label: string }> = {
  high: { dots: '●●●', label: 'High demand' },
  medium: { dots: '●●○', label: 'Medium demand' },
  low: { dots: '●○○', label: 'Low demand' },
};

const TREND: Record<NonNullable<QuestionTheme['demand']['trend']>['direction'], { arrow: string; label: string }> = {
  up: { arrow: '↑', label: 'Rising' },
  down: { arrow: '↓', label: 'Falling' },
  flat: { arrow: '→', label: 'Steady' },
  new: { arrow: '✦', label: 'New in the last two weeks' },
  none: { arrow: '·', label: 'Too few searches to tell' },
};

function AnswerBadge({ status }: { status: AnswerStatus }) {
  const a = ANSWER[status];
  return (
    <span className={`${q.badge} ${a.className}`}>
      <span aria-hidden="true">{a.icon}</span>
      {a.label}
    </span>
  );
}

const PageLink = ({ path }: { path: string }) => (
  <a className={q.link} href={SITE + path} target="_blank" rel="noopener noreferrer">
    {path}
  </a>
);

/* ------------------------------------------------------------------ */
/* Summary                                                             */
/* ------------------------------------------------------------------ */

export function QuestionSummary({ data = defaultReport }: Props) {
  const qt = themes(data);
  if (!qt) return <NoData what="What people ask" />;
  const by = qt.counts?.byAnswerStatus ?? ORDER.reduce((acc, k) => ({ ...acc, [k]: qt.themes.filter((t) => t.answerStatus === k).length }), {} as Record<AnswerStatus, number>);
  const total = qt.themes.length;
  // The card counts quick wins only, so it matches “Quick wins (11)” in the list.
  const quickList = qt.opportunities.filter((o) => o.quadrant === 'quick win');
  const qw = qt.counts?.quickWins;
  const quick = qw?.total ?? quickList.length;
  const flying = qw?.inFlight ?? quickList.filter((o) => moving(o.inFlight)).length;
  const waiting = qw?.needsYourAnswer ?? quickList.filter((o) => waitsOnOwner(o.inFlight)).length;
  const rising = qt.themes.filter((t) => t.demand.trend?.direction === 'up').length;
  return (
    <div className={`${s.root} ${q.root}`}>
      <AnswerTop name="What people ask" headline={qt.headline} checkedOn={qt.checkedOn} from="Google Search Console and Massachusetts search volumes" />
      <div className={s.cards}>
        <div className={s.card}>
          <span className={s.cardMetric}>Questions we answer well</span>
          <span className={s.cardValues}>
            <strong className={s.cardAfter} style={{ fontSize: '1.6rem' }}>
              {by.good}
            </strong>
            <span className={s.cardUnit}>of {total} topics</span>
          </span>
          <span className={s.cardNote}>
            {by.partial} more are partly answered, {by.none} not yet.
          </span>
        </div>
        <div className={s.card}>
          <span className={s.cardMetric}>Quick wins to add</span>
          <span className={s.cardValues}>
            <strong className={s.cardAfter} style={{ fontSize: '1.6rem' }}>
              {quick}
            </strong>
            <span className={s.cardUnit}>of {qt.opportunities.length} answers</span>
          </span>
          <span className={s.cardNote}>
            More impact for little effort. {flying} {flying === 1 ? 'is' : 'are'} already in flight
            {waiting ? `, and ${waiting} ${waiting === 1 ? 'waits' : 'wait'} on your answer` : ''}.
          </span>
        </div>
        <div className={s.card}>
          <span className={s.cardMetric}>Topics with rising searches</span>
          <span className={s.cardValues}>
            <strong className={s.cardAfter} style={{ fontSize: '1.6rem' }}>
              {rising}
            </strong>
            <span className={s.cardUnit}>of {total}</span>
          </span>
          <span className={s.cardNote}>Searches that reached our site, last two weeks against the two before.</span>
        </div>
      </div>

      <figure className={s.figure}>
        <figcaption>
          <p className={s.title}>Where we answer each topic today</p>
        </figcaption>
        <div className={q.stack} role="img" aria-label={ORDER.map((k) => `${ANSWER[k].label}: ${by[k]} of ${total}`).join(', ')}>
          {ORDER.filter((k) => by[k]).map((k) => (
            <span key={k} className={`${q.segment} ${ANSWER[k].className}`} style={{ flexGrow: by[k] }}>
              <span aria-hidden="true">{ANSWER[k].icon}</span> {ANSWER[k].short} · {by[k]}
            </span>
          ))}
        </div>
      </figure>

      {qt.topQuickWins?.length ? (
        <>
          <h4 className={q.h4}>Start with these</h4>
          <ol className={q.wins}>
            {qt.topQuickWins.map((w) => (
              <li key={w.id}>
                <button type="button" className={q.winLink} onClick={() => showInList(QUESTIONS_PREFIX, w.id)}>
                  {w.title}
                </button>{' '}
                {w.note && (
                  <span className={`${q.pill} ${/owner/.test(w.note) ? q.pillWait : q.pillGo}`}>
                    {/owner/.test(w.note) ? NEEDS_ANSWER : w.note.charAt(0).toUpperCase() + w.note.slice(1)}
                  </span>
                )}
              </li>
            ))}
          </ol>
          {qt.topQuickWinsNote && <p className={s.caption}>{plain(qt.topQuickWinsNote)}</p>}
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Theme cards                                                         */
/* ------------------------------------------------------------------ */

function ThemeCard({ t, data }: { t: QuestionTheme; data: QuestionThemes }) {
  const d = t.demand;
  const trend = d.trend ? TREND[d.trend.direction] : null;
  const opps = (t.opportunityIds ?? []).map((id) => data.opportunities.find((o) => o.id === id)).filter((o) => !!o);
  return (
    <article className={q.card} aria-labelledby={`theme-${t.id}`}>
      <header className={q.cardHead}>
        <span className={q.rank} aria-hidden="true">
          {t.rank}
        </span>
        <div>
          <h4 id={`theme-${t.id}`} className={q.cardTitle}>
            <span className={q.srOnly}>{t.rank}. </span>
            {t.title}
          </h4>
          <p className={q.question}>“{plain(t.question).replace(/^“|”$/g, '')}”</p>
        </div>
      </header>

      <div className={q.facts}>
        <span className={q.demand}>
          <span className={q.dots} aria-hidden="true">
            {DEMAND[d.level].dots}
          </span>
          {DEMAND[d.level].label}
        </span>
        {trend && (
          <span className={q.trend}>
            <span aria-hidden="true">{trend.arrow}</span> {trend.label}
          </span>
        )}
        <AnswerBadge status={t.answerStatus} />
      </div>

      <dl className={q.dl}>
        {d.searchVolumeMonthly ? (
          <>
            <dt>Searches a month</dt>
            <dd>
              {n(d.searchVolumeMonthly)} in Massachusetts{d.searchVolumeMonthlyUS ? ` (${n(d.searchVolumeMonthlyUS)} across the US)` : ''}
              {d.volumeKeywordCount ? `, over ${d.volumeKeywordCount} wordings` : ''}
            </dd>
          </>
        ) : (
          <>
            <dt>Searches a month</dt>
            <dd>No figure yet for the question wordings</dd>
          </>
        )}
        {d.searchConsole && (
          <>
            <dt>Our site in Google</dt>
            <dd>
              Shown {n(d.searchConsole.impressions)} times, {n(d.searchConsole.clicks)} {d.searchConsole.clicks === 1 ? 'click' : 'clicks'}
              {t.gscPosition ? `, around position ${Math.round(t.gscPosition)}` : ''}
            </dd>
          </>
        )}
        {d.guestReviewMentions ? (
          <>
            <dt>Guest reviews</dt>
            <dd>Raised in {d.guestReviewMentions} reviews</dd>
          </>
        ) : null}
        <dt>Where we answer it today</dt>
        <dd>
          {t.answerUrl ? <PageLink path={t.answerUrl} /> : 'Nowhere yet'}
          {t.alsoAnsweredOn?.length ? (
            <>
              {' '}
              (also{' '}
              {t.alsoAnsweredOn.map((p, i) => (
                <span key={p}>
                  {i ? ', ' : ''}
                  <PageLink path={p} />
                </span>
              ))}
              )
            </>
          ) : null}
          {t.inLlmsTxt ? ' · in our AI guide' : ''}
        </dd>
      </dl>

      {t.gap && (
        <p className={q.gap}>
          <strong>What’s missing:</strong> {plain(t.gap)}
        </p>
      )}

      {opps.length ? (
        <div className={q.opps}>
          <strong>What we’ll add:</strong>
          <ul>
            {opps.map((o) => (
              <li key={o.id}>
                <button type="button" className={q.winLink} onClick={() => showInList(QUESTIONS_PREFIX, o.id)}>
                  {o.rank}. {o.title}
                </button>
                {o.inFlight ? (waitsOnOwner(o.inFlight) ? ` (${NEEDS_ANSWER.toLowerCase()})` : ' (already in flight)') : ''}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <details className={s.details}>
        <summary>How people word it{t.helpsAI ? ', and why it matters for AI answers' : ''}</summary>
        <ul className={q.examples}>
          {t.examples.map((e) => (
            <li key={e}>“{e}”</li>
          ))}
        </ul>
        {d.topKeywords?.length ? (
          <table className={s.table}>
            <caption className={q.srOnly}>Most-searched wordings for {t.title}</caption>
            <thead>
              <tr>
                <th scope="col">Wording</th>
                <th scope="col">Searches a month (Massachusetts)</th>
              </tr>
            </thead>
            <tbody>
              {d.topKeywords.map((k) => (
                <tr key={k.keyword}>
                  <th scope="row">{k.keyword}</th>
                  <td>{n(k.volume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        {d.searchVolumeNote && <p className={s.caption}>{plain(d.searchVolumeNote)}</p>}
        {t.helpsAI && t.aiWhy && (
          <p>
            <strong>AI answers:</strong> {plain(t.aiWhy)}
          </p>
        )}
        <p className={s.caption}>Salons: {t.salons.join(' and ')}.</p>
      </details>
    </article>
  );
}

export function QuestionThemeCards({ data = defaultReport }: Props) {
  const qt = themes(data);
  const [filter, setFilter] = useState<AnswerStatus | 'all'>('all');
  if (!qt) return <NoData what="Question themes" />;
  const list = [...qt.themes].sort((x, y) => x.rank - y.rank).filter((t) => filter === 'all' || t.answerStatus === filter);
  const count = (k: AnswerStatus) => qt.themes.filter((t) => t.answerStatus === k).length;
  return (
    <div className={`${s.root} ${q.root}`}>
      <div className={q.filters} role="group" aria-label="Show topics by how well we answer them">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          All {qt.themes.length}
        </button>
        {(['none', 'partial', 'good'] as AnswerStatus[]).map((k) => (
          <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)} disabled={!count(k)}>
            <span aria-hidden="true">{ANSWER[k].icon}</span> {ANSWER[k].label} ({count(k)})
          </button>
        ))}
      </div>
      <p className={s.caption} aria-live="polite">
        Ranked by demand. Showing {list.length} of {qt.themes.length} topics.
      </p>
      <div className={q.grid}>
        {list.map((t) => (
          <ThemeCard key={t.id} t={t} data={qt} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 80/20 chart and list, with the question set                         */
/* ------------------------------------------------------------------ */

export function QuestionImpactEffort({ data = defaultReport }: Props) {
  const qt = themes(data);
  if (!qt) return <NoData what="Answers to add, by impact and effort" />;
  return (
    <ImpactEffortChart
      data={data}
      set={qt}
      prefix={QUESTIONS_PREFIX}
      title="Each answer to add, by impact and effort"
      caption="Scores 1 to 5 from the SEO check’s review of what people ask and what our site answers"
    />
  );
}

export function QuestionPriorityList({ data = defaultReport }: Props) {
  const qt = themes(data);
  if (!qt) return <NoData what="Answers to add" />;
  return <AuditPriorityList data={data} set={qt} prefix={QUESTIONS_PREFIX} />;
}

/* ------------------------------------------------------------------ */
/* How we checked                                                      */
/* ------------------------------------------------------------------ */

export function QuestionMethod({ data = defaultReport }: Props) {
  const qt = themes(data);
  if (!qt) return <NoData what="How we checked" />;
  const dfs = qt.dataForSeoProposal;
  return (
    <div className={`${s.root} ${q.root}`}>
      <p>{plain(qt.what)}</p>
      <details className={s.details}>
        <summary>How we checked, {day(qt.checkedOn)}</summary>
        <ul>
          {qt.method.map((m) => (
            <li key={m}>{plain(m)}</li>
          ))}
        </ul>
        {qt.rules?.length ? (
          <>
            <p>
              <strong>Ground rules</strong>
            </p>
            <ul>
              {qt.rules.map((r) => (
                <li key={r}>{plain(r)}</li>
              ))}
            </ul>
          </>
        ) : null}
        {qt.notForUs?.length ? (
          <p>
            <strong>Left out on purpose:</strong> {qt.notForUs.map(plain).join('; ')}.
          </p>
        ) : null}
      </details>
      {dfs && (
        <p className={q.proposal}>
          <span className={q.pill}>Proposed, not run</span> Fresh search volumes for the question wordings{dfs.estTotalUsd ? ` (about $${dfs.estTotalUsd.toFixed(2)})` : ''}.{' '}
          {dfs.why ? plain(dfs.why) : ''}
        </p>
      )}
      <p className={s.caption}>Next check: {plain(qt.nextCheck)}</p>
    </div>
  );
}
