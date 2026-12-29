import { useEffect, type ReactNode } from 'react';
import '../v2.css';
import { Logo } from '../../components/Logo/Logo';
import { holidayLine } from '../../data/locations';
import { familyCardImage } from '../../data/lookImages';
import { painted } from '../../data/painted';
import { site } from '../../data/site';
import { Accent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { formatPrice } from '../../lib/format';
import { responsive } from '../../lib/responsive';
import { HandoffDialog } from '../components/HandoffDialog';
import { LineIcon } from '../components/LineIcon';
import { BookButton, Chevron, PhoneIcon, PinIcon } from '../components/ui';
import { familyFromPrice } from '../data/fromPrice';
import { TILE_FROM_SERVICE } from '../data/homeSettings';
import { featuredLink, linkFamilies, linkRows, linkSalons, LINKS_VERSION, type LinkRow, type LinksVersion } from '../data/linksPage';
import { enhance } from '../enhance';
import s from './links.module.css';

export interface LinksV2Props {
  /** Which of the six layouts (src/v2/data/linksPage.ts). */
  version?: LinksVersion;
  /** The featured link; the site uses the one in src/v2/data/linksPage.ts. */
  featured?: LinkRow | null;
}

type Salon = (typeof linkSalons)[number];

/** Each salon's town, painted; the same pictures as on the two salon pages. */
const TOWN: Record<Salon['slug'], string> = { newburyport: 'locations/newburyport-harbour', lynnfield: 'locations/lynnfield-pond' };

/* ── Shared pieces ─────────────────────────────────────── */

/**
 * Straight to the salon's own Meevo booking, through the usual "You're heading to our booking page"
 * screen, like every button tied to one salon since Dec 14, 2026. The tap is counted on this page.
 */
const Book = ({ salon, label = `Book ${salon.name}`, className }: { salon: Salon; label?: string; className?: string }) => (
  <BookButton location={salon.slug} label={label} button="links-page" className={className} />
);

/** Both salons' buttons next to each other. */
const BookPair = () => linkSalons.map((l) => <Book key={l.slug} salon={l} />);

const Foot = () => (
  <footer className={s.foot}>
    <a href={url('/privacy/')}>Privacy</a>{' '}
    <span>
      © {new Date().getFullYear()} {site.legalName}
    </span>
  </footer>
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

/** A painted picture from the site's own set. Decorative, so alt is empty. */
const Art = ({ name, sizes, className }: { name: string; sizes: string; className?: string }) => {
  const image = painted(name);
  return <img className={className} src={image.src} {...responsive(image, { sizes, lazy: false })} alt="" width={image.width} height={image.height} decoding="async" />;
};

/**
 * The logo keeps its own aqua, so it never sits straight on a picture: it is on
 * white or on the site's deep teal, as in the site's header and footer.
 */
const LogoLink = ({ size = 28, className = '' }: { size?: number; className?: string }) => (
  <div className={`${s.logo} ${className}`}>
    <Logo href="/" size={size} />
  </div>
);

/** The service menu, gift cards and, when there is one, the featured link (`only` leaves the first two out). */
function Rows({ featured, only = false }: { featured?: LinkRow | null; only?: boolean }) {
  return (
    <ul className={s.rows}>
      {[...(featured ? [featured] : []), ...(only ? [] : linkRows)].map((row) => (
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

/** Both salons keep the same hours today, so they are shown once; if they ever differ, each salon shows its own. */
const sharedHours = linkSalons.every((l) => l.hours?.join() === linkSalons[0].hours?.join());

/** Both salons: address, call, directions and hours (all but B and E). */
function FindUs() {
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

/* ── A. Lakeside ───────────────────────────────────────── */

/** The site's closing scene, moved to the top: the lake, then a white card over the water. */
const Lakeside = ({ featured }: LinksV2Props) => (
  <>
    <header className={s.lake}>
      <LogoLink className={s.tab} />
      <Art name="scenery/lake-band" sizes="100vw" />
    </header>
    <main className={s.column}>
      <div className={s.lakeCard}>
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
      </div>
      <Rows featured={featured} />
      <FindUs />
      <Foot />
    </main>
  </>
);

/* ── B. Two towns ──────────────────────────────────────── */

/**
 * No JavaScript: each salon is a part of the page with its own address (/links/#lynnfield), and CSS
 * shows the chosen one, with its town alone at the top. Back returns to the choice, and a story can
 * link straight to one salon. A browser too old for :has() shows the choice with both salons under it.
 */
const TwoTowns = ({ featured }: LinksV2Props) => (
  <>
    <header className={s.towns}>
      <LogoLink size={30} />
      <div className={s.view}>
        {linkSalons.map((l) => (
          <Art key={l.slug} name={TOWN[l.slug]} sizes="(min-width: 48rem) 60vw, 100vw" className={s[l.slug]} />
        ))}
      </div>
    </header>
    <main className={s.sheet}>
      <div className={s.column}>
        <div className={s.choose}>
          <h1>
            <Accent text="Choose your *salon*" />
          </h1>
          <ul className={s.choices}>
            {linkSalons.map((l) => (
              <li key={l.slug} className={s.choice}>
                <Photo salon={l} sizes="(min-width: 48rem) 12rem, 7rem" />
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
        <Foot />
      </div>
    </main>
  </>
);

/* ── C. Services first ─────────────────────────────────── */

const ServicesFirst = ({ featured }: LinksV2Props) => (
  <>
    <header className={s.arch}>
      <div className={s.archInner}>
        <div>
          <LogoLink size={30} />
          <h1>
            <Accent text="Nails, lashes, brows *and skin*" />
          </h1>
        </div>
        <Art name="people/nails-show" sizes="(min-width: 48rem) 16rem, 9rem" />
      </div>
    </header>
    <main className={s.column}>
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
      <Foot />
    </main>
    <div className={s.bar}>
      <BookPair />
    </div>
  </>
);

/* ── D. Poster ─────────────────────────────────────────── */

const Poster = ({ featured }: LinksV2Props) => (
  <main>
    <div className={s.poster}>
      <Art name="scenes/tall-lashes" sizes="(min-width: 48rem) 34rem, 100vw" />
      <LogoLink className={s.chip} />
      <h1>
        <Accent text="A little time for you *is never wasted.*" />
      </h1>
      <div className={s.posterBook}>
        <BookPair />
      </div>
    </div>
    <div className={s.column}>
      <Rows featured={featured} />
      <FindUs />
      <Foot />
    </div>
  </main>
);

/* ── E. Two postcards ──────────────────────────────────── */

const Postcards = ({ featured }: LinksV2Props) => (
  <>
    <header className={s.night}>
      <LogoLink size={38} />
      <h1>
        <Accent text="Our two *salons*" />
      </h1>
    </header>
    <main className={s.column}>
      <ul className={s.postcards}>
        {linkSalons.map((l) => (
          <li key={l.slug} className={s.postcard} data-salon={l.slug}>
            <Art name={TOWN[l.slug]} sizes="(min-width: 48rem) 28rem, 100vw" />
            <div>
              <h2>
                <a href={url(`/locations/${l.slug}/`)}>{l.name}</a>
              </h2>
              <p>{l.street}</p>
              <Book salon={l} />
              <a className={s.round} href={l.tel}>
                <PhoneIcon />
                <span className="visually-hidden">Call {l.name}</span>
              </a>
              <a className={s.round} href={l.directionsUrl} rel="noopener">
                <PinIcon />
                <span className="visually-hidden">Directions to {l.name}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
      <Rows featured={featured} />
      <div className={s.card}>
        <h2>Locations and hours</h2>
        {sharedHours ? (
          <Hours salon={linkSalons[0]} />
        ) : (
          linkSalons.map((l) => (
            <div key={l.slug}>
              <h3>{l.name}</h3>
              <Hours salon={l} />
            </div>
          ))
        )}
      </div>
      <Foot />
    </main>
  </>
);

/* ── F. Profile ────────────────────────────────────────── */

const PROFILE_TILE: Record<string, string> = { '/services/': 'scenes/manicure', [site.giftUrl]: 'gift/cards' };

const Profile = ({ featured }: LinksV2Props) => (
  <>
    <header className={s.profile}>
      <div className={s.cover}>
        {linkSalons.map((l) => (
          <Photo key={l.slug} salon={l} sizes="(min-width: 48rem) 40vw, 60vw" />
        ))}
      </div>
      <a className={s.avatar} href={url('/')}>
        <Logo variant="swan" size={50} />
      </a>
      <Logo variant="wordmark" size={30} />
      <h1>
        <Accent text="Nails, lashes, brows *and skin*" />
      </h1>
    </header>
    <main className={s.column}>
      <div className={s.pair}>
        <BookPair />
      </div>
      {featured && <Rows featured={featured} only />}
      <ul className={s.grid}>
        {linkRows.map((row) => (
          <li key={row.title} className={s.tile}>
            <Art name={PROFILE_TILE[row.href]} sizes="(min-width: 48rem) 15rem, 46vw" />
            <a href={url(row.href)} rel={/^https?:/.test(row.href) ? 'noopener' : undefined} data-gift-button={row.giftButton}>
              {row.title}
            </a>
          </li>
        ))}
      </ul>
      <FindUs />
      <Foot />
    </main>
  </>
);

const layouts: Record<LinksVersion, (props: LinksV2Props) => ReactNode> = { a: Lakeside, b: TwoTowns, c: ServicesFirst, d: Poster, e: Postcards, f: Profile };

/**
 * /links/: the page behind the link in Meraki's Instagram profile (Dec 29, 2026).
 * No menu or site footer, so nothing competes with booking; the logo leads to the home page.
 */
export function LinksV2({ version = LINKS_VERSION, featured = featuredLink }: LinksV2Props) {
  // Storybook only: Astro pages are static HTML and run enhance() from BaseLayout.
  useEffect(() => enhance(), []);
  const Layout = layouts[version];
  return (
    <div className={`v2 ${s.page} ${s[version]}`} id="top">
      <Layout featured={featured} />
      {/* Explains Meevo before a guest leaves for it, as on every page (BOOK_INTERSTITIAL in src/data/site.ts). */}
      <HandoffDialog />
    </div>
  );
}
