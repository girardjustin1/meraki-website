import type { ReactNode } from 'react';
import { Accent } from '../../lib/Accent';
import styles from './CTABand.module.css';

export interface CTABandProps {
  title: string;
  body?: string;
  actions: ReactNode;
  tone?: 'ink' | 'brand';
}

export function CTABand({ title, body, actions, tone = 'ink' }: CTABandProps) {
  return (
    <section className={`${styles.band} ${styles[tone]}`}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.title}>
            <Accent text={title} />
          </h2>
          {body && <p className={styles.body}>{body}</p>}
        </div>
        <div className={styles.actions}>{actions}</div>
      </div>
    </section>
  );
}
