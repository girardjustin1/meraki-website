import { primaryNav, site, type NavItem } from '../../data/site';
import { Button } from '../Button/Button';
import { Logo } from '../Logo/Logo';
import { url } from '../../lib/asset';
import styles from './SiteHeader.module.css';

export interface SiteHeaderProps {
  currentPath?: string;
  nav?: NavItem[];
}

/**
 * The mobile menu uses the native Popover API: it opens, closes on Escape and
 * light-dismisses without any JavaScript. On wide screens the same list is
 * shown inline, so there is only one navigation landmark.
 */
export function SiteHeader({ currentPath = '/', nav = primaryNav }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Logo href="/" size={28} />
        <button type="button" className={styles.menuButton} popoverTarget="site-menu">
          Menu
        </button>
        <nav id="site-menu" popover="auto" aria-label="Main" className={styles.nav}>
          <ul className={styles.list}>
            {nav.map((item) => {
              const active = currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href));
              return (
                <li key={item.href}>
                  <a href={url(item.href)} aria-current={active ? 'page' : undefined} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className={styles.actions}>
            <Button href={site.giftUrl} size="sm" variant="secondary" rel="noopener">
              Gift cards
            </Button>
            <Button href={site.bookingUrl} size="sm" rel="noopener">
              Book now
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
