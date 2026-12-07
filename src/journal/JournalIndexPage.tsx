import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import t from '../templates/templates.module.css';
import { ArticleCard } from './ArticleCard/ArticleCard';
import { url } from '../lib/asset';
import styles from './JournalIndexPage.module.css';
import { journalCategories, topicSlug, type ArticleSummary } from './types';

export interface JournalIndexPageProps {
  articles: ArticleSummary[];
  /** Filter by category; topic pages are static routes like /journal/topic/nails/. */
  category?: string;
}

export function JournalIndexPage({ articles, category }: JournalIndexPageProps) {
  const list = category ? articles.filter((a) => a.category === category) : articles;
  const [featured, ...rest] = list;
  return (
    <PageShell currentPath="/journal/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Journal', href: '/journal/' }]} />
        <SectionHeading
          level="h1"
          eyebrow="Journal"
          title="Guides for *your* next visit."
          intro="Service comparisons, preparation tips and aftercare from the Meraki team."
        />
        <nav aria-label="Journal topics">
          <ul className={styles.topics}>
            <li>
              <a href={url('/journal/')} aria-current={!category ? 'page' : undefined}>
                All
              </a>
            </li>
            {journalCategories.map((c) => (
              <li key={c}>
                <a href={url(`/journal/topic/${topicSlug(c)}/`)} aria-current={category === c ? 'page' : undefined}>
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`container ${t.section}`}>
        {featured && <ArticleCard article={featured} layout="featured" headingLevel="h2" />}
        {rest.length > 0 && (
          <div className={`${t.grid3} ${styles.more}`}>
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} headingLevel="h2" />
            ))}
          </div>
        )}
        {list.length === 0 && <p className="muted">No guides in this topic yet.</p>}
      </div>
    </PageShell>
  );
}
