import type { ReactNode } from 'react';
import styles from './Tag.module.css';

export interface TagProps {
  tone?: 'tint' | 'outline' | 'inverse' | 'concept';
  children: ReactNode;
}

/** Non-interactive label for categories, specialties and statuses. */
export function Tag({ tone = 'tint', children }: TagProps) {
  return <span className={`${styles.tag} ${styles[tone]}`}>{children}</span>;
}
