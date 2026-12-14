import type { ReactNode } from 'react';
import { Prose } from '../../journal/Prose/Prose';
import type { ArticleSummary } from '../../journal/types';
import { Accent, stripAccent } from '../../lib/Accent';
import { formatDate } from '../../lib/format';
import { FaqSection, type Faq } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { url } from '../../lib/asset';
import { BookButton, CheckList, ClientTodo, Crumbs, MaskedImage, Pill, SectionIntro } from '../components/ui';
import { ctaFor, topicForCategory, type ArticleFormat } from '../data/journalPlan';
import type { BookTarget, LocationV2 } from '../data/site';
import { ArticleCards, FeaturedArticle } from './JournalIndexV2';
import t from './journal.module.css';

/** How wide an article's opening picture is drawn (see `.articleHead` in journal.module.css). The page preloads it with the same value. */
export const ARTICLE_HERO_SIZES = '(max-width: 52rem) 100vw, min(44rem, 49vw)';

export interface ArticleHeading {
  /** The heading's id in the rendered body. */
  slug: string;
  text: string;
}

export interface ArticleV2Props {
  article: ArticleSummary;
  /** The body's <h2>s, in order. Astro's render() supplies them, so the contents list needs no JavaScript. */
  headings?: ArticleHeading[];
  takeaways?: string[];
  faq?: Faq[];
  /** Other articles in the same topic. Never padded with unrelated ones. */
  related?: ArticleSummary[];
  /** Picks the closing card: care articles prompt a rebook. */
  format?: ArticleFormat;
  /** What the closing Book now pre-selects. Defaults to the topic's family and location. */
  book?: BookTarget;
  /** The services the article is about, linked under the body. */
  services?: { slug: string; title: string }[];
  /** The salons that offer those services, linked under the body. */
  salons?: LocationV2[];
  /** Rendered Markdown/MDX body. */
  children: ReactNode;
}

/** The default byline until Meraki names the writer of each article. */
const ORG_AUTHOR = 'Meraki Spa';

export function ArticleV2({ article, headings = [], takeaways = [], faq = [], related = [], format, book, services = [], salons = [], children }: ArticleV2Props) {
  const topic = topicForCategory(article.category);
  const title = stripAccent(article.title);
  const topicHref = topic ? `/journal/topic/${topic.slug}/` : '/journal/';
  const target = book ?? topic?.book ?? {};
  const cta = topic ? ctaFor(topic, format) : undefined;
  const others = related.slice(0, 3);
  const contents = [...headings, ...(faq.length > 0 ? [{ slug: 'faq', text: 'Frequently asked questions' }] : [])];
  const hasToc = contents.length > 1;

  return (
    <ShellV2 currentPath="/journal/" location={target.location}>
      <article>
        <header className={`container ${t.articleHead}`}>
          <div className={t.articleIntro}>
            <Crumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Journal', href: '/journal/' },
                { label: article.category, href: topicHref },
                { label: title, href: `/journal/${article.slug}/` },
              ]}
            />
            <h1>
              <Accent text={article.title} />
            </h1>
            <p className={t.lead}>{article.description}</p>
            <ul className={t.byline} aria-label="About this article">
              <li>By {article.author === ORG_AUTHOR ? 'the Meraki Spa team' : article.author}</li>
              <li>
                Published <time dateTime={article.published}>{formatDate(article.published)}</time>
              </li>
              <li>
                Updated <time dateTime={article.updated ?? article.published}>{formatDate(article.updated ?? article.published)}</time>
              </li>
              <li>{article.readingMinutes} min read</li>
            </ul>
            {article.author === ORG_AUTHOR && <ClientTodo>the name of the person who wrote or checked this article, for the byline.</ClientTodo>}
            {article.draft && <p className={t.draftNote}>Draft for the Meraki team to review. It is hidden from search engines until it is approved.</p>}
          </div>
          <MaskedImage image={article.image} shape="xl" ratio="4 / 3" priority sizes={ARTICLE_HERO_SIZES} />
        </header>

        <div className={`container ${t.articleBody}`} data-toc={hasToc}>
          {takeaways.length > 0 && (
            <section className={t.takeaways} aria-labelledby="takeaways">
              <h2 id="takeaways">Key takeaways</h2>
              <CheckList items={takeaways} />
            </section>
          )}
          {hasToc && (
            <nav className={t.toc} aria-labelledby="contents">
              <h2 id="contents">In this article</h2>
              <ol>
                {contents.map((h) => (
                  <li key={h.slug}>
                    <a href={`#${h.slug}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className={t.prose}>
            <Prose>{children}</Prose>
            {(services.length > 0 || salons.length > 0) && (
              <aside className={t.relatedLinks} aria-labelledby="related-links">
                <h2 id="related-links">Book what you read about</h2>
                {services.length > 0 && (
                  <ul>
                    {services.map((sv) => (
                      <li key={sv.slug}>
                        <a href={url(`/services/${sv.slug}/`)}>{sv.title}</a>
                      </li>
                    ))}
                  </ul>
                )}
                {salons.length > 0 && (
                  <p>
                    Offered at{' '}
                    {salons.map((l, i) => (
                      <span key={l.slug}>
                        {i > 0 && (i === salons.length - 1 ? ' and ' : ', ')}
                        <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
                      </span>
                    ))}
                    .
                  </p>
                )}
              </aside>
            )}
          </div>
        </div>
      </article>

      {faq.length > 0 && <FaqSection id="faq" title="Frequently asked *questions*" items={faq} />}

      {cta && (
        <section className={`container ${t.section}`} aria-labelledby="article-cta">
          <div className={t.cta}>
            <h2 id="article-cta">
              <Accent text={cta.title} />
            </h2>
            <p>{cta.body}</p>
            <BookButton {...target} button="article" />
          </div>
        </section>
      )}

      {others.length > 0 && topic && (
        <section className={`container ${t.section}`} aria-labelledby="related">
          <SectionIntro
            id="related"
            title={`More on *${topic.name.toLowerCase()}*`}
            align="left"
            action={
              <Pill href={topicHref} variant="outline" chevron>
                All {topic.name.toLowerCase()} articles
              </Pill>
            }
          />
          {others.length === 1 ? <FeaturedArticle article={others[0]} headingLevel="h3" compact /> : <ArticleCards articles={others} />}
        </section>
      )}
    </ShellV2>
  );
}
