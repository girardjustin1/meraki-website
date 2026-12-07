import type { ReactNode } from 'react';
import styles from './Prose.module.css';

/** Typography for long-form Markdown/MDX output. Wraps rendered article HTML. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className={styles.prose}>{children}</div>;
}
