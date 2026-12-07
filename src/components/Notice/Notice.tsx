import type { ReactNode } from 'react';
import styles from './Notice.module.css';

export interface NoticeProps {
  /** availability = service/location limits; info = guidance; concept = draft or placeholder content. */
  tone?: 'info' | 'availability' | 'concept';
  title?: string;
  children: ReactNode;
}

export function Notice({ tone = 'info', title, children }: NoticeProps) {
  return (
    <aside className={`${styles.notice} ${styles[tone]}`} aria-label={title ?? undefined}>
      {title && <p className={styles.title}>{title}</p>}
      <div className={styles.body}>{children}</div>
    </aside>
  );
}
