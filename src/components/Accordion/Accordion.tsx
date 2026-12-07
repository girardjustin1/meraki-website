import type { ReactNode } from 'react';
import styles from './Accordion.module.css';

export interface AccordionItem {
  question: string;
  /** Plain text so the same copy can feed FAQ structured data. */
  answer: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Open the first item by default. */
  openFirst?: boolean;
  heading?: ReactNode;
}

/**
 * Built on native <details>/<summary>: works without JavaScript, is keyboard
 * accessible by default, and the answers stay in the HTML for crawlers.
 */
export function Accordion({ items, openFirst, heading }: AccordionProps) {
  return (
    <div className={styles.accordion}>
      {heading}
      {items.map((item, i) => (
        <details key={item.question} className={styles.item} open={openFirst && i === 0}>
          <summary className={styles.summary}>
            <span>{item.question}</span>
            <span className={styles.icon} aria-hidden="true" />
          </summary>
          <p className={styles.answer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
