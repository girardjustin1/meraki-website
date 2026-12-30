import { useEffect, type ReactNode } from 'react';
import '../../../v2/v2.css';
import { Logo } from '../../../components/Logo/Logo';
import { holidayLine } from '../../../data/locations';
import { familyCardImage } from '../../../data/lookImages';
import { site } from '../../../data/site';
import { Accent } from '../../../lib/Accent';
import { url } from '../../../lib/asset';
import { formatPrice } from '../../../lib/format';
import { responsive } from '../../../lib/responsive';
import { HandoffDialog } from '../../../v2/components/HandoffDialog';
import { LineIcon } from '../../../v2/components/LineIcon';
import { BookButton, Chevron, PhoneIcon, PinIcon } from '../../../v2/components/ui';
import { familyFromPrice } from '../../../v2/data/fromPrice';
import { TILE_FROM_SERVICE } from '../../../v2/data/homeSettings';
import { featuredLink, giftRow, linkCards, linkSalons, menuRow, type LinkRow } from '../../../v2/data/linksPage';
import { enhance } from '../../../v2/enhance';
import s from './round1.module.css';

const linkFamilies = linkCards.map((c) => c.family);
const linkRows = [menuRow, giftRow];

type Round1Version = 'stack' | 'salon' | 'services';

interface Round1Props {
  version?: Round1Version;
  /** The featured link; the site uses the one in src/v2/data/linksPage.ts. */
  featured?: LinkRow | null;
}

type Salon = (typeof linkSalons)[number];

/* ── Shared pieces ─────────────────────────────────────── */

/**
 * Straight to the salon's own Meevo booking, through the usual "You're heading to our booking page"
 * screen, like every button tied to one salon since Dec 14, 2026. The tap is counted on this page.
 */
const Book = ({ salon, label = `Book ${salon.name}`, className }: { salon: Salon; label?: string; className?: string }) => (
  <BookButton location={salon.slug} label={label} button="links-page" className={className} />
);

const Photo = ({ salon, sizes, className }: { salon: Salon; sizes: string; className?: string }) => (
  <img
    className={className}
    src={salon.image.src}
    {...responsive(salon.image, { sizes, lazy: false })}
    alt=""
    width={salon.image.width}
    height={salon.image.height}
    decoding="async"
  />
);

/** The service menu, gift cards and, when there is one, the featured link. */
function Rows({ featured }: { featured?: LinkRow | null }) {
  return (
    <ul className={s.rows}>
      {[...(featured ? [featured] : []), ...linkRows].map((row) => (
        <li key={row.title} className={row === featured ? `${s.row} ${s.featured}` : s.row}>
          <span className={s.icon}>
            <LineIcon name={row.icon} />
          </span>
          <a href={url(row.href)} rel={/^https?:/.test(row.href) ? 'noopener' : undefined} data-gift-button={row.giftButton}>
            {row.title}
          </a>{' '}
          <Chevron />
        </li>
      ))}
    </ul>
  );
}

const Actions = ({ salon }: { salon: Salon }) => (
  <div className={s.actions}>
    <a href={salon.tel}>
      <PhoneIcon /> Call<span className="visually-hidden"> {salon.name}</span>
    </a>{' '}
    <a href={salon.directionsUrl} rel="noopener">
      <PinIcon /> Directions<span className="visually-hidden"> to {salon.name}</span>
    </a>
  </div>
);

const Hours = ({ salon }: { salon: Salon }) => (
  <div className={s.hours}>
    <ul>
      {salon.hours?.map((h) => (
        <li key={h}>{h}</li>
      ))}
    </ul>
    {salon.holidays && <p>{holidayLine(salon.holidays)}</p>}
  </div>
);

/** Both salons: address, call, directions and hours (versions A and C). */
function FindUs() {
  // Both salons keep the same hours today, so they are shown once; if they ever differ, each salon shows its own.
  const sharedHours = linkSalons.every((l) => l.hours?.join() === linkSalons[0].hours?.join());
  return (
    <section className={s.card} aria-labelledby="links-find">
      <h2 id="links-find">Locations and hours</h2>
      <ul className={s.places}>
        {linkSalons.map((l) => (
          <li key={l.slug} data-salon={l.slug}>
            <h3>
              <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
            </h3>
            <p>
              {l.street}, {l.city}, {l.region} {l.postalCode}
            </p>
            <Actions salon={l} />
            {!sharedHours && <Hours salon={l} />}
          </li>
        ))}
      </ul>
      {sharedHours && <Hours salon={linkSalons[0]} />}
    </section>
  );
}

/* ── A. One stack ──────────────────────────────────────── */

