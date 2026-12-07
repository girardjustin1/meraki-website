import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { ConceptImage } from '../../components/ConceptImage/ConceptImage';
import { Accent, stripAccent } from '../../lib/Accent';
import { formatDate } from '../../lib/format';
import type { ArticleSummary } from '../types';
import styles from './ArticleHeader.module.css';

/** Visible author and dates matter: they are trust signals for readers, search and AI answers. */
export function ArticleHeader({ article }: { article: ArticleSummary }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.top}`}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Journal', href: '/journal/' },
            { label: stripAccent(article.title), href: `/journal/${article.slug}/` },
          ]}
        />
        <span className="eyebrow">{article.category}</span>
        <h1 className={styles.title}>
          <Accent text={article.title} />
        </h1>
        <p className="lead">{article.description}</p>
        <p className={styles.meta}>
          By {article.author} · <time dateTime={article.published}>{formatDate(article.published)}</time>
          {article.updated && (
            <>
              {' '}
              · Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            </>
          )}{' '}
          · {article.readingMinutes} min read
        </p>
      </div>
      <div className={`container ${styles.media}`}>
        <ConceptImage image={article.image} ratio="21 / 9" priority />
      </div>
    </header>
  );
}
