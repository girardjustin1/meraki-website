import { locations } from '../../data/locations';
import { primaryNav, site } from '../../data/site';
import { Logo } from '../Logo/Logo';
import { url } from '../../lib/asset';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo size={34} />
          <p className={styles.tagline}>
            Make it <em className="accent">yours.</em>
          </p>
        </div>
        {locations.map((l) => (
          <div key={l.slug}>
            <h2 className={styles.heading}>{l.name}</h2>
            <address className={styles.address}>
              {l.street}
              <br />
              {l.city}, {l.region} {l.postalCode}
              <br />
              <a href={`tel:${l.phone.replace(/\D/g, '')}`}>{l.phone}</a>
            </address>
          </div>
        ))}
        <nav aria-label="Footer">
          <h2 className={styles.heading}>Explore</h2>
          <ul className={styles.links}>
            {primaryNav.map((n) => (
              <li key={n.href}>
                <a href={url(n.href)}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href={site.giftUrl} rel="noopener">
                Gift cards
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className={`container ${styles.base}`}>
        <p>
          © {new Date().getFullYear()} {site.legalName}
        </p>
        <ul className={styles.social}>
          <li>
            <a href={site.social.instagram} rel="noopener">
              Instagram
            </a>
          </li>
          <li>
            <a href={site.social.facebook} rel="noopener">
              Facebook
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
