import { useEffect, useId, useMemo, useState } from 'react';
import { availabilityLabel, type Service, type ServiceFamily } from '../../data/services';
import { Chip } from '../Chip/Chip';
import { ServiceCard } from '../ServiceCard/ServiceCard';
import styles from './ServiceFinder.module.css';

export interface ServiceFinderProps {
  services: Service[];
  families: ServiceFamily[];
  initialFamily?: string;
}

/**
 * Progressive enhancement: the server-rendered HTML lists every service grouped
 * by family (crawlable, works without JS). Once hydrated, search and filter
 * controls appear. In Astro, mount with client:visible.
 */
export function ServiceFinder({ services, families, initialFamily = 'all' }: ServiceFinderProps) {
  const [enhanced, setEnhanced] = useState(false);
  const [family, setFamily] = useState(initialFamily);
  const [query, setQuery] = useState('');
  const searchId = useId();

  useEffect(() => setEnhanced(true), []);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      services.filter(
        (s) =>
          (family === 'all' || s.family === family) &&
          (!q || s.name.toLowerCase().includes(q) || s.familyName.toLowerCase().includes(q) || s.options.some((o) => o.name.toLowerCase().includes(q))),
      ),
    [services, family, q],
  );

  const groups = families
    .map((f) => ({ family: f, items: visible.filter((s) => s.family === f.slug) }))
    .filter((g) => g.items.length);

  return (
    <div className={styles.finder}>
      {enhanced && (
        <div className={styles.controls}>
          <label htmlFor={searchId} className={styles.label}>
            Search services
          </label>
          <input
            id={searchId}
            type="search"
            className={styles.search}
            placeholder="Try “gel”, “lash lift” or “brow”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div role="group" aria-label="Filter by service family" className={styles.chips}>
            <Chip selected={family === 'all'} onClick={() => setFamily('all')}>
              All
            </Chip>
            {families.map((f) => (
              <Chip key={f.slug} selected={family === f.slug} onClick={() => setFamily(f.slug)}>
                {f.name}
              </Chip>
            ))}
          </div>
          <p className={styles.count} aria-live="polite">
            {visible.length} {visible.length === 1 ? 'service' : 'services'}
          </p>
        </div>
      )}

      {groups.map(({ family: f, items }) => (
        <section key={f.slug} aria-labelledby={`family-${f.slug}`} className={styles.group}>
          <h2 id={`family-${f.slug}`} className={styles.groupTitle}>
            <span id={f.slug} className={styles.anchor} />
            {f.name}
          </h2>
          <div className={styles.grid}>
            {items.map((s) => (
              <ServiceCard key={s.slug} service={s} availability={availabilityLabel(s.family)} />
            ))}
          </div>
        </section>
      ))}

      {groups.length === 0 && (
        <p className={styles.empty}>
          No services match “{query}”. Try another word or{' '}
          <button type="button" className={styles.reset} onClick={() => { setQuery(''); setFamily('all'); }}>
            show everything
          </button>
          .
        </p>
      )}
    </div>
  );
}
