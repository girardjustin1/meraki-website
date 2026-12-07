import type { Service } from '../../data/services';
import { formatMinutes, formatPrice } from '../../lib/format';
import { ConceptImage } from '../ConceptImage/ConceptImage';
import { Tag } from '../Tag/Tag';
import { url } from '../../lib/asset';
import styles from './ServiceCard.module.css';

export interface ServiceCardProps {
  service: Service;
  headingLevel?: 'h2' | 'h3';
  /** Short location restriction, e.g. "Lynnfield only". */
  availability?: string;
}

/** Whole card is clickable through the title link's stretched hit area. */
export function ServiceCard({ service, headingLevel = 'h3', availability }: ServiceCardProps) {
  const H = headingLevel;
  return (
    <article className={styles.card}>
      <ConceptImage image={service.image} ratio="3 / 2" className={styles.media} />
      <div className={styles.tags}>
        <Tag>{service.familyName}</Tag>
        {availability && <Tag tone="outline">{availability}</Tag>}
      </div>
      <H className={styles.title}>
        <a href={url(`/services/${service.slug}/`)} className={styles.link}>
          {service.name}
        </a>
      </H>
      {service.description && <p className={styles.description}>{service.description}</p>}
      <dl className={styles.facts}>
        <div>
          <dt className="visually-hidden">Price</dt>
          <dd className={styles.price}>
            {service.options.length > 1 && service.fromPrice !== null && <span className={styles.from}>from </span>}
            {formatPrice(service.fromPrice)}
          </dd>
        </div>
        <div>
          <dt className="visually-hidden">Time</dt>
          <dd className={styles.time}>{formatMinutes(service.minutes)}</dd>
        </div>
      </dl>
      <span className={styles.cta} aria-hidden="true">
        View service →
      </span>
    </article>
  );
}
