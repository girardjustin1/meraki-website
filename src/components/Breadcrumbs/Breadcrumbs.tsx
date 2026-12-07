import type { Crumb } from '../../lib/seo';
import { url } from '../../lib/asset';
import styles from './Breadcrumbs.module.css';

/** Visible trail. Pair with breadcrumbSchema() in the page head for search. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.href} className={styles.item}>
              {last ? (
                <span aria-current="page">{c.label}</span>
              ) : (
                <a href={url(c.href)}>{c.label}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
