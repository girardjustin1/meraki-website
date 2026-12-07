/**
 * The Journal content plan as readable tables: topics, launch seed, backlog by
 * topic, cadence and internal-link rules. Made for a Storybook docs page, so it
 * carries its own `.v2` scope and opts out of the docs typography.
 */
import type { ReactNode } from 'react';
import '../v2.css';
import { url } from '../../lib/asset';
import {
  articlesInTopic,
  cadence,
  formatLabels,
  formatMix,
  journalTopics,
  launchSeed,
  linkRules,
  plannedArticles,
  statusLabels,
  yearOne,
  type ArticleStatus,
  type LinkRuleGroup,
  type PlannedArticle,
} from '../data/journalPlan';
import s from './JournalPlan.module.css';

const topicName = (slug: string) => journalTopics.find((t) => t.slug === slug)?.name ?? slug;
const count = (status: ArticleStatus, list: PlannedArticle[] = plannedArticles) => list.filter((a) => a.status === status).length;

/** Wide tables scroll inside their own box, which must be focusable to be reachable by keyboard. */
function Table({ label, head, children }: { label: string; head: string[]; children: ReactNode }) {
  return (
    <div className={s.scroll} role="region" aria-label={label} tabIndex={0}>
      <table className={s.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const Status = ({ status }: { status: ArticleStatus }) => <span className={`${s.status} ${s[status]}`}>{statusLabels[status]}</span>;

/** Drafts link to the staging page; everything else is a working title. */
const Title = ({ article }: { article: PlannedArticle }) => (article.slug ? <a href={url(`/journal/${article.slug}/`)}>{article.title}</a> : <>{article.title}</>);

const groups: LinkRuleGroup[] = ['Articles', 'Service pages and hubs', 'Locations, home and Journal', 'Sitewide'];

export function JournalPlan() {
  const stats = [
    { value: journalTopics.length, label: 'topics, one per article' },
    { value: plannedArticles.length, label: 'proposed titles' },
    { value: launchSeed.length, label: `in the launch seed, ${count('drafted')} drafted` },
    { value: 2, label: 'new articles a month after launch' },
  ];
  return (
    <div className={`v2 sb-unstyled ${s.plan}`}>
      <p className={s.note}>
        A proposal from the Tend audit (section 7). Titles should be checked against keyword data before they are written, and every factual claim confirmed with Meraki’s team. Drafts stay hidden from search engines until they are approved.
      </p>
      <dl className={s.stats}>
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="plan-topics">
        <h2 id="plan-topics">Topics</h2>
        <p>Each article belongs to one topic. A topic page links up to its family hub, so articles pass relevance to the pages that take bookings.</p>
        <Table label="Journal topics" head={['Topic', 'Page', 'Feeds', 'Offered at', 'Titles', 'Drafted']}>
          {journalTopics.map((topic) => {
            const list = articlesInTopic(topic.slug);
            return (
              <tr key={topic.slug}>
                <th scope="row">{topic.name}</th>
                <td>{topic.category ? <a href={url(`/journal/topic/${topic.slug}/`)}>/journal/topic/{topic.slug}/</a> : 'On hold'}</td>
                <td>
                  {topic.feeds.map((f, i) => (
                    <span key={f.href}>
                      {i > 0 && ', '}
                      <a href={url(f.href)}>{f.label}</a>
                    </span>
                  ))}
                </td>
                <td>{topic.scopeLabel}</td>
                <td>{list.length}</td>
                <td>{count('drafted', list)}</td>
              </tr>
            );
          })}
        </Table>
        <h3>Format mix for each topic</h3>
        <Table label="Format mix for each topic" head={['Format', 'Per topic', 'What it answers']}>
          {formatMix.map((f) => (
            <tr key={f.format}>
              <th scope="row">{formatLabels[f.format]}</th>
              <td>{f.perTopic}</td>
              <td>{f.job}</td>
            </tr>
          ))}
        </Table>
      </section>

      <section aria-labelledby="plan-seed">
        <h2 id="plan-seed">Launch seed</h2>
        <p>
          {launchSeed.length} articles to publish at launch: two per topic, plus care guides so every family hub has one to link to. {count('drafted')} are drafted and waiting for review, {count('seed')} are still to write.
        </p>
        <Table label="Launch seed articles" head={['#', 'Working title', 'Topic', 'Format', 'Status', 'Note']}>
          {launchSeed.map((a, i) => (
            <tr key={a.title}>
              <td>{i + 1}</td>
              <th scope="row">
                <Title article={a} />
              </th>
              <td>{topicName(a.topic)}</td>
              <td>{formatLabels[a.format]}</td>
              <td>
                <Status status={a.status} />
              </td>
              <td>{a.note}</td>
            </tr>
          ))}
        </Table>
      </section>

      <section aria-labelledby="plan-backlog">
        <h2 id="plan-backlog">All titles by topic</h2>
        <p>The full list, with the launch seed marked. The backlog is written two a month, rotating through the topics.</p>
        {journalTopics.map((topic) => (
          <div key={topic.slug} className={s.topic}>
            <h3>{topic.name}</h3>
            {topic.hold && <p className={s.hold}>{topic.hold}</p>}
            <Table label={`${topic.name} titles`} head={['Working title', 'Format', 'Status']}>
              {articlesInTopic(topic.slug).map((a) => (
                <tr key={a.title}>
                  <th scope="row">
                    <Title article={a} />
                    {a.status === 'planned' && a.note && <span className={s.rowNote}>{a.note}</span>}
                  </th>
                  <td>{formatLabels[a.format]}</td>
                  <td>
                    <Status status={a.status} />
                  </td>
                </tr>
              ))}
            </Table>
          </div>
        ))}
      </section>

      <section aria-labelledby="plan-cadence">
        <h2 id="plan-cadence">Cadence</h2>
        <p>
          A burst at launch, then a steady two a month. At that pace the Journal reaches {yearOne.fromSeedAndSteady} articles in its first year, and about {yearOne.withBursts} with the seasonal and massage bursts.
        </p>
        <Table label="Publishing cadence" head={['Stage', 'When', 'Volume', 'How']}>
          {cadence.map((c) => (
            <tr key={c.name}>
              <th scope="row">{c.name}</th>
              <td>{c.when}</td>
              <td>{c.volume}</td>
              <td>{c.detail}</td>
            </tr>
          ))}
        </Table>
      </section>

      <section aria-labelledby="plan-links">
        <h2 id="plan-links">Internal-link rules</h2>
        <p>Eighteen rules that connect articles, service pages and locations. The article template and the four newest drafts follow rules 1 to 6.</p>
        {groups.map((group) => (
          <div key={group} className={s.topic}>
            <h3>{group}</h3>
            <Table label={`Link rules: ${group}`} head={['#', 'Rule', 'What Meraki does', 'Seen on Tend']}>
              {linkRules
                .filter((r) => r.group === group)
                .map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <th scope="row">{r.name}</th>
                    <td>{r.rule}</td>
                    <td>{r.observed}</td>
                  </tr>
                ))}
            </Table>
          </div>
        ))}
      </section>
    </div>
  );
}