const Stack = ({ featured }: Round1Props) => (
  <>
    <h1>
      <Accent text="Book your *visit*" />
    </h1>
    <ul className={s.stack}>
      {linkSalons.map((l) => (
        <li key={l.slug} className={s.stackBook}>
          <Photo salon={l} sizes="52px" />
          <Book salon={l} />
        </li>
      ))}
    </ul>
    <Rows featured={featured} />
    <FindUs />
  </>
);

/* ── B. Salon first ────────────────────────────────────── */

/**
 * No JavaScript: each salon is a part of the page with its own address (/links/#lynnfield), and CSS
 * shows the chosen one. Back returns to the choice, and a story can link straight to one salon. A
 * browser too old for :has() shows the choice with both salons under it.
 */
const SalonFirst = ({ featured }: Round1Props) => (
  <div className={s.switcher}>
    <div className={s.choose}>
      <h1>
        <Accent text="Choose your *salon*" />
      </h1>
      <ul className={s.choices}>
        {linkSalons.map((l) => (
          <li key={l.slug} className={s.choice}>
            <Photo salon={l} sizes="(min-width: 48rem) 27rem, 60vw" />
            <div>
              <h2>
                <a href={`#${l.slug}`}>{l.name}</a>
              </h2>
              <p>{l.street}</p>
            </div>
            <Chevron />
          </li>
        ))}
      </ul>
    </div>
    {linkSalons.map((l) => {
      const other = linkSalons.find((x) => x !== l)!;
      return (
        <section key={l.slug} id={l.slug} className={s.panel} data-salon={l.slug} aria-labelledby={`links-${l.slug}`}>
          <h2 id={`links-${l.slug}`}>Meraki Spa {l.name}</h2>
          <p className={s.address}>
            {l.street}, {l.city}, {l.region} {l.postalCode}
          </p>
          <Book salon={l} label="Book now" className={s.wide} />
          {l.unavailableFamilies.includes('facials') && <p className={s.note}>{l.availabilityNote}</p>}
          <Rows featured={featured} />
          <div className={s.card}>
            <h3>
              <a href={url(`/locations/${l.slug}/`)}>Locations and hours</a>
            </h3>
            <Actions salon={l} />
            <Hours salon={l} />
          </div>
          <a className={s.other} href={`#${other.slug}`}>
            Switch to {other.name}
          </a>
        </section>
      );
    })}
  </div>
);

/* ── C. Services first ─────────────────────────────────── */

const ServicesFirst = ({ featured }: Round1Props) => (
  <>
    <h1>
      <Accent text="Nails, lashes, brows *and skin*" />
    </h1>
    <ul className={s.tiles}>
      {linkFamilies.map((f, i) => {
        const image = familyCardImage(f.slug) ?? f.image;
        const from = familyFromPrice(f.slug, TILE_FROM_SERVICE[f.slug]);
        return (
          <li key={f.slug} className={s.tile}>
            <img
              src={image.src}
              {...responsive(image, { sizes: '(min-width: 48rem) 18rem, 46vw', lazy: i > 3 })}
              alt=""
              width={image.width}
              height={image.height}
              loading={i > 3 ? 'lazy' : 'eager'}
              decoding="async"
            />
            <a href={url(`/services/${f.slug}/`)}>{f.name}</a> {from !== null && <span>from {formatPrice(from)}</span>}
          </li>
        );
      })}
    </ul>
    <p className={s.note}>Facials and HydraFacials are in Lynnfield only.</p>
    <Rows featured={featured} />
    <FindUs />
    <div className={s.bar}>
      {linkSalons.map((l) => (
        <Book key={l.slug} salon={l} />
      ))}
    </div>
  </>
);

const layouts: Record<Round1Version, (props: Round1Props) => ReactNode> = { stack: Stack, salon: SalonFirst, services: ServicesFirst };

/**
 * Round 1 of the Instagram link page (Dec 29, 2026), kept so the next round can be compared with it.
 * In the library only: no page uses it. The current versions are in src/v2/templates/LinksV2.tsx.
 */
export function LinksRound1({ version = 'stack', featured = featuredLink }: Round1Props) {
  // Storybook only: Astro pages are static HTML and run enhance() from BaseLayout.
  useEffect(() => enhance(), []);
  const Layout = layouts[version];
  return (
    <div className={`v2 ${s.page} ${s[version]}`} id="top">
      <main className={s.column}>
        <div className={s.logo}>
          <Logo href="/" size={version === 'stack' ? 36 : 28} />
        </div>
        <Layout featured={featured} />
        <footer className={s.foot}>
          <a href={url('/privacy/')}>Privacy</a>{' '}
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
        </footer>
      </main>
      {/* Explains Meevo before a guest leaves for it, as on every page (BOOK_INTERSTITIAL in src/data/site.ts). */}
      <HandoffDialog />
    </div>
  );
}
