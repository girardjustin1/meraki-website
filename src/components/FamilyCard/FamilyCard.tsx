import type { ServiceFamily } from '../../data/services';
import { Accent } from '../../lib/Accent';
import { ConceptImage } from '../ConceptImage/ConceptImage';
import { url } from '../../lib/asset';
import styles from './FamilyCard.module.css';

export interface FamilyCardProps {
  family: ServiceFamily;
  count?: number;
  href?: string;
}

export function FamilyCard({ family, count, href = `/services/#${family.slug}` }: FamilyCardProps) {
  return (
    <article className={styles.card}>
      <ConceptImage image={family.image} ratio="4 / 5" className={styles.media} />
      <div className={styles.body}>
        <span className="eyebrow">
          {family.name}
          {count ? ` · ${count} services` : ''}
        </span>
        <h3 className={styles.title}>
          <a href={url(href)} className={styles.link}>
            <Accent text={family.headline} />
          </a>
        </h3>
        <p className={styles.summary}>{family.summary}</p>
      </div>
    </article>
  );
}
