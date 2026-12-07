import type { ArticleSummary } from '../../journal/types';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Crumbs } from '../components/ui';
import type { JournalTopic } from '../data/journalPlan';
import { ArticleCards, FeaturedArticle, InlineCopy, TopicChips } from './JournalIndexV2';
import t from './journal.module.css';

export interface JournalTopicV2Props {
  topic: JournalTopic;
  /** Articles in this topic only, newest first. */
  articles: ArticleSummary[];
  /** Categories with a published article, for the topic filter. Omit to show every topic. */
  topicsWithArticles?: string[];
}

/** One topic: an intro that links up to the family hub, its articles, and a way to book. */
export function JournalTopicV2({ topic, articles, topicsWithArticles }: JournalTopicV2Props) {
  return (
    <ShellV2 currentPath="/journal/" location={topic.book.location}>
      <div className={`container ${t.top}`}>
        <Crumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Journal', href: '/journal/' },
            { label: topic.name, href: `/journal/topic/${topic.slug}/` },
          ]}
        />
        <header className={t.head}>
          <h1>{topic.name}</h1>
          <p className={t.lead}>
            <InlineCopy parts={topic.intro} />
          </p>
        </header>
        <TopicChips current={topic.slug} withArticles={topicsWithArticles} />
      </div>

      <section className={`container ${t.section}`} aria-labelledby="topic-articles">
        <h2 id="topic-articles" className="visually-hidden">
          {topic.name} articles
        </h2>
        {articles.length === 0 && <p className={t.empty}>No articles in this topic yet.</p>}
        {/* A single article gets the wide layout, so it is not a lone card in an empty grid. */}
        {articles.length === 1 && <FeaturedArticle article={articles[0]} headingLevel="h3" priority />}
        {articles.length > 1 && <ArticleCards articles={articles} />}
      </section>

      <div className={`container ${t.section}`}>
        <div className={t.bookLine}>
          <p>
            <strong>Ready when you are.</strong> {topic.cta.body}
          </p>
          <BookButton {...topic.book} />
        </div>
      </div>
    </ShellV2>
  );
}
