import { formatMinutes, formatPrice } from '../../lib/format';
import styles from './PriceTime.module.css';

export interface PriceTimeProps {
  price: number | null;
  minutes: number | null;
  /** Shows "From" before the price when options vary. */
  from?: boolean;
  note?: string;
}

/** The two facts guests look for first, set large and side by side. */
export function PriceTime({ price, minutes, from, note }: PriceTimeProps) {
  return (
    <div className={styles.wrap}>
      <dl className={styles.facts}>
        <div>
          <dt className="eyebrow">{from ? 'Starting at' : 'Price'}</dt>
          <dd className={styles.value}>{formatPrice(price)}</dd>
        </div>
        <div>
          <dt className="eyebrow">Time</dt>
          <dd className={styles.value}>{formatMinutes(minutes)}</dd>
        </div>
      </dl>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  );
}
