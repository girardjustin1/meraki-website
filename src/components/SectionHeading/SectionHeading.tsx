import type { ReactNode } from 'react';
import { Accent } from '../../lib/Accent';
import styles from './SectionHeading.module.css';

export interface SectionHeadingProps {
  eyebrow?: string;
  /** Wrap words in *asterisks* for the italic serif accent. */
  title: string;
  intro?: string;
  level?: 'h1' | 'h2' | 'h3';
  action?: ReactNode;
  id?: string;
}

export function SectionHeading({ eyebrow, title, intro, level = 'h2', action, id }: SectionHeadingProps) {
  const H = level;
  return (
    <header className={styles.head}>
      <div className={styles.text}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <H id={id} className={styles.title}>
          <Accent text={title} />
        </H>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </header>
  );
}
