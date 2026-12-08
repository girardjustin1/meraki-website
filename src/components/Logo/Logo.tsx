import styles from './Logo.module.css';
import { asset, url } from '../../lib/asset';

export interface LogoProps {
  /** Lockup pairs the swan with the wordmark; use the swan alone at small sizes. */
  variant?: 'lockup' | 'swan' | 'wordmark';
  /** Height of the wordmark in px; the swan scales with it. */
  size?: number;
  /** Wrap in a link to the homepage. */
  href?: string;
}

/**
 * The header and footer logo. It reads the small web copies of the two brand
 * files (scripts/brand-svg.mjs): the same drawing, a third of the size, since
 * every page loads them.
 */
export function Logo({ variant = 'lockup', size = 32, href }: LogoProps) {
  const mark = (
    <span className={styles.logo} style={{ ['--logo-size' as string]: `${size}px` }}>
      {variant !== 'wordmark' && (
        <img className={styles.swan} src={asset('/brand/meraki-swan-teal.min.svg')} alt="" width={406} height={533} />
      )}
      {variant !== 'swan' && (
        <img className={styles.wordmark} src={asset('/brand/meraki-wordmark-teal.min.svg')} alt="" width={840} height={214} />
      )}
      <span className="visually-hidden">Meraki Spa</span>
    </span>
  );
  return href ? (
    <a href={url(href)} className={styles.link}>
      {mark}
    </a>
  ) : (
    mark
  );
}
