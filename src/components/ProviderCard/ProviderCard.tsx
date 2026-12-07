import type { Provider } from '../../data/providers';
import { ConceptImage } from '../ConceptImage/ConceptImage';
import { Tag } from '../Tag/Tag';
import styles from './ProviderCard.module.css';

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <article className={styles.card}>
      {provider.image && <ConceptImage image={provider.image} ratio="4 / 5" focus="50% 25%" className={styles.media} />}
      <div className={styles.body}>
        {provider.sample && <Tag tone="concept">Sample profile</Tag>}
        <div>
          <h3 className={styles.name}>{provider.name}</h3>
          <p className={styles.role}>
            {provider.role} · {provider.locations.join(' & ')}
          </p>
        </div>
        <p className={styles.bio}>{provider.bio}</p>
        <ul className={styles.tags} aria-label="Specialties">
          {provider.specialties.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
