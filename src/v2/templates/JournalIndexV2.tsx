import { Fragment } from 'react';
import type { ArticleSummary } from '../../journal/types';
import { Accent, stripAccent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { formatDate } from '../../lib/format';
import { ShellV2 } from '../components/ShellV2';
import { Chevron, Crumbs, MaskedImage, SectionIntro } from '../components/ui';
import { liveTopics, type Inline, type TopicSlug } from '../data/journalPlan';
import t from './journal.module.css';

/* ── Pieces shared by the index, topic and article templates ── */

/** Copy with inline links, from the topic data. */
export function InlineCopy({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, i) => (typeof part === 'string' ? <Fragment key={i}>{part}</Fragment> : <a key={i} href={url(part.href)}>{part.text}</a>))}
    </>
  );
}

/**
 * Topic filter. Plain links to static topic pages, so it works without JavaScript.
 * `withArticles` lists the categories that have a published article; a topic
 * without one is left out, so the filter never leads to an empty page. Left
 * undefined (Storybook, or the Journal in review mode), every topic shows.
 */
export function TopicChips({ current, withArticles }: { current?: TopicSlug; withArticles?: string[] }) {
  const topics = withArticles ? liveTopics.filter((topic) => topic.category && withArticles.includes(topic.category)) : liveTopics;
  return (
    <nav aria-label="Journal topics">
      <ul className={t.chips}>
        <li>
          <a href={url('/journal/')} aria-current={current ? undefined : 'page'}>
            All
          </a>
        </li>
        {topics.map((topic) => (
          <li key={topic.slug}>
            <a href={url(`/journal/topic/${topic.slug}/`)} aria-current={current === topic.slug ? 'page' : undefined}>
              {topic.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function CardMedia({ article, shape = 'card', priority }: { article: ArticleSummary; shape?: 'card' | 'xl'; priority?: boolean }) {
  return (
    <div className={t.media}>
      <MaskedImage image={article.image} shape={shape} ratio="4 / 3" priority={priority} />
      <span className={t.by}>By Meraki</span>
      {article.draft && <span className={t.draftTag}>Draft</span>}
    </div>
  );
}

const ArticleMeta = ({ article }: { article: ArticleSummary }) => (
  <p className={t.meta}>
    <time dateTime={article.published}>{formatDate(article.published)}</time> · {article.readingMinutes} min read
  </p>
);

export interface FeaturedArticleProps {
  article: ArticleSummary;
  headingLevel?: 'h2' | 'h3';
  /** Smaller row for a single related article. */
  compact?: boolean;
  priority?: boolean;
}

/** Image beside the headline: the newest article on the index, or a topic's only one. */
export function FeaturedArticle({ article, headingLevel = 'h2', compact, priority }: FeaturedArticleProps) {
  const H = headingLevel;
  return (
    <article className={compact ? `${t.featured} ${t.compact}` : t.featured}>
      <CardMedia article={article} shape={compact ? 'card' : 'xl'} priority={priority} />
      <div className={t.featuredCopy}>
        <p className={t.topic}>{article.category}</p>
        <H className={t.featuredTitle}>
          <a href={url(`/journal/${article.slug}/`)}>{stripAccent(article.title)}</a>
        </H>
        <p>{article.description}</p>
        <ArticleMeta article={article} />
        {!compact && (
          <span className={t.readMore} aria-hidden="true">
            Read the article <Chevron />
          </span>
        )}
      </div>
    </article>
  );
}

/** Blog cards: rounded 4:3 image with the "By Meraki" tab, sans title, topic in small caps. */
export function ArticleCards({ articles, headingLevel = 'h3' }: { articles: ArticleSummary[]; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <ul className={t.cards} data-cols={Math.min(articles.length, 3)}>
      {articles.map((a) => (
        <li key={a.slug} className={t.card}>
          <CardMedia article={a} />
          <H className={t.cardTitle}>
            <a href={url(`/journal/${a.slug}/`)}>{stripAccent(a.title)}</a>
          </H>
          <p className={t.topic}>{a.category}</p>
        </li>
      ))}
    </ul>
  );
}

/* ── Journal index ─────────────────────────────────────── */

export interface JournalIndexV2Props {
  /** Newest first. */
  articles: ArticleSummary[];
  /** Categories with a published article, for the topic filter. Omit to show every topic. */
  topicsWithArticles?: string[];
}

export function JournalIndexV2({ articles, topicsWithArticles }: JournalIndexV2Props) {
  const [featured, ...rest] = articles;
  return (
    <ShellV2 currentPath="/journal/">
      <div className={`container ${t.top}`}>
        <Crumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Journal', href: '/journal/' },
          ]}
        />
        <header className={t.head}>
          <h1>
            <Accent text="The *Journal*" />
          </h1>
          <p className={t.lead}>Plain guides to choosing, preparing for and looking after your nails, lashes, brows and skin.</p>
        </header>
        <TopicChips withArticles={topicsWithArticles} />
      </div>

      {featured ? (
        <section className={`container ${t.section}`} aria-label="Latest article">
          <FeaturedArticle article={featured} priority />
        </section>
      ) : (
        <p className={`container ${t.section} ${t.empty}`}>The first articles are on their way.</p>
      )}

      {rest.length > 0 && (
        <section className={`container ${t.section}`} aria-labelledby="journal-more">
          <SectionIntro id="journal-more" title="More from *the Journal*" align="left" />
          <ArticleCards articles={rest} />
        </section>
      )}
    </ShellV2>
  );
}
