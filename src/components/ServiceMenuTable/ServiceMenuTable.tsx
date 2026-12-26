import type { OptionNotes } from '../../data/serviceNotes';
import type { ServiceOption } from '../../data/services';
import { formatMinutes, formatPrice } from '../../lib/format';
import styles from './ServiceMenuTable.module.css';

export interface ServiceMenuTableProps {
  caption: string;
  options: (ServiceOption & OptionNotes)[];
  /** Show where web and PDF menus disagree. Turn off once the owner approves one menu. */
  showSourceNotes?: boolean;
}

/** A real <table> so prices and times stay machine-readable. Scrolls sideways on small screens. */
export function ServiceMenuTable({ caption, options, showSourceNotes = true }: ServiceMenuTableProps) {
  return (
    <div className={styles.wrap} tabIndex={0} role="region" aria-label={caption}>
      <table className={styles.table}>
        <caption className={styles.caption}>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Option</th>
            <th scope="col">Price</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          {options.map((o) => (
            <tr key={o.name}>
              <th scope="row" className={styles.name}>
                {o.name}
                {showSourceNotes && (o.note || o.pdfPrice !== undefined) && (
                  <small className={styles.note}>
                    {o.pdfPrice !== undefined && `PDF menu lists ${formatPrice(o.pdfPrice)}. `}
                    {o.note}
                  </small>
                )}
              </th>
              <td className={styles.price}>{formatPrice(o.price)}</td>
              <td className={styles.time}>{o.minutes ? formatMinutes(o.minutes) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
