import type { ReactNode } from 'react';
import type { SiteImage } from '../../data/images';
import { Accent } from '../../lib/Accent';
import { ConceptImage } from '../ConceptImage/ConceptImage';
import styles from './Hero.module.css';
import { asset } from '../../lib/asset';

export interface HeroProps {
  eyebrow?: string;
  /** Wrap words in *asterisks* for the italic serif accent. */
  title: string;
  lead?: string;
  actions?: ReactNode;
  image: SiteImage;
  tone?: 'tint' | 'ink';
  imageFocus?: string;
}

/** The page's single <h1> lives here. The image loads eagerly as the LCP element. */
export function Hero({ eyebrow, title, lead, actions, image, tone = 'tint', imageFocus }: HeroProps) {
  return (
    <section className={`${styles.hero} ${styles[tone]}`}>
      <div className={styles.copy}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className={styles.title}>
          <Accent text={title} />
        </h1>
        {lead && <p className={styles.lead}>{lead}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
        <img className={styles.swan} src={asset('/brand/meraki-swan-teal.svg')} alt="" width={406} height={533} />
      </div>
      <ConceptImage image={image} ratio="fill" priority focus={imageFocus} className={styles.media} />
    </section>
  );
}
