import { ConceptImage } from '../../components/ConceptImage/ConceptImage';
import { Accent } from '../../lib/Accent';
import { formatDate } from '../../lib/format';
import type { ArticleSummary } from '../types';
import { url } from '../../lib/asset';
import styles from './ArticleCard.module.css';

export interface ArticleCardProps {
  article: ArticleSummary;
  layout?: 'stacked' | 'featured';
  headingLevel?: 'h2' | 'h3';
}

export function ArticleCard({ article, layout = 'stacked', headingLevel = 'h3' }: ArticleCardProps) {
  const H = headingLevel;
  return (
    <article className={`${styles.card} ${styles[layout]}`}>
      <ConceptImage image={article.image} ratio={layout === 'featured' ? '4 / 3' : '3 / 2'} />
      <div className={styles.body}>
        <span className="eyebrow">{article.category}</span>
        <H className={styles.title}>
          <a href={url(`/journal/${article.slug}/`)} className={styles.link}>
            <Accent text={article.title} />
          </a>
        </H>
        <p className={styles.description}>{article.description}</p>
        <p className={styles.meta}>
          <time dateTime={article.published}>{formatDate(article.published)}</time> · {article.readingMinutes} min read
        </p>
      </div>
    </article>
  );
}
