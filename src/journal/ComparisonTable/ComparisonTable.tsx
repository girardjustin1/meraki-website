import { url } from '../../lib/asset';
import styles from './ComparisonTable.module.css';

export interface ComparisonTableProps {
  caption: string;
  columns: { label: string; href?: string }[];
  rows: { label: string; values: string[] }[];
  /** Keep the caption for screen readers only, when a heading above already says it. */
  captionHidden?: boolean;
}

/**
 * Side-by-side service comparison for guides. Comparison tables answer
 * "X vs Y" questions directly, which is what search and AI answers look for.
 */
export function ComparisonTable({ caption, columns, rows, captionHidden }: ComparisonTableProps) {
  return (
    <div className={styles.wrap} tabIndex={0} role="region" aria-label={caption}>
      <table className={styles.table}>
        <caption className={captionHidden ? 'visually-hidden' : styles.caption}>{caption}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((c) => (
              <th key={c.label} scope="col">
                {c.href ? <a href={url(c.href)}>{c.label}</a> : c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {r.values.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
